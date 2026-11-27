/* Standards — zero-reflow line-by-line reveals and gentle media entrances synchronized to arrival. */
(() => {
  'use strict';
  const root = document.querySelector('.standards');
  if (!root || !window.MarketsEyeMotion) return;

  const items = [];
  root.querySelectorAll('[data-std-reveal]').forEach(el => {
    const isCharter = el.classList.contains('std-charter-cell');
    items.push({
      el,
      kind: isCharter ? 'block' : 'text',
      duration: 920,
      stagger: isCharter
    });
  });
  root.querySelectorAll('.std-media').forEach(el => {
    items.push({ el, kind: 'media' });
  });
  window.MarketsEyeMotion.observe(items);
})();
