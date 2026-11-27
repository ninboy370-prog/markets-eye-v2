/* Services — V1 mechanical line-by-line switchboard, self-drawing rules,
   and zero-reflow line-by-line reveals synchronized to arrival. */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.querySelector('.services');
  if (!root) return;

  function initSwitch(sw) {
    const tabs = [...sw.querySelectorAll('[role=tab]')];
    const panels = [...sw.querySelectorAll('[role=tabpanel]')];
    const win = sw.querySelector('.sv-switch-window');
    let current = 0;
    let activeStage = null;
    let queued = null;
    let raf = 0;

    sw.classList.add('is-ready');
    panels.forEach((p, i) => { p.hidden = i !== 0; });

    function clear() {
      queued = null;
      const st = activeStage;
      activeStage = null;
      st?.cancel();
      panels.forEach((p, j) => {
        p.hidden = j !== current;
        p.classList.remove('me-stage-outgoing', 'me-outgoing');
        p.inert = false;
        p.removeAttribute('aria-hidden');
      });
      sw.classList.remove('me-stage-moving');
    }

    function measureNow() {
      clear();
      win.style.minHeight = '';
      panels.forEach(p => {
        p.querySelector('h3').style.minHeight = '';
        p.classList.add('sv-switch-measuring');
      });
      const hh = Math.ceil(Math.max(...panels.map(p => p.querySelector('h3').getBoundingClientRect().height)));
      panels.forEach(p => { p.querySelector('h3').style.minHeight = hh + 'px'; });
      const height = Math.ceil(Math.max(...panels.map(p => p.getBoundingClientRect().height)));
      panels.forEach(p => { p.classList.remove('sv-switch-measuring'); });
      win.style.minHeight = height + 'px';
    }

    function measure() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measureNow);
    }

    function select(i, focus = false) {
      if (i < 0 || i >= tabs.length) return;
      if (focus) tabs[i].focus({ preventScroll: true });

      if (activeStage && !reduce.matches) {
        queued = { i, focus };
        activeStage.accelerate(2.8);
        return;
      }
      if (i === current) return;

      const old = panels[current];
      const dir = i > current ? 1 : -1;
      current = i;
      tabs.forEach((t, j) => {
        t.setAttribute('aria-selected', String(j === i));
        t.tabIndex = j === i ? 0 : -1;
        panels[j].hidden = j !== i;
      });
      if (reduce.matches || !window.MarketsEyeMotion?.stage) return;

      old.hidden = false;
      old.classList.add('me-stage-outgoing');
      old.inert = true;
      old.setAttribute('aria-hidden', 'true');

      activeStage = window.MarketsEyeMotion.stage(
        sw,
        win,
        old,
        panels[i],
        dir,
        [
          { selector: '.sv-media', type: 'media', duration: 820, delay: 0 },
          { selector: 'h3', type: 'lines', duration: 720, delay: 0, lineStep: 26 },
          { selector: 'p', type: 'lines', duration: 720, delay: 45, lineStep: 26 }
        ],
        () => {
          old.hidden = true;
          old.classList.remove('me-stage-outgoing');
          old.inert = false;
          old.removeAttribute('aria-hidden');
          activeStage = null;
          const q = queued;
          queued = null;
          if (q && q.i !== current) select(q.i, q.focus);
        }
      );
    }

    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', ev => {
        const n = ev.key === 'ArrowDown' || ev.key === 'ArrowRight' ? (i + 1) % tabs.length
          : ev.key === 'ArrowUp' || ev.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length
          : ev.key === 'Home' ? 0
          : ev.key === 'End' ? tabs.length - 1
          : null;
        if (n !== null) { ev.preventDefault(); select(n, true); }
      });
    });

    let x = 0, y = 0;
    win.addEventListener('touchstart', ev => {
      x = ev.touches[0].clientX;
      y = ev.touches[0].clientY;
    }, { passive: true });
    win.addEventListener('touchend', ev => {
      const dx = ev.changedTouches[0].clientX - x;
      const dy = ev.changedTouches[0].clientY - y;
      if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.8) select(current + (dx < 0 ? 1 : -1));
    }, { passive: true });

    measureNow();
    window.addEventListener('me:pre-reveal', measureNow);
    document.fonts?.ready.then(measure);

    let width = sw.clientWidth;
    new ResizeObserver(() => {
      if (Math.abs(sw.clientWidth - width) > 1) {
        width = sw.clientWidth;
        measure();
      }
    }).observe(sw);
    reduce.addEventListener?.('change', () => clear());
    sw.servicesSwitch = { select, get current() { return current; } };
  }

  root.querySelectorAll('[data-switch]').forEach(initSwitch);

  if (window.MarketsEyeMotion) {
    const items = [];
    root.querySelectorAll('h1, h2, .sv-lead, .sv-chapter-lead, .sv-prose-block > p').forEach(el => {
      if (el.closest('[data-switch]')) return;
      items.push({ el, kind: 'text', duration: 920 });
    });
    root.querySelectorAll('.sv-row').forEach(el => {
      if (el.closest('[data-switch]')) return;
      items.push({ el, kind: 'row', stagger: true });
    });
    root.querySelectorAll('.sv-choice, .sv-capabilities article, .sv-mandates article').forEach(el => {
      if (el.closest('[data-switch]')) return;
      items.push({ el, kind: 'block', stagger: true });
    });
    root.querySelectorAll('.sv-media').forEach(el => {
      if (el.closest('[data-switch]') || el.closest('.sv-choice')) return;
      items.push({ el, kind: 'media' });
    });
    window.MarketsEyeMotion.observe(items);
  }
})();
