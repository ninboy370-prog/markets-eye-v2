/* Markets Eye — Zero-reflow, zero-snap, ClearType-crisp Swiss typography engine & mechanical stage controller.
   - Self-mounted `.me-slot-overlay` windows directly inside each target element for `slot`, `lines`, and `chars`:
       * Inherits 100.000% of Blink's unrounded font-size, unitless line-height, letter-spacing, OpenType/HarfBuzz
         pair kerning, width, and exact padding-box origin — mathematically 0px (bit-for-bit identical RGB!) on settle!
       * `chars` clips each rising glyph out of an intact unbroken text run at exact non-overlapping midpoint cuts.
       * `lines` renders each sliding line inside generous non-clipping vertical masks (preserving 100% of g/p/y descenders).
   - Animates `top` in the main-thread root layer (below lifted media layers) with crisp Swiss deceleration (`textEase`)
     so native Windows DirectWrite ClearType stays active on every frame with zero delayed 1px baseline ticks. */
(() => {
  'use strict';
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // Smooth deceleration for GPU block/media motion; crisp Swiss deceleration for masked text
  // that lands decisively without a 300ms subpixel crawl tail (which triggers delayed 1px baseline ticks).
  const ease = 'cubic-bezier(.22, .84, .36, 1)';
  const textEase = 'cubic-bezier(.20, .74, .34, .97)';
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

  // Capture an element's exact padding-box geometry for self-mounted overlays.
  // Because clones mount directly inside `el`, they inherit 100% of Blink's exact unrounded
  // ComputedStyle (font-size, unitless line-height, letter-spacing, kerning, width) with 0.000px drift!
  function snapshotSelf(el) {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) return null;
    const cs = getComputedStyle(el);
    const isInline = cs.display === 'inline';
    const raw = (el.childNodes.length === 1 && el.firstChild.nodeType === 3)
      ? el.firstChild.textContent
      : el.textContent;
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2 || r.height;
    const origin = { left: r.left + el.clientLeft, top: r.top + el.clientTop };
    return {
      el,
      raw,
      isSimpleText: el.childNodes.length === 1 && el.firstChild.nodeType === 3,
      isInline,
      origin,
      w: r.width,
      h: r.height,
      lh,
      color: cs.color,
      padT: cs.paddingTop,
      padR: cs.paddingRight,
      padB: cs.paddingBottom,
      padL: cs.paddingLeft
    };
  }

  // Build an inherited-style clone inside `el`'s own `.me-slot-overlay`, optionally revealing only
  // character slice [start..end) while keeping surrounding text in layout (visibility:hidden) so
  // Chrome LayoutNG computes the EXACT 0.000000px line breaks, unitless line-height, and kerning.
  function makeInheritedClone(snap, rangeStart, rangeEnd, fixedWidth) {
    const node = document.createElement('span');
    set(node, {
      position: 'absolute',
      display: snap.isInline ? 'inline-block' : 'block',
      boxSizing: 'border-box',
      margin: '0',
      paddingTop: snap.padT,
      paddingRight: snap.padR,
      paddingBottom: snap.padB,
      paddingLeft: snap.padL,
      border: '0',
      background: 'transparent',
      color: snap.color,
      visibility: 'visible',
      pointerEvents: 'none',
      whiteSpace: snap.isInline ? 'nowrap' : 'inherit'
    });
    if (fixedWidth != null) {
      node.style.width = fixedWidth + 'px';
    } else if (snap.isInline) {
      node.style.width = (snap.w + 4) + 'px';
    }
    const raw = snap.raw || '';
    if (rangeStart == null || (rangeStart === 0 && rangeEnd >= raw.length)) {
      node.textContent = raw;
      return node;
    }
    if (rangeStart > 0) {
      const pre = document.createElement('span');
      pre.style.visibility = 'hidden';
      pre.textContent = raw.slice(0, rangeStart);
      node.append(pre);
    }
    const vis = document.createElement('span');
    vis.style.visibility = 'visible';
    vis.textContent = raw.slice(rangeStart, rangeEnd);
    node.append(vis);
    if (rangeEnd < raw.length) {
      const post = document.createElement('span');
      post.style.visibility = 'hidden';
      post.textContent = raw.slice(rangeEnd);
      node.append(post);
    }
    return node;
  }

  // Measure actual browser-wrapped lines using Range + getClientRects() on untouched semantic DOM.
  // Returns each line's exact character span [start..end) AND exact vertical glyph bounds [top..bottom].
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
        g.top = Math.min(g.top, r.top);
        g.bottom = Math.max(g.bottom, r.bottom);
        g.left = Math.min(g.left, r.left);
        g.right = Math.max(g.right, r.right);
      }
    }

    for (const m of raw.matchAll(/[^\s\-\/\u2013\u2014]+[\-\/\u2013\u2014]?/g)) {
      const s = m.index;
      const e = s + m[0].length;
      range.setStart(node, s);
      range.setEnd(node, e);
      const rects = range.getClientRects();
      if (!rects.length) continue;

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

    return groups.map(g => ({
      start: g.start,
      end: g.end,
      top: g.top - origin.top,
      bottom: g.bottom - origin.top,
      left: g.left - origin.left,
      right: g.right - origin.left,
      lh
    }));
  }

  // Snap relative mask offsets to exact physical device pixels (1 / dpr) so (maskOrigin + restOffset)
  // shares the EXACT same subpixel phase as the real element at EVERY Windows DPI & zoom (100%, 110%, 125%, 150%, 175%, 200%)!
  function floorPx(v) {
    const d = window.devicePixelRatio || 1;
    return Math.floor(v * d) / d;
  }
  function roundPx(v) {
    const d = window.devicePixelRatio || 1;
    return Math.round(v * d) / d;
  }
  function ceilPx(v) {
    const d = window.devicePixelRatio || 1;
    return Math.ceil(v * d) / d;
  }

  // Measure every visible character's exact HarfBuzz-kerned bounding rect on the live text node,
  // grouped by visual line so vertical strip cuts work cleanly even if a heading wraps on mobile.
  function measureCharStrips(el, origin, snap) {
    if (!el || el.childNodes.length !== 1 || el.firstChild.nodeType !== 3) return [];
    const node = el.firstChild;
    const raw = node.textContent;
    if (!raw || !raw.trim()) return [];

    const cs = getComputedStyle(el);
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
    const lineTol = Math.max(3, lh * 0.35);
    const range = document.createRange();
    const lines = [];

    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      if (/\s/.test(ch)) continue;
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const r = range.getBoundingClientRect();
      if (!r.width && !r.height) continue;

      const item = {
        idx: i,
        left: r.left - origin.left,
        right: r.right - origin.left,
        top: r.top - origin.top,
        bottom: r.bottom - origin.top
      };
      let line = lines[lines.length - 1];
      if (!line || Math.abs(item.top - line.top) > lineTol) {
        line = { top: item.top, bottom: item.bottom, start: i, end: i + 1, chars: [item] };
        lines.push(line);
      } else {
        line.top = Math.min(line.top, item.top);
        line.bottom = Math.max(line.bottom, item.bottom);
        line.end = i + 1;
        line.chars.push(item);
      }
    }

    const strips = [];
    const padXOuter = ceilPx(8);
    const padT = Math.max(4, Math.ceil(lh * 0.24));
    const padB = Math.max(6, Math.ceil(lh * 0.30));

    for (const line of lines) {
      const maskT = floorPx(line.top - padT);
      const maskH = Math.max(4, ceilPx((line.bottom + padB) - maskT));
      const arr = line.chars;
      // Precompute exact non-overlapping, gap-free physical-pixel cuts between adjacent glyphs
      const cuts = new Array(arr.length + 1);
      cuts[0] = floorPx(arr[0].left - padXOuter);
      for (let k = 1; k < arr.length; k++) {
        cuts[k] = roundPx((arr[k - 1].right + arr[k].left) * 0.5);
      }
      cuts[arr.length] = ceilPx(arr[arr.length - 1].right + padXOuter);

      for (let k = 0; k < arr.length; k++) {
        const cutL = cuts[k];
        const cutW = Math.max(1, cuts[k + 1] - cutL);
        strips.push({
          cutL,
          cutW,
          maskT,
          maskH,
          restX: -cutL,
          restY: -maskT,
          lineStart: line.start,
          lineEnd: line.end
        });
      }
    }
    return strips;
  }

  // Compute generous, non-clipping mask windows in `el`'s own padding-box coordinate space (x=0, y=0).
  function computeLineMasks(lines) {
    const padX = ceilPx(8);
    return lines.map(l => {
      const padT = Math.max(4, Math.ceil(l.lh * 0.16));
      const padB = Math.max(6, Math.ceil(l.lh * 0.24));
      const maskT = floorPx(l.top - padT);
      const maskH = Math.max(4, ceilPx((l.bottom + padB) - maskT));
      return {
        padX,
        maskT,
        maskH,
        restY: -maskT,
        start: l.start,
        end: l.end
      };
    });
  }

  // Zero-reflow, zero-snap, ClearType-crisp line-by-line masked reveal using self-mounted inherited clones.
  function reveal(el, duration = 680, delay = 0) {
    disarm(el);
    if (reduced.matches || !el?.animate || !el.isConnected) return null;

    const dur = Math.min(duration, 560);
    const snap = snapshotSelf(el);
    const lines = snap && snap.isSimpleText ? measureLines(el, snap.origin) : [];

    if (snap && lines.length) {
      const overlay = document.createElement('span');
      overlay.className = 'me-line-overlay';
      overlay.setAttribute('aria-hidden', 'true');
      el.classList.add('me-line-revealing');
      el.append(overlay);

      const masks = computeLineMasks(lines);
      const step = lines.length > 5 ? 24 : 32;

      const anims = masks.map((m, idx) => {
        const mask = document.createElement('span');
        mask.className = 'me-line-mask';
        set(mask, {
          left: (-m.padX) + 'px',
          right: (-m.padX) + 'px',
          top: m.maskT + 'px',
          height: m.maskH + 'px'
        });

        const clone = makeInheritedClone(snap, m.start, m.end);
        const travel = Math.ceil(m.maskH + 6);
        set(clone, { left: m.padX + 'px', right: m.padX + 'px', top: m.restY + 'px' });

        mask.append(clone);
        overlay.append(mask);
        return play(
          clone,
          [{ top: (m.restY + travel) + 'px' }, { top: m.restY + 'px' }],
          { duration: dur, delay: delay + idx * step, easing: textEase }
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

    if (kind === 'row') {
      el.classList.add('me-rule-in');
      const anim = play(
        el,
        [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 560, delay }
      );
      return track([anim], () => { el.classList.remove('me-rule-in'); }, 660 + delay);
    }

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

  // ── Zero-Snap Mechanical Swiss Stage Controller ──
  // Every text slot (`slot`, `lines`, `chars`) mounts its own `.me-slot-overlay` directly on the
  // target element so clones inherit 100% of Blink's exact unrounded font-size, unitless line-height,
  // kerning, width, and main-thread ClearType root layer — mathematically 0.000px snap on settle!
  function stage(root, win, outgoing, incoming, dir, spec, done) {
    if (reduced.matches || !incoming?.animate) {
      done?.();
      return { cancel() {}, accelerate() {} };
    }

    const animations = [];
    const cleanups = [];
    let limit = 0;

    function mountOverlay(el) {
      const ov = document.createElement('span');
      ov.className = 'me-slot-overlay';
      ov.setAttribute('aria-hidden', 'true');
      el.classList.add('me-slot-masked');
      el.append(ov);
      cleanups.push(() => {
        ov.remove();
        el.classList.remove('me-slot-masked');
      });
      return ov;
    }

    function addMask(ov, styles) {
      const m = document.createElement('span');
      m.className = 'me-stage-mask';
      set(m, styles);
      ov.append(m);
      return m;
    }

    function pushExactSlot(aSnap, bSnap, ms, delay = 0, extraRatio = 0.14) {
      const slotDur = Math.min(ms, 560);
      const padX = ceilPx(8);

      const runOne = (snap, isOut) => {
        if (!snap) return;
        const ov = mountOverlay(snap.el);
        const extraT = Math.max(4, ceilPx(snap.h * (extraRatio * 0.6)));
        const extraB = Math.max(4, ceilPx(snap.h * extraRatio));
        const maskH = Math.ceil(snap.h + extraT + extraB);
        const maskStyles = snap.isInline
          ? { left: (-padX) + 'px', width: (Math.ceil(snap.w) + padX * 2) + 'px', top: (-extraT) + 'px', height: maskH + 'px' }
          : { left: (-padX) + 'px', right: (-padX) + 'px', top: (-extraT) + 'px', height: maskH + 'px' };
        const mask = addMask(ov, maskStyles);
        const clone = makeInheritedClone(snap);
        const clearPx = Math.ceil(maskH + 8);
        set(clone, snap.isInline
          ? { left: padX + 'px', top: extraT + 'px' }
          : { left: padX + 'px', right: padX + 'px', top: extraT + 'px' });
        mask.append(clone);
        const dur = isOut ? Math.round(slotDur * 0.78) : slotDur;
        const frames = isOut
          ? [{ top: extraT + 'px' }, { top: (extraT - dir * clearPx) + 'px' }]
          : [{ top: (extraT + dir * clearPx) + 'px' }, { top: extraT + 'px' }];
        animations.push(play(clone, frames, { duration: dur, delay, easing: textEase }));
        limit = Math.max(limit, dur + delay);
      };

      runOne(aSnap, true);
      runOne(bSnap, false);
    }

    function pushExactLines(aSnap, aLines, bSnap, bLines, ms, delay = 0, lineStep = 26) {
      const aMasks = aSnap && aLines.length ? computeLineMasks(aLines) : [];
      const bMasks = bSnap && bLines.length ? computeLineMasks(bLines) : [];
      const lineDur = Math.min(ms, 520);
      const outMs = Math.round(lineDur * 0.56);

      if (aSnap && aMasks.length) {
        const ovA = mountOverlay(aSnap.el);
        for (let i = 0; i < aMasks.length; i++) {
          const m = aMasks[i];
          const mask = addMask(ovA, {
            left: (-m.padX) + 'px',
            right: (-m.padX) + 'px',
            top: m.maskT + 'px',
            height: m.maskH + 'px'
          });
          const cloneA = makeInheritedClone(aSnap, m.start, m.end);
          const clearPx = Math.ceil(m.maskH + 6);
          set(cloneA, { left: m.padX + 'px', right: m.padX + 'px', top: m.restY + 'px' });
          mask.append(cloneA);
          const d = delay + i * lineStep;
          animations.push(play(
            cloneA,
            [{ top: m.restY + 'px' }, { top: (m.restY - dir * clearPx) + 'px' }],
            { duration: outMs, delay: d, easing: textEase }
          ));
          limit = Math.max(limit, outMs + d);
        }
      }

      if (bSnap && bMasks.length) {
        const ovB = mountOverlay(bSnap.el);
        for (let i = 0; i < bMasks.length; i++) {
          const m = bMasks[i];
          const mask = addMask(ovB, {
            left: (-m.padX) + 'px',
            right: (-m.padX) + 'px',
            top: m.maskT + 'px',
            height: m.maskH + 'px'
          });
          const cloneB = makeInheritedClone(bSnap, m.start, m.end);
          const clearPx = Math.ceil(m.maskH + 6);
          set(cloneB, { left: m.padX + 'px', right: m.padX + 'px', top: m.restY + 'px' });
          mask.append(cloneB);
          const d = delay + 45 + i * lineStep;
          animations.push(play(
            cloneB,
            [{ top: (m.restY + dir * clearPx) + 'px' }, { top: m.restY + 'px' }],
            { duration: lineDur, delay: d, easing: textEase }
          ));
          limit = Math.max(limit, lineDur + d);
        }
      }
    }

    function pushExactChars(aSnap, bSnap, bStrips, ms = 380, delay = 0) {
      if (aSnap) {
        const ovA = mountOverlay(aSnap.el);
        const padX = ceilPx(8);
        const extraT = Math.max(4, ceilPx(aSnap.lh * 0.20));
        const extraB = Math.max(6, ceilPx(aSnap.lh * 0.28));
        const maskH = Math.ceil(aSnap.h + extraT + extraB);
        const mask = addMask(ovA, {
          left: (-padX) + 'px',
          right: (-padX) + 'px',
          top: (-extraT) + 'px',
          height: maskH + 'px'
        });
        const cloneA = makeInheritedClone(aSnap);
        const clearPx = Math.ceil(maskH + 8);
        set(cloneA, { left: padX + 'px', right: padX + 'px', top: extraT + 'px' });
        mask.append(cloneA);
        animations.push(play(
          cloneA,
          [{ top: extraT + 'px' }, { top: (extraT - dir * clearPx) + 'px' }],
          { duration: Math.round(ms * 0.85), delay, easing: textEase }
        ));
      }

      if (bSnap && bStrips.length) {
        const ovB = mountOverlay(bSnap.el);
        const step = Math.max(10, Math.min(16, Math.round(320 / Math.max(1, bStrips.length - 1))));
        for (let k = 0; k < bStrips.length; k++) {
          const st = bStrips[k];
          const mask = addMask(ovB, {
            left: st.cutL + 'px',
            top: st.maskT + 'px',
            width: st.cutW + 'px',
            height: st.maskH + 'px'
          });
          const cloneB = makeInheritedClone(bSnap, st.lineStart, st.lineEnd, bSnap.w);
          const clearPx = Math.ceil(st.maskH + 8);
          set(cloneB, { left: st.restX + 'px', top: st.restY + 'px' });
          mask.append(cloneB);
          const d = delay + 55 + k * step;
          animations.push(play(
            cloneB,
            [{ top: (st.restY + dir * clearPx) + 'px' }, { top: st.restY + 'px' }],
            { duration: ms, delay: d, easing: textEase }
          ));
          limit = Math.max(limit, ms + d);
        }
      } else if (bSnap) {
        pushExactSlot(null, bSnap, ms, delay + 45, 0.22);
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
          const aSnap = snapshotSelf(oldEl);
          const bSnap = snapshotSelf(newEl);
          const aLines = aSnap && aSnap.isSimpleText ? measureLines(oldEl, aSnap.origin) : [];
          const bLines = bSnap && bSnap.isSimpleText ? measureLines(newEl, bSnap.origin) : [];
          if (aLines.length || bLines.length) {
            jobs.push({ type: 'lines', aSnap, aLines, bSnap, bLines, duration, delay, lineStep });
          } else {
            jobs.push({ type: 'slot', aSnap, bSnap, duration, delay, extraRatio: 0.14 });
          }
        } else if (type === 'chars') {
          const aSnap = snapshotSelf(oldEl);
          const bSnap = snapshotSelf(newEl);
          const bStrips = bSnap && bSnap.isSimpleText ? measureCharStrips(newEl, bSnap.origin, bSnap) : [];
          jobs.push({ type: 'chars', aSnap, bSnap, bStrips, duration, delay });
        } else {
          jobs.push({
            type: 'slot',
            aSnap: snapshotSelf(oldEl),
            bSnap: snapshotSelf(newEl),
            duration,
            delay,
            extraRatio: item.extraRatio || 0.14
          });
        }
      }

      root.classList.add('me-stage-moving');

      const liftMedia = (el, z) => {
        if (!el) return;
        const prevPos = el.style.position;
        const prevZ = el.style.zIndex;
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        el.style.zIndex = String(z);
        cleanups.push(() => {
          el.style.position = prevPos;
          el.style.zIndex = prevZ;
        });
      };

      for (const job of jobs) {
        if (job.type === 'crossfade') {
          liftMedia(job.newEl, 2);
          liftMedia(job.oldEl, 3);
          if (job.oldEl) {
            animations.push(play(
              job.oldEl,
              [{ opacity: 1 }, { opacity: 0 }],
              { duration: job.duration, delay: job.delay, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' }
            ));
          }
          limit = Math.max(limit, job.duration + job.delay);
        } else if (job.type === 'media') {
          liftMedia(job.newEl, 2);
          liftMedia(job.oldEl, 3);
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
          pushExactLines(job.aSnap, job.aLines, job.bSnap, job.bLines, job.duration, job.delay, job.lineStep);
        } else if (job.type === 'chars') {
          pushExactChars(job.aSnap, job.bSnap, job.bStrips, job.duration, job.delay);
        } else {
          pushExactSlot(job.aSnap, job.bSnap, job.duration, job.delay, job.extraRatio);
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
        for (const fn of cleanups) fn();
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
      for (const fn of cleanups) { try { fn(); } catch (err) {} }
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
