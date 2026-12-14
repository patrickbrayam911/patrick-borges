import '@fontsource-variable/archivo/wdth.css';
import './estudio.css';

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
// Chegada: a sala acende quando a foto da mesa e a fonte carregam
// (no máximo 1,2 s de espera, para nunca deixar a página no escuro).
// ---------------------------------------------------------------------------
const fotoCapa = document.querySelector('.cena-capa img');
const fotoPronta = fotoCapa.complete
  ? Promise.resolve()
  : new Promise((ok) => { fotoCapa.addEventListener('load', ok, { once: true }); fotoCapa.addEventListener('error', ok, { once: true }); });
const fontePronta = document.fonts ? document.fonts.ready : Promise.resolve();
Promise.race([Promise.all([fotoPronta, fontePronta]), new Promise((ok) => setTimeout(ok, 1200))]).then(() => {
  requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.add('acesa')));
});

// ---------------------------------------------------------------------------
// Topo: ganha fundo quando a primeira cena sai de baixo dele.
// ---------------------------------------------------------------------------
const topo = document.querySelector('[data-topo]');
let quadro = 0;
function atualizarTopo() {
  topo.classList.toggle('rolado', window.scrollY > window.innerHeight * 0.6);
}
window.addEventListener('scroll', () => {
  if (quadro) return;
  quadro = requestAnimationFrame(() => { quadro = 0; atualizarTopo(); });
}, { passive: true });
atualizarTopo();

// ---------------------------------------------------------------------------
// Projetos (celular): botões anterior/próximo andam um projeto por vez.
// ---------------------------------------------------------------------------
const galeria = document.querySelector('[data-galeria]');
const botaoAnterior = document.querySelector('[data-anterior]');
const botaoProximo = document.querySelector('[data-proximo]');
const passo = () => {
  const item = galeria.querySelector('.projeto');
  return item.getBoundingClientRect().width + (parseFloat(getComputedStyle(galeria).columnGap) || 20);
};
botaoAnterior.addEventListener('click', () => galeria.scrollBy({ left: -passo(), behavior: 'smooth' }));
botaoProximo.addEventListener('click', () => galeria.scrollBy({ left: passo(), behavior: 'smooth' }));
function atualizarControles() {
  botaoAnterior.disabled = galeria.scrollLeft <= 2;
  botaoProximo.disabled = galeria.scrollLeft >= galeria.scrollWidth - galeria.clientWidth - 2;
}
galeria.addEventListener('scroll', atualizarControles, { passive: true });
window.addEventListener('resize', atualizarControles);
atualizarControles();

// ---------------------------------------------------------------------------
document.querySelectorAll('[data-ano]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
