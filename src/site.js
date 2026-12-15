import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import './site.css';
import { starBorder } from './efeitos/star-border.js';
import { surgir } from './efeitos/surgir.js';
import { orbitaImagens } from './efeitos/orbita-imagens.js';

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
}
window.addEventListener('scroll', () => { if (!quadro) quadro = requestAnimationFrame(atualizarVeu); }, { passive: true });
window.addEventListener('resize', atualizarVeu);
atualizarVeu();

// A contagem regressiva: a seção fica presa e a rolagem conta de T−3 a T−0; no fim o astronauta decola.
const contagem = document.querySelector('[data-contagem]');
if (contagem && !semMovimento) {
  contagem.classList.add('viva');
  const grupos = [
    [...contagem.querySelectorAll('.contagem-digitos > span')],
    [...contagem.querySelectorAll('.passo')],
    [...contagem.querySelectorAll('.contagem-regua > span:not(.contagem-regua-linha)')],
  ];
  let passoAtual = -1;
  let quadroContagem = 0;
  const contar = () => {
    quadroContagem = 0;
    const r = contagem.getBoundingClientRect();
    const curso = Math.max(1, r.height - window.innerHeight);
    const p = Math.min(1, Math.max(0, -r.top / curso));
    // T−3, T−2 e T−1 ficam com 20% da rolagem cada; o T−0 fica com o resto, e a decolagem acontece nele.
    const passo = Math.min(3, Math.floor(p / 0.2));
    contagem.style.setProperty('--p', Math.min(1, p / 0.6).toFixed(3));
    contagem.style.setProperty('--l', Math.min(1, Math.max(0, (p - 0.72) / 0.28)).toFixed(3));
    if (passo !== passoAtual) {
      passoAtual = passo;
      for (const grupo of grupos) {
        grupo.forEach((el, i) => {
          el.classList.toggle('agora', i === passo);
          el.classList.toggle('foi', i < passo);
        });
      }
    }
  };
  window.addEventListener('scroll', () => { if (!quadroContagem) quadroContagem = requestAnimationFrame(contar); }, { passive: true });
  window.addEventListener('resize', contar);
  contar();
}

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
// Projetos: as telas giram em órbita em volta do título (Orbit Images, React Bits).
// O projeto da imagem que está na frente acende na lista; passar o mouse ou o
// foco num projeto da lista traz uma tela dele para a frente.
// ---------------------------------------------------------------------------
const orbita = document.querySelector('[data-orbita]');
if (orbita) {
  const itens = [...orbita.querySelectorAll('[data-orbit-item]')];
  const lista = [...document.querySelectorAll('.projeto[data-projeto]')];
  const estreito = window.matchMedia('(max-width: 699px)');
  let marcado = '';
  const marcar = (projeto) => {
    if (projeto === marcado) return;
    marcado = projeto;
    lista.forEach((li) => li.classList.toggle('em-foco', li.dataset.projeto === projeto));
  };
  const comum = { baseWidth: 1400, rotation: -8, itemAspect: 0.625, depth: 0.6, pathWidth: 1.5, pathDash: 4, hoverSpeed: 0.3 };
  const orbitaCtl = orbitaImagens(orbita, () => (estreito.matches
    ? { ...comum, radiusX: 560, radiusY: 330, itemSize: 300, duration: 40 }
    : { ...comum, radiusX: 620, radiusY: 215, itemSize: 200, duration: 48 }), {
    aoEscolher: (i) => marcar(itens[i].dataset.projeto),
  });
  // A tela do projeto que está mais perto da frente (o caminho mais curto).
  const maisPerto = (projeto) => {
    const f = orbitaCtl.naFrente();
    const n = itens.length;
    let melhor = -1, menor = Infinity;
    itens.forEach((it, i) => {
      if (it.dataset.projeto !== projeto) return;
      const d = Math.abs(((i - f + n + n / 2) % n) - n / 2);
      if (d < menor) { menor = d; melhor = i; }
    });
    return melhor;
  };
  lista.forEach((li) => {
    const trazer = () => { orbitaCtl.trazerParaFrente(maisPerto(li.dataset.projeto)); marcar(li.dataset.projeto); };
    li.addEventListener('pointerenter', trazer);
    li.addEventListener('focusin', trazer);
  });
  // Enquanto gira sozinha, a lista acompanha a imagem da frente.
  let visivelOrbita = false;
  new IntersectionObserver(([e]) => { visivelOrbita = e.isIntersecting; }).observe(orbita);
  marcar(itens[orbitaCtl.naFrente()].dataset.projeto);
  setInterval(() => {
    if (visivelOrbita && !lista.some((li) => li.matches(':hover, :focus-within'))) {
      marcar(itens[orbitaCtl.naFrente()].dataset.projeto);
    }
  }, 400);
}

// ---------------------------------------------------------------------------
// Bonecos animados: o vídeo (WebM com transparência) entra no lugar da imagem.
// Safari e iPhone não mostram a transparência desse formato: lá fica a imagem.
// O vídeo carrega um pouco antes de aparecer, troca de lugar ainda fora da tela
// e só toca enquanto está visível.
// ---------------------------------------------------------------------------
const ua = navigator.userAgent;
const semAlfa = /AppleWebKit/.test(ua) && !/Chrome|Chromium|Edg|OPR|Android/.test(ua);
const testeVideo = document.createElement('video');
if (!semMovimento && !semAlfa && testeVideo.canPlayType('video/webm; codecs="vp9"')) {
  const tocar = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (e.isIntersecting) e.target.play().catch(() => {});
      else e.target.pause();
    }
  }, { threshold: 0.1 });
  const preparar = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      preparar.unobserve(e.target);
      const img = e.target;
      const video = document.createElement('video');
      video.className = `${img.className} anima-video`;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute('aria-hidden', 'true');
      video.setAttribute('disablepictureinpicture', '');
      video.preload = 'auto';
      video.src = img.dataset.anima;
      video.addEventListener('loadeddata', () => {
        img.replaceWith(video);
        tocar.observe(video);
      }, { once: true });
      video.load();
    }
  }, { rootMargin: '100% 0px' });
  document.querySelectorAll('img[data-anima]').forEach((img) => preparar.observe(img));
}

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
