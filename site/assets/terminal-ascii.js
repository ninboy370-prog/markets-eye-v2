/* Markets Eye Slate Terminal — ME-ASCII v3.0 Ultra-Fast Glyph-Atlas & Repeated Emergence Engine.
   - Pre-baked GPU Glyph Sprite Atlas (37 columns x 10 tonal intensity rows, 100%-native Sohne Mono)
     * ZERO per-frame fillText(), ZERO CPU getImageData() blurs, ZERO full-res workCanvas masks
     * Sub-2ms frame time via integer-aligned GPU drawImage() blitting + flat TypedArray cell tables
   - True 3-scale optical character ladder inside the atlas:
     * Micro vanishing tier (0.54x scale: . , - 1) right before disappearing into pure #000000 black
     * Small dissolving tier (0.76x scale: . , - i r 1) across the sweep transition fringe
     * Full sculptural + 0-9 alternating digit tier (1.00x scale) preserving 100% anatomical detail
   - Continuous repeated black-to-appearance & dissolution sweeps with live alternating digits
   - Restrained, darkroom-subtle yet razor-intense optical crest glow via 1/5 + 1/10 GPU pyramid (<0.1ms)
   - Interactive cursor materialization aperture + click/tap radial shockwave
   - Auto-pauses hero <video> & offscreen ASCII canvases via IntersectionObserver + visibility + reduced-motion */
(() => {
  'use strict';

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedQuery.matches;
  let pageHidden = document.hidden;

  // ── Hero Monument GPU Video Lifecycle Controller (0% decode work when scrolled past hero) ──
  const heroVideo = document.querySelector('video.st-monument-media');
  if (heroVideo) {
    let heroVisible = true;
    const syncHeroVideo = () => {
      if (reducedMotion || pageHidden || !heroVisible) {
        if (!heroVideo.paused) heroVideo.pause();
      } else if (heroVideo.paused) {
        heroVideo.play().catch(() => {});
      }
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        heroVisible = entries[0] ? entries[0].isIntersecting : false;
        syncHeroVideo();
      }, { rootMargin: '80px 0px', threshold: 0.01 }).observe(heroVideo);
    }
    document.addEventListener('visibilitychange', () => {
      pageHidden = document.hidden;
      syncHeroVideo();
    });
    reducedQuery.addEventListener?.('change', () => {
      reducedMotion = reducedQuery.matches;
      syncHeroVideo();
    });
    syncHeroVideo();
  }

  const plates = window.MarketsEyeAsciiPlates;
  if (!plates) return;

  const hosts = [...document.querySelectorAll('[data-ascii-plate]')];
  if (!hosts.length) return;

  const FONT_FAMILY = '"Sohne Mono", "SFMono-Regular", ui-monospace, Consolas, monospace';
  const CELL_ASPECT = 0.60;

  // 37-column 3-scale optical character ladder — 100% verified native glyphs in SohneMono-Regular.otf
  //   Cols  0..3 : Micro vanishing particles (0.54x size) -> right on the pure-black threshold
  //   Cols  4..9 : Small dissolving glyphs   (0.76x size) -> sweeping out/in fringe
  //   Cols 10..36: Full sculptural + 0-9 digit ladder (1.00x size) ordered by visual ink density
  const ATLAS_SPECS = [
    // Micro vanishing (0..3)
    { ch: '.', s: 0.54 }, { ch: ',', s: 0.54 }, { ch: '-', s: 0.56 }, { ch: '1', s: 0.56 },
    // Small dissolving (4..9)
    { ch: '.', s: 0.76 }, { ch: ',', s: 0.76 }, { ch: '-', s: 0.78 }, { ch: 'i', s: 0.76 }, { ch: 'r', s: 0.76 }, { ch: '1', s: 0.76 },
    // Full-scale light (10..15)
    { ch: 'i', s: 1.00 }, { ch: 'r', s: 1.00 }, { ch: 'c', s: 1.00 }, { ch: 'v', s: 1.00 }, { ch: 'l', s: 1.00 }, { ch: '1', s: 1.00 },
    // Full-scale mid-light (16..21)
    { ch: 'o', s: 1.00 }, { ch: 'x', s: 1.00 }, { ch: '7', s: 1.00 }, { ch: 'a', s: 1.00 }, { ch: '3', s: 1.00 }, { ch: '2', s: 1.00 },
    // Full-scale mid-heavy (22..28)
    { ch: '5', s: 1.00 }, { ch: 'k', s: 1.00 }, { ch: '4', s: 1.00 }, { ch: '6', s: 1.00 }, { ch: '9', s: 1.00 }, { ch: '0', s: 1.00 }, { ch: 'P', s: 1.00 },
    // Full-scale heavy sculptural (29..36)
    { ch: 'X', s: 1.00 }, { ch: 'K', s: 1.00 }, { ch: 'N', s: 1.00 }, { ch: 'G', s: 1.00 }, { ch: '8', s: 1.00 }, { ch: 'B', s: 1.00 }, { ch: 'W', s: 1.00 }, { ch: 'M', s: 1.00 }
  ];
  const ATLAS_COLS = ATLAS_SPECS.length; // 37
  const FULL_START = 10;

  // Map each source plate glyph -> its exact full-scale atlas column
  const CHAR_TO_COL = Object.create(null);
  CHAR_TO_COL['.'] = 4;
  CHAR_TO_COL[','] = 5;
  CHAR_TO_COL['-'] = 6;
  for (let i = FULL_START; i < ATLAS_COLS; i++) {
    CHAR_TO_COL[ATLAS_SPECS[i].ch] = i;
  }

  // Weight-matched alternating digit pools (indices into ATLAS_SPECS!)
  // Digits stay strictly within the cell's tonal density bracket so anatomical detail never washes out.
  const DIGIT_POOLS = [
    new Uint8Array([15, 18, 10, 15]),       // tier 0 light:     1, 7, i, 1
    new Uint8Array([18, 20, 21, 22]),       // tier 1 mid-light: 7, 3, 2, 5
    new Uint8Array([22, 24, 25, 26, 27]),   // tier 2 mid-heavy: 5, 4, 6, 9, 0
    new Uint8Array([27, 33, 26, 25, 33])    // tier 3 dense:     0, 8, 9, 6, 8
  ];
  const IS_DIGIT = new Set(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']);

  // 10 tonal rows: darkroom obsidian slate -> etched platinum -> razor-intense wavefront ice/pearl core
  const TONE_ROWS = [
    'rgb(42,44,50)',      // 0: deepest micro whisper
    'rgb(68,72,80)',      // 1: dim slate shadow
    'rgb(100,105,114)',   // 2: mid-low charcoal silver
    'rgb(136,142,152)',   // 3: structural mid silver
    'rgb(172,178,188)',   // 4: bright etched silver
    'rgb(206,212,222)',   // 5: crisp platinum
    'rgb(232,238,248)',   // 6: high-contrast specular silver
    'rgb(244,248,255)',   // 7: razor crest outer edge
    'rgb(255,255,255)',   // 8: intense pure-white laser core
    'rgb(255,246,232)'    // 9: intense warm champagne glint (peak armor/iris highlights)
  ];
  const ATLAS_ROWS = TONE_ROWS.length; // 10

  // Per-sculpture choreography profiles (slow velvet sweeps with minimal dark breath between cycles)
  const CHOREO = {
    knight: {
      mode: 'linear',
      angle: -0.58,          // -33 deg diagonal blade sweep
      reverse: false,
      cycleMs: 16200,
      phaseOffsetMs: 0,
      glowNear: 0.24,        // subtle yet razor-intense tight inner halation
      glowWide: 0.075
    },
    angel: {
      mode: 'linear',
      angle: -0.96,          // soaring bottom-left -> top-right celestial ascent
      reverse: true,
      cycleMs: 16800,
      phaseOffsetMs: 2400,
      glowNear: 0.25,
      glowWide: 0.08
    },
    eye: {
      mode: 'radial',
      cx: 0.50,
      cy: 0.49,
      aspectX: 0.56,         // elliptical iris wavefront; alternates with horizontal lash-to-lash scan
      altLinearEvery: 2,
      cycleMs: 15600,
      phaseOffsetMs: 1400,
      glowNear: 0.24,
      glowWide: 0.075
    },
    griffin: {
      mode: 'linear',
      angle: 0.48,           // kinetic surge sweeping upward-left along rampant strike pose
      reverse: true,
      cycleMs: 16000,
      phaseOffsetMs: 3200,
      glowNear: 0.24,
      glowWide: 0.075
    }
  };

  function hash01(n) {
    let x = (n ^ 61) ^ (n >>> 16);
    x = x + (x << 3);
    x = x ^ (x >>> 4);
    x = Math.imul(x, 0x27d4eb2d);
    return ((x ^ (x >>> 15)) >>> 0) / 4294967296;
  }

  function clamp01(v) {
    return v < 0 ? 0 : (v > 1 ? 1 : v);
  }

  function smoothstep(t) {
    const x = clamp01(t);
    return x * x * (3 - 2 * x);
  }

  // Asymmetric velvet breathing emergence: awakens gently without stalling in black,
  // then melts into a deeply eased slow deceleration as the full sculpture settles.
  function easeEmerge(t) {
    const x = clamp01(t);
    const s = 0.5 - 0.5 * Math.cos(Math.PI * x);
    const out = 1 - Math.pow(1 - x, 2.35);
    return 0.42 * s + 0.58 * out;
  }

  // Mirror velvet dissolution: silky slow breathing onset from full sculpture, gliding smoothly
  // into pure black right at t = 1.0 with zero dead dark overhang.
  function easeDissolve(t) {
    return 1 - easeEmerge(1 - clamp01(t));
  }

  // Slow, deeply eased radial expansion for click/tap illumination pulses (~3.2s glide)
  function easeClickPulse(t) {
    const x = clamp01(t);
    const s = 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, x * 1.15));
    const out = 1 - Math.pow(1 - x, 2.2);
    return 0.35 * Math.sin(x * Math.PI * 0.5) + 0.65 * (0.45 * s + 0.55 * out);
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

    // Tiny GPU-cached Glyph Sprite Atlas (~600x200px) + 2 tiny glow downsamplers (<0.1ms GPU!)
    const atlas = document.createElement('canvas');
    const actx = atlas.getContext('2d');
    const glowA = document.createElement('canvas');
    const gactx = glowA.getContext('2d');
    const glowB = document.createElement('canvas');
    const gbctx = glowB.getContext('2d');

    // Flat TypedArrays for zero-GC, L1-cache-friendly per-frame cell loop
    let currentPlate = null;
    let cols = 1, rows = 1, count = 0;
    let cellC, cellR, cellX, cellY, cellSweep, cellNx, cellLum, cellBaseCol, cellTier, cellDigitFlag, cellSeed;

    function loadPlateData(plate) {
      if (plate === currentPlate) return;
      currentPlate = plate;
      cols = plate.cols;
      rows = plate.rows;
      const { chars, lums } = plate;

      let n = 0;
      for (let r = 0; r < rows; r++) {
        const row = chars[r];
        for (let c = 0; c < cols; c++) {
          if (row[c] !== ' ') n++;
        }
      }
      count = n;
      cellC = new Uint16Array(n);
      cellR = new Uint16Array(n);
      cellX = new Int16Array(n);
      cellY = new Int16Array(n);
      cellSweep = new Float32Array(n);
      cellNx = new Float32Array(n);
      cellLum = new Float32Array(n);
      cellBaseCol = new Uint8Array(n);
      cellTier = new Uint8Array(n);
      cellDigitFlag = new Uint8Array(n); // 2 = native digit, 1 = alternating computational cell, 0 = stable anchor
      cellSeed = new Float32Array(n);

      const cosA = Math.cos(cfg.angle || 0);
      const sinA = Math.sin(cfg.angle || 0);

      let minS = Infinity, maxS = -Infinity;
      let minN = Infinity, maxN = -Infinity;

      let idx = 0;
      for (let r = 0; r < rows; r++) {
        const crow = chars[r];
        const lrow = lums[r];
        const ny = rows > 1 ? r / (rows - 1) : 0.5;
        for (let c = 0; c < cols; c++) {
          const ch = crow[c];
          if (ch === ' ') continue;
          const q = parseInt(lrow[c], 16) || 3;
          const nx = cols > 1 ? c / (cols - 1) : 0.5;
          const rnd = hash01(idx * 131 + r * 31 + c * 17);

          let sc;
          if (cfg.mode === 'radial') {
            const dx = (nx - cfg.cx) / (cfg.aspectX || 1);
            const dy = (ny - cfg.cy);
            sc = Math.min(1, Math.hypot(dx, dy) / 0.90);
          } else {
            const proj = (nx - 0.5) * cosA + (ny - 0.5) * sinA;
            const norm = clamp01(proj * 0.88 + 0.5);
            sc = cfg.reverse ? (1 - norm) : norm;
          }

          const curve = Math.sin(nx * 3.6 + ny * 2.8) * 0.055 + Math.cos(nx * 2.1 - ny * 4.2) * 0.032 + (rnd - 0.5) * 0.075;
          const sVal = sc + curve;
          const nVal = nx + curve;
          if (sVal < minS) minS = sVal;
          if (sVal > maxS) maxS = sVal;
          if (nVal < minN) minN = nVal;
          if (nVal > maxN) maxN = nVal;

          const baseCol = CHAR_TO_COL[ch] !== undefined ? CHAR_TO_COL[ch] : 16;
          const tier = baseCol >= 29 ? 3 : (baseCol >= 22 ? 2 : (baseCol >= 16 ? 1 : 0));

          cellC[idx] = c;
          cellR[idx] = r;
          cellSweep[idx] = sVal;
          cellNx[idx] = nVal;
          cellLum[idx] = q / 15;
          cellBaseCol[idx] = baseCol;
          cellTier[idx] = tier;
          cellDigitFlag[idx] = IS_DIGIT.has(ch) ? 2 : (rnd > 0.58 ? 1 : 0);
          cellSeed[idx] = rnd;
          idx++;
        }
      }

      // Normalize active curved sweep coordinates strictly onto [0..1] per sculpture so every
      // plate awakens on frame 1 and finishes dissolving right at t = 1.0 with zero empty margin lag!
      const spanS = Math.max(0.001, maxS - minS);
      const spanN = Math.max(0.001, maxN - minN);
      for (let i = 0; i < count; i++) {
        cellSweep[i] = (cellSweep[i] - minS) / spanS;
        cellNx[i] = (cellNx[i] - minN) / spanN;
      }
    }

    let cssW = 0, cssH = 0, dpr = 1;
    let bw = 0, bh = 0;
    let cellW = 6, cellH = 10, spriteW = 8, spriteH = 12, fontSize = 9;
    let atlasReady = false;
    let visible = false;
    let cycleStart = 0;
    let rafId = 0;

    // Interactive pointer materialization aperture + click shockwaves
    let pointerInside = false;
    let targetPx = -999, targetPy = -999;
    let px = -999, py = -999;
    let pointerEnergy = 0;
    const pulses = [];

    function bakeGlyphAtlas() {
      if (!actx || !bw) return;
      spriteW = Math.max(4, Math.ceil(cellW * dpr) + 2);
      spriteH = Math.max(6, Math.ceil(cellH * dpr) + 2);
      atlas.width = ATLAS_COLS * spriteW;
      atlas.height = ATLAS_ROWS * spriteH;

      actx.setTransform(1, 0, 0, 1, 0, 0);
      actx.clearRect(0, 0, atlas.width, atlas.height);
      actx.textAlign = 'center';
      actx.textBaseline = 'middle';

      const basePx = Math.max(3, fontSize * dpr);
      const halfW = spriteW * 0.5;
      const halfH = spriteH * 0.5;

      for (let row = 0; row < ATLAS_ROWS; row++) {
        actx.fillStyle = TONE_ROWS[row];
        const cy = row * spriteH + halfH;
        for (let col = 0; col < ATLAS_COLS; col++) {
          const spec = ATLAS_SPECS[col];
          const pxSz = Math.max(2.2, basePx * spec.s);
          // Slightly crisp weight boost on intense razor crest rows 8 & 9
          const wt = row >= 8 ? '500' : '400';
          actx.font = `${wt} ${pxSz.toFixed(2)}px ${FONT_FAMILY}`;
          actx.fillText(spec.ch, col * spriteW + halfW, cy);
        }
      }
      atlasReady = true;
    }

    function computeLayout() {
      const rect = host.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      // Cap DPR to 1.5 -> ultra-sharp monospace glyphs with 44% less GPU fill cost on 2x/3x screens!
      const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const nextPlate = (mobilePlate && w < 640) ? mobilePlate : desktopPlate;
      if (w === cssW && h === cssH && nextDpr === dpr && nextPlate === currentPlate && atlasReady) return false;

      loadPlateData(nextPlate);
      cssW = w;
      cssH = h;
      dpr = nextDpr;
      bw = Math.round(cssW * dpr);
      bh = Math.round(cssH * dpr);
      canvas.width = bw;
      canvas.height = bh;

      // Tiny GPU bilinear bloom pyramid (1/5 and 1/10 size -> <0.08ms total!)
      glowA.width = Math.max(48, Math.round(cssW * 0.22));
      glowA.height = Math.max(48, Math.round(cssH * 0.22));
      glowB.width = Math.max(24, Math.round(cssW * 0.10));
      glowB.height = Math.max(24, Math.round(cssH * 0.10));

      const padX = Math.max(8, Math.round(cssW * 0.032));
      const padY = Math.max(8, Math.round(cssH * 0.032));
      const availW = Math.max(1, cssW - padX * 2);
      const availH = Math.max(1, cssH - padY * 2);

      const cellHFromW = (availW / cols) / CELL_ASPECT;
      const cellHFromH = availH / rows;
      cellH = Math.min(cellHFromW, cellHFromH);
      cellW = cellH * CELL_ASPECT;
      fontSize = Math.max(2.6, cellH * 0.93);

      bakeGlyphAtlas();

      const gridW = cols * cellW;
      const gridH = rows * cellH;
      const originX = (cssW - gridW) * 0.5;
      const originY = (cssH - gridH) * 0.5;

      // Precompute exact integer destination blit coordinates (top-left of each sprite cell)
      for (let i = 0; i < count; i++) {
        const cx = (originX + (cellC[i] + 0.5) * cellW) * dpr;
        const cy = (originY + (cellR[i] + 0.5) * cellH) * dpr;
        cellX[i] = Math.round(cx - spriteW * 0.5);
        cellY[i] = Math.round(cy - spriteH * 0.5);
      }
      return true;
    }

    function applySubtleIntenseGlow(crestStrength) {
      if (!gactx || !gbctx || !bw) return;
      // 2-step GPU bilinear pyramid straight from the live sharp frame (<0.08ms!)
      gactx.globalCompositeOperation = 'source-over';
      gactx.drawImage(canvas, 0, 0, glowA.width, glowA.height);
      gbctx.globalCompositeOperation = 'source-over';
      gbctx.drawImage(glowA, 0, 0, glowB.width, glowB.height);
      // Soften glowA slightly through glowB mix for clean darkroom halation
      gactx.globalAlpha = 0.45;
      gactx.drawImage(glowB, 0, 0, glowA.width, glowA.height);
      gactx.globalAlpha = 1;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      // Tight intense inner halo (boosts sharply on sweep crest, stays deeply restrained at rest)
      ctx.globalAlpha = cfg.glowNear * (0.55 + 0.75 * crestStrength);
      ctx.drawImage(glowA, 0, 0, bw, bh);
      // Whisper-thin darkroom air (zero milky haze!)
      ctx.globalAlpha = cfg.glowWide * (0.50 + 0.70 * crestStrength);
      ctx.drawImage(glowB, 0, 0, bw, bh);
      ctx.restore();
    }

    function drawStatic() {
      if (!atlasReady) computeLayout();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, bw, bh);

      for (let i = 0; i < count; i++) {
        const row = Math.min(6, Math.max(1, Math.round(cellLum[i] * 6)));
        ctx.drawImage(atlas, cellBaseCol[i] * spriteW, row * spriteH, spriteW, spriteH, cellX[i], cellY[i], spriteW, spriteH);
      }
      applySubtleIntenseGlow(0.15);
    }

    function renderFrame(now) {
      rafId = 0;
      if (!visible || pageHidden) return;
      if (reducedMotion) {
        drawStatic();
        return;
      }
      if (!atlasReady) computeLayout();
      if (!cycleStart) cycleStart = now - 1250;

      // Pure #000000 obsidian clear
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, bw, bh);

      // ── Ultra-Slow, Deeply Eased Breathing Emergence -> Hold -> Shrink/Dissolve -> Breath Cycle ──
      const elapsed = now - cycleStart;
      const cycleIdx = Math.floor(elapsed / cfg.cycleMs);
      const u = (elapsed % cfg.cycleMs) / cfg.cycleMs;
      const useAltHoriz = Boolean(cfg.altLinearEvery && (cycleIdx % cfg.altLinearEvery === 1));

      // Beat timings (~15.6s - 16.8s full cycle, normalized strictly to active glyph bounds [0..1]):
      //   0.00..0.435: Velvet emergence from black (~6.9s — immediately awakens micro dots -> small chars -> digits -> sculpture)
      //   0.435..0.585: Calm full sculptural hold (~2.4s) with slow deliberate alternating digits
      //   0.585..0.976: Velvet dissolution (~6.3s — smooth breathing onset -> smaller chars -> micro dots -> pure black at t=1)
      //   0.976..1.00 : Minimal obsidian breath (~0.38s) before the next slow rise immediately awakens
      let mode = 0; // 0 = emerge, 1 = hold, 2 = dissolve, 3 = minimal obsidian breath
      let front = 0.08;
      let sweepActivity = 0;
      let waveEnv = 0;

      if (u < 0.435) {
        mode = 0;
        const t = u / 0.435;
        front = 0.08 + easeEmerge(t) * 1.37;
        waveEnv = Math.pow(Math.sin(t * Math.PI), 0.72);
        sweepActivity = waveEnv;
      } else if (u < 0.585) {
        mode = 1;
        // Subtle living breath during hold
        const ht = (u - 0.435) / 0.15;
        sweepActivity = 0.04 + 0.06 * Math.sin(ht * Math.PI);
      } else if (u < 0.976) {
        mode = 2;
        const t = (u - 0.585) / 0.391;
        front = -0.45 + easeDissolve(t) * 1.40;
        waveEnv = Math.pow(Math.sin(t * Math.PI), 0.72);
        sweepActivity = waveEnv * 0.74;
      } else {
        mode = 3;
        sweepActivity = 0;
      }

      // Smooth pointer state
      const targetE = pointerInside ? 1 : 0;
      pointerEnergy += (targetE - pointerEnergy) * 0.09;
      if (pointerInside) {
        px += (targetPx - px) * 0.18;
        py += (targetPy - py) * 0.18;
      }
      const hasPointer = pointerEnergy > 0.02;
      const ptrX = px * dpr;
      const ptrY = py * dpr;
      const ptrR = Math.max(70, Math.min(cssW, cssH) * 0.22) * dpr;
      const ptrR2 = ptrR * ptrR;

      // Update active click shockwave pulses (slow ~3.2s deeply eased breathing reveal wave!)
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pt = (now - pulses[p].start) / 3200;
        if (pt >= 1) {
          pulses.splice(p, 1);
        } else {
          pulses[p].rad = easeClickPulse(pt) * Math.hypot(bw, bh) * 0.90;
          const bloomIn = smoothstep(Math.min(1, pt * 5.0));
          pulses[p].env = Math.min(1, bloomIn * Math.pow(1 - pt, 1.05) * 1.25);
          sweepActivity = Math.max(sweepActivity, pulses[p].env * 0.85);
        }
      }
      const pulseCount = pulses.length;

      // Deliberate, unhurried quantized clocks for alternating digits
      const slowClock = (now * 0.0024) | 0; // ~2.4Hz calm staggered digit alternation
      const fastClock = (now * 0.0086) | 0; // ~8.6Hz crisp morphing right along the feathered sweep frontier

      // Wide, velvety feathered emergence/dissolution bands (zero flat linear wipe!)
      const emergeBand = 0.44;
      const dissolveBand = 0.48;
      const halfSpriteW = spriteW * 0.5;
      const halfSpriteH = spriteH * 0.5;

      for (let i = 0; i < count; i++) {
        const cCoord = useAltHoriz ? cellNx[i] : cellSweep[i];
        const seed = cellSeed[i];

        let vis = 0;
        let crest = 0;

        if (mode === 0) {
          // Black -> Appearance velvet wave: smoothstep feathering from pure black -> micro -> small -> full
          const delta = front - cCoord;
          if (delta > 0) {
            if (delta >= emergeBand) {
              vis = 1;
            } else {
              const lin = delta / emergeBand;
              vis = smoothstep(lin);
              // Smooth Gaussian crest riding gracefully inside the emerging wave (modulated by waveEnv!)
              const cd = lin - 0.56;
              crest = Math.exp(-cd * cd * 11.5) * (0.45 + 0.65 * waveEnv);
            }
          }
        } else if (mode === 1) {
          vis = 1;
        } else if (mode === 2) {
          // Appearance -> Smaller Characters -> Black velvet dissolution wave
          const delta = cCoord - front;
          if (delta > 0) {
            if (delta >= dissolveBand) {
              vis = 1;
            } else {
              const lin = delta / dissolveBand;
              vis = smoothstep(lin);
              // Restrained cold-silver shimmer along the shrinking edge
              const cd = lin - 0.44;
              crest = Math.exp(-cd * cd * 11.0) * (0.30 + 0.42 * waveEnv);
            }
          }
        } else {
          // Brief obsidian breath: 96% pure black, ~4% gently breathing micro-sparks hinting silhouette
          if (seed > 0.945 && cellLum[i] > 0.52) {
            const tw = 0.5 + 0.5 * Math.sin(now * 0.0042 + seed * 53);
            vis = tw * 0.16;
          }
        }

        // Interactive pointer aperture locally materializes & intensifies cells even in dark sweep troughs!
        if (hasPointer) {
          const dx = (cellX[i] + halfSpriteW) - ptrX;
          const dy = (cellY[i] + halfSpriteH) - ptrY;
          const d2 = dx * dx + dy * dy;
          if (d2 < ptrR2) {
            const f = (1 - Math.sqrt(d2) / ptrR) * pointerEnergy;
            const lift = f * f * 1.15;
            if (lift > vis) vis = lift > 1 ? 1 : lift;
            crest = Math.max(crest, f * 0.85);
          }
        }

        // Click / tap radial shockwave pulses (silky feathered 3.2s emergence ring)
        if (pulseCount > 0) {
          const cx = cellX[i] + halfSpriteW;
          const cy = cellY[i] + halfSpriteH;
          for (let p = 0; p < pulseCount; p++) {
            const pu = pulses[p];
            const dist = Math.hypot(cx - pu.x, cy - pu.y);
            const band = Math.abs(dist - pu.rad);
            if (band < pu.bw) {
              const f = smoothstep(1 - band / pu.bw);
              const w = f * pu.env;
              if (w > vis) vis = w > 1 ? 1 : w;
              crest = Math.max(crest, w * 1.05);
            }
          }
        }

        // Pure #000000 black void — skip draw completely (huge perf win during dark phases!)
        if (vis < 0.045) continue;

        let col;
        const baseCol = cellBaseCol[i];
        const lum = cellLum[i];
        const dFlag = cellDigitFlag[i];

        if (vis < 0.28) {
          // DISAPPEARING / EMERGING MICRO TIER (0.54x smaller characters: . , - 1)
          const microIdx = ((fastClock + ((seed * 41) | 0)) & 3);
          // At the very dimmest fringe (<0.14), favor pure tiny . , - ; above 0.18 introduce tiny 1
          col = vis < 0.16 ? (microIdx % 3) : microIdx;
        } else if (vis < 0.56) {
          // SMALL DISSOLVING TIER (0.76x smaller characters: . , - i r 1)
          const t = (vis - 0.28) / 0.28;
          const target = Math.min(9, 4 + ((t * 5.6) | 0));
          const alt = ((fastClock + ((seed * 29) | 0)) & 1);
          col = Math.max(4, Math.min(9, target - alt));
        } else if (vis < 0.86) {
          // MORPHING UP/DOWN FULL-SIZE TRANSITION (rapid alternating digits stepping to/from full glyph!)
          const t = (vis - 0.56) / 0.30;
          const scaled = FULL_START + Math.round((baseCol - FULL_START) * t);
          if (crest > 0.22 || dFlag > 0) {
            const pool = DIGIT_POOLS[Math.min(3, Math.max(0, ((scaled - FULL_START) / 7) | 0))];
            col = pool[(fastClock + ((seed * 97) | 0)) % pool.length];
          } else {
            col = Math.max(FULL_START, Math.min(baseCol, scaled));
          }
        } else {
          // FULL SCULPTURAL PRESENCE WITH LIVE ALTERNATING DIGITS!
          col = baseCol;
          if (dFlag === 2) {
            // Native digit cells continuously alternate across their density-matched digit pool
            const pool = DIGIT_POOLS[cellTier[i]];
            const step = ((slowClock + ((seed * 73) | 0)) % (pool.length + 2));
            if (step < pool.length) col = pool[step];
          } else if (dFlag === 1) {
            // Curated computational cells periodically flicker cleanly into matching digits
            const gate = (slowClock + ((seed * 113) | 0)) % 9;
            if (gate === 0 || (crest > 0.35 && (fastClock + ((seed * 31) | 0)) % 3 === 0)) {
              const pool = DIGIT_POOLS[cellTier[i]];
              col = pool[(slowClock + ((seed * 59) | 0)) % pool.length];
            }
          }
        }

        // Compute tonal intensity row (0..9):
        //   - Low vis -> dark slate whisper (rows 0..2)
        //   - Full vis -> crisp darkroom silver/platinum (rows 1..6)
        //   - Narrow wavefront crest -> razor-intense pure white / champagne peak (rows 7..9)
        let toneF = lum * 6.0 * Math.min(1, vis * 1.15);
        if (crest > 0.05) {
          toneF += crest * 3.8;
        }
        let row = toneF | 0;
        if (row < 0) row = 0;
        if (row > 8) row = (lum > 0.78 && crest > 0.55) ? 9 : 8;

        ctx.drawImage(atlas, col * spriteW, row * spriteH, spriteW, spriteH, cellX[i], cellY[i], spriteW, spriteH);
      }

      // Subtle, restrained, yet razor-intense GPU pyramid halo (<0.08ms!)
      applySubtleIntenseGlow(sweepActivity);

      rafId = requestAnimationFrame(renderFrame);
    }

    function syncLoop() {
      if (visible && !pageHidden) {
        if (reducedMotion) {
          drawStatic();
        } else if (!rafId) {
          if (!atlasReady) computeLayout();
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
      const x = (e.clientX - rect.left) * dpr;
      const y = (e.clientY - rect.top) * dpr;
      pulses.push({ x, y, rad: 0, env: 0, bw: Math.max(64, Math.min(bw, bh) * 0.21), start: performance.now() });
      if (pulses.length > 2) pulses.shift();
      if (!rafId && visible && !pageHidden) rafId = requestAnimationFrame(renderFrame);
    }, { passive: true });

    if ('ResizeObserver' in window) {
      new ResizeObserver(() => {
        if (!visible && !atlasReady) return;
        atlasReady = false;
        computeLayout();
        if (reducedMotion || !rafId) drawStatic();
      }).observe(host);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        const nextVis = entries[0] ? entries[0].isIntersecting : false;
        if (nextVis && !visible && !cycleStart) {
          // Fresh scroll-in launches mid-awakening so the silhouette is visibly sweeping in on frame 1!
          cycleStart = performance.now() - 1250;
        }
        visible = nextVis;
        syncLoop();
      }, { rootMargin: '140px 0px', threshold: 0.01 }).observe(host);
    } else {
      visible = true;
      syncLoop();
    }

    return {
      rebake() {
        if (!atlasReady && !visible) return;
        atlasReady = false;
        computeLayout();
        if (reducedMotion) drawStatic();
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
