// Captura cada seção da página rolando de verdade, via Chrome DevTools Protocol.
// Uso: node captura.mjs <url> <pasta-saida> <largura> <altura> <prefixo> <seletor...>
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, saida, largura, altura, prefixo, ...seletores] = process.argv.slice(2);
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const porta = 9300 + Math.floor(Math.random() * 500);
const perfil = mkdtempSync(join(tmpdir(), 'cap-'));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${porta}`, `--user-data-dir=${perfil}`, 'about:blank']);
const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));

let alvo;
for (let i = 0; i < 50 && !alvo; i++) {
  await espera(200);
  try { alvo = (await (await fetch(`http://127.0.0.1:${porta}/json`)).json()).find((t) => t.type === 'page'); } catch {}
}
const ws = new WebSocket(alvo.webSocketDebuggerUrl);
await new Promise((ok) => ws.addEventListener('open', ok));
let id = 0;
const pendentes = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pendentes.has(m.id)) { pendentes.get(m.id)(m.result); pendentes.delete(m.id); } });
const cdp = (method, params = {}) => new Promise((ok) => { const n = ++id; pendentes.set(n, ok); ws.send(JSON.stringify({ id: n, method, params })); });
const avaliar = async (expression) => (await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;

const movel = Number(largura) < 700;
await cdp('Emulation.setDeviceMetricsOverride', { width: Number(largura), height: Number(altura), deviceScaleFactor: 1, mobile: movel });
await cdp('Page.enable');
await cdp('Page.navigate', { url });
await espera(3500);
for (const seletor of seletores) {
  const [sel, desloc = '0'] = seletor.split('@');
  await avaliar(`document.documentElement.style.scrollBehavior='auto'; (() => { const el = document.querySelector(${JSON.stringify(sel)}); window.scrollTo(0, el.getBoundingClientRect().top + scrollY + ${Number(desloc)}); })()`);
  await espera(1500);
  const { data } = await cdp('Page.captureScreenshot', { format: 'png' });
  const nome = `${prefixo}-${sel.replace(/[^a-z0-9]+/gi, '')}${desloc !== '0' ? '-' + desloc : ''}.png`;
  writeFileSync(join(saida, nome), Buffer.from(data, 'base64'));
  console.log(nome);
}
ws.close();
chrome.kill();
