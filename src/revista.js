import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import './revista.css';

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
// Capa: monta depois que as fontes carregam (no máximo 0,7 s de espera).
// ---------------------------------------------------------------------------
const prontaFonte = document.fonts ? document.fonts.ready : Promise.resolve();
Promise.race([prontaFonte, new Promise((ok) => setTimeout(ok, 700))]).then(() => {
  requestAnimationFrame(() => raiz.classList.add('capa-pronta'));
});

// A capa fica presa no topo enquanto a matéria sobe. Se ela for mais alta que a
// tela, prende só quando o fim dela chega ao fim da tela.
const capa = document.querySelector('[data-capa]');
const materia = document.querySelector('[data-materia]');
const topo = document.querySelector('[data-topo]');

function medirCapa() {
  capa.style.setProperty('--capa-topo', `${Math.min(0, window.innerHeight - capa.offsetHeight)}px`);
}

function atualizarTopo() {
  topo.classList.toggle('na-materia', materia.getBoundingClientRect().top <= topo.offsetHeight);
}

let quadro = 0;
window.addEventListener('scroll', () => {
  if (quadro) return;
  quadro = requestAnimationFrame(() => { quadro = 0; atualizarTopo(); });
}, { passive: true });
window.addEventListener('resize', () => { medirCapa(); atualizarTopo(); });
medirCapa();
atualizarTopo();
if (document.fonts) document.fonts.ready.then(medirCapa);

// ---------------------------------------------------------------------------
// Galeria (celular): botões anterior/próximo andam um projeto por vez.
// ---------------------------------------------------------------------------
const galeria = document.querySelector('[data-galeria]');
const botaoAnterior = document.querySelector('[data-anterior]');
const botaoProximo = document.querySelector('[data-proximo]');
const passo = () => {
  const item = galeria.querySelector('.peca');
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
