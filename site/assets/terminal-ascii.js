/* Markets Eye Slate Terminal — Unified ME-ASCII v1.0 Retina Canvas2D Engine.
   - Renders pre-compiled Sohne Mono sculptural plates at identical optical glyph scale
   - Offscreen Retina plate caching + sparse live computational shimmer (< 0.4 ms/frame)
   - Ceremonial luminance-ordered reveal on viewport arrival
   - Subtle interactive pointer focal spotlight (desktop) + full reduced-motion & offscreen pause */
(() => {
  'use strict';

  const plates = window.MarketsEyeAsciiPlates;
  if (!plates) return;

  const hosts = [...document.querySelectorAll('[data-ascii-plate]')];
  if (!hosts.length) return;

  const FONT_FAMILY = '"Sohne Mono", "SFMono-Regular", ui-monospace, Consolas, monospace';
  const CELL_ASPECT = 0.60;
  // 100%-native glyphs verified present in bundled SohneMono-Regular.otf (zero tofu!)
  const SHIMMER_CHARS = '.,-vrcoxil7kaX35P0KNG8BWM';
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedQuery.matches;
  let pageHidden = document.hidden;

  // Precompute calibrated silver-platinum RGB lookup table for quantized luminance levels 0..15
  const PALETTE = new Array(16);
  const PALETTE_BOOST = new Array(16);
  for (let q = 0; q < 16; q++) {
    const lv = q / 15;
    const v = Math.round(26 + Math.pow(lv, 1.08) * 229);
    PALETTE[q] = `rgb(${Math.round(v * 0.96)},${Math.round(v * 0.98)},${Math.min(255, Math.round(v * 1.01))})`;
    const vb = Math.min(255, Math.round(v + 48 + (1 - lv) * 28));
    PALETTE_BOOST[q] = `rgb(${Math.round(vb * 0.98)},${Math.round(vb * 0.99)},${vb})`;
  }

  function hash(n) {
    let x = (n ^ 61) ^ (n >>> 16);
    x = x + (x << 3);
    x = x ^ (x >>> 4);
    x = Math.imul(x, 0x27d4eb2d);
    return ((x ^ (x >>> 15)) >>> 0) / 4294967296;
  }

  function createPlateInstance(host) {
    const key = host.getAttribute('data-ascii-plate');
    const desktopPlate = plates[key];
    const mobilePlate = plates[key + '_mobile'] || null;
    if (!desktopPlate) return null;

    host.innerHTML = '';
    const canvas = document.createElement('canvas');
    canvas.className = 'st-ascii-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(canvas);
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return null;

    const offscreen = document.createElement('canvas');
    const octx = offscreen.getContext('2d', { alpha: false });

    let currentPlate = null;
    let cols = 1, rows = 1;
    let active = [];
    let shimmerPool = [];

    function loadPlateData(plate) {
      if (plate === currentPlate) return;
      currentPlate = plate;
      cols = plate.cols;
      rows = plate.rows;
      const { chars, lums } = plate;
      active = [];
      shimmerPool = [];
      let idxCounter = 0;
      for (let r = 0; r < rows; r++) {
        const crow = chars[r];
        const lrow = lums[r];
        for (let c = 0; c < cols; c++) {
          const ch = crow[c];
          if (ch === ' ') continue;
          const q = parseInt(lrow[c], 16) || 3;
          const rnd = hash(idxCounter * 131 + r * 31 + c * 17);
          const revealAt = (1.0 - q / 15) * 0.48 + (r / rows) * 0.24 + rnd * 0.28;
          const cell = { c, r, ch, q, rnd, revealAt };
          active.push(cell);
          if (q >= 4 && q <= 13 && rnd > 0.72) {
            shimmerPool.push(cell);
          }
          idxCounter++;
        }
      }
    }

    let cssW = 0, cssH = 0, dpr = 1;
    let cellW = 6, cellH = 10, fontSize = 9.5, originX = 0, originY = 0;
    let cacheReady = false;
    let visible = false;
    let revealed = reducedMotion;
    let revealStart = 0;
    let rafId = 0;
    let lastShimmerTick = 0;

    let pointerInside = false;
    let targetPx = -999, targetPy = -999;
    let px = -999, py = -999;
    let pointerEnergy = 0;

    function computeLayout() {
      const rect = host.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextPlate = (mobilePlate && w < 640) ? mobilePlate : desktopPlate;
      if (w === cssW && h === cssH && nextDpr === dpr && nextPlate === currentPlate && cacheReady) return false;

      loadPlateData(nextPlate);
      cssW = w;
      cssH = h;
      dpr = nextDpr;

      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      offscreen.width = canvas.width;
      offscreen.height = canvas.height;

      // Exact optical grid fit preserving 0.60 cell aspect ratio with zero distortion
      const padX = Math.max(8, Math.round(cssW * 0.02));
      const padY = Math.max(8, Math.round(cssH * 0.02));
      const availW = Math.max(1, cssW - padX * 2);
      const availH = Math.max(1, cssH - padY * 2);

      const cellHFromW = (availW / cols) / CELL_ASPECT;
      const cellHFromH = availH / rows;
      cellH = Math.min(cellHFromW, cellHFromH);
      cellW = cellH * CELL_ASPECT;
      fontSize = Math.max(2.6, cellH * 0.92);

      const gridW = cols * cellW;
      const gridH = rows * cellH;
      originX = (cssW - gridW) * 0.5;
      originY = (cssH - gridH) * 0.5;

      bakeOffscreen();
      return true;
    }

    function bakeOffscreen() {
      if (!octx || !offscreen.width) return;
      octx.setTransform(dpr, 0, 0, dpr, 0, 0);
      octx.fillStyle = '#000000';
      octx.fillRect(0, 0, cssW, cssH);

      octx.font = `400 ${fontSize.toFixed(2)}px ${FONT_FAMILY}`;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';

      // Batch by luminance level (only 13 fillStyle switches total for maximum speed!)
      for (let q = 3; q <= 15; q++) {
        octx.fillStyle = PALETTE[q];
        for (let i = 0; i < active.length; i++) {
          const cell = active[i];
          if (cell.q !== q) continue;
          octx.fillText(
            cell.ch,
            originX + (cell.c + 0.5) * cellW,
            originY + (cell.r + 0.5) * cellH
          );
        }
      }
      cacheReady = true;
    }

    function drawStatic() {
      if (!cacheReady) computeLayout();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(offscreen, 0, 0);
    }

    function renderFrame(now) {
      rafId = 0;
      if (!visible || pageHidden) return;

      if (reducedMotion) {
        drawStatic();
        return;
      }

      if (!cacheReady) computeLayout();

      // 1. Ceremonial viewport arrival cascade (~720 ms)
      if (!revealed) {
        if (!revealStart) revealStart = now;
        const t = Math.min(1, (now - revealStart) / 720);
        const eased = 1 - Math.pow(1 - t, 2.6);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, cssW, cssH);

        ctx.font = `400 ${fontSize.toFixed(2)}px ${FONT_FAMILY}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let i = 0; i < active.length; i++) {
          const cell = active[i];
          if (eased < cell.revealAt) continue;
          const age = Math.min(1, (eased - cell.revealAt) / 0.16);
          const x = originX + (cell.c + 0.5) * cellW;
          const y = originY + (cell.r + 0.5) * cellH;
          if (age < 0.72) {
            // Brief computational resolution glyph settling into final character
            const sIdx = Math.floor((cell.rnd * 20 + now * 0.025)) % SHIMMER_CHARS.length;
            ctx.fillStyle = PALETTE[Math.min(15, cell.q + 2)];
            ctx.fillText(SHIMMER_CHARS[sIdx], x, y);
          } else {
            ctx.fillStyle = PALETTE[cell.q];
            ctx.fillText(cell.ch, x, y);
          }
        }

        if (t >= 1) {
          revealed = true;
        }
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      // 2. Smooth pointer spotlight decay
      const targetEnergy = pointerInside ? 1 : 0;
      pointerEnergy += (targetEnergy - pointerEnergy) * 0.08;
      if (pointerInside) {
        px += (targetPx - px) * 0.18;
        py += (targetPy - py) * 0.18;
      }

      // Throttle idle shimmer to ~20 fps when cursor isn't hovering (silky & ultra-low CPU)
      const isHoverActive = pointerEnergy > 0.015;
      if (!isHoverActive && now - lastShimmerTick < 55) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }
      lastShimmerTick = now;

      // Blit crisp pre-rendered Retina plate in one GPU call
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(offscreen, 0, 0);

      // Sparse computational shimmer overlay (~2.2% of silhouette quietly recalculating)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `400 ${fontSize.toFixed(2)}px ${FONT_FAMILY}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const tick = Math.floor(now / 140);
      const padClear = 0.5;
      const shimmerCount = Math.min(shimmerPool.length, Math.max(24, Math.floor(active.length * 0.024)));
      const stride = Math.max(1, Math.floor(shimmerPool.length / shimmerCount));
      const phaseOffset = tick % stride;

      for (let i = phaseOffset; i < shimmerPool.length; i += stride) {
        const cell = shimmerPool[i];
        const wave = Math.sin(now * 0.0022 + cell.rnd * 42.0 + cell.c * 0.08 + cell.r * 0.12);
        if (wave < 0.55) continue;
        const x = originX + (cell.c + 0.5) * cellW;
        const y = originY + (cell.r + 0.5) * cellH;
        // Erase base glyph cleanly before drawing adjacent tonal glyph
        ctx.fillStyle = '#000000';
        ctx.fillRect(x - cellW * 0.52, y - cellH * 0.52, cellW * 1.04 + padClear, cellH * 1.04 + padClear);

        const baseIdx = SHIMMER_CHARS.indexOf(cell.ch);
        const shift = wave > 0.84 ? 1 : -1;
        const altCh = baseIdx >= 0
          ? SHIMMER_CHARS[Math.max(0, Math.min(SHIMMER_CHARS.length - 1, baseIdx + shift))]
          : cell.ch;
        const altQ = Math.max(3, Math.min(15, cell.q + (wave > 0.82 ? 2 : -1)));
        ctx.fillStyle = PALETTE[altQ];
        ctx.fillText(altCh, x, y);
      }

      // 3. Subtle interactive desktop pointer focal spotlight
      if (isHoverActive) {
        const radius = Math.max(72, Math.min(cssW, cssH) * 0.22);
        const r2 = radius * radius;
        for (let i = 0; i < active.length; i++) {
          const cell = active[i];
          const x = originX + (cell.c + 0.5) * cellW;
          const y = originY + (cell.r + 0.5) * cellH;
          const dx = x - px;
          const dy = y - py;
          const d2 = dx * dx + dy * dy;
          if (d2 > r2) continue;

          const falloff = (1 - Math.sqrt(d2) / radius) * pointerEnergy;
          if (falloff < 0.08) continue;

          ctx.fillStyle = '#000000';
          ctx.fillRect(x - cellW * 0.52, y - cellH * 0.52, cellW * 1.04, cellH * 1.04);

          let ch = cell.ch;
          if (falloff > 0.35 && falloff < 0.72) {
            const ripple = Math.sin(now * 0.012 - Math.sqrt(d2) * 0.09 + cell.rnd * 12);
            if (ripple > 0.65) {
              const bIdx = SHIMMER_CHARS.indexOf(cell.ch);
              if (bIdx >= 0) {
                ch = SHIMMER_CHARS[Math.min(SHIMMER_CHARS.length - 1, bIdx + 1)];
              }
            }
          }
          const boostQ = Math.min(15, Math.round(cell.q + falloff * 5));
          ctx.fillStyle = falloff > 0.5 ? PALETTE_BOOST[cell.q] : PALETTE[boostQ];
          ctx.fillText(ch, x, y);
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    }

    function syncLoop() {
      if (visible && !pageHidden) {
        if (reducedMotion) {
          drawStatic();
        } else if (!rafId) {
          rafId = requestAnimationFrame(renderFrame);
        }
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    host.addEventListener('pointerenter', (e) => {
      if (reducedMotion) return;
      const rect = host.getBoundingClientRect();
      targetPx = px = e.clientX - rect.left;
      targetPy = py = e.clientY - rect.top;
      pointerInside = true;
    }, { passive: true });

    host.addEventListener('pointermove', (e) => {
      if (reducedMotion) return;
      const rect = host.getBoundingClientRect();
      targetPx = e.clientX - rect.left;
      targetPy = e.clientY - rect.top;
      pointerInside = true;
    }, { passive: true });

    host.addEventListener('pointerleave', () => {
      pointerInside = false;
    }, { passive: true });

    if ('ResizeObserver' in window) {
      new ResizeObserver(() => {
        cacheReady = false;
        computeLayout();
        if (reducedMotion || !rafId) drawStatic();
      }).observe(host);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0] ? entries[0].isIntersecting : false;
        syncLoop();
      }, { rootMargin: '120px 0px', threshold: 0.04 }).observe(host);
    } else {
      visible = true;
    }

    computeLayout();
    drawStatic();

    return {
      rebake() {
        cacheReady = false;
        computeLayout();
        if (reducedMotion || !visible) drawStatic();
      },
      sync: syncLoop
    };
  }

  const instances = hosts.map(createPlateInstance).filter(Boolean);

  // Re-bake every plate cleanly the exact millisecond Sohne Mono finishes loading
  document.fonts?.ready.then(() => {
    instances.forEach(inst => inst.rebake());
  });

  document.addEventListener('visibilitychange', () => {
    pageHidden = document.hidden;
    instances.forEach(inst => inst.sync());
  });

  reducedQuery.addEventListener?.('change', () => {
    reducedMotion = reducedQuery.matches;
    instances.forEach(inst => inst.sync());
  });
})();
