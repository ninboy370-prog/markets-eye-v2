/* Engagements — V1/V23 mechanical Swiss tab stages, card rails, choreographed
   card parts, self-drawing rules, and zero-reflow line-by-line reveals. */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pad = n => String(n).padStart(2, '0');

  for (const root of document.querySelectorAll('[data-tabs]')) {
    const rail = root.querySelector('.tabrail');
    const tabs = [...rail.querySelectorAll('[role=tab]')];
    const underline = rail.querySelector('.underline');
    const windowEl = root.querySelector('.panels');
    const panels = [...windowEl.querySelectorAll('.panel')];
    let current = 0;
    let activeStage = null;
    let queued = null;
    let refreshQueued = false;

    const edges = document.createElement('div');
    edges.className = 'stage-edges';
    edges.innerHTML = '<button type="button" aria-label="Previous capability">‹</button><button type="button" aria-label="Next capability">›</button>';
    root.append(edges);
    const [prev, next] = edges.children;

    function syncRailFades() {
      const maxScroll = rail.scrollWidth - rail.clientWidth;
      rail.classList.toggle('has-overflow', maxScroll > 4);
      rail.classList.toggle('at-start', rail.scrollLeft <= 4);
      rail.classList.toggle('at-end', rail.scrollLeft >= maxScroll - 4);
    }

    function position() {
      const t = tabs[current];
      underline.style.width = t.offsetWidth + 'px';
      underline.style.transform = `translateX(${t.offsetLeft}px)`;
      prev.disabled = current === 0;
      next.disabled = current === tabs.length - 1;
      syncRailFades();
    }

    function clean() {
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
      root.classList.remove('me-stage-moving');
    }

    function measure() {
      clean();
      windowEl.style.minHeight = '';
      panels.forEach(p => { p.style.minHeight = ''; p.classList.add('measure-panel'); });
      const h = Math.ceil(Math.max(...panels.map(p => p.getBoundingClientRect().height)));
      panels.forEach(p => { p.classList.remove('measure-panel'); p.style.minHeight = h + 'px'; });
      windowEl.style.minHeight = h + 'px';
      position();
    }

    function refresh() {
      if (refreshQueued) return;
      refreshQueued = true;
      requestAnimationFrame(() => { refreshQueued = false; measure(); });
    }

    function select(i, focus = false) {
      if (i < 0 || i >= tabs.length) return;
      if (focus) tabs[i].focus({ preventScroll: true });

      // Fluid rapid-click velocity scaling + queued target chaining (V1 signature)
      if (activeStage && !reduced.matches) {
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
      position();

      const t = tabs[i];
      if (t.offsetLeft < rail.scrollLeft + 16 || t.offsetLeft + t.offsetWidth > rail.scrollLeft + rail.clientWidth - 16) {
        const targetLeft = Math.max(0, t.offsetLeft - Math.round((rail.clientWidth - t.offsetWidth) * 0.35));
        rail.scrollTo({ left: targetLeft, behavior: reduced.matches ? 'instant' : 'smooth' });
      }
      if (reduced.matches || !window.MarketsEyeMotion?.stage) return;

      old.hidden = false;
      old.classList.add('me-stage-outgoing');
      old.inert = true;
      old.setAttribute('aria-hidden', 'true');

      activeStage = window.MarketsEyeMotion.stage(
        root,
        windowEl,
        old,
        panels[i],
        dir,
        [
          { selector: '.fraction', type: 'slot', duration: 720, delay: 0, extraRatio: 0.16 },
          { selector: '.number', type: 'slot', duration: 720, delay: 0, extraRatio: 0.10 },
          { selector: '.panel-copy h3', type: 'chars', duration: 380, delay: 0 },
          { selector: '.panel-copy p', type: 'lines', duration: 720, delay: 0, lineStep: 26 },
          { selector: '.panel-media', type: 'media', duration: 820, delay: 0 }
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
        const n = ev.key === 'ArrowRight' ? (i + 1) % tabs.length
          : ev.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length
          : ev.key === 'Home' ? 0
          : ev.key === 'End' ? tabs.length - 1
          : null;
        if (n !== null) { ev.preventDefault(); select(n, true); }
      });
    });

    prev.addEventListener('click', () => select(current - 1));
    next.addEventListener('click', () => select(current + 1));
    rail.addEventListener('scroll', syncRailFades, { passive: true });

    let x = 0, y = 0, started = false;
    windowEl.addEventListener('touchstart', e => {
      if (e.touches.length !== 1) return;
      started = true;
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
    }, { passive: true });
    windowEl.addEventListener('touchend', e => {
      if (!started || !e.changedTouches[0]) return;
      started = false;
      const dx = e.changedTouches[0].clientX - x;
      const dy = e.changedTouches[0].clientY - y;
      if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.8) select(current + (dx < 0 ? 1 : -1));
    }, { passive: true });

    panels.forEach((p, j) => { p.hidden = j !== 0; });
    root.classList.add('is-ready');
    underline.style.transition = 'none';
    measure();
    requestAnimationFrame(() => requestAnimationFrame(() => { underline.style.transition = ''; }));

    // Lock final font-loaded dimensions behind the arrival veil before reveal (0 layout jump)
    window.addEventListener('me:pre-reveal', measure);
    document.fonts?.ready.then(refresh);

    let width = root.clientWidth;
    new ResizeObserver(() => {
      if (root.clientWidth !== width) {
        width = root.clientWidth;
        refresh();
      }
    }).observe(root);
    reduced.addEventListener?.('change', () => clean());
    root.stageTabs = { select, refresh, get current() { return current; } };
  }

  for (const rail of document.querySelectorAll('[data-card-rail]')) {
    const c = rail.nextElementSibling;
    const items = [...rail.children];
    const prev = c.querySelector('[data-rail-prev]');
    const next = c.querySelector('[data-rail-next]');
    const count = c.querySelector('[data-rail-count]');
    let i = 0;
    const pos = n => Math.min(items[n].offsetLeft - items[0].offsetLeft, rail.scrollWidth - rail.clientWidth);
    function sync() {
      i = items.reduce((b, _, n) => Math.abs(rail.scrollLeft - pos(n)) < Math.abs(rail.scrollLeft - pos(b)) ? n : b, 0);
      count.textContent = `${pad(i + 1)} / ${pad(items.length)}`;
      prev.disabled = i === 0;
      next.disabled = i === items.length - 1;
    }
    function move(n) {
      const target = Math.max(0, Math.min(items.length - 1, n));
      rail.scrollTo({ left: pos(target), behavior: reduced.matches ? 'instant' : 'smooth' });
    }
    prev.addEventListener('click', () => move(i - 1));
    next.addEventListener('click', () => move(i + 1));
    rail.addEventListener('scroll', sync, { passive: true });
    sync();
  }

  if (window.MarketsEyeMotion) {
    const items = [];
    // True line-by-line Swiss reveals for all display headings, declarations & editorial leads
    document.querySelectorAll('.hero h1, .hero-intro p, .section-head h2, .section-head .lead p, .declaration, .closing h3').forEach(el => {
      items.push({ el, kind: 'text', duration: 920 });
    });
    // Choreographed V1 technical card parts (index -> media -> h3 -> p)
    document.querySelectorAll('.technical .tile').forEach(el => {
      items.push({ el, kind: 'card', stagger: true });
    });
    document.querySelectorAll('.editorial .tile').forEach(el => {
      items.push({ el, kind: 'block', stagger: true });
    });
    // Self-drawing hairline rules on Outcomes & Scope rows
    document.querySelectorAll('.rows article').forEach(el => {
      items.push({ el, kind: 'row', stagger: true });
    });
    document.querySelectorAll('.split > div > .copy, .audience-names, .audience-context, .closing .enquire, .closing .enquire-related').forEach(el => {
      items.push({ el, kind: 'block' });
    });
    document.querySelectorAll('.section .media:not(.panel-media):not(.tile .media)').forEach(el => {
      items.push({ el, kind: 'media' });
    });
    window.MarketsEyeMotion.observe(items);
  }
})();
