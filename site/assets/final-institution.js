/* Home, About, Careers — zero-reflow line-by-line reveals, directory triggers, and About TOC. */
(() => {
  'use strict';
  const root = document.querySelector('main');
  if (!root) return;

  if (window.MarketsEyeMotion) {
    const items = [];
    root.querySelectorAll('[data-fin-reveal], .fin-essay h2, .fin-pull').forEach(el => {
      const isText = el.matches('h1, h2, .fin-latin, .fin-motto, .fin-lead, .fin-hero-offset, .fin-pull');
      items.push({ el, kind: isText ? 'text' : 'block', duration: 920 });
    });
    root.querySelectorAll('.fin-discipline, .fin-capabilities > div').forEach(el => {
      items.push({ el, kind: 'row', stagger: true });
    });
    root.querySelectorAll('.fin-media').forEach(el => {
      items.push({ el, kind: 'media' });
    });
    window.MarketsEyeMotion.observe(items);
  }

  const groupMap = {
    'Engagements': 'engagements',
    'Services': 'services',
    'Technology & Infrastructure': 'technology',
    'Relationships': 'relationships'
  };

  document.addEventListener('click', e => {
    const a = e.target.closest?.('[data-open-group]');
    if (!a || !root.contains(a)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const label = a.dataset.openGroup;
    const desktop = matchMedia('(min-width: 1120px)').matches;
    if (desktop) {
      const b = [...document.querySelectorAll('.me-nav .me-trigger')].find(x => x.textContent === label);
      if (b) { e.preventDefault(); b.click(); }
    } else {
      const b = document.querySelector('.me-hamburger');
      if (b) {
        e.preventDefault();
        b.click();
        document.querySelector(`.me-mobile [data-group="${groupMap[label]}"]`)?.click();
      }
    }
  }, true);

  const toc = document.querySelector('.fin-toc');
  if (toc) {
    const details = toc.querySelector('details');
    const links = [...toc.querySelectorAll('a')];
    const chapters = [...document.querySelectorAll('.fin-essay-chapter')];
    const mobile = matchMedia('(max-width: 700px)');
    function mode() { details.open = !mobile.matches; }
    mode();
    mobile.addEventListener('change', mode);
    function select() {
      const n = chapters.findLastIndex(c => c.getBoundingClientRect().top <= innerHeight * 0.35);
      links.forEach((l, i) => {
        if (i === Math.max(0, n)) l.setAttribute('aria-current', 'location');
        else l.removeAttribute('aria-current');
      });
    }
    let queued = false;
    addEventListener('scroll', () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(() => { queued = false; select(); });
      }
    }, { passive: true });
    links.forEach(l => l.addEventListener('click', () => {
      if (mobile.matches) details.open = false;
      window.MarketsEyeScroll?.stop();
    }));
    select();
  }
})();
