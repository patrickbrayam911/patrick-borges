/*! Surgir: adaptado para JavaScript puro (sem GSAP) a partir do Animated Content do React Bits
 * (https://github.com/DavidHDev/react-bits, src/content/Animations/AnimatedContent).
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

/**
 * Cada elemento com [data-surgir] sobe e aparece quando entra na tela, uma vez só
 * (padrão do componente: vertical, opacidade de 0 a 1, "power3.out", 0,8 s).
 * Irmãos marcados no mesmo grupo entram em sequência (stagger de 0,12 s).
 * Sem JavaScript ou com movimento reduzido, tudo já aparece no lugar.
 */
export function surgir(raiz = document) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const alvos = raiz.querySelectorAll('[data-surgir]');
  alvos.forEach((el) => {
    const irmaos = el.parentElement ? [...el.parentElement.children].filter((c) => c.hasAttribute('data-surgir')) : [el];
    el.style.setProperty('--surgir-atraso', `${irmaos.indexOf(el) * 0.12}s`);
    el.classList.add('surgir');
  });

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('surgiu');
      observador.unobserve(e.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
  alvos.forEach((el) => observador.observe(el));
}
