import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import './site.css';
import { starBorder } from './efeitos/star-border.js';
import { surgir } from './efeitos/surgir.js';

const raiz = document.documentElement;
raiz.classList.add('js');
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------------------
// WhatsApp: todo link com data-wa abre a conversa com uma mensagem pronta.
// ---------------------------------------------------------------------------
const TELEFONE = '554187246128';
const MENSAGEM_PADRAO = 'Olá, Patrick! Vi o seu site e quero conversar sobre um projeto para o meu negócio.';
document.querySelectorAll('[data-wa]').forEach((link) => {
  const mensagem = link.dataset.wa || MENSAGEM_PADRAO;
  link.href = `https://wa.me/${TELEFONE}?text=${encodeURIComponent(mensagem)}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});

// ---------------------------------------------------------------------------
// O céu: o vídeo toca sem som; com movimento reduzido fica parado no primeiro
// quadro. O botão pausa e retoma.
// ---------------------------------------------------------------------------
const video = document.querySelector('[data-ceu]');
const controle = document.querySelector('[data-ceu-controle]');
// O céu corre devagar: as estrelas cadentes passam com calma atrás do texto.
video.defaultPlaybackRate = 0.6;
video.playbackRate = 0.6;
video.addEventListener('loadedmetadata', () => { video.playbackRate = 0.6; });

function mostrarControle() {
  const pausado = video.paused;
  controle.setAttribute('aria-label', pausado ? 'Tocar o vídeo do céu' : 'Pausar o vídeo do céu');
  controle.querySelector('use').setAttribute('href', pausado ? '#i-tocar' : '#i-pausa');
}
if (semMovimento) { video.removeAttribute('autoplay'); video.pause(); }
controle.addEventListener('click', () => {
  if (video.paused) video.play().catch(() => {});
  else video.pause();
});
video.addEventListener('play', mostrarControle);
video.addEventListener('pause', mostrarControle);
mostrarControle();

// O véu: o céu escurece até 55% enquanto se lê e volta a clarear no fim da página.
let quadro = 0;
const janela = document.querySelector('[data-janela]');
function atualizarVeu() {
  quadro = 0;
  const vh = window.innerHeight;
  const y = window.scrollY;
  const resto = document.documentElement.scrollHeight - vh - y;
  const entrando = Math.min(1, y / (vh * 0.8));
  const saindo = Math.min(1, resto / vh);
  raiz.style.setProperty('--veu', (0.55 * Math.min(entrando, 0.25 + 0.75 * saindo)).toFixed(3));
  // A barra do topo vira cápsula assim que a página sai do lugar.
  raiz.classList.toggle('rolou', y > 40);
  // A janela da vitrine se endireita enquanto entra na tela.
  if (janela) {
    let abre = 1;
    if (!semMovimento) {
      const r = janela.getBoundingClientRect();
      abre = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
    }
    janela.style.setProperty('--abre', abre.toFixed(3));
  }
}
window.addEventListener('scroll', () => { if (!quadro) quadro = requestAnimationFrame(atualizarVeu); }, { passive: true });
window.addEventListener('resize', atualizarVeu);
atualizarVeu();

// ---------------------------------------------------------------------------
// Título: cada palavra sobe do desfoque, uma depois da outra, junto com a
// chegada do céu. "lançamento" acende em âmbar, como o rastro da estrela.
// ---------------------------------------------------------------------------
const titulo = document.getElementById('titulo');
if (titulo && !semMovimento) {
  const palavras = titulo.textContent.trim().split(/\s+/);
  titulo.textContent = '';
  palavras.forEach((p, i) => {
    const span = document.createElement('span');
    span.className = p.startsWith('lançamento') ? 'palavra palavra-acesa' : 'palavra';
    span.style.setProperty('--i', i);
    span.textContent = p;
    titulo.append(span, i < palavras.length - 1 ? ' ' : '');
  });
  titulo.classList.add('titulo-animado');
}

// ---------------------------------------------------------------------------
// Chegada: o céu sai do escuro e o rastro se desenha quando o vídeo e a fonte
// carregam (no máximo 1,2 s de espera, para nunca deixar a página no escuro).
// ---------------------------------------------------------------------------
const videoPronto = video.readyState >= 2
  ? Promise.resolve()
  : new Promise((ok) => { video.addEventListener('loadeddata', ok, { once: true }); video.addEventListener('error', ok, { once: true }); });
const fontePronta = document.fonts ? document.fonts.ready : Promise.resolve();
Promise.race([Promise.all([videoPronto, fontePronta]), new Promise((ok) => setTimeout(ok, 1200))]).then(() => {
  requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.add('chegou')));
});

// ---------------------------------------------------------------------------
// React Bits: a luz de estrela na borda dos botões principais e o surgir ao rolar.
// ---------------------------------------------------------------------------
document.querySelectorAll('[data-estrela]').forEach((botao) => starBorder(botao, {
  color: '#fff4e2',
  trailColor: '#ffd29a',
  duration: 4,
  thickness: 1.5,
  radius: 3,
  trailLength: 0.35,
  glow: 0.75,
}));
surgir();

// ---------------------------------------------------------------------------
document.querySelectorAll('[data-ano]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
