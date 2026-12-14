// Confere a página no Chrome sem janela: transbordo, imagens, links, WhatsApp, erros e ordem do teclado.
// Uso: node auditoria.mjs <url> <largura> <altura>
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, largura, altura] = process.argv.slice(2);
const porta = 9800 + Math.floor(Math.random() * 100);
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', `--remote-debugging-port=${porta}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'aud-'))}`, 'about:blank']);
const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
let alvo;
for (let i = 0; i < 50 && !alvo; i++) { await espera(200); try { alvo = (await (await fetch(`http://127.0.0.1:${porta}/json`)).json()).find((t) => t.type === 'page'); } catch {} }
const ws = new WebSocket(alvo.webSocketDebuggerUrl);
await new Promise((ok) => ws.addEventListener('open', ok));
let id = 0; const pend = new Map(); const erros = [];
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') erros.push(m.params.exceptionDetails.text);
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') erros.push(m.params.entry.text + ' ' + (m.params.entry.url || ''));
});
const cdp = (method, params = {}) => new Promise((ok) => { const n = ++id; pend.set(n, ok); ws.send(JSON.stringify({ id: n, method, params })); });
const av = async (expression) => (await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;

await cdp('Emulation.setDeviceMetricsOverride', { width: +largura, height: +altura, deviceScaleFactor: 1, mobile: +largura < 700 });
await cdp('Runtime.enable'); await cdp('Log.enable'); await cdp('Page.enable');
await cdp('Page.navigate', { url });
await espera(3000);
// Rola até o fim para carregar as imagens preguiçosas.
await av(`(async () => { document.documentElement.style.scrollBehavior='auto'; for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); })()`);
await espera(1500);
const r = await av(`(() => {
  const out = {};
  out.transbordo = document.documentElement.scrollWidth - innerWidth;
  out.imagensQuebradas = [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.currentSrc || i.src);
  out.imagens = document.images.length;
  const externos = [...document.querySelectorAll('a[href^="http"]')];
  out.externosSemNovaAba = externos.filter(a => a.target !== '_blank' || !/noopener/.test(a.rel)).map(a => a.href);
  out.whatsapp = [...document.querySelectorAll('a[href*="wa.me"]')].map(a => decodeURIComponent((a.href.split('text=')[1] || 'SEM MENSAGEM')));
  out.ancorasQuebradas = [...document.querySelectorAll('a[href^="#"]')].filter(a => a.getAttribute('href').length > 1 && !document.querySelector(a.getAttribute('href'))).map(a => a.getAttribute('href'));
  out.semAlt = [...document.images].filter(i => !i.hasAttribute('alt')).length;
  out.h1 = document.querySelectorAll('h1').length;
  return out;
})()`);
const foco = [];
for (let i = 0; i < 6; i++) { await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 }); await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 }); foco.push(await av(`(document.activeElement.textContent || document.activeElement.getAttribute('aria-label') || '').trim().replace(/\\s+/g,' ').slice(0,40)`)); }
r.ordemDoTeclado = foco;
r.erros = erros;
console.log(JSON.stringify(r, null, 1));
ws.close(); chrome.kill();
