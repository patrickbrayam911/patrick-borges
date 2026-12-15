/*! Star Border: adaptado para JavaScript puro a partir do React Bits
 * (https://github.com/DavidHDev/react-bits, src/content/Animations/StarBorder).
 *
 * MIT + Commons Clause License Condition v1.0
 * Copyright (c) 2026 David Haz
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, and distribute the Software as part of an
 * application, website, or product, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * Commons Clause Restriction: you may use this Software, including for any
 * commercial purpose, so long as you do not sell, sublicense, or redistribute the
 * components themselves, whether alone, in a bundle, or as a ported version.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND. Texto completo:
 * LICENSES/react-bits.md.
 */

const BLEED = 48;
const LAP = 0.9;
const TAU = Math.PI * 2;
const WHITE = [255, 255, 255];

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const wrap = (v, total) => ((v % total) + total) % total;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2);
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const rgba = (c, a) => `rgba(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])}, ${clamp(a, 0, 1).toFixed(3)})`;
const hex = (h) => { const n = parseInt(h.slice(1, 7), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };

// O contorno de um retângulo arredondado, como uma sequência de trechos retos e arcos.
function outline(width, height, radius) {
  const r = Math.max(0, Math.min(radius, width / 2, height / 2));
  const arc = (Math.PI * r) / 2;
  const across = Math.max(0, width - 2 * r);
  const down = Math.max(0, height - 2 * r);
  const segments = [
    { length: across, x: r, y: 0, dx: 1, dy: 0, angle: null },
    { length: arc, x: width - r, y: r, dx: 0, dy: 0, angle: -Math.PI / 2 },
    { length: down, x: width, y: r, dx: 0, dy: 1, angle: null },
    { length: arc, x: width - r, y: height - r, dx: 0, dy: 0, angle: 0 },
    { length: across, x: width - r, y: height, dx: -1, dy: 0, angle: null },
    { length: arc, x: r, y: height - r, dx: 0, dy: 0, angle: Math.PI / 2 },
    { length: down, x: 0, y: height - r, dx: 0, dy: -1, angle: null },
    { length: arc, x: r, y: r, dx: 0, dy: 0, angle: Math.PI },
  ];
  return { r, segments, total: Math.max(1, segments.reduce((s, g) => s + g.length, 0)) };
}

function pointAt(shape, distance, p) {
  let s = wrap(distance, shape.total);
  for (const g of shape.segments) {
    if (g.length > 0 && s <= g.length) {
      if (g.angle === null) {
        p.x = g.x + g.dx * s; p.y = g.y + g.dy * s; p.nx = g.dy; p.ny = -g.dx;
      } else {
        const a = g.angle + s / shape.r;
        p.nx = Math.cos(a); p.ny = Math.sin(a);
        p.x = g.x + p.nx * shape.r; p.y = g.y + p.ny * shape.r;
      }
      return p;
    }
    s -= g.length;
  }
  return p;
}

function project(shape, px, py) {
  let best = Infinity; let found = 0; let offset = 0;
  shape.segments.forEach((g) => {
    if (g.length > 0) {
      let s; let x; let y;
      if (g.angle === null) {
        s = clamp((px - g.x) * g.dx + (py - g.y) * g.dy, 0, g.length);
        x = g.x + g.dx * s; y = g.y + g.dy * s;
      } else {
        let a = wrap(Math.atan2(py - g.y, px - g.x) - g.angle, TAU);
        if (a > Math.PI / 2) a = a > Math.PI * 1.25 ? 0 : Math.PI / 2;
        s = a * shape.r;
        x = g.x + Math.cos(g.angle + a) * shape.r; y = g.y + Math.sin(g.angle + a) * shape.r;
      }
      const d = (px - x) ** 2 + (py - y) ** 2;
      if (d < best) { best = d; found = offset + s; }
    }
    offset += g.length;
  });
  return found;
}

/**
 * Liga o efeito a um elemento (botão ou link). Opções iguais às do componente original:
 * color, trailColor, duration, thickness, radius, trailLength, stars, glow.
 */
export function starBorder(root, opcoes = {}) {
  const s = {
    head: hex(opcoes.color ?? '#ffffff'),
    tail: hex(opcoes.trailColor ?? opcoes.color ?? '#ffffff'),
    duration: Math.max(0.3, opcoes.duration ?? 4),
    thickness: Math.max(0.5, opcoes.thickness ?? 1),
    radius: Math.max(0, opcoes.radius ?? 12),
    trailLength: clamp(opcoes.trailLength ?? 0.3, 0, 1),
    stars: clamp(Math.round(opcoes.stars ?? 1), 1, 6),
    glow: clamp(opcoes.glow ?? 0.6, 0, 1),
  };

  const canvas = document.createElement('canvas');
  canvas.className = 'star-border__luz';
  canvas.setAttribute('aria-hidden', 'true');
  root.classList.add('star-border');
  root.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const point = { x: 0, y: 0, nx: 0, ny: -1 };
  const st = { width: 0, height: 0, dpr: 1, phase: 0, velocity: 0, motion: 0, lap: -1, time: 0, flash: 0, hovered: false, focused: false, visible: true };
  const pulses = [];
  let raf = 0;
  let last = performance.now();
  let resizePending = true;

  const applyMeasure = () => {
    st.width = root.offsetWidth;
    st.height = root.offsetHeight;
    st.dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round((st.width + BLEED * 2) * st.dpr));
    canvas.height = Math.max(1, Math.round((st.height + BLEED * 2) * st.dpr));
  };
  const shape = () => outline(Math.max(1, st.width - s.thickness), Math.max(1, st.height - s.thickness), s.radius - s.thickness / 2);
  const local = (e) => { const r = root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

  const stroke = (x1, y1, x2, y2, w, style) => {
    ctx.lineWidth = w; ctx.strokeStyle = style;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  };

  const drawTrail = (sh, head, length, sign, intensity, tip = true) => {
    if (length < 0.5 || intensity <= 0) return;
    const steps = clamp(Math.ceil(length / 2), 2, 90);
    pointAt(sh, head, point);
    let px = point.x; let py = point.y;
    for (let i = 1; i <= steps; i++) {
      pointAt(sh, head - sign * length * (i / steps), point);
      const u = 1 - (i - 0.5) / steps;
      const fade = u * u * intensity;
      const tone = mix(mix(s.tail, s.head, u), WHITE, u ** 6 * 0.65);
      ctx.lineCap = tip && i === 1 ? 'round' : 'butt';
      stroke(px, py, point.x, point.y, 2 + 6 * s.glow, rgba(tone, fade * 0.2 * s.glow));
      stroke(px, py, point.x, point.y, s.thickness, rgba(tone, fade));
      px = point.x; py = point.y;
    }
  };

  const drawHead = (x, y, intensity) => {
    if (intensity <= 0) return;
    const reach = 12 + 40 * s.glow;
    const strength = 0.4 * s.glow * intensity;
    const bloom = ctx.createRadialGradient(x, y, 0, x, y, reach);
    bloom.addColorStop(0, rgba(s.head, strength));
    bloom.addColorStop(0.2, rgba(s.head, strength * 0.4));
    bloom.addColorStop(0.5, rgba(s.head, strength * 0.1));
    bloom.addColorStop(1, rgba(s.head, 0));
    ctx.fillStyle = bloom;
    ctx.fillRect(x - reach, y - reach, reach * 2, reach * 2);
  };

  const draw = (sh) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (st.width < 2 || st.height < 2) return;
    const offset = (BLEED + s.thickness / 2) * st.dpr;
    ctx.setTransform(st.dpr, 0, 0, st.dpr, offset, offset);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'butt';

    const total = sh.total;
    const spacing = total / s.stars;
    const speed = Math.abs(st.motion);
    const sign = st.motion >= 0 ? 1 : -1;
    const length = Math.min(speed * s.trailLength * s.duration, spacing * 0.92, total * 0.6);
    const intensity = 1 + 0.6 * st.flash;

    if (st.flash > 0.015) {
      ctx.lineWidth = s.thickness + 2 * s.glow;
      ctx.strokeStyle = rgba(s.head, st.flash * 0.32);
      ctx.beginPath();
      ctx.roundRect(0, 0, Math.max(1, st.width - s.thickness), Math.max(1, st.height - s.thickness), Math.max(0, sh.r));
      ctx.stroke();
    }

    const still = clamp(1 - speed / Math.max(1, (total / s.duration) * 0.6), 0, 1);
    const rest = (10 + 14 * s.glow + s.thickness * 2) * still;
    for (let i = 0; i < s.stars; i++) {
      const head = st.phase + i * spacing;
      drawTrail(sh, head, length, sign, 1);
      if (still > 0.01) { drawTrail(sh, head, rest, 1, still, false); drawTrail(sh, head, rest, -1, still, false); }
    }

    pulses.forEach((p) => {
      const fade = (1 - p.age / 0.65) ** 2;
      const travel = (total / 2) * (1 - (1 - Math.min(1, p.age / 0.5)) ** 2);
      const tail = Math.min(travel, total * 0.16);
      [1, -1].forEach((way) => {
        const front = p.origin + way * travel;
        drawTrail(sh, front, tail, way, fade);
        pointAt(sh, front, point);
        drawHead(point.x, point.y, fade * 0.8);
      });
    });

    for (let i = 0; i < s.stars; i++) {
      pointAt(sh, st.phase + i * spacing, point);
      drawHead(point.x, point.y, Math.min(1.3, intensity));
    }
  };

  const frame = (now) => {
    raf = 0;
    if (resizePending) { resizePending = false; applyMeasure(); }
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    st.time += dt;
    const sh = shape();
    const total = sh.total;
    const cruise = reduce ? 0 : total / s.duration;
    st.flash *= Math.exp(-dt / 0.22);
    st.velocity += (cruise - st.velocity) * (1 - Math.exp(-dt / 0.45));
    let extra = 0;
    if (st.lap >= 0) {
      const before = ease(Math.min(1, st.lap / LAP));
      st.lap += dt;
      extra = (ease(Math.min(1, st.lap / LAP)) - before) * total;
      if (st.lap >= LAP) st.lap = -1;
    }
    st.motion = st.velocity + extra / dt;
    st.phase = wrap(st.phase + st.velocity * dt + extra, total);
    for (let i = pulses.length - 1; i >= 0; i--) { pulses[i].age += dt; if (pulses[i].age >= 0.65) pulses.splice(i, 1); }

    draw(sh);

    const moving = cruise !== 0 || st.lap >= 0 || st.flash > 0.01 || pulses.length > 0;
    if (st.visible && moving) raf = requestAnimationFrame(frame);
  };

  const wake = () => {
    if (raf || !st.visible) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const pulse = (origin) => {
    pulses.push({ origin, age: 0 });
    if (pulses.length > 4) pulses.shift();
    st.flash = 1;
    wake();
  };

  root.addEventListener('pointerenter', () => { st.hovered = true; if (st.lap < 0 && !reduce) st.lap = 0; wake(); });
  root.addEventListener('pointerleave', () => { st.hovered = false; });
  root.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const [x, y] = local(e);
    pulse(project(shape(), x - s.thickness / 2, y - s.thickness / 2));
  });
  root.addEventListener('click', (e) => { if (e.detail === 0) pulse(st.phase); });
  root.addEventListener('focus', () => {
    st.focused = root.matches(':focus-visible');
    if (st.focused && st.lap < 0 && !reduce) st.lap = 0;
    wake();
  });

  new ResizeObserver(() => { resizePending = true; wake(); }).observe(root);
  new IntersectionObserver((entradas) => {
    st.visible = entradas.some((e) => e.isIntersecting);
    if (st.visible) wake();
  }).observe(root);
  wake();
}
