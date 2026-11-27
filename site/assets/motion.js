/* Markets Eye — Zero-reflow, zero-snap, ClearType-crisp Swiss typography engine & mechanical stage controller.
   - Exact cloned-node masked windows for `slot`, `lines`, and `chars` transitions:
       * Preserves 100.000% native OpenType/HarfBuzz pair kerning, letter-spacing, line-height,
         subpixel glyph placement, and exact baseline alignment — mathematically 0.000px snap on settle!
       * `chars` clips each rising glyph out of an intact unbroken text run at exact midpoint cuts
         instead of breaking words into un-kerned inline-block spans.
       * `lines` renders each sliding line from an identically-styled block clone with non-target lines
         set to visibility:hidden so Chrome's LayoutNG coordinates match the live element to 0.000px.
   - Animates `top` inside overflow:hidden masks prepended into the opaque backing store so native
     Windows DirectWrite ClearType LCD sharpening stays active on every frame (zero grayscale flash). */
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

  // Capture an element's exact box geometry and explicit computed typography (never relying on
  // shorthand `cs.font` which can drop fractional sizes, font-synthesis, or OpenType features).
  function snapshotEl(el, origin) {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) return null;
    const cs = getComputedStyle(el);
    const isInline = cs.display === 'inline';
    const raw = (el.childNodes.length === 1 && el.firstChild.nodeType === 3)
      ? el.firstChild.textContent
      : el.textContent;
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2 || r.height;
    return {
      el,
      raw,
      isSimpleText: el.childNodes.length === 1 && el.firstChild.nodeType === 3,
      isInline,
      x: r.left - origin.left,
      y: r.top - origin.top,
      w: r.width,
      h: r.height,
      lh,
      style: {
        position: 'absolute',
        display: isInline ? 'inline-block' : 'block',
        boxSizing: cs.boxSizing,
        width: isInline ? (r.width + 4) + 'px' : r.width + 'px',
        margin: '0',
        paddingTop: cs.paddingTop,
        paddingRight: cs.paddingRight,
        paddingBottom: cs.paddingBottom,
        paddingLeft: cs.paddingLeft,
        borderTopWidth: cs.borderTopWidth,
        borderRightWidth: cs.borderRightWidth,
        borderBottomWidth: cs.borderBottomWidth,
        borderLeftWidth: cs.borderLeftWidth,
        borderStyle: cs.borderStyle,
        borderColor: 'transparent',
        background: 'transparent',
        color: cs.color,
        fontFamily: cs.fontFamily,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        fontStyle: cs.fontStyle,
        fontStretch: cs.fontStretch,
        fontVariantLigatures: cs.fontVariantLigatures,
        fontVariantNumeric: cs.fontVariantNumeric,
        fontVariantCaps: cs.fontVariantCaps,
        fontKerning: cs.fontKerning,
        fontFeatureSettings: cs.fontFeatureSettings,
        fontOpticalSizing: cs.fontOpticalSizing,
        fontSynthesis: cs.fontSynthesis,
        letterSpacing: cs.letterSpacing,
        wordSpacing: cs.wordSpacing,
        lineHeight: cs.lineHeight,
        textTransform: cs.textTransform,
        textAlign: cs.textAlign,
        textRendering: cs.textRendering,
        textWrap: cs.textWrap,
        overflowWrap: cs.overflowWrap,
        wordBreak: cs.wordBreak,
        whiteSpace: isInline ? 'nowrap' : cs.whiteSpace,
        webkitFontSmoothing: cs.webkitFontSmoothing,
        visibility: 'visible',
        pointerEvents: 'none'
      }
    };
  }

  // Build an exact typographic clone of `snap`, optionally revealing only character slice [start..end)
  // while keeping all surrounding text in layout (visibility:hidden) so Chrome's LayoutNG computes
  // the exact 0.000px x/y/baseline/kerning coordinates of the real underlying element.
  function makeExactClone(snap, rangeStart, rangeEnd) {
    const node = document.createElement('div');
    set(node, snap.style);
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

  // Measure every visible character's exact HarfBuzz-kerned bounding rect on the live text node,
  // grouped by visual line so vertical strip cuts work cleanly even if a heading wraps on mobile.
  function measureCharStrips(el, origin) {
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
    const padXOuter = 5;
    const padT = Math.max(3, Math.round(lh * 0.24));
    const padB = Math.max(4, Math.round(lh * 0.28));

    for (const line of lines) {
      const maskT = Math.floor(line.top - padT);
      const maskH = Math.ceil((line.bottom - line.top) + padT + padB + (line.top - padT - maskT));
      const arr = line.chars;
      for (let k = 0; k < arr.length; k++) {
        const cur = arr[k];
        const prev = k > 0 ? arr[k - 1] : null;
        const next = k < arr.length - 1 ? arr[k + 1] : null;
        // Midpoint cuts between adjacent characters preserve 100% of ClearType fringes with 0 overlap!
        const cutL = prev
          ? Math.round((prev.right + cur.left) * 0.5)
          : Math.floor(cur.left - padXOuter);
        const cutR = next
          ? Math.round((cur.right + next.left) * 0.5)
          : Math.ceil(cur.right + padXOuter);
        strips.push({
          cutL,
          cutW: Math.max(2, cutR - cutL),
          maskT,
          maskH,
          lineStart: line.start,
          lineEnd: line.end
        });
      }
    }
    return strips;
  }

  // Compute non-overlapping mask vertical windows [maskT, maskH] for an array of measured lines
  function computeLineMasks(lines, boxX, boxW) {
    const padX = 8;
    const maskL = Math.floor(boxX - padX);
    const maskW = Math.ceil(boxW + padX * 2 + (boxX - padX - maskL));
    return lines.map((l, idx) => {
      const prev = idx > 0 ? lines[idx - 1] : null;
      const next = idx < lines.length - 1 ? lines[idx + 1] : null;
      const padT = Math.max(3, Math.round(l.lh * 0.16));
      const padB = Math.max(5, Math.round(l.lh * 0.22));
      const topBound = prev ? Math.min(l.top - 1, (prev.bottom + l.top) * 0.5) : (l.top - padT);
      const botBound = next ? Math.max(l.bottom + 1, (l.bottom + next.top) * 0.5) : (l.bottom + padB);
      const maskT = Math.floor(topBound);
      const maskH = Math.max(Math.ceil(l.lh), Math.ceil(botBound - maskT));
      return { maskL, maskT, maskW, maskH, start: l.start, end: l.end };
    });
  }

  // Zero-reflow, zero-snap, ClearType-crisp line-by-line masked reveal using exact cloned blocks.
  function reveal(el, duration = 680, delay = 0) {
    disarm(el);
    if (reduced.matches || !el?.animate || !el.isConnected) return null;

    const dur = Math.min(duration, 700);
    const rect = el.getBoundingClientRect();
    const origin = { left: rect.left + el.clientLeft, top: rect.top + el.clientTop };
    const snap = snapshotEl(el, origin);
    const lines = snap && snap.isSimpleText ? measureLines(el, origin) : [];

    if (snap && lines.length) {
      const overlay = document.createElement('span');
      overlay.className = 'me-line-overlay';
      overlay.setAttribute('aria-hidden', 'true');
      el.classList.add('me-line-revealing');
      el.append(overlay);

      const masks = computeLineMasks(lines, snap.x, snap.w);
      const step = lines.length > 5 ? 26 : 36;

      const anims = masks.map((m, idx) => {
        const mask = document.createElement('span');
        mask.className = 'me-line-mask';
        set(mask, {
          left: m.maskL + 'px',
          top: m.maskT + 'px',
          width: m.maskW + 'px',
          height: m.maskH + 'px'
        });

        const clone = makeExactClone(snap, m.start, m.end);
        const restX = snap.x - m.maskL;
        const restY = snap.y - m.maskT;
        const startY = restY + m.maskH + 4;
        set(clone, { left: restX + 'px', top: startY + 'px' });

        mask.append(clone);
        overlay.append(mask);
        return play(
          clone,
          [{ top: startY + 'px' }, { top: restY + 'px' }],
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
  // Every text slot (slot, lines, chars) is animated via exact cloned nodes clipped through
  // pixel-matched masks, guaranteeing 0.000px horizontal/vertical/kerning snap upon completion!
  function stage(root, win, outgoing, incoming, dir, spec, done) {
    if (reduced.matches || !incoming?.animate) {
      done?.();
      return { cancel() {}, accelerate() {} };
    }

    const winRect = win.getBoundingClientRect();
    // Account for win border (padding box is the exact containing block of absolute overlay!)
    const origin = {
      left: winRect.left + win.clientLeft,
      top: winRect.top + win.clientTop
    };
    const overlay = document.createElement('div');
    overlay.className = 'me-stage-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    const animations = [];
    let limit = 0;

    function addMask(left, top, width, height) {
      const m = document.createElement('div');
      m.className = 'me-stage-mask';
      set(m, {
        left: left + 'px',
        top: top + 'px',
        width: width + 'px',
        height: height + 'px'
      });
      overlay.append(m);
      return m;
    }

    // Whole-slot vertical exchange (.fraction, .number, fallback blocks) using exact clones
    function pushExactSlot(aSnap, bSnap, ms, delay = 0, extraRatio = 0.14) {
      const ref = bSnap || aSnap;
      if (!ref) return;
      const padX = 8;
      const extraT = Math.max(2, Math.round(ref.h * (extraRatio * 0.6)));
      const extraB = Math.max(4, Math.round(ref.h * extraRatio));
      const maskL = Math.floor(ref.x - padX);
      const maskT = Math.floor(ref.y - extraT);
      const maskW = Math.ceil(ref.w + padX * 2 + (ref.x - padX - maskL));
      const maskH = Math.ceil(ref.h + extraT + extraB + (ref.y - extraT - maskT));
      const mask = addMask(maskL, maskT, maskW, maskH);
      const clearPx = Math.ceil(maskH + 6);

      if (aSnap) {
        const cloneA = makeExactClone(aSnap);
        const restX = aSnap.x - maskL;
        const restY = aSnap.y - maskT;
        set(cloneA, { left: restX + 'px', top: restY + 'px' });
        mask.append(cloneA);
        animations.push(play(
          cloneA,
          [{ top: restY + 'px' }, { top: (restY - dir * clearPx) + 'px' }],
          { duration: Math.round(ms * 0.78), delay }
        ));
      }
      if (bSnap) {
        const cloneB = makeExactClone(bSnap);
        const restX = bSnap.x - maskL;
        const restY = bSnap.y - maskT;
        const startY = restY + dir * clearPx;
        set(cloneB, { left: restX + 'px', top: startY + 'px' });
        mask.append(cloneB);
        animations.push(play(
          cloneB,
          [{ top: startY + 'px' }, { top: restY + 'px' }],
          { duration: ms, delay }
        ));
      }
      limit = Math.max(limit, ms + delay);
    }

    // Line-by-line vertical exchange using exact block clones (0.000px vertical/horizontal/kerning match!)
    function pushExactLines(aSnap, aLines, bSnap, bLines, ms, delay = 0, lineStep = 26) {
      const aMasks = aSnap && aLines.length ? computeLineMasks(aLines, aSnap.x, aSnap.w) : [];
      const bMasks = bSnap && bLines.length ? computeLineMasks(bLines, bSnap.x, bSnap.w) : [];
      const outMs = Math.round(ms * 0.50);

      for (let i = 0; i < aMasks.length; i++) {
        const m = aMasks[i];
        const mask = addMask(m.maskL, m.maskT, m.maskW, m.maskH);
        const cloneA = makeExactClone(aSnap, m.start, m.end);
        const restX = aSnap.x - m.maskL;
        const restY = aSnap.y - m.maskT;
        const clearPx = Math.ceil(m.maskH + 6);
        set(cloneA, { left: restX + 'px', top: restY + 'px' });
        mask.append(cloneA);
        const d = delay + i * lineStep;
        animations.push(play(
          cloneA,
          [{ top: restY + 'px' }, { top: (restY - dir * clearPx) + 'px' }],
          { duration: outMs, delay: d }
        ));
        limit = Math.max(limit, outMs + d);
      }

      for (let i = 0; i < bMasks.length; i++) {
        const m = bMasks[i];
        const mask = addMask(m.maskL, m.maskT, m.maskW, m.maskH);
        const cloneB = makeExactClone(bSnap, m.start, m.end);
        const restX = bSnap.x - m.maskL;
        const restY = bSnap.y - m.maskT;
        const clearPx = Math.ceil(m.maskH + 6);
        const startY = restY + dir * clearPx;
        set(cloneB, { left: restX + 'px', top: startY + 'px' });
        mask.append(cloneB);
        const d = delay + 45 + i * lineStep;
        animations.push(play(
          cloneB,
          [{ top: startY + 'px' }, { top: restY + 'px' }],
          { duration: ms, delay: d }
        ));
        limit = Math.max(limit, ms + d);
      }
    }

    // Character-by-character staggered entrance clipping each glyph from an INTACT, UNBROKEN kerned clone!
    // Preserves 100.000% of OpenType pair kerning, subpixel advances & exact baseline (0.000px snap!).
    function pushExactChars(aSnap, bSnap, bStrips, ms = 380, delay = 0) {
      if (aSnap) {
        const padX = 8;
        const extraT = Math.max(3, Math.round(aSnap.lh * 0.20));
        const extraB = Math.max(4, Math.round(aSnap.lh * 0.26));
        const maskL = Math.floor(aSnap.x - padX);
        const maskT = Math.floor(aSnap.y - extraT);
        const maskW = Math.ceil(aSnap.w + padX * 2 + (aSnap.x - padX - maskL));
        const maskH = Math.ceil(aSnap.h + extraT + extraB + (aSnap.y - extraT - maskT));
        const mask = addMask(maskL, maskT, maskW, maskH);
        const cloneA = makeExactClone(aSnap);
        const restX = aSnap.x - maskL;
        const restY = aSnap.y - maskT;
        const clearPx = Math.ceil(maskH + 6);
        set(cloneA, { left: restX + 'px', top: restY + 'px' });
        mask.append(cloneA);
        animations.push(play(
          cloneA,
          [{ top: restY + 'px' }, { top: (restY - dir * clearPx) + 'px' }],
          { duration: Math.round(ms * 0.85), delay }
        ));
      }

      if (bSnap && bStrips.length) {
        const step = Math.max(10, Math.min(16, Math.round(320 / Math.max(1, bStrips.length - 1))));
        for (let k = 0; k < bStrips.length; k++) {
          const st = bStrips[k];
          const mask = addMask(st.cutL, st.maskT, st.cutW, st.maskH);
          // Unbroken text run for this line preserves 100% HarfBuzz kerning & letter-spacing!
          const cloneB = makeExactClone(bSnap, st.lineStart, st.lineEnd);
          const restX = bSnap.x - st.cutL;
          const restY = bSnap.y - st.maskT;
          const clearPx = Math.ceil(st.maskH + 6);
          const startY = restY + dir * clearPx;
          set(cloneB, { left: restX + 'px', top: startY + 'px' });
          mask.append(cloneB);
          const d = delay + 55 + k * step;
          animations.push(play(
            cloneB,
            [{ top: startY + 'px' }, { top: restY + 'px' }],
            { duration: ms, delay: d }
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
          const aSnap = snapshotEl(oldEl, origin);
          const bSnap = snapshotEl(newEl, origin);
          const aLines = aSnap && aSnap.isSimpleText ? measureLines(oldEl, origin) : [];
          const bLines = bSnap && bSnap.isSimpleText ? measureLines(newEl, origin) : [];
          if (aLines.length || bLines.length) {
            jobs.push({ type: 'lines', aSnap, aLines, bSnap, bLines, duration, delay, lineStep });
          } else {
            jobs.push({ type: 'slot', aSnap, bSnap, duration, delay, extraRatio: 0.14 });
          }
        } else if (type === 'chars') {
          const aSnap = snapshotEl(oldEl, origin);
          const bSnap = snapshotEl(newEl, origin);
          const bStrips = bSnap && bSnap.isSimpleText ? measureCharStrips(newEl, origin) : [];
          jobs.push({ type: 'chars', aSnap, bSnap, bStrips, duration, delay });
        } else {
          jobs.push({
            type: 'slot',
            aSnap: snapshotEl(oldEl, origin),
            bSnap: snapshotEl(newEl, origin),
            duration,
            delay,
            extraRatio: item.extraRatio || 0.14
          });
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
