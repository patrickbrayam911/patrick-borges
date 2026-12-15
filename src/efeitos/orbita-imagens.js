/*!
 * Orbit Images: adaptado para JavaScript puro a partir do React Bits
 * (https://github.com/DavidHDev/react-bits). Componente criado por Dominik Koch
 * (https://x.com/dominikkoch). MIT + Commons Clause; ver LICENSES/react-bits.md.
 *
 * Mudanças nesta versão: só a forma de elipse, itens retangulares (proporção
 * de tela), opções que mudam conforme a largura da tela e um retorno
 * trazerParaFrente(i) para outros elementos da página guiarem a órbita.
 */

const SAMPLES = 720;
const FRONT_GROW = 0.3;
const BACK_SHRINK = 0.45;
const BACK_DIM = 0.55;
const INTRO_SPREAD = 1.3;
const INTRO_FADE = 0.45;
const DRAG_THRESHOLD = 5;
const SVG = 'http://www.w3.org/2000/svg';

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const wrapSigned = (v) => v - Math.round(v);
const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);

function caminhoElipse(cx, cy, rx, ry) {
  return `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy}`;
}

const PADRAO = {
  baseWidth: 1400,
  radiusX: 700,
  radiusY: 170,
  rotation: -8,
  duration: 40,
  itemSize: 64,
  itemAspect: 1, // altura / largura
  direction: 'normal',
  depth: 0.5,
  hoverScale: 1.08,
  hoverSpeed: 0.3,
  draggable: true,
  clickToFront: true,
  intro: true,
  pathWidth: 2,
  pathDash: 0,
  paused: false,
};

/**
 * @param {HTMLElement} root  contêiner com [data-orbit-item] e, opcional, [data-orbit-center]
 * @param {() => object} opcoes  devolve as opções para a largura atual da tela
 * @param {{ aoEscolher?: (i: number) => void }} ganchos
 */
export function orbitaImagens(root, opcoes, ganchos = {}) {
  const cfg = { ...PADRAO, ...opcoes() };
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Os dois traçados: um atrás de tudo e um recortado na metade da frente,
  // que passa por cima do conteúdo do centro.
  const criarSvg = (z) => {
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('class', 'orbita-trilha');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('data-orbit-svg', '');
    svg.style.zIndex = String(z);
    return svg;
  };
  const tracado = () => {
    const p = document.createElementNS(SVG, 'path');
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke-linecap', 'round');
    p.setAttribute('data-orbit-stroke', '');
    return p;
  };
  const atras = criarSvg(0);
  const caminho = tracado();
  caminho.setAttribute('data-orbit-path', '');
  atras.append(caminho);
  const frente = criarSvg(105);
  const clipId = `orbita-clip-${Math.random().toString(36).slice(2, 8)}`;
  const defs = document.createElementNS(SVG, 'defs');
  const clipPath = document.createElementNS(SVG, 'clipPath');
  clipPath.setAttribute('id', clipId);
  clipPath.setAttribute('clipPathUnits', 'userSpaceOnUse');
  const clipRect = document.createElementNS(SVG, 'rect');
  clipPath.append(clipRect);
  defs.append(clipPath);
  const grupo = document.createElementNS(SVG, 'g');
  grupo.setAttribute('clip-path', `url(#${clipId})`);
  const caminhoFrente = tracado();
  grupo.append(caminhoFrente);
  frente.append(defs, grupo);
  root.prepend(atras);
  root.append(frente);

  const st = {
    lut: null, length: 0, front: 0, yMid: 0, yHalf: 1, bbox: [0, 0, 1, 1],
    width: 0, height: 0, scale: 0, w: 0, h: 0,
    items: [], strokes: [caminho, caminhoFrente],
    lap: 0, manual: 0, glide: 0, speed: 1, drag: null, seek: null,
    hovered: false, hoverIndex: -1, suppressUntil: 0,
    introStart: -1, introDone: !cfg.intro, visible: false,
    reduced: query.matches, raf: 0, last: 0,
  };
  st.speed = st.reduced || cfg.paused ? 0 : 1;
  st.items = [...root.querySelectorAll('[data-orbit-item]')].map((el) => ({ el, t: '', o: '', z: '' }));
  if (cfg.intro) root.setAttribute('data-intro', '');

  const desenhar = () => {
    const centro = cfg.baseWidth / 2;
    const d = caminhoElipse(centro, centro, cfg.radiusX, cfg.radiusY);
    for (const p of st.strokes) {
      p.setAttribute('d', d);
      p.setAttribute('transform', `rotate(${cfg.rotation} ${centro} ${centro})`);
    }
  };

  const build = () => {
    let length = 0;
    try { length = caminho.getTotalLength(); } catch { length = 0; }
    if (!length || !isFinite(length)) { st.lut = null; return; }
    const lut = new Float32Array(SAMPLES * 2);
    const a = (cfg.rotation * Math.PI) / 180;
    const cos = Math.cos(a), sin = Math.sin(a);
    const o = cfg.baseWidth / 2;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, front = 0;
    for (let i = 0; i < SAMPLES; i++) {
      const pt = caminho.getPointAtLength((i / SAMPLES) * length);
      const dx = pt.x - o, dy = pt.y - o;
      const x = o + dx * cos - dy * sin;
      const y = o + dx * sin + dy * cos;
      lut[i * 2] = x; lut[i * 2 + 1] = y;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      if (y > lut[front * 2 + 1] + 1e-6) front = i;
    }
    st.lut = lut; st.length = length; st.front = front / SAMPLES;
    st.yMid = (y0 + y1) / 2; st.yHalf = Math.max(1e-3, (y1 - y0) / 2);
    const cresce = (1 + clamp(cfg.depth, 0, 1) * FRONT_GROW) * Math.max(1, cfg.hoverScale);
    const mx = (cfg.itemSize / 2) * cresce + 2;
    const my = ((cfg.itemSize * cfg.itemAspect) / 2) * cresce + 2;
    st.bbox = [x0 - mx, y0 - my, x1 + mx, y1 + my];
    root.style.aspectRatio = String((x1 - x0 + mx * 2) / (y1 - y0 + my * 2));
  };

  const applyDash = (reveal) => {
    const dash = cfg.pathDash > 0 && st.scale ? cfg.pathDash / st.scale : 0;
    for (const s of st.strokes) {
      if (reveal < 1 && !dash) {
        s.style.strokeDasharray = `${st.length} ${st.length}`;
        s.style.strokeDashoffset = String(st.length * (1 - reveal));
        s.style.opacity = '';
      } else {
        s.style.strokeDasharray = dash ? `${dash} ${dash * 1.6}` : '';
        s.style.strokeDashoffset = '';
        s.style.opacity = reveal < 1 ? String(reveal) : '';
      }
    }
  };

  const layout = () => {
    st.width = root.clientWidth; st.height = root.clientHeight;
    if (!st.lut) return;
    const [bx0, by0, bx1, by1] = st.bbox;
    const scale = Math.min(st.width / (bx1 - bx0), st.height / (by1 - by0));
    st.scale = scale > 0 && isFinite(scale) ? scale : 0;
    st.w = cfg.itemSize * st.scale;
    st.h = cfg.itemSize * cfg.itemAspect * st.scale;
    for (const it of st.items) { it.el.style.width = `${st.w}px`; it.el.style.height = `${st.h}px`; }
    if (!st.scale) return;
    const vw = st.width / st.scale, vh = st.height / st.scale;
    const cx = (bx0 + bx1) / 2, cy = (by0 + by1) / 2;
    for (const svg of [atras, frente]) svg.setAttribute('viewBox', `${cx - vw / 2} ${cy - vh / 2} ${vw} ${vh}`);
    clipRect.setAttribute('x', String(cx - vw));
    clipRect.setAttribute('y', String(st.yMid));
    clipRect.setAttribute('width', String(vw * 2));
    clipRect.setAttribute('height', String(vh * 2));
    for (const s of st.strokes) s.style.strokeWidth = String(cfg.pathWidth / st.scale);
    applyDash(1);
  };

  const sample = (u) => {
    const f = (((u % 1) + 1) % 1) * SAMPLES;
    const i0 = Math.floor(f) % SAMPLES, i1 = (i0 + 1) % SAMPLES, t = f - Math.floor(f);
    const l = st.lut;
    return [l[i0 * 2] + (l[i1 * 2] - l[i0 * 2]) * t, l[i0 * 2 + 1] + (l[i1 * 2 + 1] - l[i0 * 2 + 1]) * t];
  };

  const progress = () => st.lap * (cfg.direction === 'reverse' ? -1 : 1) + st.manual;
  const offsetOf = (i, n) => i / Math.max(1, n);

  const write = (it, key, prop, value) => {
    if (it[key] !== value) { it[key] = value; it.el.style[prop] = value; }
  };

  const render = (now) => {
    if (!st.lut || !st.scale) return;
    const p = progress();
    const n = st.items.length;
    const depth = clamp(cfg.depth, 0, 1);
    const [bx0, by0, bx1, by1] = st.bbox;
    const cx = (bx0 + bx1) / 2, cy = (by0 + by1) / 2;
    const intro = st.introStart >= 0;
    const elapsed = intro ? (now - st.introStart) / 1000 : 0;
    const spread = intro ? easeOutQuint(clamp(elapsed / INTRO_SPREAD, 0, 1)) : 1;
    const appear = intro ? clamp(elapsed / INTRO_FADE, 0, 1) : 1;
    for (let i = 0; i < n; i++) {
      const it = st.items[i];
      let u = p + offsetOf(i, n);
      if (intro) u = st.front + wrapSigned(u - st.front) * spread;
      const [x, y] = sample(u);
      const d = clamp((y - st.yMid) / st.yHalf, -1, 1);
      const w = (d + 1) / 2;
      let scale = 1 + depth * (FRONT_GROW * w - BACK_SHRINK * (1 - w));
      let opacity = 1 - depth * BACK_DIM * (1 - w);
      if (intro) { scale *= 0.7 + 0.3 * appear; opacity *= appear * appear * (3 - 2 * appear); }
      const sx = (x - cx) * st.scale + st.width / 2 - st.w / 2;
      const sy = (y - cy) * st.scale + st.height / 2 - st.h / 2;
      let z = depth > 0 ? (d <= 0 ? 10 + Math.round((d + 1) * 80) : 110 + Math.round(d * 80)) : 1;
      if (i === st.hoverIndex) z += 200;
      write(it, 't', 'transform', `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0px) scale(${scale.toFixed(4)})`);
      write(it, 'o', 'opacity', opacity > 0.999 ? '' : opacity.toFixed(3));
      write(it, 'z', 'zIndex', String(z));
    }
    if (intro) applyDash(easeOutQuint(clamp(elapsed / INTRO_SPREAD, 0, 1)));
  };

  const frame = (now) => {
    st.raf = 0;
    const dt = st.last ? clamp((now - st.last) / 1000, 0, 0.1) : 0;
    st.last = now;
    let busy = false;
    if (st.lut && st.scale && st.introStart === -1 && !st.introDone && st.visible) {
      if (cfg.intro && !st.reduced) st.introStart = now; else st.introDone = true;
      root.removeAttribute('data-intro');
    }
    if (st.introStart >= 0) {
      if ((now - st.introStart) / 1000 >= INTRO_SPREAD) { st.introStart = -2; st.introDone = true; applyDash(1); }
      else busy = true;
    }
    const want = cfg.paused || st.reduced ? 0 : st.hovered ? clamp(cfg.hoverSpeed, 0, 1) : 1;
    if (st.speed !== want) {
      st.speed += (want - st.speed) * (1 - Math.exp(-dt / 0.35));
      if (Math.abs(st.speed - want) < 0.002) st.speed = want;
      busy = true;
    }
    if (st.speed > 0 && cfg.duration > 0) { st.lap += (dt * st.speed) / cfg.duration; busy = true; }
    if (st.drag?.active) busy = true;
    else if (st.seek) {
      st.seek.t = Math.min(1, st.seek.t + dt / st.seek.dur);
      const e = st.seek.t < 0.5 ? 4 * st.seek.t ** 3 : 1 - Math.pow(-2 * st.seek.t + 2, 3) / 2;
      st.manual = st.seek.from + st.seek.delta * e;
      if (st.seek.t >= 1) st.seek = null;
      busy = true;
    } else if (st.glide) {
      st.manual += st.glide * dt;
      st.glide *= Math.exp(-dt / 0.7);
      if (Math.abs(st.glide) < 0.0004) st.glide = 0;
      busy = true;
    }
    render(now);
    const whole = Math.floor(st.lap);
    if (whole) st.lap -= whole;
    if (!st.drag && !st.seek) st.manual -= Math.floor(st.manual);
    if (busy && st.visible) st.raf = requestAnimationFrame(frame);
  };

  const wake = () => {
    if (st.raf || !st.visible) return;
    st.last = 0;
    st.raf = requestAnimationFrame(frame);
  };

  const local = (e) => {
    const r = root.getBoundingClientRect();
    const k = root.offsetWidth ? r.width / root.offsetWidth || 1 : 1;
    return [(e.clientX - r.left) / k, (e.clientY - r.top) / k];
  };

  const dragRate = () => {
    if (!st.lut || !st.scale) return 0;
    const a = sample(st.front - 3 / SAMPLES), b = sample(st.front + 3 / SAMPLES);
    const along = ((b[0] - a[0]) / (6 / SAMPLES)) * st.scale;
    const floor = st.length * st.scale * 0.35;
    return Math.abs(along) < floor ? Math.sign(along || 1) * floor : along;
  };

  const itemIndex = (target) => {
    const el = target instanceof Element ? target.closest('[data-orbit-item]') : null;
    return el && root.contains(el) ? st.items.findIndex((it) => it.el === el) : -1;
  };

  const trazerParaFrente = (index) => {
    if (!st.lut || index < 0) return;
    const u = progress() + offsetOf(index, st.items.length);
    const delta = wrapSigned(st.front - u);
    st.glide = 0;
    st.seek = { from: st.manual, delta, t: 0, dur: 0.45 + Math.abs(delta) * 1.4 };
    wake();
  };

  // Qual item está mais perto da frente agora.
  const naFrente = () => {
    const p = progress();
    let melhor = 0, menor = Infinity;
    st.items.forEach((_, i) => {
      const dist = Math.abs(wrapSigned(p + offsetOf(i, st.items.length) - st.front));
      if (dist < menor) { menor = dist; melhor = i; }
    });
    return melhor;
  };

  root.addEventListener('pointerenter', () => { st.hovered = true; wake(); });
  root.addEventListener('pointerleave', () => { st.hovered = false; st.hoverIndex = -1; wake(); });
  root.addEventListener('pointerover', (e) => {
    const i = itemIndex(e.target);
    if (i !== st.hoverIndex) { st.hoverIndex = i; if (st.lut) render(performance.now()); }
  });
  root.addEventListener('pointerdown', (e) => {
    if (!cfg.draggable || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (e.target instanceof Element && e.target.closest('[data-orbit-center]')) return;
    const [x, y] = local(e);
    st.drag = { id: e.pointerId, x, y, active: false, samples: [], rate: dragRate(), anchor: 0, manual: 0 };
  });
  root.addEventListener('pointermove', (e) => {
    const d = st.drag;
    if (!d || e.pointerId !== d.id) return;
    const [x, y] = local(e);
    const along = x - d.x;
    if (!d.active) {
      if (Math.abs(along) < DRAG_THRESHOLD) return;
      if (Math.abs(y - d.y) > Math.abs(along)) { st.drag = null; return; }
      d.active = true; d.anchor = along; d.manual = st.manual; st.seek = null; st.glide = 0;
      try { root.setPointerCapture(e.pointerId); } catch {}
      root.setAttribute('data-dragging', '');
    }
    if (d.rate) st.manual = d.manual + (along - d.anchor) / d.rate;
    const now = performance.now();
    d.samples.push([now, along]);
    while (d.samples.length > 2 && now - d.samples[0][0] > 100) d.samples.shift();
    wake();
  });
  const endDrag = (e, cancelled) => {
    const d = st.drag;
    if (!d || e.pointerId !== d.id) return;
    st.drag = null;
    if (!d.active) return;
    root.removeAttribute('data-dragging');
    try { root.releasePointerCapture(e.pointerId); } catch {}
    const now = performance.now();
    st.suppressUntil = now + 400;
    const s = d.samples;
    if (!cancelled && s.length > 1 && d.rate) {
      const [t0, a0] = s[0], [t1, a1] = s[s.length - 1];
      if (t1 > t0 && now - t1 < 80) st.glide = clamp((((a1 - a0) / (t1 - t0)) * 1000) / d.rate, -3, 3);
    }
    // Ao soltar, avisa qual imagem ficou na frente.
    setTimeout(() => ganchos.aoEscolher?.(naFrente()), 900);
    wake();
  };
  root.addEventListener('pointerup', (e) => endDrag(e, false));
  root.addEventListener('pointercancel', (e) => endDrag(e, true));
  root.addEventListener('lostpointercapture', (e) => endDrag(e, true));
  root.addEventListener('click', (e) => {
    if (performance.now() < st.suppressUntil) { e.preventDefault(); e.stopPropagation(); st.suppressUntil = 0; return; }
    const i = itemIndex(e.target);
    if (i < 0) return;
    if (cfg.clickToFront) trazerParaFrente(i);
    ganchos.aoEscolher?.(i);
  });
  query.addEventListener?.('change', () => { st.reduced = query.matches; wake(); });

  const refresh = () => { desenhar(); build(); layout(); render(performance.now()); wake(); };

  new ResizeObserver(() => { layout(); render(performance.now()); wake(); }).observe(root);
  new IntersectionObserver((entries) => {
    st.visible = entries[entries.length - 1].isIntersecting;
    if (st.visible) wake();
  }, { threshold: 0.05 }).observe(root);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });

  let ultimaLargura = window.innerWidth;
  window.addEventListener('resize', () => {
    if (window.innerWidth === ultimaLargura) { wake(); return; }
    ultimaLargura = window.innerWidth;
    Object.assign(cfg, opcoes());
    refresh();
  });

  refresh();
  return { trazerParaFrente, naFrente };
}
