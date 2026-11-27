/* Relationships — zero-reflow line-by-line headline/lead reveals, self-drawing rules, and media curtains. */
(() => {
  'use strict';
  const root = document.querySelector('.relationships');
  if (!root || !window.MarketsEyeMotion) return;

  const items = [];
  root.querySelectorAll('[data-rx-lines], .rx-lead, .rx-example-text').forEach(el => {
    items.push({ el, kind: 'text', duration: 920 });
  });
  root.querySelectorAll('.rx-disciplines li, .rx-opportunity-words span').forEach(el => {
    items.push({ el, kind: 'row', stagger: true });
  });
  root.querySelectorAll('[data-rx-reveal]').forEach(el => {
    items.push({ el, kind: 'block' });
  });
  root.querySelectorAll('[data-rx-media]').forEach(el => {
    items.push({ el, kind: 'media' });
  });
  window.MarketsEyeMotion.observe(items);
})();
