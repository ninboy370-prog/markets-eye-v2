/* Markets Eye Slate Terminal — ME-ASCII v2.0 Optical Blur, Halation & Sweep Engine.
   - Pre-baked Retina sharp plate + dual-radius GPU-composited optical Gaussian blur layers (tight halation + wide atmospheric bokeh)
   - Zero-fallback pure-JS separable blur pyramid (identical silky glow across Chrome, Safari, Firefox & Mobile)
   - Per-sculpture choreographed optical focus-pull entrance + living periodic luminous light-sweeps:
       * knight  -> diagonal blade sweep (-34 deg) catching platinum armor highlights
       * angel   -> ascending wing-span sweep (+28 deg) along upward celestial flight axis
       * eye     -> radial iris aperture expansion + periodic wide lash-to-lash optical scan
       * griffin -> high-velocity kinetic strike sweep surging along its lunging trajectory
   - Interactive spring-damped pointer optical trail + click/tap radial luminous shockwave pulse
   - Strict silhouette-bound lighting (empty #000000 void stays pure #000000, zero box seams)
   - Full IntersectionObserver pause, visibility pause & prefers-reduced-motion compliance */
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

  // Per-sculpture motion choreography profiles
  const CHOREO = {
    knight: {
      mode: 'linear',
      angle: -0.58,          // -33 deg diagonal moonlight blade sweep (top-left -> bottom-right)
      revealMs: 2050,
      sweepPeriodMs: 4800,
      sweepDurationMs: 2450,
      phaseOffsetMs: 300,
      bandHalfWidth: 0.165,
      trailSkew: 2.1,        // lush silky trailing optical-blur wake behind gleaming blade
      tintCore: 'rgba(248,252,255,1)',
      tintHalo: 'rgba(164,194,255,0.96)',
      tintWarm: 'rgba(252,228,190,0.92)',
      bloomBase: 0.24,
      bloomSweep: 1.0,
      wideSweep: 0.92
    },
    angel: {
      mode: 'linear',
      angle: -0.96,          // soaring bottom-left -> top-right celestial ascent
      reverse: true,
      revealMs: 2150,
      sweepPeriodMs: 5200,
      sweepDurationMs: 2650,
      phaseOffsetMs: 1200,
      bandHalfWidth: 0.175,
      trailSkew: 2.2,
      tintCore: 'rgba(252,253,255,1)',
      tintHalo: 'rgba(176,200,255,0.96)',
      tintWarm: 'rgba(255,234,200,0.90)',
      bloomBase: 0.26,
      bloomSweep: 1.0,
      wideSweep: 0.96
    },
    eye: {
      mode: 'radial',
      cx: 0.50,
      cy: 0.49,
      aspectX: 0.56,         // elliptical iris-matched wavefront across wide 2.32:1 eye
      revealMs: 2100,
      sweepPeriodMs: 4600,
      sweepDurationMs: 2450,
      phaseOffsetMs: 700,
      bandHalfWidth: 0.165,
      trailSkew: 2.05,
      altLinearEvery: 2,     // alternates radial iris sonar pulse with wide lash-to-lash optical scan
      tintCore: 'rgba(248,252,255,1)',
      tintHalo: 'rgba(156,198,255,0.98)',
      tintWarm: 'rgba(252,224,184,0.92)',
      bloomBase: 0.25,
      bloomSweep: 1.0,
      wideSweep: 0.95
    },
    griffin: {
      mode: 'linear',
      angle: 0.48,           // kinetic surge sweeping upward-left along rampant strike pose
      reverse: true,
      revealMs: 1950,
      sweepPeriodMs: 4400,
      sweepDurationMs: 2250,
      phaseOffsetMs: 1600,
      bandHalfWidth: 0.16,
      trailSkew: 2.1,
      tintCore: 'rgba(250,252,255,1)',
      tintHalo: 'rgba(174,192,255,0.96)',
      tintWarm: 'rgba(254,226,188,0.92)',
      bloomBase: 0.24,
      bloomSweep: 1.0,
      wideSweep: 0.94
    }
  };

  // Precomputed silver-platinum RGB palettes (levels 0..15)
  const PALETTE = new Array(16);
  const PALETTE_SWEEP = new Array(16);
  const PALETTE_GLINT = new Array(16);
  for (let q = 0; q < 16; q++) {
    const lv = q / 15;
    const v = Math.round(28 + Math.pow(lv, 1.06) * 227);
    PALETTE[q] = `rgb(${Math.round(v * 0.96)},${Math.round(v * 0.98)},${Math.min(255, Math.round(v * 1.01))})`;
    // Cool platinum-ice crest boost
    const vs = Math.min(255, Math.round(v + 56 + (1 - lv) * 34));
    PALETTE_SWEEP[q] = `rgb(${Math.round(vs * 0.95)},${Math.round(vs * 0.98)},${vs})`;
    // Warm champagne-pearl peak highlight glint (cohesive with hero monument)
    const vg = Math.min(255, Math.round(v + 72));
    PALETTE_GLINT[q] = `rgb(${vg},${Math.round(vg * 0.96)},${Math.round(vg * 0.89)})`;
  }

  function hash(n) {
    let x = (n ^ 61) ^ (n >>> 16);
    x = x + (x << 3);
    x = x ^ (x >>> 4);
    x = Math.imul(x, 0x27d4eb2d);
    return ((x ^ (x >>> 15)) >>> 0) / 4294967296;
  }

  function clamp01(v) {
    return v < 0 ? 0 : (v > 1 ? 1 : v);
  }

  function easeOutQuint(t) {
    const u = 1 - clamp01(t);
    return 1 - u * u * u * u * u;
  }

  function easeInOutSine(t) {
    return 0.5 - 0.5 * Math.cos(Math.PI * clamp01(t));
  }

  // Smooth asymmetric cubic-bezier-like glide: brisk graceful acceleration into slow velvet deceleration
  function easeOpticalSweep(t) {
    const x = clamp01(t);
    const s = x * x * (3 - 2 * x);
    return s * 0.55 + (1 - Math.pow(1 - x, 2.35)) * 0.45;
  }

  function easeInOutCubic(t) {
    const x = clamp01(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  // Cross-browser, zero-artifact fast 3-pass separable box blur with exact shaded optical gain & tint
  function blurCanvasInPlace(canvas, radius, gain, rTint, gTint, bTint) {
    const w = canvas.width;
    const h = canvas.height;
    const r = Math.max(1, Math.min(36, Math.round(radius)));
    if (w < 4 || h < 4) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const img = ctx.getImageData(0, 0, w, h);
    const src = img.data;
    const tmp = new Uint8ClampedArray(src.length);
    const div = r * 2 + 1;

    for (let pass = 0; pass < 3; pass++) {
      for (let y = 0; y < h; y++) {
        const rowOff = y * w * 4;
        let sr = 0, sg = 0, sb = 0, sa = 0;
        for (let i = -r; i <= r; i++) {
          const cx = i < 0 ? 0 : (i >= w ? w - 1 : i);
          const p = rowOff + cx * 4;
          sr += src[p]; sg += src[p + 1]; sb += src[p + 2]; sa += src[p + 3];
        }
        for (let x = 0; x < w; x++) {
          const p = rowOff + x * 4;
          tmp[p] = (sr / div) | 0;
          tmp[p + 1] = (sg / div) | 0;
          tmp[p + 2] = (sb / div) | 0;
          tmp[p + 3] = (sa / div) | 0;

          const xAdd = x + r + 1 < w ? x + r + 1 : w - 1;
          const xSub = x - r > 0 ? x - r : 0;
          const pAdd = rowOff + xAdd * 4;
          const pSub = rowOff + xSub * 4;
          sr += src[pAdd] - src[pSub];
          sg += src[pAdd + 1] - src[pSub + 1];
          sb += src[pAdd + 2] - src[pSub + 2];
          sa += src[pAdd + 3] - src[pSub + 3];
        }
      }

      for (let x = 0; x < w; x++) {
        let sr = 0, sg = 0, sb = 0, sa = 0;
        for (let i = -r; i <= r; i++) {
          const cy = i < 0 ? 0 : (i >= h ? h - 1 : i);
          const p = (cy * w + x) * 4;
          sr += tmp[p]; sg += tmp[p + 1]; sb += tmp[p + 2]; sa += tmp[p + 3];
        }
        for (let y = 0; y < h; y++) {
          const p = (y * w + x) * 4;
          src[p] = (sr / div) | 0;
          src[p + 1] = (sg / div) | 0;
          src[p + 2] = (sb / div) | 0;
          src[p + 3] = (sa / div) | 0;

          const yAdd = y + r + 1 < h ? y + r + 1 : h - 1;
          const ySub = y - r > 0 ? y - r : 0;
          const pAdd = (yAdd * w + x) * 4;
          const pSub = (ySub * w + x) * 4;
          sr += tmp[pAdd] - tmp[pSub];
          sg += tmp[pAdd + 1] - tmp[pSub + 1];
          sb += tmp[pAdd + 2] - tmp[pSub + 2];
          sa += tmp[pAdd + 3] - tmp[pSub + 3];
        }
      }
    }

    // Re-normalize optical luminance with soft filmic shoulder + exact per-channel color tint (preserves 100% shading & alpha!)
    const g = gain || 1.0;
    const rt = rTint == null ? 1.0 : rTint;
    const gt = gTint == null ? 1.0 : gTint;
    const bt = bTint == null ? 1.0 : bTint;
    for (let i = 0; i < src.length; i += 4) {
      const a = src[i + 3];
      if (a === 0) continue;
      // Soft shoulder prevents dense white regions from clipping flat while lifting midtone bokeh!
      const nr = (src[i] / 255) * g * rt;
      const ng = (src[i + 1] / 255) * g * gt;
      const nb = (src[i + 2] / 255) * g * bt;
      const na = (a / 255) * g;
      src[i] = Math.min(255, Math.round((nr / (1 + nr * 0.42)) * 255));
      src[i + 1] = Math.min(255, Math.round((ng / (1 + ng * 0.42)) * 255));
      src[i + 2] = Math.min(255, Math.round((nb / (1 + nb * 0.42)) * 255));
      src[i + 3] = Math.min(255, Math.round((na / (1 + na * 0.35)) * 255));
    }

    ctx.putImageData(img, 0, 0);
  }

  function createPlateInstance(host) {
    const key = host.getAttribute('data-ascii-plate');
    const desktopPlate = plates[key];
    const mobilePlate = plates[key + '_mobile'] || null;
    if (!desktopPlate) return null;
    const cfg = CHOREO[key] || CHOREO.knight;

    host.innerHTML = '';
    const canvas = document.createElement('canvas');
    canvas.className = 'st-ascii-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(canvas);
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return null;

    // Pre-baked optical layers (alpha-transparent so additive/masked compositing stays razor-clean!)
    const sharpCanvas = document.createElement('canvas');
    const sctx = sharpCanvas.getContext('2d');
    const bloomNear = document.createElement('canvas');
    const bnctx = bloomNear.getContext('2d');
    const bloomWide = document.createElement('canvas');
    const bwctx = bloomWide.getContext('2d');
    // Working offscreen compositing buffer for masked sweep & blur layers
    const workCanvas = document.createElement('canvas');
    const wctx = workCanvas.getContext('2d');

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

      const cosA = Math.cos(cfg.angle || 0);
      const sinA = Math.sin(cfg.angle || 0);

      let idxCounter = 0;
      for (let r = 0; r < rows; r++) {
        const crow = chars[r];
        const lrow = lums[r];
        const ny = rows > 1 ? r / (rows - 1) : 0.5;
        for (let c = 0; c < cols; c++) {
          const ch = crow[c];
          if (ch === ' ') continue;
          const q = parseInt(lrow[c], 16) || 3;
          const nx = cols > 1 ? c / (cols - 1) : 0.5;
          const rnd = hash(idxCounter * 131 + r * 31 + c * 17);

          // Precompute normalized sweep coordinate [0..1] along sculpture's signature motion vector
          let sweepCoord;
          if (cfg.mode === 'radial') {
            const dx = (nx - cfg.cx) / (cfg.aspectX || 1);
            const dy = (ny - cfg.cy);
            sweepCoord = Math.min(1, Math.hypot(dx, dy) / 0.92);
          } else {
            const proj = (nx - 0.5) * cosA + (ny - 0.5) * sinA;
            const norm = clamp01(proj * 0.86 + 0.5);
            sweepCoord = cfg.reverse ? (1 - norm) : norm;
          }

          const cell = {
            c, r, ch, q, rnd,
            nx, ny,
            sweepCoord,
            x: 0, y: 0,
            charIdx: SHIMMER_CHARS.indexOf(ch)
          };
          active.push(cell);
          if (q >= 4 && q <= 14 && rnd > 0.74) {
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
    let liveEpoch = 0;
    let rafId = 0;

    // Smooth pointer optical lens + velocity wake trail
    let pointerInside = false;
    let targetPx = -999, targetPy = -999;
    let px = -999, py = -999;
    let vx = 0, vy = 0;
    let pointerEnergy = 0;
    const trail = []; // ring of recent pointer wake nodes

    // Click / tap radial shockwave pulses
    const pulses = [];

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

      const bw = Math.round(cssW * dpr);
      const bh = Math.round(cssH * dpr);
      canvas.width = bw;
      canvas.height = bh;
      sharpCanvas.width = bw;
      sharpCanvas.height = bh;
      workCanvas.width = bw;
      workCanvas.height = bh;

      // Downsampled optical blur buffers (fast bake + dreamy smooth bokeh!)
      bloomNear.width = Math.max(64, Math.round(cssW * 0.55));
      bloomNear.height = Math.max(64, Math.round(cssH * 0.55));
      bloomWide.width = Math.max(48, Math.round(cssW * 0.28));
      bloomWide.height = Math.max(48, Math.round(cssH * 0.28));

      // Leave 3.6% darkroom halo margin so volumetric blur never clips at the canvas border
      const padX = Math.max(10, Math.round(cssW * 0.036));
      const padY = Math.max(10, Math.round(cssH * 0.036));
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

      for (let i = 0; i < active.length; i++) {
        const cell = active[i];
        cell.x = originX + (cell.c + 0.5) * cellW;
        cell.y = originY + (cell.r + 0.5) * cellH;
      }

      bakeOpticalLayers();
      return true;
    }

    function bakeOpticalLayers() {
      if (!sctx || !sharpCanvas.width) return;

      // 1. Razor-sharp Retina ASCII plate on transparent canvas
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sctx.clearRect(0, 0, cssW, cssH);
      sctx.font = `400 ${fontSize.toFixed(2)}px ${FONT_FAMILY}`;
      sctx.textAlign = 'center';
      sctx.textBaseline = 'middle';

      for (let q = 3; q <= 15; q++) {
        sctx.fillStyle = PALETTE[q];
        for (let i = 0; i < active.length; i++) {
          const cell = active[i];
          if (cell.q !== q) continue;
          sctx.fillText(cell.ch, cell.x, cell.y);
        }
      }

      // 2. Tight Luminous Specular Halation Layer (bloomNear — shaded platinum-ice optical blur, zero whiteout!)
      const nW = bloomNear.width;
      const nH = bloomNear.height;
      bnctx.setTransform(1, 0, 0, 1, 0, 0);
      bnctx.clearRect(0, 0, nW, nH);
      bnctx.globalCompositeOperation = 'source-over';
      bnctx.drawImage(sharpCanvas, 0, 0, nW, nH);
      blurCanvasInPlace(bloomNear, Math.max(3, Math.round(Math.min(nW, nH) * 0.017)), 1.95, 0.94, 0.98, 1.08);

      // 3. Wide Ethereal Atmospheric Bokeh & Defocus Layer (bloomWide — sculpted silver-sapphire photographic bokeh!)
      const wW = bloomWide.width;
      const wH = bloomWide.height;
      bwctx.setTransform(1, 0, 0, 1, 0, 0);
      bwctx.clearRect(0, 0, wW, wH);
      bwctx.globalCompositeOperation = 'source-over';
      bwctx.drawImage(sharpCanvas, 0, 0, wW, wH);
      blurCanvasInPlace(bloomWide, Math.max(5, Math.round(Math.min(wW, wH) * 0.052)), 2.25, 0.72, 0.85, 1.15);

      cacheReady = true;
    }

    // Build a linear gradient aligned to a sweep angle spanning the canvas
    function makeOrientedLinearGradient(targetCtx, angle, reverse) {
      const cx = cssW * 0.5;
      const cy = cssH * 0.5;
      const dir = reverse ? -1 : 1;
      const cosA = Math.cos(angle) * dir;
      const sinA = Math.sin(angle) * dir;
      const halfSpan = (Math.abs(cosA) * cssW + Math.abs(sinA) * cssH) * 0.52;
      return targetCtx.createLinearGradient(
        cx - cosA * halfSpan, cy - sinA * halfSpan,
        cx + cosA * halfSpan, cy + sinA * halfSpan
      );
    }

    // Smooth analytical asymmetric comet-tail curve (C-infinity Gaussian — NEVER clips or snaps at 0/1!)
    function evalSweepBand(s, frontPos, halfWidth, trailSkew) {
      const d = s - frontPos;
      if (d >= 0) {
        const u = d / Math.max(0.004, halfWidth * 0.62);
        return Math.exp(-u * u * 1.45);
      }
      const u = (-d) / Math.max(0.004, halfWidth * trailSkew);
      return Math.exp(-u * u * 1.35);
    }

    // Composite a source canvas strictly through a smooth 20-stop feathered sweep mask (with optional directional motion-blur offset!)
    function compositeLinearSweep(sourceCanvas, angle, reverse, frontPos, halfWidth, trailSkew, alpha, blendMode, shiftPx) {
      if (alpha <= 0.005) return;
      const dir = reverse ? -1 : 1;
      const sxOff = (shiftPx || 0) * Math.cos(angle) * dir * dpr;
      const syOff = (shiftPx || 0) * Math.sin(angle) * dir * dpr;

      wctx.setTransform(1, 0, 0, 1, 0, 0);
      wctx.globalCompositeOperation = 'source-over';
      wctx.globalAlpha = 1;
      wctx.clearRect(0, 0, workCanvas.width, workCanvas.height);
      wctx.drawImage(sourceCanvas, sxOff, syOff, workCanvas.width, workCanvas.height);

      wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wctx.globalCompositeOperation = 'destination-in';
      const grad = makeOrientedLinearGradient(wctx, angle, reverse);
      let maxVal = 0;
      for (let k = 0; k <= 20; k++) {
        const s = k / 20;
        const a = evalSweepBand(s, frontPos, halfWidth, trailSkew);
        if (a > maxVal) maxVal = a;
        grad.addColorStop(s, `rgba(255,255,255,${a < 0.003 ? 0 : a.toFixed(4)})`);
      }
      if (maxVal < 0.006) return;

      wctx.fillStyle = grad;
      wctx.fillRect(0, 0, cssW, cssH);

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = blendMode || 'lighter';
      ctx.globalAlpha = alpha;
      ctx.drawImage(workCanvas, 0, 0);
      ctx.restore();
    }

    // Composite a source canvas strictly through a smooth 20-stop elliptical radial ring or aperture mask
    function compositeRadialSweep(sourceCanvas, cxFrac, cyFrac, aspectX, radiusFrac, halfWidth, trailSkew, alpha, blendMode, fillInside) {
      if (alpha <= 0.005) return;
      wctx.setTransform(1, 0, 0, 1, 0, 0);
      wctx.globalCompositeOperation = 'source-over';
      wctx.globalAlpha = 1;
      wctx.clearRect(0, 0, workCanvas.width, workCanvas.height);
      wctx.drawImage(sourceCanvas, 0, 0, workCanvas.width, workCanvas.height);

      const cx = cssW * cxFrac;
      const cy = cssH * cyFrac;
      const maxR = Math.hypot(cssW * 0.54, cssH * 0.54);
      const outerSpan = Math.max(0.08, radiusFrac + halfWidth * 1.4);
      const outerR = Math.max(8, maxR * outerSpan);

      wctx.save();
      wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wctx.globalCompositeOperation = 'destination-in';
      wctx.translate(cx, cy);
      wctx.scale(1 / (aspectX || 1), 1);

      const grad = wctx.createRadialGradient(0, 0, 0, 0, 0, outerR);
      let maxVal = 0;
      for (let k = 0; k <= 20; k++) {
        const s = k / 20;
        const rFrac = s * outerSpan;
        let a;
        if (fillInside) {
          const d = (rFrac - radiusFrac) / Math.max(0.01, halfWidth);
          a = d <= 0 ? 1 : Math.exp(-d * d * 2.2);
        } else {
          a = evalSweepBand(rFrac, radiusFrac, halfWidth, trailSkew);
        }
        if (a > maxVal) maxVal = a;
        grad.addColorStop(s, `rgba(255,255,255,${a < 0.003 ? 0 : a.toFixed(4)})`);
      }
      if (maxVal < 0.006) {
        wctx.restore();
        return;
      }

      wctx.fillStyle = grad;
      const pad = outerR + Math.max(cssW, cssH);
      wctx.fillRect(-pad, -pad, pad * 2, pad * 2);
      wctx.restore();

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = blendMode || 'lighter';
      ctx.globalAlpha = alpha;
      ctx.drawImage(workCanvas, 0, 0);
      ctx.restore();
    }

    // Composite a smooth 20-stop linear focus-pull reveal curtain (opaque behind frontPos, velvety Gaussian feather ahead)
    function compositeLinearCurtain(sourceCanvas, angle, reverse, frontPos, feather, alpha) {
      if (alpha <= 0.005) return;
      wctx.setTransform(1, 0, 0, 1, 0, 0);
      wctx.globalCompositeOperation = 'source-over';
      wctx.globalAlpha = 1;
      wctx.clearRect(0, 0, workCanvas.width, workCanvas.height);
      wctx.drawImage(sourceCanvas, 0, 0, workCanvas.width, workCanvas.height);

      wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wctx.globalCompositeOperation = 'destination-in';
      const grad = makeOrientedLinearGradient(wctx, angle, reverse);
      let maxVal = 0;
      for (let k = 0; k <= 20; k++) {
        const s = k / 20;
        const d = (s - frontPos) / Math.max(0.01, feather);
        const a = d <= 0 ? 1 : Math.exp(-d * d * 2.1);
        if (a > maxVal) maxVal = a;
        grad.addColorStop(s, `rgba(255,255,255,${a < 0.003 ? 0 : a.toFixed(4)})`);
      }
      if (maxVal < 0.006) return;

      wctx.fillStyle = grad;
      wctx.fillRect(0, 0, cssW, cssH);

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = alpha;
      ctx.drawImage(workCanvas, 0, 0);
      ctx.restore();
    }

    // Composite pointer aperture + velocity-stretched optical wake onto bloom layers
    function compositePointerHalo(centerX, centerY, radius, energy) {
      if (energy <= 0.015) return;
      wctx.setTransform(1, 0, 0, 1, 0, 0);
      wctx.globalCompositeOperation = 'source-over';
      wctx.globalAlpha = 1;
      wctx.clearRect(0, 0, workCanvas.width, workCanvas.height);
      wctx.drawImage(bloomNear, 0, 0, workCanvas.width, workCanvas.height);

      wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wctx.globalCompositeOperation = 'destination-in';
      const g = wctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius * 1.45);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.45, 'rgba(255,255,255,0.52)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      wctx.fillStyle = g;
      wctx.fillRect(0, 0, cssW, cssH);

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = energy * 0.95;
      ctx.drawImage(workCanvas, 0, 0);
      ctx.restore();

      // Secondary wide atmospheric glow trailing pointer wake nodes
      if (trail.length > 0) {
        wctx.setTransform(1, 0, 0, 1, 0, 0);
        wctx.globalCompositeOperation = 'source-over';
        wctx.globalAlpha = 1;
        wctx.clearRect(0, 0, workCanvas.width, workCanvas.height);
        wctx.drawImage(bloomWide, 0, 0, workCanvas.width, workCanvas.height);

        wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        wctx.globalCompositeOperation = 'destination-in';
        wctx.fillStyle = 'rgba(0,0,0,0)';
        // Draw soft additive circles into mask via screen/lighter on destination-in? Better: build single mask on work?
        // Simple & rock-solid: paint main cursor + tail ellipse radial gradient
        const tail = trail[0];
        const mx = (centerX + tail.x) * 0.5;
        const my = (centerY + tail.y) * 0.5;
        const span = Math.hypot(centerX - tail.x, centerY - tail.y);
        const wakeR = radius * 1.65 + span * 0.55;
        const gw = wctx.createRadialGradient(mx, my, 0, mx, my, wakeR);
        gw.addColorStop(0, 'rgba(255,255,255,0.92)');
        gw.addColorStop(0.55, 'rgba(255,255,255,0.34)');
        gw.addColorStop(1, 'rgba(0,0,0,0)');
        wctx.fillStyle = gw;
        wctx.fillRect(0, 0, cssW, cssH);

        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = energy * 0.65;
        ctx.drawImage(workCanvas, 0, 0);
        ctx.restore();
      }
    }

    // Highlight & gently shimmer individual Sohne Mono glyphs riding a sweep wavefront crest (100% additive — ZERO black box cutouts!)
    function drawWavefrontGlyphs(frontPos, halfWidth, intensity, now, modeOverride) {
      if (intensity <= 0.04) return;
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'lighter';
      ctx.font = `400 ${fontSize.toFixed(2)}px ${FONT_FAMILY}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const useHorizontal = modeOverride === 'horizontal';
      const band = halfWidth * 0.85;
      const tickPhase = now * 0.016;

      for (let i = 0; i < active.length; i++) {
        const cell = active[i];
        const coord = useHorizontal ? cell.nx : cell.sweepCoord;
        const dist = coord - frontPos;
        if (dist > band * 0.55 || dist < -band * 1.35) continue;

        const norm = dist >= 0
          ? 1 - dist / (band * 0.55)
          : 1 + dist / (band * 1.35);
        const crest = Math.pow(clamp01(norm), 1.65) * intensity;
        if (crest < 0.14) continue;

        let drawCh = cell.ch;
        if (crest > 0.36 && cell.charIdx >= 0) {
          const trig = Math.sin(tickPhase + cell.rnd * 47.0 + cell.c * 0.18);
          if (trig > 0.52) {
            const delta = trig > 0.85 ? 2 : 1;
            drawCh = SHIMMER_CHARS[Math.min(SHIMMER_CHARS.length - 1, cell.charIdx + delta)];
          }
        }

        // Peak armor/wing/iris specular highlights catch subtle warm champagne glint; rest gleams platinum-ice
        ctx.fillStyle = (cell.q >= 13 && crest > 0.55) ? PALETTE_GLINT[cell.q] : PALETTE_SWEEP[cell.q];
        ctx.globalAlpha = Math.min(0.88, 0.20 + crest * 0.68);
        ctx.fillText(drawCh, cell.x, cell.y);
      }
      ctx.restore();
    }

    function drawStatic() {
      if (!cacheReady) computeLayout();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Subtle darkroom ambient bloom behind static plate
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = cfg.bloomBase * 0.85;
      ctx.drawImage(bloomWide, 0, 0, canvas.width, canvas.height);
      ctx.restore();
      ctx.drawImage(sharpCanvas, 0, 0);
    }

    function renderFrame(now) {
      rafId = 0;
      if (!visible || pageHidden) return;

      if (reducedMotion) {
        drawStatic();
        return;
      }

      if (!cacheReady) computeLayout();

      // Clear frame to exact pure #000000
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // ────────────────────────────────────────────────────────────────────────
      // ACT I: CINEMATIC OPTICAL FOCUS-PULL & LUMINOUS BLADE SWEEP ENTRANCE
      // ────────────────────────────────────────────────────────────────────────
      if (!revealed) {
        if (!revealStart) revealStart = now;
        const rawT = clamp01((now - revealStart) / cfg.revealMs);
        // Smooth velvet S-curve so user visibly watches the full lens focus-pull & glowing sweep glide edge-to-edge!
        const eased = easeInOutCubic(rawT);
        const front = -0.22 + eased * 1.48;

        // 1. Shaded photographic bokeh silhouette blooms out of pure darkness BEFORE crisp glyphs lock in!
        const bokehFadeIn = clamp01(rawT / 0.22);
        const bokehExhale = 1 - Math.pow(clamp01((rawT - 0.52) / 0.48), 1.5);
        const bokehPresence = bokehFadeIn * (0.22 + 0.50 * bokehExhale) + eased * cfg.bloomBase;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.min(0.76, bokehPresence);
        ctx.drawImage(bloomWide, 0, 0, canvas.width, canvas.height);
        ctx.restore();

        // 2. Soft mid-blur optical halo sweeping ahead of razor-sharp focus curtain + gleaming crest blade
        const softLead = front + 0.16;
        const crestFade = Math.pow(Math.sin(rawT * Math.PI), 0.72);
        if (cfg.mode === 'radial') {
          compositeRadialSweep(bloomNear, cfg.cx, cfg.cy, cfg.aspectX, Math.max(0.01, softLead), 0.25, 1.5, (0.26 + 0.52 * (1 - rawT * 0.55)), 'lighter', true);
          compositeRadialSweep(sharpCanvas, cfg.cx, cfg.cy, cfg.aspectX, Math.max(0.01, front), 0.16, 1.0, 1, 'source-over', true);
          compositeRadialSweep(bloomWide, cfg.cx, cfg.cy, cfg.aspectX, Math.max(0.01, front - 0.045), cfg.bandHalfWidth * 1.7, 2.1, crestFade * 0.78, 'lighter', false);
          compositeRadialSweep(bloomNear, cfg.cx, cfg.cy, cfg.aspectX, Math.max(0.01, front), cfg.bandHalfWidth * 1.15, 1.9, crestFade * 0.92, 'lighter', false);
        } else {
          compositeLinearCurtain(bloomNear, cfg.angle, cfg.reverse, softLead, 0.23, 0.26 + 0.52 * (1 - rawT * 0.55));
          compositeLinearCurtain(sharpCanvas, cfg.angle, cfg.reverse, front, 0.14, 1);
          compositeLinearSweep(bloomWide, cfg.angle, cfg.reverse, front - 0.055, cfg.bandHalfWidth * 1.65, 2.1, crestFade * 0.78, 'lighter', -6.0);
          compositeLinearSweep(bloomNear, cfg.angle, cfg.reverse, front, cfg.bandHalfWidth * 1.15, 1.9, crestFade * 0.92, 'lighter', -3.0);
          compositeLinearSweep(bloomNear, cfg.angle, cfg.reverse, front - 0.02, cfg.bandHalfWidth * 0.95, 1.8, crestFade * 0.48, 'lighter', -7.5);
        }

        // 3. Live computational glyph lock gleaming along the focus frontier
        drawWavefrontGlyphs(front, cfg.bandHalfWidth * 1.15, crestFade, now, null);

        if (rawT >= 1) {
          revealed = true;
          liveEpoch = now;
        }
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      // ────────────────────────────────────────────────────────────────────────
      // ACT II: LIVING AMBIENT HALATION + CHOREOGRAPHED BLUR & LIGHT SWEEPS
      // ────────────────────────────────────────────────────────────────────────
      const elapsed = Math.max(0, now - liveEpoch + cfg.phaseOffsetMs);
      const cycleIndex = Math.floor(elapsed / cfg.sweepPeriodMs);
      const cycleTime = elapsed % cfg.sweepPeriodMs;

      // 1. Slow darkroom optical breath (lush atmospheric depth behind crisp glyphs)
      const breath = 0.5 + 0.5 * Math.sin(now * 0.00088 + (cfg.phaseOffsetMs * 0.001));
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = cfg.bloomBase * (0.72 + 0.52 * breath);
      ctx.drawImage(bloomWide, 0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = cfg.bloomBase * (0.36 + 0.28 * breath);
      ctx.drawImage(bloomNear, 0, 0, canvas.width, canvas.height);
      ctx.restore();

      // 2. Razor-sharp Retina Sohne Mono plate
      ctx.drawImage(sharpCanvas, 0, 0);

      // 3. Sparse quiet computational micro-shimmer (~1.6% of silhouette whispering alive, pure additive!)
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'lighter';
      ctx.font = `400 ${fontSize.toFixed(2)}px ${FONT_FAMILY}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const tick = Math.floor(now / 135);
      const shimmerCount = Math.min(shimmerPool.length, Math.max(20, Math.floor(active.length * 0.017)));
      const stride = Math.max(1, Math.floor(shimmerPool.length / shimmerCount));
      const phaseIdx = tick % stride;
      for (let i = phaseIdx; i < shimmerPool.length; i += stride) {
        const cell = shimmerPool[i];
        const wave = Math.sin(now * 0.0024 + cell.rnd * 41.0 + cell.c * 0.09 + cell.r * 0.13);
        if (wave < 0.65) continue;
        const shift = wave > 0.87 ? 1 : 0;
        const altCh = cell.charIdx >= 0
          ? SHIMMER_CHARS[Math.max(0, Math.min(SHIMMER_CHARS.length - 1, cell.charIdx + shift))]
          : cell.ch;
        ctx.fillStyle = PALETTE_SWEEP[Math.max(3, Math.min(15, cell.q))];
        ctx.globalAlpha = (wave - 0.65) * 1.3;
        ctx.fillText(altCh, cell.x, cell.y);
      }
      ctx.restore();

      // 4. Periodic Choreographed Blur & Luminous Light-Sweep Wave!
      if (cycleTime < cfg.sweepDurationMs) {
        const st = cycleTime / cfg.sweepDurationMs;
        const smoothPos = -0.26 + easeOpticalSweep(st) * 1.58;
        // Smooth bell envelope so the light sweep fades invisibly in and out of darkness
        const env = Math.pow(Math.sin(st * Math.PI), 0.62);
        const useAltHorizontal = Boolean(cfg.altLinearEvery && (cycleIndex % cfg.altLinearEvery === 1));

        if (cfg.mode === 'radial' && !useAltHorizontal) {
          const radPos = -0.08 + easeOpticalSweep(st) * 1.34;
          // Lush dreamy wide bokeh ring wake + blazing double-pass platinum-ice iris halo
          compositeRadialSweep(bloomWide, cfg.cx, cfg.cy, cfg.aspectX, Math.max(0.005, radPos - 0.055), cfg.bandHalfWidth * 1.85, cfg.trailSkew * 1.2, env * cfg.wideSweep, 'lighter', false);
          compositeRadialSweep(bloomNear, cfg.cx, cfg.cy, cfg.aspectX, Math.max(0.005, radPos), cfg.bandHalfWidth * 1.15, cfg.trailSkew, env * cfg.bloomSweep, 'lighter', false);
          compositeRadialSweep(bloomNear, cfg.cx, cfg.cy, cfg.aspectX, Math.max(0.005, radPos - 0.025), cfg.bandHalfWidth * 0.9, cfg.trailSkew * 1.1, env * 0.65, 'lighter', false);
          compositeRadialSweep(sharpCanvas, cfg.cx, cfg.cy, cfg.aspectX, Math.max(0.005, radPos + 0.01), cfg.bandHalfWidth * 0.45, 1.15, env * 0.72, 'lighter', false);
          drawWavefrontGlyphs(radPos, cfg.bandHalfWidth, env * 0.95, now, null);
        } else {
          const sweepAngle = useAltHorizontal ? 0.06 : cfg.angle;
          const sweepRev = useAltHorizontal ? false : cfg.reverse;
          // Trailing dreamy wide optical blur wake (sheared gracefully backward along sweep axis!)
          compositeLinearSweep(bloomWide, sweepAngle, sweepRev, smoothPos - 0.06, cfg.bandHalfWidth * 1.9, cfg.trailSkew * 1.2, env * cfg.wideSweep, 'lighter', -7.5);
          // Intense tight luminous platinum-ice sweep blade + dual anamorphic motion-blur smear!
          compositeLinearSweep(bloomNear, sweepAngle, sweepRev, smoothPos, cfg.bandHalfWidth * 1.1, cfg.trailSkew, env * cfg.bloomSweep, 'lighter', -3.0);
          compositeLinearSweep(bloomNear, sweepAngle, sweepRev, smoothPos - 0.028, cfg.bandHalfWidth * 1.25, cfg.trailSkew * 1.15, env * 0.72, 'lighter', -9.0);
          // Razor-hot gleaming core right on leading edge
          compositeLinearSweep(sharpCanvas, sweepAngle, sweepRev, smoothPos + 0.014, cfg.bandHalfWidth * 0.48, 1.2, env * 0.78, 'lighter', 0);
          // Live Sohne Mono wavefront glyph sheen & recalculation
          drawWavefrontGlyphs(smoothPos, cfg.bandHalfWidth, env * 0.95, now, useAltHorizontal ? 'horizontal' : null);
        }
      }

      // ────────────────────────────────────────────────────────────────────────
      // ACT III: INTERACTIVE POINTER OPTICAL LENS, VELOCITY WAKE & CLICK PULSES
      // ────────────────────────────────────────────────────────────────────────
      const targetEnergy = pointerInside ? 1 : 0;
      pointerEnergy += (targetEnergy - pointerEnergy) * 0.09;
      if (pointerInside) {
        const nextPx = px + (targetPx - px) * 0.20;
        const nextPy = py + (targetPy - py) * 0.20;
        vx = nextPx - px;
        vy = nextPy - py;
        px = nextPx;
        py = nextPy;
        trail.push({ x: px, y: py });
        if (trail.length > 7) trail.shift();
      } else if (trail.length > 0 && pointerEnergy < 0.04) {
        trail.length = 0;
      }

      if (pointerEnergy > 0.015) {
        const speedBoost = Math.min(34, Math.hypot(vx, vy) * 2.2);
        const radius = Math.max(76, Math.min(cssW, cssH) * 0.23) + speedBoost;
        const r2 = radius * radius;

        // Lush additive optical bloom & trailing wake masked to sculpture glyphs
        compositePointerHalo(px, py, radius, pointerEnergy);

        // Crisp illuminated glyph lens with smooth concentric optical ripple (pure additive — zero black box cutouts!)
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalCompositeOperation = 'lighter';
        ctx.font = `400 ${fontSize.toFixed(2)}px ${FONT_FAMILY}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < active.length; i++) {
          const cell = active[i];
          const dx = cell.x - px;
          const dy = cell.y - py;
          const d2 = dx * dx + dy * dy;
          if (d2 > r2) continue;

          const dist = Math.sqrt(d2);
          const falloff = Math.pow(1 - dist / radius, 1.35) * pointerEnergy;
          if (falloff < 0.08) continue;

          let ch = cell.ch;
          if (falloff > 0.30 && falloff < 0.78 && cell.charIdx >= 0) {
            const ripple = Math.sin(now * 0.013 - dist * 0.085 + cell.rnd * 14);
            if (ripple > 0.60) {
              ch = SHIMMER_CHARS[Math.min(SHIMMER_CHARS.length - 1, cell.charIdx + 1)];
            }
          }
          ctx.fillStyle = (falloff > 0.52 && cell.q >= 11) ? PALETTE_GLINT[cell.q] : PALETTE_SWEEP[cell.q];
          ctx.globalAlpha = Math.min(0.86, 0.18 + falloff * 0.68);
          ctx.fillText(ch, cell.x, cell.y);
        }
        ctx.restore();
      }

      // Click / Tap expanding radial optical blur shockwave pulses
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pulse = pulses[p];
        const pt = (now - pulse.start) / 1350;
        if (pt >= 1) {
          pulses.splice(p, 1);
          continue;
        }
        const rad = easeOutQuint(pt) * 1.28;
        const pEnv = Math.pow(1 - pt, 1.45);
        compositeRadialSweep(bloomWide, pulse.fx, pulse.fy, 1, Math.max(0.01, rad - 0.04), 0.18, 2.0, pEnv * 0.95, 'lighter', false);
        compositeRadialSweep(bloomNear, pulse.fx, pulse.fy, 1, Math.max(0.01, rad), 0.11, 1.75, pEnv * 1.15, 'lighter', false);
        compositeRadialSweep(sharpCanvas, pulse.fx, pulse.fy, 1, Math.max(0.01, rad + 0.01), 0.055, 1.2, pEnv * 0.72, 'lighter', false);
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

    host.addEventListener('pointerdown', (e) => {
      if (reducedMotion) return;
      const rect = host.getBoundingClientRect();
      const fx = clamp01((e.clientX - rect.left) / Math.max(1, rect.width));
      const fy = clamp01((e.clientY - rect.top) / Math.max(1, rect.height));
      pulses.push({ fx, fy, start: performance.now() });
      if (pulses.length > 3) pulses.shift();
      if (!rafId && visible && !pageHidden) rafId = requestAnimationFrame(renderFrame);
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
      }, { rootMargin: '-10px 0px', threshold: 0.08 }).observe(host);
    } else {
      visible = true;
    }

    function drawDormantGhost() {
      if (!cacheReady) computeLayout();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.08;
      ctx.drawImage(bloomWide, 0, 0, canvas.width, canvas.height);
      ctx.restore();
    }

    computeLayout();
    if (reducedMotion) {
      drawStatic();
    } else {
      drawDormantGhost();
    }

    return {
      rebake() {
        cacheReady = false;
        computeLayout();
        if (reducedMotion || revealed) {
          drawStatic();
        } else if (!visible) {
          drawDormantGhost();
        }
      },
      sync: syncLoop
    };
  }

  const instances = hosts.map(createPlateInstance).filter(Boolean);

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
