import '@fontsource-variable/overpass';
import './styles.css';

const raiz = document.documentElement;
raiz.classList.add('js');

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
// Chegada: o mapa aproxima até o pino depois que o mapa e a fonte carregam.
// ---------------------------------------------------------------------------
const mapaChegada = document.querySelector('.chegada .mapa-img');
const prontoMapa = mapaChegada && !mapaChegada.complete
  ? new Promise((ok) => { mapaChegada.addEventListener('load', ok, { once: true }); mapaChegada.addEventListener('error', ok, { once: true }); })
  : Promise.resolve();
const prontaFonte = document.fonts ? document.fonts.ready : Promise.resolve();
// Nunca deixa a chegada presa: no máximo 1,5 s de espera.
Promise.race([Promise.all([prontoMapa, prontaFonte]), new Promise((ok) => setTimeout(ok, 1500))]).then(() => {
  requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.add('chegou')));
});

// ---------------------------------------------------------------------------
// Topo: sombra quando a página rola.
// ---------------------------------------------------------------------------
const topo = document.querySelector('[data-topo]');
const atualizarTopo = () => topo.classList.toggle('rolou', window.scrollY > 8);
atualizarTopo();

// ---------------------------------------------------------------------------
// Projetos: pino e cartão andam juntos.
// ---------------------------------------------------------------------------
const lista = document.querySelector('[data-lista]');
const pinos = [...document.querySelectorAll('[data-pino]')];
const cartoes = [...lista.querySelectorAll('.projeto')];

function ativar(id) {
  pinos.forEach((p) => {
    const ativo = p.dataset.pino === id;
    p.classList.toggle('is-ativo', ativo);
    p.setAttribute('aria-pressed', String(ativo));
  });
  cartoes.forEach((c) => c.classList.toggle('is-ativo', c.id === `p-${id}`));
}

pinos.forEach((pino) => {
  pino.addEventListener('click', () => {
    const id = pino.dataset.pino;
    const cartao = document.getElementById(`p-${id}`);
    ativar(id);
    const recuo = parseFloat(getComputedStyle(lista).scrollPaddingInlineStart) || 0;
    lista.scrollTo({ left: cartao.offsetLeft - lista.offsetLeft - recuo, behavior: 'smooth' });
  });
});

// O cartão mais visível na lista acende o pino correspondente.
const visiveis = new Map();
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => visiveis.set(e.target, e.intersectionRatio));
  let melhor = null;
  let razao = 0.55;
  visiveis.forEach((r, alvo) => { if (r > razao) { razao = r; melhor = alvo; } });
  if (melhor) ativar(melhor.id.replace(/^p-/, ''));
}, { root: lista, threshold: [0.55, 0.75, 1] });
cartoes.forEach((c) => observador.observe(c));

// Botões anterior/próximo: andam um cartão por vez.
const botaoAnterior = document.querySelector('[data-anterior]');
const botaoProximo = document.querySelector('[data-proximo]');
const passo = () => cartoes[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(lista).columnGap) || 16);
botaoAnterior.addEventListener('click', () => lista.scrollBy({ left: -passo(), behavior: 'smooth' }));
botaoProximo.addEventListener('click', () => lista.scrollBy({ left: passo(), behavior: 'smooth' }));
function atualizarControles() {
  botaoAnterior.disabled = lista.scrollLeft <= 2;
  botaoProximo.disabled = lista.scrollLeft >= lista.scrollWidth - lista.clientWidth - 2;
}
lista.addEventListener('scroll', atualizarControles, { passive: true });
window.addEventListener('resize', atualizarControles);
atualizarControles();
ativar(pinos[0].dataset.pino);

// ---------------------------------------------------------------------------
// Como funciona: a rota se desenha conforme a seção passa pela tela.
// ---------------------------------------------------------------------------
const secaoRota = document.querySelector('[data-rota]');
const rota = secaoRota.querySelector('.rota');
const paradas = [...rota.querySelectorAll('.parada')];
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');

function atualizarRota() {
  const caixa = rota.getBoundingClientRect();
  const alto = window.innerHeight;
  let progresso = (alto * 0.8 - caixa.top) / (caixa.height + alto * 0.35);
  progresso = semMovimento.matches ? 1 : Math.min(1, Math.max(0, progresso));
  rota.style.setProperty('--progresso', progresso.toFixed(3));
  paradas.forEach((p, i) => p.classList.toggle('is-ativa', progresso >= i / (paradas.length - 1) - 0.001));
}

let quadro = 0;
window.addEventListener('scroll', () => {
  if (quadro) return;
  quadro = requestAnimationFrame(() => { quadro = 0; atualizarTopo(); atualizarRota(); });
}, { passive: true });
window.addEventListener('resize', atualizarRota);
atualizarRota();

// ---------------------------------------------------------------------------
document.querySelectorAll('[data-ano]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
