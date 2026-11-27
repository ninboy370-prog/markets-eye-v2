/* Markets Eye — Zero-reflow, ClearType-crisp Swiss typography engine & mechanical stage controller.
   - Exact Range + getClientRects() line measurement (handles hyphenated words like non-negotiables,
     slashes, dashes, and arbitrary mid-word wraps identically to browser layout)
   - Isolated contain:strict mask geometry animating `top` (keeps native Windows ClearType LCD
     subpixel sharpening active on every frame — zero grayscale GPU blur, zero focus snap!)
   - Exact pixel exit/entry clearance (zero ghost tops/bottoms on counters, labels, or lines)
   - Live-DOM GPU curtain wipes for media containers (WebGL, Canvas, SVG, Img & placeholders) */
(() => {
  'use strict';
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = 'cubic-bezier(.22, 1, .36, 1)';
  const active = new Set();
  const armed = new Set();

  if (!reduced.matches && typeof Element.prototype.animate === 'function') {
    root.classList.add('me-motion-ready');
  }

  const set = (el, styles) => Object.assign(el.style, styles);

  function disarm(el) {
    if (!el) return;
    el.removeAttribute('data-me-armed');
    armed.delete(el);
  }

  function disarmAll() {
    for (const el of [...armed]) disarm(el);
  }

  function track(animations, done, limit) {
    let settled = false;
    let timer = 0;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      active.delete(finish);
      for (const a of animations) {
        try { a.cancel(); } catch (e) {}
      }
      done?.();
    };
    active.add(finish);
    Promise.allSettled(animations.map(a => a.finished)).then(finish);
    timer = setTimeout(finish, limit + 160);
    return finish;
  }

  function play(el, frames, opts) {
    return el.animate(frames, { easing: ease, fill: 'both', ...opts });
  }

  // Measure actual browser-wrapped lines using Range + getClientRects() on untouched semantic DOM.
  // Correctly splits hyphenated words (e.g. non-negotiables), slashes, dashes, and mid-word breaks
  // so every line matches the browser's exact rendered characters with 0.000px layout shift.
  function measureLines(el, origin) {
    if (!el || el.childNodes.length !== 1 || el.firstChild.nodeType !== 3) return [];
    const node = el.firstChild;
    const raw = node.textContent;
    if (!raw || !raw.trim()) return [];

    const cs = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return [];

    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
    const range = document.createRange();
    const groups = [];
    const lineTol = Math.max(3, lh * 0.28);

    function pushAtom(start, end, r) {
      if (!r.width && !r.height) return;
      let g = groups[groups.length - 1];
      if (!g || Math.abs(r.top - g.top) > lineTol) {
        g = { top: r.top, bottom: r.bottom, left: r.left, right: r.right, start, end };
        groups.push(g);
      } else {
        g.end = end;
        g.bottom = Math.max(g.bottom, r.bottom);
        g.right = Math.max(g.right, r.right);
      }
    }

    // Break at whitespace AND after hyphens/slashes/dashes; if any token STILL spans >1 line rect
    // (e.g. overflow-wrap: break-word), fall back to character-level slicing for that token.
    for (const m of raw.matchAll(/[^\s\-\/\u2013\u2014]+[\-\/\u2013\u2014]?/g)) {
      const s = m.index;
      const e = s + m[0].length;
      range.setStart(node, s);
      range.setEnd(node, e);
      const rects = range.getClientRects();
      if (!rects.length) continue;

      // Count distinct visual lines in this token's client rects
      let multiLine = false;
      if (rects.length > 1) {
        const firstTop = rects[0].top;
        for (let k = 1; k < rects.length; k++) {
          if (Math.abs(rects[k].top - firstTop) > lineTol) {
            multiLine = true;
            break;
          }
        }
      }

      if (!multiLine) {
        pushAtom(s, e, range.getBoundingClientRect());
      } else {
        for (let c = s; c < e; c++) {
          range.setStart(node, c);
          range.setEnd(node, c + 1);
          pushAtom(c, c + 1, range.getBoundingClientRect());
        }
      }
    }

    if (!groups.length || groups.length > 14) return [];

    const isBlock = cs.display !== 'inline';
    const padT = parseFloat(cs.paddingTop) || 0;
    const padL = parseFloat(cs.paddingLeft) || 0;
    const padR = parseFloat(cs.paddingRight) || 0;
    const borT = parseFloat(cs.borderTopWidth) || 0;
    const borL = parseFloat(cs.borderLeftWidth) || 0;
    const borR = parseFloat(cs.borderRightWidth) || 0;

    const blockStart = rect.top + padT + borT - origin.top;
    const firstGlyphTop = groups[0].top - origin.top;
    const alignedToBlock = isBlock && Math.abs(firstGlyphTop - blockStart) < lh * 0.48;
    const baseY = alignedToBlock
      ? blockStart
      : ((groups[0].top + groups[0].bottom) / 2 - lh / 2) - origin.top;

    const contentX = rect.left + padL + borL - origin.left;
    const contentW = Math.max(12, rect.width - padL - padR - borL - borR);

    return groups.map((g, idx) => ({
      text: raw.slice(g.start, g.end).trimEnd(),
      x: isBlock ? contentX : g.left - origin.left,
      y: baseY + idx * lh,
      w: isBlock ? contentW : Math.max(g.right - g.left + 6, 12),
      h: lh,
      lh,
      font: cs.font,
      fontWeight: cs.fontWeight,
      letterSpacing: cs.letterSpacing,
      wordSpacing: cs.wordSpacing,
      color: cs.color,
      textTransform: cs.textTransform,
      fontVariantNumeric: cs.fontVariantNumeric,
      fontKerning: cs.fontKerning,
      fontFeatureSettings: cs.fontFeatureSettings,
      textRendering: cs.textRendering,
      textAlign: isBlock ? cs.textAlign : 'left'
    }));
  }

  function applyTypo(el, box) {
    set(el, {
      font: box.font,
      letterSpacing: box.letterSpacing,
      wordSpacing: box.wordSpacing,
      color: box.color,
      textTransform: box.textTransform,
      fontVariantNumeric: box.fontVariantNumeric,
      fontKerning: box.fontKerning,
      fontFeatureSettings: box.fontFeatureSettings,
      textRendering: box.textRendering,
      lineHeight: box.h + 'px',
      textAlign: box.textAlign || 'left'
    });
  }

  // Zero-reflow, ClearType-crisp line-by-line masked reveal.
  // Animates `top` inside contain:strict masks so Windows DirectWrite ClearType stays
  // 100% active on every single frame — zero grayscale GPU blur and zero focus snap.
  function reveal(el, duration = 680, delay = 0) {
    disarm(el);
    if (reduced.matches || !el?.animate || !el.isConnected) return null;

    const dur = Math.min(duration, 700);
    const rect = el.getBoundingClientRect();
    const lines = measureLines(el, rect);

    if (lines.length) {
      const overlay = document.createElement('span');
      overlay.className = 'me-line-overlay';
      overlay.setAttribute('aria-hidden', 'true');
      el.classList.add('me-line-revealing');
      el.append(overlay);

      const step = lines.length > 5 ? 26 : 36;
      const padX = 8;

      const anims = lines.map((l, idx) => {
        const extraTop = Math.max(3, Math.round(l.h * 0.12));
        const extraBot = Math.max(5, Math.round(l.h * 0.22));
        const maskL = Math.floor(l.x - padX);
        const maskT = Math.floor(l.y - extraTop);
        const maskW = Math.ceil(l.w + padX * 2 + (l.x - padX - maskL));
        const maskH = Math.ceil(l.h + extraTop + extraBot + (l.y - extraTop - maskT));
        const restY = l.y - maskT;
        const startY = restY + maskH + 2;

        const mask = document.createElement('span');
        mask.className = 'me-line-mask';
        set(mask, {
          left: maskL + 'px',
          top: maskT + 'px',
          width: maskW + 'px',
          height: maskH + 'px'
        });

        const slice = document.createElement('span');
        slice.className = 'me-line-slice';
        applyTypo(slice, l);
        set(slice, {
          left: (l.x - maskL) + 'px',
          right: 'auto',
          width: l.w + 'px',
          top: startY + 'px'
        });
        slice.textContent = l.text;

        mask.append(slice);
        overlay.append(mask);
        return play(
          slice,
          [
            { top: startY + 'px' },
            { top: restY + 'px' }
          ],
          { duration: dur, delay: delay + idx * step }
        );
      });

      const total = dur + delay + (lines.length - 1) * step;
      return track(anims, () => {
        overlay.remove();
        el.classList.remove('me-line-revealing');
      }, total);
    }

    // Graceful fallback for elements containing inline markup (<strong>, <a>, <br>) or long prose
    const fDur = Math.min(dur, 580);
    const anim = play(
      el,
      [
        { opacity: 0, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ],
      { duration: fDur, delay }
    );
    return track([anim], null, fDur + delay);
  }

  function revealBlock(el, kind = 'block', delay = 0) {
    disarm(el);
    if (reduced.matches || !el?.animate || !el.isConnected) return null;

    // Choreographed V1 technical card reveal (index -> media -> title -> copy)
    if (kind === 'card' && el.matches('.technical .tile')) {
      const anims = [
        play(el, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 540, delay })
      ];
      const parts = [
        [el.querySelector('.index'), 0],
        [el.querySelector('.media'), 45],
        [el.querySelector('.tile-copy h3'), 90],
        [el.querySelector('.tile-copy p'), 130]
      ];
      for (const [p, off] of parts) {
        if (!p) continue;
        anims.push(play(
          p,
          [
            { opacity: 0, clipPath: 'inset(100% 0 -14% 0)', transform: 'translateY(8px)' },
            { opacity: 1, clipPath: 'inset(0 0 -14% 0)', transform: 'translateY(0)' }
          ],
          { duration: 540, delay: delay + off }
        ));
      }
      return track(anims, null, 700 + delay);
    }

    // Editorial row with self-drawing architectural hairline rule
    if (kind === 'row') {
      el.classList.add('me-rule-in');
      const anim = play(
        el,
        [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 560, delay }
      );
      return track([anim], () => { el.classList.remove('me-rule-in'); }, 660 + delay);
    }

    // Architectural media curtain lift (preserves overflow:visible 3D stages safely!)
    if (kind === 'media') {
      const noClip = getComputedStyle(el).overflow === 'visible';
      const frames = noClip
        ? [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }]
        : [{ opacity: 0, clipPath: 'inset(6% 0 0 0)', transform: 'translateY(10px)' }, { opacity: 1, clipPath: 'inset(0 0 0 0)', transform: 'translateY(0)' }];
      const anim = play(el, frames, { duration: 760, delay });
      return track([anim], null, 760 + delay);
    }

    const anim = play(
      el,
      [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 560, delay }
    );
    return track([anim], null, 560 + delay);
  }

  // Unified page observer: zero flash on direct load, velvety veil-synced entrance on navigation,
  // and pre-armed below-the-fold scroll choreography.
  function observe(items) {
    if (reduced.matches || !('IntersectionObserver' in window) || typeof Element.prototype.animate !== 'function') {
      return { disconnect() {} };
    }

    const wasArriving = Boolean(window.__meWasArriving);
    const seen = new WeakSet();
    const heroQueue = [];
    const scrollQueue = [];
    const entriesMap = new WeakMap();
    const vh = window.innerHeight || 900;

    for (const item of items) {
      const el = item.el;
      if (!el || seen.has(el)) continue;
      seen.add(el);
      const r = el.getBoundingClientRect();
      if (r.bottom < 0) continue;

      entriesMap.set(el, item);
      if (r.top < vh * 0.94) {
        if (wasArriving) {
          el.setAttribute('data-me-armed', item.kind);
          armed.add(el);
        }
        heroQueue.push(item);
      } else {
        el.setAttribute('data-me-armed', item.kind);
        armed.add(el);
        scrollQueue.push(item);
      }
    }

    function runItem(item, extraDelay = 0) {
      const d = (item.delay || 0) + extraDelay;
      if (item.kind === 'text') reveal(item.el, item.duration || 680, d);
      else revealBlock(item.el, item.kind, d);
      item.onReveal?.(item.el);
    }

    let io = null;
    const readyPromise = window.MarketsEyePageReady || Promise.resolve();
    readyPromise.then(() => {
      if (reduced.matches) {
        disarmAll();
        return;
      }

      heroQueue.forEach((item, idx) => {
        if (wasArriving) {
          runItem(item, Math.min(idx * 75, 280));
        } else if (item.kind === 'text') {
          if (item.el.matches('h1, .fin-latin, .std-subtitle')) {
            runItem(item, Math.min(idx * 65, 180));
          }
        }
      });

      if (!scrollQueue.length) return;
      io = new IntersectionObserver(entries => {
        let batchIdx = 0;
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          const el = en.target;
          io?.unobserve(el);
          const item = entriesMap.get(el);
          if (!item) continue;
          const stagger = item.stagger ? Math.min(batchIdx * 65, 240) : 0;
          batchIdx++;
          runItem(item, stagger);
        }
      }, { threshold: 0.05, rootMargin: '0px 0px -3% 0px' });

      for (const item of scrollQueue) {
        const r = item.el.getBoundingClientRect();
        if (r.top < (window.innerHeight || 900) * 0.96) {
          runItem(item, 0);
        } else {
          io.observe(item.el);
        }
      }
    });

    const onFocus = e => {
      const target = e.target?.closest?.('[data-me-armed]');
      if (target) {
        io?.unobserve(target);
        disarm(target);
      }
    };
    document.addEventListener('focusin', onFocus);

    const onReduce = () => {
      if (reduced.matches) {
        io?.disconnect();
        clear();
        disarmAll();
      }
    };
    reduced.addEventListener?.('change', onReduce);

    return {
      disconnect() {
        io?.disconnect();
        document.removeEventListener('focusin', onFocus);
        reduced.removeEventListener?.('change', onReduce);
      }
    };
  }

  // ── Full Restored + Upgraded V1/V23 Mechanical Swiss Stage Controller ──
  // All text slots animate `top` inside isolated contain:strict masks with ZERO opacity fade
  // and exact pixel clearance (> maskH), preserving 100% crisp Windows ClearType on every frame!
  function stage(root, win, outgoing, incoming, dir, spec, done) {
    if (reduced.matches || !incoming?.animate) {
      done?.();
      return { cancel() {}, accelerate() {} };
    }

    const origin = win.getBoundingClientRect();
    const overlay = document.createElement('div');
    overlay.className = 'me-stage-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    const animations = [];
    let limit = 0;

    function captureBox(el) {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const padL = parseFloat(cs.paddingLeft) || 0;
      const padR = parseFloat(cs.paddingRight) || 0;
      const borL = parseFloat(cs.borderLeftWidth) || 0;
      const borR = parseFloat(cs.borderRightWidth) || 0;
      return {
        text: el.textContent,
        x: r.left + padL + borL - origin.left,
        y: r.top + (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.borderTopWidth) || 0) - origin.top,
        w: Math.max(12, r.width - padL - padR - borL - borR),
        h: r.height,
        lh: parseFloat(cs.lineHeight) || r.height,
        font: cs.font,
        fontWeight: cs.fontWeight,
        letterSpacing: cs.letterSpacing,
        wordSpacing: cs.wordSpacing,
        color: cs.color,
        textTransform: cs.textTransform,
        fontVariantNumeric: cs.fontVariantNumeric,
        fontKerning: cs.fontKerning,
        fontFeatureSettings: cs.fontFeatureSettings,
        textRendering: cs.textRendering,
        textAlign: cs.textAlign
      };
    }

    function makeSlotMask(box, extraRatio = 0.14, tiled = false) {
      const padX = 6;
      const extraT = tiled ? 0 : Math.max(2, Math.round(box.h * (extraRatio * 0.6)));
      const extraB = tiled ? Math.max(3, Math.round(box.lh * 0.14)) : Math.max(4, Math.round(box.h * extraRatio));
      const h = tiled ? box.lh : box.h;
      const maskL = Math.floor(box.x - padX);
      const maskT = Math.floor(box.y - extraT);
      const maskW = Math.ceil(box.w + padX * 2 + (box.x - padX - maskL));
      const maskH = Math.ceil(h + extraT + extraB + (box.y - extraT - maskT));

      const m = document.createElement('div');
      m.className = 'me-stage-mask';
      set(m, {
        left: maskL + 'px',
        top: maskT + 'px',
        width: maskW + 'px',
        height: maskH + 'px'
      });
      overlay.append(m);
      return { mask: m, offX: box.x - maskL, offY: box.y - maskT, h, maskH };
    }

    function pushSlot(a, b, ms, delay = 0, extraRatio = 0.14, tiled = false) {
      const pos = b || a;
      if (!pos) return;
      const { mask, offX, offY, h, maskH } = makeSlotMask(pos, extraRatio, tiled);
      // Guaranteed full exit/entry past both top and bottom mask padding (zero ghost tops/bottoms!)
      const clearPx = Math.ceil(maskH + 4);
      if (a) {
        const sA = document.createElement('span');
        sA.className = 'me-stage-slice';
        applyTypo(sA, a);
        set(sA, { left: offX + 'px', right: 'auto', width: a.w + 'px', top: offY + 'px', lineHeight: h + 'px' });
        sA.textContent = a.text;
        mask.append(sA);
        // Fast clean exit clears the slot completely before incoming settles
        const outMs = tiled ? Math.round(ms * 0.50) : Math.round(ms * 0.78);
        animations.push(play(
          sA,
          [{ top: offY + 'px' }, { top: (offY - dir * clearPx) + 'px' }],
          { duration: outMs, delay }
        ));
      }
      if (b) {
        const sB = document.createElement('span');
        sB.className = 'me-stage-slice';
        applyTypo(sB, b);
        const startY = offY + dir * clearPx;
        set(sB, { left: offX + 'px', right: 'auto', width: b.w + 'px', top: startY + 'px', lineHeight: h + 'px' });
        sB.textContent = b.text;
        mask.append(sB);
        const inDelay = tiled ? delay + 45 : delay;
        animations.push(play(
          sB,
          [{ top: startY + 'px' }, { top: offY + 'px' }],
          { duration: ms, delay: inDelay }
        ));
        limit = Math.max(limit, ms + inDelay);
        return;
      }
      limit = Math.max(limit, ms + delay);
    }

    function pushChars(a, b, ms = 380, delay = 0) {
      const pos = b || a;
      if (!pos) return;
      const { mask, offX, offY, maskH } = makeSlotMask(pos, 0.22);
      const clearPx = Math.ceil(maskH + 4);
      if (a) {
        const sA = document.createElement('span');
        sA.className = 'me-stage-slice';
        applyTypo(sA, a);
        set(sA, { left: offX + 'px', right: 'auto', width: a.w + 'px', top: offY + 'px' });
        sA.textContent = a.text;
        mask.append(sA);
        animations.push(play(
          sA,
          [{ top: offY + 'px' }, { top: (offY - dir * clearPx) + 'px' }],
          { duration: Math.round(ms * 0.85), delay }
        ));
      }
      if (b) {
        const sB = document.createElement('span');
        sB.className = 'me-stage-slice';
        applyTypo(sB, b);
        set(sB, { left: offX + 'px', right: 'auto', width: b.w + 'px', top: offY + 'px' });
        mask.append(sB);
        const chars = [...b.text];
        const step = Math.max(11, Math.min(16, Math.round(340 / Math.max(1, chars.length - 1))));
        const charStart = dir * clearPx;
        chars.forEach((ch, idx) => {
          const sp = document.createElement('span');
          sp.style.display = 'inline-block';
          sp.style.position = 'relative';
          sp.style.top = charStart + 'px';
          sp.textContent = ch === ' ' ? '\u00a0' : ch;
          sB.append(sp);
          const d = delay + 55 + idx * step;
          animations.push(play(
            sp,
            [{ top: charStart + 'px' }, { top: '0px' }],
            { duration: ms, delay: d }
          ));
          limit = Math.max(limit, ms + d);
        });
      }
    }

    try {
      const jobs = [];
      for (const item of spec) {
        const { selector, type = 'slot', duration = 740, delay = 0, lineStep = 26 } = item;
        const oldEl = outgoing.querySelector(selector);
        const newEl = incoming.querySelector(selector);
        if (!oldEl && !newEl) continue;

        if (type === 'media' || type === 'crossfade') {
          jobs.push({ type, oldEl, newEl, duration, delay });
        } else if (type === 'lines') {
          const oldLines = oldEl ? measureLines(oldEl, origin) : [];
          const newLines = newEl ? measureLines(newEl, origin) : [];
          if (oldLines.length || newLines.length) {
            jobs.push({ type: 'lines', oldLines, newLines, duration, delay, lineStep });
          } else {
            jobs.push({ type: 'slot', a: captureBox(oldEl), b: captureBox(newEl), duration, delay });
          }
        } else if (type === 'chars') {
          jobs.push({ type: 'chars', a: captureBox(oldEl), b: captureBox(newEl), duration, delay });
        } else {
          jobs.push({ type: 'slot', a: captureBox(oldEl), b: captureBox(newEl), duration, delay, extraRatio: item.extraRatio || 0.14 });
        }
      }

      // Prepend BEFORE panels so the text overlay paints directly into win's opaque
      // backing store (never stacked above GPU-composited media -> ClearType stays ON!)
      win.prepend(overlay);
      root.classList.add('me-stage-moving');

      for (const job of jobs) {
        if (job.type === 'crossfade') {
          if (job.oldEl) {
            animations.push(play(
              job.oldEl,
              [{ opacity: 1 }, { opacity: 0 }],
              { duration: job.duration, delay: job.delay, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' }
            ));
          }
          limit = Math.max(limit, job.duration + job.delay);
        } else if (job.type === 'media') {
          const outClip = dir > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)';
          const inClip = dir > 0 ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)';
          if (job.oldEl) {
            animations.push(play(
              job.oldEl,
              [{ transform: 'translateY(0%)', clipPath: 'inset(0 0 0 0)' }, { transform: `translateY(${-dir * 100}%)`, clipPath: outClip }],
              { duration: job.duration, delay: job.delay }
            ));
          }
          if (job.newEl) {
            animations.push(play(
              job.newEl,
              [{ transform: `translateY(${dir * 100}%)`, clipPath: inClip }, { transform: 'translateY(0%)', clipPath: 'inset(0 0 0 0)' }],
              { duration: job.duration, delay: job.delay }
            ));
          }
          limit = Math.max(limit, job.duration + job.delay);
        } else if (job.type === 'lines') {
          const count = Math.max(job.oldLines.length, job.newLines.length);
          const first = job.newLines[0] || job.oldLines[0];
          const baseY = first ? first.y : 0;
          const lh = first ? first.lh : 24;
          for (let i = 0; i < count; i++) {
            const a = job.oldLines[i] ? { ...job.oldLines[i], y: baseY + i * lh, lh } : null;
            const b = job.newLines[i] ? { ...job.newLines[i], y: baseY + i * lh, lh } : null;
            pushSlot(a, b, job.duration, job.delay + i * job.lineStep, 0, true);
          }
        } else if (job.type === 'chars') {
          pushChars(job.a, job.b, job.duration, job.delay);
        } else {
          pushSlot(job.a, job.b, job.duration, job.delay, job.extraRatio);
        }
      }

      let settled = false;
      let timer = 0;
      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        active.delete(finish);
        for (const a of animations) {
          try { a.cancel(); } catch (e) {}
        }
        overlay.remove();
        root.classList.remove('me-stage-moving');
        done?.();
      };
      active.add(finish);
      Promise.allSettled(animations.map(a => a.finished)).then(finish);
      timer = setTimeout(finish, limit + 140);

      return {
        cancel: finish,
        accelerate(rate = 2.8) {
          if (settled) return;
          let rem = 0;
          for (const a of animations) {
            try {
              const cur = Number(a.currentTime) || 0;
              const end = Number(a.effect?.getComputedTiming?.().endTime) || limit;
              rem = Math.max(rem, Math.max(0, end - cur));
              a.updatePlaybackRate(rate);
            } catch (e) {}
          }
          clearTimeout(timer);
          timer = setTimeout(finish, Math.max(45, rem / rate + 35));
        }
      };
    } catch (e) {
      animations.forEach(a => { try { a.cancel(); } catch (err) {} });
      overlay.remove();
      root.classList.remove('me-stage-moving');
      done?.();
      return { cancel() {}, accelerate() {} };
    }
  }

  function clear() {
    [...active].forEach(f => f());
  }

  let lastW = window.innerWidth;
  addEventListener('resize', () => {
    if (window.innerWidth !== lastW) {
      lastW = window.innerWidth;
      clear();
    }
  }, { passive: true });
  addEventListener('pagehide', () => { clear(); disarmAll(); });
  addEventListener('beforeprint', () => { clear(); disarmAll(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) clear(); });
  reduced.addEventListener?.('change', () => { if (reduced.matches) { clear(); disarmAll(); } });

  window.MarketsEyeMotion = { reveal, revealBlock, observe, stage, clear, disarmAll };
})();
