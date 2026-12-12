/* Slate One & Slate Terminal — mechanical depth switch and zero-reflow line-by-line reveals. */
(() => {
  'use strict';
  const root = document.querySelector('.slate-one, .slate-terminal');
  if (!root) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function initSwitch(sw) {
    const tabs = [...sw.querySelectorAll('[role=tab]')];
    const panels = [...sw.querySelectorAll('[role=tabpanel]')];
    const win = sw.querySelector('.so-switch-window');
    const prev = sw.querySelector('[data-so-prev]');
    const next = sw.querySelector('[data-so-next]');
    if (!win || !tabs.length || tabs.length !== panels.length) return;

    let current = 0;
    let width = 0;
    let raf = 0;
    let activeStage = null;
    let queued = null;

    function settle() {
      queued = null;
      const st = activeStage;
      activeStage = null;
      st?.cancel();
      panels.forEach((p, i) => {
        p.hidden = i !== current;
        p.classList.remove('me-stage-outgoing', 'so-panel-outgoing');
        p.removeAttribute('aria-hidden');
        p.inert = false;
      });
      sw.classList.remove('me-stage-moving', 'is-moving');
    }

    function sync(i) {
      current = i;
      tabs.forEach((t, j) => {
        t.setAttribute('aria-selected', String(i === j));
        t.tabIndex = i === j ? 0 : -1;
        panels[j].hidden = i !== j;
      });
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i === tabs.length - 1;
    }

    function measureNow() {
      const w = win.getBoundingClientRect().width;
      if (!w) return;
      settle();
      width = w;
      win.style.minHeight = '';
      panels.forEach(p => {
        p.style.minHeight = '';
        p.querySelector('h3').style.minHeight = '';
        p.classList.add('so-measuring');
      });
      const hh = Math.ceil(Math.max(...panels.map(p => p.querySelector('h3').getBoundingClientRect().height)));
      panels.forEach(p => { p.querySelector('h3').style.minHeight = hh + 'px'; });
      const h = Math.ceil(Math.max(...panels.map(p => p.getBoundingClientRect().height)));
      panels.forEach(p => {
        p.classList.remove('so-measuring');
        p.style.minHeight = h + 'px';
      });
      win.style.minHeight = h + 'px';
    }

    function measure() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measureNow);
    }

    function select(i, focus = false) {
      if (i < 0 || i >= tabs.length) return;
      if (focus) tabs[i].focus({ preventScroll: true });

      if (activeStage && !reduced.matches) {
        queued = { i, focus };
        activeStage.accelerate(2.8);
        return;
      }
      if (i === current) return;

      const old = panels[current];
      const dir = i > current ? 1 : -1;
      sync(i);
      if (reduced.matches || !window.MarketsEyeMotion?.stage) return;

      old.hidden = false;
      old.classList.add('me-stage-outgoing');
      old.setAttribute('aria-hidden', 'true');
      old.inert = true;

      activeStage = window.MarketsEyeMotion.stage(
        sw,
        win,
        old,
        panels[i],
        dir,
        [
          { selector: '.so-media', type: 'crossfade', duration: 360, delay: 0 },
          { selector: '.so-fraction', type: 'slot', duration: 720, delay: 0, extraRatio: 0.16 },
          { selector: 'h3', type: 'lines', duration: 720, delay: 15, lineStep: 26 },
          { selector: '.so-depth-caption > p', type: 'lines', duration: 720, delay: 45, lineStep: 26 }
        ],
        () => {
          old.hidden = true;
          old.classList.remove('me-stage-outgoing');
          old.removeAttribute('aria-hidden');
          old.inert = false;
          activeStage = null;
          const q = queued;
          queued = null;
          if (q && q.i !== current) select(q.i, q.focus);
        }
      );
    }

    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', e => {
        let n;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = tabs.length - 1;
        else return;
        e.preventDefault();
        select(n, true);
      });
    });

    prev?.addEventListener('click', () => select(current - 1));
    next?.addEventListener('click', () => select(current + 1));

    let touch = null;
    win.addEventListener('touchstart', e => {
      touch = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    }, { passive: true });
    win.addEventListener('touchend', e => {
      if (!touch || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - touch.x;
      const dy = e.changedTouches[0].clientY - touch.y;
      touch = null;
      if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.8) select(current + (dx < 0 ? 1 : -1));
    }, { passive: true });

    sw.classList.add('is-ready');
    sync(0);
    measureNow();
    window.addEventListener('me:pre-reveal', measureNow);
    document.fonts?.ready.then(measure);

    if ('ResizeObserver' in window) {
      new ResizeObserver(() => {
        if (Math.abs(win.getBoundingClientRect().width - width) > 1) measure();
      }).observe(win);
    } else {
      addEventListener('resize', measure, { passive: true });
    }
    reduced.addEventListener?.('change', () => settle());
  }

  root.querySelectorAll('[data-so-switch]').forEach(initSwitch);

  if (window.MarketsEyeMotion) {
    const items = [];
    root.querySelectorAll('[data-so-lines], .so-hero-lead, .st-hero-lead, .st-deck').forEach(el => {
      if (el.closest('[data-so-switch], .so-hero-copy')) return;
      items.push({ el, kind: 'text', duration: 920 });
    });
    root.querySelectorAll('.so-three article').forEach(el => {
      items.push({ el, kind: 'row', stagger: true });
    });
    root.querySelectorAll('.so-media, .st-media').forEach(el => {
      if (el.closest('[data-so-switch]')) return;
      // The hero's own scene handles motion within its fixed, rounded window.
      if (el.matches('[data-media-id="so-hero"]')) return;
      items.push({ el, kind: 'media' });
    });
    window.MarketsEyeMotion.observe(items);
  }
})();
