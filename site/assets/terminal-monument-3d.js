/* Markets Eye Slate Terminal — ME-MONUMENT 3D ASCII Engine v2.0 (WebGL Real-Time GPU).
   - High-resolution true real-time 3D breathing architectural corpus rendered live at 60-120fps:
     * 7-rail receding architectural perspective stele monolith (7 vertical rail pairs, 11 top
       louver slats, clean bottom perspective floor trapezoid) rendered cleanly with full
       top/bottom breathing margin and typeset live in Sohne Mono structural glyphs (| - / \ +)
       that rotate and converge in true 3D perspective!
     * Translucent woven silk double-scalloped crown chalice, diagonal upper-left shoulder drape,
       inner chalice collar, and sloped mid-right woven gossamer wing
     * Plump rounded C-curled S-wave bolster cloth + bright front lip + wide open hanging
       pearl-dot skirt + seamless organic right unfurling contours (ONE unified breathing corpus)
     * Tight granular volcanic obsidian rupture + jagged mineral shards + lower abyssal ash
     * Rich darkroom mineral prism dispersion nebula (warm champagne -> icy cyan -> sapphire -> violet)
     * Whisper-subtle 3D deep-space parallax dust motes (. , - 1) selling immediate 3D volume
   - Crisp high-resolution 3-scale Sohne Mono GPU Glyph Atlas (micro 0.54x -> small 0.76x ->
     full 1.00x sculptural + live density-matched 0-9 alternating digits + 5 wireframe glyphs)
   - Interactive Apple critically damped spring 3D parallax + drag-to-orbit (±62° yaw, ±25° pitch)
     with release velocity handoff + slow 3.2s deeply eased click/tap crystallization pulse
   - Restrained darkroom-intense 2-pass GPU optical halation + guaranteed pure #000000 perimeter
   - Auto-pauses via IntersectionObserver + visibilitychange + honors prefers-reduced-motion */
(() => {
  'use strict';

  const host = document.querySelector('[data-monument-3d]');
  if (!host) return;

  const reducedQuery = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = Boolean(reducedQuery && reducedQuery.matches);
  let pageHidden = document.hidden;

  const FONT_FAMILY = '"Sohne Mono", "SFMono-Regular", ui-monospace, Consolas, monospace';
  const CELL_ASPECT = 0.60;

  // 42-column Sohne Mono 3-scale optical glyph ladder + 5 architectural stele wireframe glyphs
  //   0..3   : Micro vanishing tier (0.54x)  -> . , - 1
  //   4..9   : Small dissolving tier (0.76x) -> . , - i r 1
  //   10..36 : Full sculptural + 0-9 digit ladder (1.00x) harmonized with ME-ASCII plates below
  //   37..41 : Crisp 3D stele architectural wireframe glyphs -> | - / \ +
  const ATLAS_SPECS = [
    // Micro (0..3)
    { ch: '.', s: 0.54, w: 400 }, { ch: ',', s: 0.54, w: 400 }, { ch: '-', s: 0.56, w: 400 }, { ch: '1', s: 0.56, w: 400 },
    // Small (4..9)
    { ch: '.', s: 0.76, w: 400 }, { ch: ',', s: 0.76, w: 400 }, { ch: '-', s: 0.78, w: 400 }, { ch: 'i', s: 0.76, w: 400 }, { ch: 'r', s: 0.76, w: 400 }, { ch: '1', s: 0.76, w: 400 },
    // Full light (10..15)
    { ch: 'i', s: 1.00, w: 400 }, { ch: 'r', s: 1.00, w: 400 }, { ch: 'c', s: 1.00, w: 400 }, { ch: 'v', s: 1.00, w: 400 }, { ch: 'l', s: 1.00, w: 400 }, { ch: '1', s: 1.00, w: 400 },
    // Full mid-light (16..21)
    { ch: 'o', s: 1.00, w: 400 }, { ch: 'x', s: 1.00, w: 400 }, { ch: '7', s: 1.00, w: 400 }, { ch: 'a', s: 1.00, w: 400 }, { ch: '3', s: 1.00, w: 400 }, { ch: '2', s: 1.00, w: 400 },
    // Full mid-heavy (22..28)
    { ch: '5', s: 1.00, w: 400 }, { ch: 'k', s: 1.00, w: 400 }, { ch: '4', s: 1.00, w: 400 }, { ch: '6', s: 1.00, w: 400 }, { ch: '9', s: 1.00, w: 400 }, { ch: '0', s: 1.00, w: 400 }, { ch: 'P', s: 1.00, w: 400 },
    // Full heavy sculptural (29..36)
    { ch: 'X', s: 1.00, w: 400 }, { ch: 'K', s: 1.00, w: 400 }, { ch: 'N', s: 1.00, w: 400 }, { ch: 'G', s: 1.00, w: 400 }, { ch: '8', s: 1.00, w: 500 }, { ch: 'B', s: 1.00, w: 500 }, { ch: 'W', s: 1.00, w: 500 }, { ch: 'M', s: 1.00, w: 500 },
    // Structural 3D Stele Wireframe (37..41)
    { ch: '|', s: 1.06, w: 400 }, { ch: '-', s: 1.06, w: 400 }, { ch: '/', s: 1.06, w: 400 }, { ch: '\\', s: 1.06, w: 400 }, { ch: '+', s: 0.96, w: 400 }
  ];
  const ATLAS_COLS = ATLAS_SPECS.length; // 42

  /* ---------- Deterministic Seeded PRNG (Mulberry32 + Box-Muller Gaussian) ---------- */
  function createRng(seed) {
    let a = seed >>> 0;
    function next() {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    return {
      uniform(lo = 0, hi = 1) { return lo + next() * (hi - lo); },
      normal(mean = 0, std = 1) {
        const u1 = Math.max(1e-7, next());
        const u2 = next();
        return mean + std * Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      }
    };
  }

  /* ---------- Apple Critically Damped Spring Physics (response, dampingRatio) ---------- */
  function createSpring(initial, response = 0.68, dampingRatio = 1.0) {
    let x = initial;
    let v = 0;
    let target = initial;
    const omega = (2 * Math.PI) / Math.max(0.1, response);
    const k = omega * omega;
    const c = 2 * dampingRatio * omega;
    return {
      setTarget(t) { target = t; },
      snap(val) { x = val; target = val; v = 0; },
      addVelocity(dv) { v += dv; },
      step(dt) {
        const clamped = Math.min(0.032, Math.max(0.001, dt));
        const sub = Math.max(1, Math.ceil(clamped / 0.004));
        const h = clamped / sub;
        for (let i = 0; i < sub; i++) {
          const f = k * (target - x) - c * v;
          v += f * h;
          x += v * h;
        }
        return x;
      },
      get value() { return x; },
      get velocity() { return v; }
    };
  }

  /* ---------- 3D Camera & Perspective Projection Matrix ---------- */
  function buildViewProj(yaw, pitch, dist, aspect, fovDeg = 32.0, targetY = -0.01) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const ex = sy * cp * dist;
    const ey = sp * dist * 0.60 + targetY;
    const ez = cy * cp * dist;

    let fx = -ex, fy = targetY - ey, fz = -ez;
    const fl = Math.hypot(fx, fy, fz) || 1;
    fx /= fl; fy /= fl; fz /= fl;

    let rx = -fz, ry = 0, rz = fx;
    const rl = Math.hypot(rx, ry, rz) || 1;
    rx /= rl; rz /= rl;

    const ux = ry * fz - rz * fy;
    const uy = rz * fx - rx * fz;
    const uz = rx * fy - ry * fx;

    const f = 1.0 / Math.tan((fovDeg * Math.PI) / 360);
    const near = 0.5, far = 20.0;
    const nf = 1.0 / (near - far);

    const m = new Float32Array(16);
    const tx = -(rx * ex + ry * ey + rz * ez);
    const ty = -(ux * ex + uy * ey + uz * ez);
    const tz = (fx * ex + fy * ey + fz * ez);

    const p00 = f / aspect;
    const p11 = f;
    const p22 = (far + near) * nf;
    const p23 = 2 * far * near * nf;

    m[0] = p00 * rx;  m[1] = p11 * ux;  m[2]  = -p22 * fx; m[3]  = fx;
    m[4] = p00 * ry;  m[5] = p11 * uy;  m[6]  = -p22 * fy; m[7]  = fy;
    m[8] = p00 * rz;  m[9] = p11 * uz;  m[10] = -p22 * fz; m[11] = fz;
    m[12] = p00 * tx; m[13] = p11 * ty; m[14] = p22 * tz + p23; m[15] = -tz;
    return m;
  }

  /* ---------- Exact Monument 3D Geometry Builders (Monumental Width + Full Margin) ---------- */
  const SCALE_X = 1.14; // Bold, sculptural width inside the high-res ASCII grid

  function softClamp(x, limit = 0.442, knee = 0.402) {
    const ax = Math.abs(x);
    if (ax <= knee) return x;
    const span = Math.max(1e-4, limit - knee);
    return Math.sign(x) * (knee + span * Math.tanh((ax - knee) / (span * 1.4)));
  }

  function buildMonumentGeometry() {
    // Vertex layout (10 floats / 40 bytes per particle):
    //   [x, y, z, r, g, b, alpha, sizePx, freedom, curlAmp]
    const addVerts = [];
    const darkVerts = [];
    const cloudVerts = [];

    function pushV(arr, x, y, z, r, g, b, a, sz, freedom, curlAmp) {
      arr.push(x * SCALE_X, y, z * SCALE_X, r, g, b, a, sz, freedom, curlAmp);
    }

    // 1. VOLUMETRIC SOFT CLOUDS (Champagne pocket, frosted right condensation, rich mineral prism nebula, left mist)
    const rngV = createRng(19403);
    function addCloud(n, cx, cy, cz, rx, ry, rz, rgb, a0, a1, rad, freedom) {
      for (let i = 0; i < n; i++) {
        const ang = rngV.uniform(0, Math.PI * 2);
        const r = Math.pow(rngV.uniform(0, 1), 0.62);
        const x = cx + Math.cos(ang) * r * rx;
        const y = cy + Math.sin(ang) * r * ry;
        const z = cz + rngV.uniform(-rz, rz);
        const a = rngV.uniform(a0, a1);
        pushV(cloudVerts, x, y, z, rgb[0], rgb[1], rgb[2], a, rad, freedom, 0.026);
      }
    }
    // Warm champagne-ochre pocket right beneath the obsidian rupture
    addCloud(38, 0.21, -0.02, 0.11, 0.095, 0.10, 0.07, [1.0, 0.80, 0.48], 0.10, 0.19, 28, 1.0);
    // Frosted ice-white condensation nestled cleanly around right rail intersection (NO shooting jet!)
    addCloud(38, 0.35, -0.07, 0.11, 0.145, 0.095, 0.08, [0.92, 0.96, 1.04], 0.07, 0.14, 30, 1.08);
    addCloud(20, 0.44, -0.14, 0.09, 0.15, 0.11, 0.08, [0.84, 0.90, 1.0], 0.04, 0.08, 36, 1.14);
    // Lower-right champagne-sand rising kernel
    addCloud(42, 0.14, -0.49, -0.02, 0.09, 0.13, 0.07, [1.0, 0.82, 0.52], 0.11, 0.20, 30, 0.95);
    // Lower-right icy cyan optical bridge
    addCloud(34, 0.23, -0.56, -0.03, 0.105, 0.11, 0.07, [0.58, 0.92, 1.06], 0.085, 0.165, 32, 1.0);
    // Lower-right periwinkle-sapphire & smoky violet dispersion nebula
    addCloud(48, 0.30, -0.63, -0.05, 0.155, 0.145, 0.08, [0.48, 0.62, 1.06], 0.088, 0.165, 38, 1.05);
    addCloud(38, 0.23, -0.76, -0.06, 0.15, 0.14, 0.08, [0.62, 0.38, 0.96], 0.068, 0.132, 40, 1.05);
    // Subtle cool pale-slate mist backlighting left edge of lower ash
    addCloud(34, -0.17, -0.68, -0.10, 0.155, 0.11, 0.08, [0.56, 0.60, 0.68], 0.055, 0.105, 38, 0.90);

    // 2. UPPER TRANSLUCENT WOVEN SILK CHALICE (double-scalloped crown + crisp grazing Fresnel threads)
    const rngS = createRng(42071);
    const nU_v = 160, nV_v = 78;
    for (let iv = 0; iv < nV_v; iv++) {
      const vBase = 0.005 + (iv / (nV_v - 1)) * 0.99;
      for (let iu = 0; iu < nU_v; iu++) {
        const u = (iu / nU_v) + rngS.uniform(-0.0014, 0.0014);
        const v = Math.min(0.999, Math.max(0.001, vBase + rngS.uniform(-0.0005, 0.0005)));
        const ang = u * Math.PI * 2;
        let y = 1.115 - 1.04 * Math.pow(v, 0.96);

        const topEnv = Math.exp(-v * 4.5);
        const ca0 = Math.cos(ang);
        const scallop =
          0.155 * Math.exp(-Math.pow(ca0 + 0.35, 2) * 3.3)
          - 0.135 * Math.exp(-Math.pow(ca0 - 0.18, 2) * 4.2)
          + 0.095 * Math.exp(-Math.pow(ca0 - 0.86, 2) * 3.8);
        y += topEnv * scallop;

        const topFlare = 0.325 * Math.exp(-Math.pow(v / 0.33, 1.45));
        const neckFlare = 0.065 * Math.pow(Math.max(0, v - 0.72) / 0.28, 1.7);
        const rx = 0.140 + topFlare + neckFlare;
        const rz = 0.115 + 0.215 * Math.exp(-Math.pow(v / 0.36, 1.42)) + neckFlare * 0.7;

        const cx = 0.025 * Math.pow(1 - v, 1.25) - 0.020 * Math.sin(v * Math.PI);
        const cz = 0.02 + 0.042 * Math.sin(v * Math.PI);
        const a = ang + 0.50 * v;
        const ca = Math.cos(a), sa = Math.sin(a);

        const rawX = cx + ca * rx + Math.max(0, ca) * Math.exp(-v * 3.8) * 0.065;
        let x = softClamp(rawX, 0.440, 0.402);
        let z = cz + sa * rz;
        const wrinkle = 0.014 * Math.sin(v * 14.0 + ca * 3.5) + 0.007 * Math.cos(v * 26.0 - ang * 2.0);
        x += ca * wrinkle;
        z += sa * wrinkle;
        y += 0.009 * Math.sin(ang * 2.0 + v * 9.0);

        const grazing = Math.pow(1.0 - Math.abs(sa), 1.45);
        const edgeV = Math.min(1, v / 0.018) * Math.min(1, (1 - v) / 0.16);
        const crestSoft = v < 0.06 ? 0.52 + 0.48 * (v / 0.06) : 1.0;
        const neckMerge = 1.0 - 0.52 * Math.pow(Math.max(0, v - 0.78) / 0.22, 1.4);
        const lit = 0.50 + 0.50 * Math.min(1, Math.max(0, ca * 0.65 + (1 - v) * 0.42));
        const spark = rngS.uniform(0.68, 1.26);
        const al = Math.min(0.88, (0.16 + 0.54 * grazing) * edgeV * crestSoft * neckMerge * lit * spark);
        if (al > 0.02) {
          pushV(addVerts, x, y, z, 0.94, 0.96, 1.00, al, 1.9, 0.88, 0.025);
        }
      }
    }

    // 3. UPPER-LEFT DIAGONAL SILK SHOULDER DRAPE
    const nU_l = 100, nV_l = 54;
    for (let iv = 0; iv < nV_l; iv++) {
      const vBase = 0.01 + (iv / (nV_l - 1)) * 0.98;
      for (let iu = 0; iu < nU_l; iu++) {
        const u = 0.02 + (iu / (nU_l - 1)) * 0.96 + rngS.uniform(-0.002, 0.002);
        const v = Math.min(0.995, Math.max(0.005, vBase + rngS.uniform(-0.001, 0.001)));
        const y = 1.07 - 0.99 * Math.pow(v, 0.94) + Math.exp(-v * 7.0) * 0.045 * Math.sin(u * Math.PI * 2);
        const cx = -0.255 + 0.235 * Math.pow(v, 1.12) - 0.085 * Math.sin(v * Math.PI);
        const cz = 0.075 + 0.055 * Math.sin(v * Math.PI);
        const rx = 0.185 * (1 - 0.28 * v) + 0.036 * Math.exp(-Math.pow((v - 0.26) / 0.16, 2));
        const rz = 0.165 * (1 - 0.28 * v);
        const a = (u - 0.5) * 2.95 - 1.98 + v * 0.50;
        const x = softClamp(cx + Math.cos(a) * rx, 0.442, 0.408);
        const z = cz + Math.sin(a) * rz;

        const edgeL = Math.min(1, u / 0.14) * Math.min(1, (1 - u) / 0.14) * Math.min(1, v / 0.05) * Math.min(1, (1 - v) / 0.18);
        const sLit = 0.46 + 0.54 * Math.exp(-Math.pow((u - 0.18) / 0.22, 2));
        const al = Math.min(0.72, 0.30 * edgeL * sLit * rngS.uniform(0.7, 1.25));
        if (al > 0.02) pushV(addVerts, x, y, z, 0.91, 0.93, 0.98, al, 1.9, 0.92, 0.027);
      }
    }

    // 4. LUMINOUS INNER CHALICE RIM
    for (let iv = 0; iv < 24; iv++) {
      const v = 0.02 + (iv / 23) * 0.96;
      for (let iu = 0; iu < 80; iu++) {
        const u = 0.02 + (iu / 79) * 0.96;
        const ang = (u - 0.5) * 2.85 + 1.57;
        const y = 0.74 - 0.19 * v + 0.045 * Math.cos((u - 0.5) * Math.PI);
        const r = 0.225 * (1 - 0.36 * v);
        const x = 0.01 + Math.cos(ang) * r * 1.12;
        const z = 0.05 + Math.sin(ang) * r * 0.62;
        const ec = Math.pow(Math.sin(u * Math.PI), 0.72) * Math.pow(Math.sin(v * Math.PI), 0.78);
        const al = Math.min(0.68, 0.38 * ec * rngS.uniform(0.75, 1.2));
        if (al > 0.02) pushV(addVerts, x, y, z, 0.97, 0.99, 1.0, al, 1.95, 0.86, 0.020);
      }
    }

    // 5. SLOPED MID-RIGHT WOVEN GOSSAMER WING
    for (let iv = 0; iv < 50; iv++) {
      const v = 0.02 + (iv / 49) * 0.96;
      for (let iu = 0; iu < 80; iu++) {
        const u = 0.02 + (iu / 79) * 0.96;
        const x = 0.10 + 0.345 * Math.pow(u, 0.86) + 0.018 * Math.sin(v * 4.2);
        const yTop = 0.58 - 0.28 * Math.pow(u, 1.02) + 0.050 * Math.sin(u * Math.PI);
        const yBot = 0.08 - 0.26 * Math.pow(u, 0.95);
        const y = yTop * (1 - v) + yBot * v;
        const z = -0.05 + 0.22 * u + 0.06 * Math.sin(v * Math.PI) * Math.cos(u * Math.PI);
        const eg = Math.pow(Math.sin(u * Math.PI), 0.78) * Math.pow(Math.sin(v * Math.PI), 0.70);
        const net = 0.45 + 0.55 * Math.max(Math.cos(u * 44 * Math.PI), Math.cos(v * 34 * Math.PI));
        const al = Math.min(0.76, 0.50 * eg * net * rngS.uniform(0.75, 1.2));
        if (al > 0.02) pushV(addVerts, x, y, z, 0.90, 0.94, 0.99, al, 1.9, 1.02, 0.032);
      }
    }

    // 6. SOFT ROLLED C-CUSHION S-WAVE BOLSTER (Dark Shadow Cloth + Luminous Pearl-Dot Skirt + Right Unfurling)
    function evalBolster(u, v) {
      const thetaA = 3.50 - u * 3.82;
      const ct = Math.cos(thetaA);
      const st = Math.sin(thetaA);
      const leftRoll = Math.pow(Math.min(1, Math.max(0, (-ct - 0.15) / 0.85)), 1.25);
      const frontFace = Math.min(1, Math.max(0, (st + 0.20) / 1.20));
      const rightCurl = Math.pow(Math.min(1, Math.max(0, (ct - 0.08) / 0.92)), 1.15);
      const rightUnfurl = Math.pow(Math.min(1, Math.max(0, (u - 0.72) / 0.28)), 1.35);

      const tBell = Math.min(1, v / 0.38);
      const bell = tBell * tBell * (3 - 2 * tBell);
      const tRoll = Math.min(1, Math.max(0, (v - 0.28) / 0.48));
      const phi = tRoll * Math.PI;
      const rollOut = Math.pow(Math.max(0, Math.sin(phi)), 1.25);
      const skirtTuck = Math.pow(Math.min(1, Math.max(0, (v - 0.66) / 0.34)), 1.75);

      const radial = 0.145 + 0.355 * bell + 0.118 * rollOut - 0.052 * skirtTuck;
      const rx = radial * (0.98 + 0.11 * leftRoll + 0.12 * rightCurl);
      const rz = radial * (0.64 + 0.26 * frontFace);
      const cx = -0.025 - 0.062 * bell - 0.018 * leftRoll * bell + 0.055 * rightCurl * bell;
      const cz = 0.06 + 0.16 * frontFace * (0.28 + 0.72 * rollOut);

      let x = cx + ct * rx;
      const z = cz + st * rz;

      const yNeck = 0.21 - 0.018 * leftRoll;
      const yTopRoll =
        0.015 + 0.030 * leftRoll
        - 0.042 * Math.exp(-Math.pow((thetaA - 2.30) / 0.42, 2))
        + 0.062 * Math.exp(-Math.pow((thetaA - 1.48) / 0.52, 2))
        - 0.110 * rightCurl;
      const bolsterH = 0.185 + 0.032 * leftRoll + 0.025 * frontFace;

      const tZ1 = Math.min(1, v / 0.36);
      const yZ1 = yNeck + (yTopRoll - yNeck) * Math.pow(tZ1, 0.85);
      const yZ2 = yTopRoll - bolsterH * (0.5 - 0.5 * Math.cos(phi));
      const tZ3 = Math.min(1, Math.max(0, (v - 0.68) / 0.32));
      const yZ3 = (yTopRoll - bolsterH) - Math.pow(tZ3, 1.05) * (0.24 + 0.04 * frontFace);

      const w12 = 1 / (1 + Math.exp(-(v - 0.31) / 0.055));
      const w23 = 1 / (1 + Math.exp(-(v - 0.70) / 0.095));
      let y = yZ1 * (1 - w12) + (yZ2 * (1 - w23) + yZ3 * w23) * w12;

      x += rightUnfurl * (0.090 * (0.65 + 0.35 * Math.sin(v * 4.5)));
      y -= rightUnfurl * (0.070 + 0.045 * v);

      const freedom = 0.94 + 0.26 * bell + 0.32 * rightUnfurl;
      const curlAmp = 0.030 + 0.034 * rightUnfurl;
      const lipCrest = Math.exp(-Math.pow((v - 0.44) / 0.15, 2));
      return { x, y, z, frontFace, lipCrest, rightUnfurl, freedom, curlAmp };
    }

    // 6A. Dark folded bolster interior shadow
    const nUb = 96, nVb = 52;
    for (let iv = 0; iv < nVb; iv++) {
      const v = iv / (nVb - 1);
      for (let iu = 0; iu < nUb; iu++) {
        const u = iu / (nUb - 1);
        const rightDis = Math.min(1, Math.max(0, (0.80 - u) / 0.22));
        const skirtFade = Math.min(1, Math.max(0, (0.88 - v) / 0.34));
        const edgeB = Math.min(1, u / 0.06) * rightDis * Math.min(1, v / 0.14) * skirtFade;
        if (edgeB < 0.05) continue;
        const p = evalBolster(u, v);
        pushV(darkVerts, p.x, p.y, p.z - 0.012, 0.0, 0.0, 0.0, edgeB * 0.44, 4.4, p.freedom, p.curlAmp);
      }
    }

    // 6B. Ordered luminous pearl-white stipple grid across rounded bolster & hanging skirt
    const rngW = createRng(77213);
    const nUd = 148, nVd = 52;
    for (let iv = 0; iv < nVd; iv++) {
      const v = 0.03 + (iv / (nVd - 1)) * 0.95;
      const shift = (iv % 2) * (0.5 / nUd);
      for (let iu = 0; iu < nUd; iu++) {
        const u = Math.min(0.995, 0.01 + (iu / (nUd - 1)) * 0.98 + shift);
        const hemNoise = 0.11 * Math.sin(u * 17.0 + 0.6) + 0.07 * Math.cos(u * 31.0);
        const hemCut = Math.min(1, Math.max(0, (0.95 + hemNoise - v) / 0.26));
        const rightCut = Math.min(1, Math.max(0, (0.99 + 0.05 * Math.sin(v * 24.0) - u) / 0.24));
        const rnd = rngW.uniform(0, 1);
        if (!((v < 0.66 || rnd < hemCut) && (u < 0.74 || rnd < rightCut))) continue;

        const p = evalBolster(u, v);
        const j = Math.pow(p.rightUnfurl, 1.15);
        const px = p.x + rngW.normal(0, 1) * j * 0.055;
        const py = p.y + rngW.normal(0, 1) * j * 0.048;
        const pz = p.z;

        const edgeD = Math.min(1, u / 0.035) * Math.pow(Math.min(1, (1 - u) / 0.16), 0.75) * Math.min(1, v / 0.06);
        const upperShade = v < 0.34 ? 0.44 + 0.56 * Math.pow(v / 0.34, 1.3) : 1.0;
        const frontVis = (p.frontFace > 0.16 || p.rightUnfurl > 0.20) ? 1.0 : 0.34;
        const bright = Math.min(1.0, (0.42 + 0.98 * p.lipCrest + 0.38 * p.frontFace + 0.30 * p.rightUnfurl) * upperShade * edgeD * frontVis);
        if (bright < 0.05) continue;

        const dWarm = Math.pow((px - 0.21) / 0.14, 2) + Math.pow((py + 0.02) / 0.12, 2);
        const wm = Math.exp(-dWarm * 1.9) * 0.68;
        const r = 0.95 * (1 - wm) + 1.00 * wm;
        const g = 0.97 * (1 - wm) + 0.82 * wm;
        const b = 1.00 * (1 - wm) + 0.54 * wm;
        pushV(addVerts, px, py, pz, r, g, b, bright * 0.98, 2.35, p.freedom, p.curlAmp);
      }
    }

    // 7. FROSTED RIGHT-RAIL CONDENSATION + RICH LOWER PRISM CRYSTALLINE DUST + DEEP 3D AMBIENT MOTES
    const rngP = createRng(61907);
    for (let i = 0; i < 3400; i++) {
      const fr = Math.pow(rngP.uniform(0, 1), 0.78);
      const fang = rngP.uniform(-0.95, 0.55);
      const fx = 0.26 + Math.cos(fang) * fr * 0.35 + rngP.normal(0, 0.04);
      const fy = -0.07 + Math.sin(fang) * fr * 0.20 - fr * 0.10 + rngP.normal(0, 0.04);
      const fz = 0.12 + rngP.normal(0, 0.08);
      const fWarm = Math.exp(-Math.pow((fx - 0.21) / 0.11, 2) - Math.pow((fy + 0.02) / 0.09, 2));
      const fCore = Math.exp(-Math.pow((fx - 0.37) / 0.14, 2) - Math.pow((fy + 0.08) / 0.10, 2));
      const wm = fWarm * 0.68;
      const r = 0.93 * (1 - wm) + 1.00 * wm;
      const g = 0.97 * (1 - wm) + 0.81 * wm;
      const b = 1.05 * (1 - wm) + 0.52 * wm;
      const al = Math.pow(1 - fr, 1.25) * (0.36 + 0.66 * fCore) * rngP.uniform(0.45, 1.0);
      pushV(addVerts, fx, fy, fz, r, g, b, al, 2.0, 1.08 + 0.24 * fr, 0.036);
    }

    for (let i = 0; i < 5800; i++) {
      const px = 0.24 + rngP.normal(0, 0.148);
      const py = -0.59 + rngP.normal(0, 0.138);
      const pz = 0.02 + rngP.normal(0, 0.10);
      const wKern = Math.exp(-Math.pow((px - 0.14) / 0.088, 2) - Math.pow((py + 0.49) / 0.118, 2));
      const cKern = Math.exp(-Math.pow((px - 0.28) / 0.155, 2) - Math.pow((py + 0.61) / 0.145, 2));
      const tp = rngP.uniform(0, 1);
      // Distinct icy cyan -> periwinkle sapphire -> smoky violet spectrum
      let r = 0.50 * (1 - tp) + 0.64 * tp;
      let g = 0.84 * (1 - tp) + 0.42 * tp;
      let b = 1.06 * (1 - tp) + 0.98 * tp;
      const wm = Math.min(0.94, wKern * 0.94);
      r = r * (1 - wm) + 1.00 * wm;
      g = g * (1 - wm) + 0.82 * wm;
      b = b * (1 - wm) + 0.54 * wm;
      const im = Math.min(0.50, cKern * 0.46 * rngP.uniform(0, 1));
      r = r * (1 - im) + 0.95 * im;
      g = g * (1 - im) + 0.99 * im;
      b = b * (1 - im) + 1.05 * im;
      const al = (0.28 + 0.72 * cKern + 0.50 * wKern) * rngP.uniform(0.45, 1.0);
      pushV(addVerts, px, py, pz, r, g, b, al, 2.1, 1.02, 0.032);
    }

    // Whisper-subtle 3D parallax micro-motes suspended around the monolith in deep Z space
    // (render as micro . , - 1 dots that drift smoothly in true 3D depth as you hover or orbit!)
    for (let i = 0; i < 240; i++) {
      const side = rngP.uniform(0, 1) < 0.5 ? -1 : 1;
      const mx = side * rngP.uniform(0.54, 1.25);
      const my = rngP.uniform(-0.98, 0.98);
      const mz = rngP.uniform(-1.15, 1.15);
      const fade = Math.max(0, 1 - (Math.abs(mx) - 0.52) / 0.78) * Math.max(0, 1 - Math.abs(my) / 1.08);
      const al = fade * rngP.uniform(0.08, 0.20);
      if (al > 0.035) {
        pushV(addVerts, mx, my, mz, 0.82, 0.86, 0.94, al, 1.65, 1.25, 0.048);
      }
    }

    // 8. VOLCANIC OBSIDIAN RUPTURE + JAGGED SHARDS + LOWER ABYSSAL ASH SILHOUETTE
    const rngO = createRng(88319);
    for (let i = 0; i < 2600; i++) {
      const lobe = rngO.uniform(0, 1);
      const cx = lobe < 0.56 ? 0.14 : (lobe < 0.84 ? 0.21 : 0.06);
      const cy = lobe < 0.56 ? 0.09 : (lobe < 0.84 ? 0.13 : 0.04);
      const ox = cx + rngO.normal(0, 0.056);
      const oy = cy + rngO.normal(0, 0.049);
      const oz = 0.23 + rngO.normal(0, 0.06);
      const rad = rngO.uniform(0, 1) < 0.2 ? rngO.uniform(4.2, 6.4) : rngO.uniform(2.0, 3.8);
      pushV(darkVerts, ox, oy, oz, 0, 0, 0, rngO.uniform(0.70, 0.97), rad, 0.98, 0.026);
    }
    for (let i = 0; i < 1200; i++) {
      const dir = rngO.uniform(-0.55, 2.25);
      const dist = 0.03 + Math.pow(rngO.uniform(0, 1), 1.5) * 0.24;
      const sx = 0.15 + Math.cos(dir) * dist * 1.05;
      const sy = 0.10 + Math.sin(dir) * dist * 0.92;
      const sz = 0.25 + rngO.normal(0, 0.07);
      pushV(darkVerts, sx, sy, sz, 0, 0, 0, rngO.uniform(0.70, 0.95), rngO.uniform(1.9, 3.6), 1.02, 0.028);
    }
    for (let i = 0; i < 3400; i++) {
      const ht = rngO.uniform(0, 1);
      const ay = -0.50 - ht * 0.47;
      const spineX = -0.02 - 0.048 * Math.sin(ht * 3.6) - 0.015 * ht;
      const spreadX = 0.115 * (1 - 0.25 * ht) + 0.035 * Math.sin(ht * 6.0);
      const ax = spineX + rngO.normal(0, spreadX);
      const az = 0.08 + rngO.normal(0, 0.08);
      const isPuff = rngO.uniform(0, 1) < 0.24;
      const al = isPuff ? rngO.uniform(0.32, 0.58) : rngO.uniform(0.68, 0.95);
      const rad = isPuff ? rngO.uniform(6.8, 12.0) : rngO.uniform(2.1, 4.0);
      pushV(darkVerts, ax, ay, az, 0, 0, 0, al, rad, 0.92, 0.030);
    }

    // 9. ARCHITECTURAL 7-RAIL 3D STELE MONOLITH LINES (Crisp Unbroken Top Louvers & Bottom Floor!)
    const steleVerts = [];
    const Wb = 0.435 * SCALE_X;
    const Hb = 1.055;
    const Db = 0.56 * SCALE_X;
    function pushLine(x0, y0, z0, x1, y1, z1, mr, mg, mb, al) {
      steleVerts.push(x0, y0, z0, mr, mg, mb, al, x1, y1, z1, mr, mg, mb, al);
    }

    // 7 receding vertical rail pairs (strong depth gradient from front bright silver -> deep slate)
    const nVert = 7;
    for (let k = 0; k < nVert; k++) {
      const t = k / (nVert - 1);
      const z = Db - t * (2 * Db);
      const al = k === 0 ? 0.98 : (k === nVert - 1 ? 0.52 : 0.78 - t * 0.28);
      pushLine(-Wb, Hb, z, -Wb, -Hb, z, 1, 0, 0, al);
      pushLine( Wb, Hb, z,  Wb, -Hb, z, 1, 0, 0, al);
    }
    // 11 receding top horizontal louver slats
    const nTop = 11;
    for (let j = 0; j < nTop; j++) {
      const t = j / (nTop - 1);
      const z = Db - t * (2 * Db);
      const al = j === 0 ? 0.98 : (j === nTop - 1 ? 0.56 : 0.76 - t * 0.24);
      pushLine(-Wb, Hb, z, Wb, Hb, z, 0, 1, 0, al);
    }
    // Crisp bottom perspective floor trapezoid (front bar + subtle doubled plinth + back bar)
    pushLine(-Wb, -Hb,  Db, Wb, -Hb,  Db, 0, 1, 0, 0.98);
    pushLine(-Wb, -Hb - 0.014, Db, Wb, -Hb - 0.014, Db, 0, 1, 0, 0.52);
    pushLine(-Wb, -Hb, -Db, Wb, -Hb, -Db, 0, 1, 0, 0.68);
    // Top & bottom depth side edges
    for (const s of [-1, 1]) {
      const cx = s * Wb;
      pushLine(cx,  Hb, Db, cx,  Hb, -Db, 0, 0, 1, 0.82);
      pushLine(cx, -Hb, Db, cx, -Hb, -Db, 0, 0, 1, 0.86);
    }

    return {
      clouds: new Float32Array(cloudVerts),
      add: new Float32Array(addVerts),
      dark: new Float32Array(darkVerts),
      stele: new Float32Array(steleVerts)
    };
  }

  /* ---------- WebGL Shaders (GLSL ES 1.00) ---------- */
  const PARTICLE_VS = `
    precision highp float;
    attribute vec3 aPos;
    attribute vec3 aCol;
    attribute float aAlpha;
    attribute float aSize;
    attribute float aFreedom;
    attribute float aCurl;

    uniform mat4 uVP;
    uniform float uTheta;
    uniform float uPointScale;
    uniform float uBreathLight;

    varying vec3 vCol;
    varying float vAlpha;
    varying float vDepth;

    vec3 applyUnifiedBreath(vec3 p, float theta, float freedom, float curlAmp) {
      float lungWave = sin(theta - p.y * 1.32);
      float swell = 1.0 + (0.068 * lungWave) * freedom;
      float twist = (0.088 * sin(theta - p.y * 1.05 + 0.35)) * freedom;
      float ct = cos(twist);
      float st = sin(twist);
      float xr = p.x * ct - p.z * st;
      float zr = p.x * st + p.z * ct;

      vec3 b;
      b.x = xr * swell + 0.018 * sin(theta + p.y * 1.2) * freedom;
      b.y = p.y + (0.038 * sin(theta - p.y * 0.85 + 0.50)) * freedom;
      b.z = zr * swell;

      if (curlAmp > 0.0001) {
        float c1 = sin(b.y * 3.1 + theta) * cos(b.z * 2.8 - theta * 0.5);
        float c2 = cos(b.x * 3.4 - theta) * sin(b.z * 2.5 + theta * 0.5);
        float c3 = sin(b.x * 2.7 + b.y * 2.4 - theta);
        b += vec3(c1, c2 * 0.85, c3) * (curlAmp * freedom * 0.94);
      }
      return b;
    }

    void main() {
      vec3 wp = applyUnifiedBreath(aPos, uTheta, aFreedom, aCurl);
      vec4 clip = uVP * vec4(wp, 1.0);
      gl_Position = clip;
      float dist = max(1.2, clip.w);
      gl_PointSize = clamp(aSize * uPointScale * (5.1 / dist), 1.0, 96.0);
      vCol = aCol * uBreathLight;
      vAlpha = aAlpha;
      vDepth = clamp(1.38 - (dist - 3.8) * 0.34, 0.22, 1.0);
    }
  `;

  const PARTICLE_FS = `
    precision highp float;
    uniform float uSoftness;
    uniform float uIsDark;

    varying vec3 vCol;
    varying float vAlpha;
    varying float vDepth;

    void main() {
      vec2 uv = gl_PointCoord * 2.0 - 1.0;
      float r2 = dot(uv, uv);
      if (r2 > 1.0) discard;
      float k = 1.0 - r2;
      float falloff = mix(k * k, exp(-r2 * 3.2) * k, uSoftness);
      float a = clamp(vAlpha * falloff, 0.0, 0.98);
      if (uIsDark > 0.5) {
        gl_FragColor = vec4(0.003, 0.004, 0.006, a * 0.88);
      } else {
        gl_FragColor = vec4(vCol * a, vDepth * a);
      }
    }
  `;

  const STELE_VS = `
    precision highp float;
    attribute vec3 aPos;
    attribute vec3 aMask;
    attribute float aAlpha;

    uniform mat4 uVP;

    varying vec3 vMask;
    varying float vAlpha;
    varying float vDepth;

    void main() {
      vec4 clip = uVP * vec4(aPos, 1.0);
      gl_Position = clip;
      vMask = aMask;
      vAlpha = aAlpha;
      vDepth = clamp(1.38 - (clip.w - 3.8) * 0.34, 0.22, 1.0);
    }
  `;

  const STELE_FS = `
    precision highp float;
    varying vec3 vMask;
    varying float vAlpha;
    varying float vDepth;

    void main() {
      gl_FragColor = vec4(vMask * vAlpha, vDepth * vAlpha);
    }
  `;

  const QUAD_VS = `
    precision highp float;
    attribute vec2 aQuad;
    varying vec2 vUv;
    void main() {
      vUv = aQuad * 0.5 + 0.5;
      gl_Position = vec4(aQuad, 0.0, 1.0);
    }
  `;

  const BG_FS = `
    precision highp float;
    varying vec2 vUv;
    uniform float uBreathLight;
    uniform float uAspect;

    void main() {
      vec2 p = vUv - vec2(0.5, 0.5);
      p.x *= uAspect / 0.84;
      vec2 u = p + vec2(0.5, 0.5);
      float diagT = clamp(u.x * 0.62 + u.y * 0.86 - 0.54, 0.0, 1.0);
      float diagS = diagT * diagT * (3.0 - 2.0 * diagT);
      float air = exp(-((u.x - 0.72) * (u.x - 0.72) / 0.14 + (u.y - 0.82) * (u.y - 0.82) / 0.13) * 0.95);
      float rEnv = length(vec2((u.x - 0.50) / 0.46, (u.y - 0.50) / 0.45));
      float env = clamp((1.0 - rEnv) / 0.44, 0.0, 1.0);
      env = env * env * (3.0 - 2.0 * env);
      float lum = (diagS * 0.08 + air * 0.14) * env * uBreathLight;
      gl_FragColor = vec4(lum * 0.96, lum * 0.98, lum * 1.02, lum * 0.30);
    }
  `;

  // HIGH-RESOLUTION REAL-TIME GPU SOHNE MONO 3-SCALE ASCII + ALTERNATING DIGITS + FULL 9-TAP STELE SHADER
  const ASCII_FS = `
    precision highp float;
    varying vec2 vUv;

    uniform sampler2D uScene;
    uniform sampler2D uStele;
    uniform sampler2D uAtlas;
    uniform vec2 uGrid;
    uniform vec2 uSceneTexel;
    uniform float uAtlasCols;
    uniform float uTime;
    uniform float uTheta;
    uniform float uIntro;
    uniform vec2 uPointer;
    uniform float uPointerE;
    uniform vec4 uPulse0;
    uniform vec4 uPulse1;
    uniform float uAspect;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    float smooth01(float x) {
      float t = clamp(x, 0.0, 1.0);
      return t * t * (3.0 - 2.0 * t);
    }

    float pickDigitCol(float tier, float idx) {
      float k = floor(mod(idx, 4.0));
      if (tier < 0.5) {
        return k < 1.0 ? 15.0 : (k < 2.0 ? 18.0 : (k < 3.0 ? 10.0 : 15.0));
      } else if (tier < 1.5) {
        return k < 1.0 ? 18.0 : (k < 2.0 ? 20.0 : (k < 3.0 ? 21.0 : 22.0));
      } else if (tier < 2.5) {
        return k < 1.0 ? 22.0 : (k < 2.0 ? 24.0 : (k < 3.0 ? 25.0 : 26.0));
      } else {
        return k < 1.0 ? 27.0 : (k < 2.0 ? 33.0 : (k < 3.0 ? 26.0 : 25.0));
      }
    }

    void main() {
      vec2 gridPos = vUv * uGrid;
      vec2 cellId = floor(gridPos);
      vec2 cellLocal = fract(gridPos);
      vec2 cellCenter = (cellId + 0.5) / uGrid;

      // Full 3x3 cell-footprint sampling for supersampled 3D FBO -> crisp woven silk & 100% continuous stele rails!
      vec2 d = 0.34 / uGrid;
      vec4 sC = texture2D(uScene, cellCenter);
      vec4 sL = texture2D(uScene, cellCenter + vec2(-d.x, 0.0));
      vec4 sR = texture2D(uScene, cellCenter + vec2( d.x, 0.0));
      vec4 sD = texture2D(uScene, cellCenter + vec2(0.0, -d.y));
      vec4 sU = texture2D(uScene, cellCenter + vec2(0.0,  d.y));
      vec4 sceneAvg = sC * 0.44 + (sL + sR + sD + sU) * 0.14;
      vec3 scenePeak = max(sC.rgb, max(max(sL.rgb, sR.rgb), max(sD.rgb, sU.rgb)));
      vec3 colRaw = mix(sceneAvg.rgb, scenePeak, 0.38);
      float depthFg = clamp(max(sC.a, sceneAvg.a), 0.0, 1.0);

      // 9-tap full cell stele footprint -> guarantees unbroken 1px horizontal floor, louvers & diagonal edges!
      vec2 ds = 0.44 / uGrid;
      vec4 st = texture2D(uStele, cellCenter);
      st = max(st, texture2D(uStele, cellCenter + vec2(-ds.x,  0.0)));
      st = max(st, texture2D(uStele, cellCenter + vec2( ds.x,  0.0)));
      st = max(st, texture2D(uStele, cellCenter + vec2( 0.0, -ds.y)));
      st = max(st, texture2D(uStele, cellCenter + vec2( 0.0,  ds.y)));
      st = max(st, texture2D(uStele, cellCenter + vec2(-ds.x, -ds.y)));
      st = max(st, texture2D(uStele, cellCenter + vec2( ds.x, -ds.y)));
      st = max(st, texture2D(uStele, cellCenter + vec2(-ds.x,  ds.y)));
      st = max(st, texture2D(uStele, cellCenter + vec2( ds.x,  ds.y)));

      // ACES filmic highlight grade preserving mineral prism saturation
      vec3 xCol = colRaw * 1.36;
      vec3 col = clamp((xCol * (2.51 * xCol + 0.03)) / (xCol * (2.43 * xCol + 0.59) + 0.14), 0.0, 1.0);
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float rnd = hash12(cellId + 17.3);

      // Smooth initial awakening sweep visible right from frame 1
      float introCoord = (1.0 - cellCenter.y) * 0.76 + cellCenter.x * 0.16 + (rnd - 0.5) * 0.08;
      float introVis = smooth01((uIntro * 1.48 - introCoord) / 0.42);

      // Slow unified velvet breath crest flowing down the 3D corpus (16s meditative cycle)
      float breathWave = 0.5 + 0.5 * sin(uTheta - (1.0 - cellCenter.y) * 3.8 + cellCenter.x * 0.85);
      float crest = pow(breathWave, 5.5) * 0.46 * smooth01(lum * 3.2);
      float mistBreath = 0.76 + 0.24 * sin(uTheta - cellCenter.y * 4.5 + rnd * 6.28);

      // Interactive cursor optical aperture
      float ptrCrest = 0.0;
      if (uPointerE > 0.01) {
        vec2 pd = (cellCenter - uPointer) * vec2(uAspect, 1.0);
        float pDist = length(pd);
        if (pDist < 0.25) {
          float f = (1.0 - pDist / 0.25) * uPointerE;
          ptrCrest = f * f * 0.88;
        }
      }

      // Click / tap slow 3.2s deeply eased radial crystallization pulse
      float pulseCrest = 0.0;
      if (uPulse0.w > 0.005) {
        float dist0 = length((cellCenter - uPulse0.xy) * vec2(uAspect, 1.0));
        float band0 = abs(dist0 - uPulse0.z);
        if (band0 < 0.15) pulseCrest = max(pulseCrest, smooth01(1.0 - band0 / 0.15) * uPulse0.w);
      }
      if (uPulse1.w > 0.005) {
        float dist1 = length((cellCenter - uPulse1.xy) * vec2(uAspect, 1.0));
        float band1 = abs(dist1 - uPulse1.z);
        if (band1 < 0.15) pulseCrest = max(pulseCrest, smooth01(1.0 - band1 / 0.15) * uPulse1.w);
      }
      float totalCrest = min(1.0, crest + ptrCrest + pulseCrest * 1.18);

      // Pure #000000 outer vignette (generous clearance since monolith has ~9% top/bottom margin!)
      float edgeX = smooth01(cellCenter.x / 0.03) * smooth01((1.0 - cellCenter.x) / 0.03);
      float edgeY = smooth01(cellCenter.y / 0.02) * smooth01((1.0 - cellCenter.y) / 0.02);
      float envMask = edgeX * edgeY * introVis;

      float steleEnergy = max(st.r, max(st.g, st.b)) * envMask;
      float effLum = lum * mix(mistBreath, 1.0, smooth01(lum * 3.5)) * envMask;
      effLum = clamp(effLum + totalCrest * 0.18 * smooth01(lum * 4.5 + steleEnergy * 1.4) * envMask, 0.0, 1.0);

      if (effLum < 0.026 && steleEnergy < 0.055) {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
        return;
      }

      float slowClock = floor(uTime * 2.2);
      float fastClock = floor(uTime * 7.8);

      float glyphIdx = 0.0;
      vec3 glyphColor = col;

      if (steleEnergy > 0.14 && steleEnergy > effLum * 1.08) {
        float vS = st.r;
        float hS = st.g;
        float dS = st.b;
        if (vS > 0.25 && hS > 0.25) {
          glyphIdx = 41.0; // '+'
        } else if (vS >= hS && vS >= dS) {
          glyphIdx = 37.0; // '|'
        } else if (hS >= dS) {
          glyphIdx = 38.0; // '-'
        } else {
          float topHalf = step(0.5, cellCenter.y);
          float rightHalf = step(0.5, cellCenter.x);
          float slash = abs(topHalf - rightHalf);
          glyphIdx = slash > 0.5 ? 39.0 : 40.0; // '/' or '\'
        }
        float stBright = clamp(0.28 + steleEnergy * 0.62 + totalCrest * 0.24, 0.0, 0.98);
        glyphColor = vec3(0.84, 0.88, 0.95) * stBright;
        glyphColor = mix(glyphColor, max(glyphColor, col * 1.18), clamp(lum * 1.45, 0.0, 0.68));
      } else {
        float vScale = clamp(effLum * (0.94 + 0.18 * depthFg), 0.0, 1.0);

        if (vScale < 0.14) {
          // Micro vanishing tier (0.54x): . , - 1
          float mIdx = floor(mod(fastClock + floor(rnd * 41.0), 4.0));
          glyphIdx = vScale < 0.08 ? mod(mIdx, 3.0) : mIdx;
        } else if (vScale < 0.29) {
          // Small dissolving tier (0.76x): . , - i r 1
          float t = (vScale - 0.14) / 0.15;
          float target = min(9.0, 4.0 + floor(t * 5.6));
          float alt = mod(fastClock + floor(rnd * 29.0), 2.0);
          glyphIdx = clamp(target - alt, 4.0, 9.0);
        } else {
          // Full sculptural + live density-matched alternating 0-9 digit tier (1.00x)
          float t = clamp((vScale - 0.29) / 0.71, 0.0, 1.0);
          float baseCol = 10.0 + floor(t * 26.99);
          float tier = baseCol >= 29.0 ? 3.0 : (baseCol >= 22.0 ? 2.0 : (baseCol >= 16.0 ? 1.0 : 0.0));
          glyphIdx = baseCol;

          if (rnd > 0.60) {
            float gate = mod(slowClock + floor(rnd * 83.0), 6.0);
            if (gate < 2.0 || totalCrest > 0.30) {
              float clk = totalCrest > 0.35 ? fastClock : slowClock;
              glyphIdx = pickDigitCol(tier, clk + floor(rnd * 59.0));
            }
          } else if (totalCrest > 0.44 && mod(fastClock + floor(rnd * 37.0), 3.0) < 1.0) {
            glyphIdx = pickDigitCol(tier, fastClock + floor(rnd * 71.0));
          }
        }

        // Preserve chromatic mineral prism hues (champagne, cyan, sapphire, violet) cleanly!
        float maxC = max(col.r, max(col.g, col.b));
        vec3 normHue = maxC > 0.001 ? (col / maxC) : vec3(0.92, 0.95, 1.0);
        vec3 crispHue = mix(vec3(0.91, 0.94, 0.99), normHue, 0.94);
        float intensity = clamp(0.18 + pow(effLum, 0.80) * 0.94, 0.0, 1.0);
        glyphColor = crispHue * intensity;

        if (totalCrest > 0.08) {
          vec3 crestTint = mix(vec3(0.96, 0.98, 1.0), vec3(1.0, 0.95, 0.88), smooth01((effLum - 0.65) * 3.0));
          glyphColor = mix(glyphColor, crestTint, clamp(totalCrest * 0.70, 0.0, 0.80));
        }
      }

      vec2 atlasUv = vec2((glyphIdx + cellLocal.x) / uAtlasCols, 1.0 - cellLocal.y);
      float ink = texture2D(uAtlas, atlasUv).a;
      vec3 outRgb = glyphColor * ink * step(0.015, ink);
      gl_FragColor = vec4(outRgb, 1.0);
    }
  `;

  const BLUR_FS = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTex;
    uniform vec2 uDir;
    uniform float uThresh;

    vec3 sampleT(vec2 uv) {
      vec3 c = texture2D(uTex, uv).rgb;
      if (uThresh > 0.0) {
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        float k = clamp((l - uThresh) / max(0.01, 1.0 - uThresh), 0.0, 1.0);
        return c * k * k;
      }
      return c;
    }

    void main() {
      vec3 sum = sampleT(vUv) * 0.227027;
      sum += sampleT(vUv + uDir * 1.3846) * 0.316216;
      sum += sampleT(vUv - uDir * 1.3846) * 0.316216;
      sum += sampleT(vUv + uDir * 3.2307) * 0.070270;
      sum += sampleT(vUv - uDir * 3.2307) * 0.070270;
      gl_FragColor = vec4(sum, 1.0);
    }
  `;

  const COMP_FS = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uAscii;
    uniform sampler2D uBloom;
    uniform float uBloomGain;

    void main() {
      vec3 sharp = texture2D(uAscii, vUv).rgb;
      vec3 halo = texture2D(uBloom, vUv).rgb;
      vec3 outC = sharp + halo * uBloomGain;
      float ex = smoothstep(0.0, 0.015, vUv.x) * smoothstep(0.0, 0.015, 1.0 - vUv.x);
      float ey = smoothstep(0.0, 0.015, vUv.y) * smoothstep(0.0, 0.015, 1.0 - vUv.y);
      gl_FragColor = vec4(clamp(outC * ex * ey, 0.0, 1.0), 1.0);
    }
  `;

  /* ---------- Initialize WebGL Canvas & Context ---------- */
  host.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.className = 'st-monument-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);

  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer: false,
    powerPreference: 'high-performance'
  });

  if (!gl) {
    const img = document.createElement('img');
    img.className = 'st-monument-media';
    img.src = '../../assets/terminal/hero-monument-poster.avif';
    img.alt = '';
    host.appendChild(img);
    return;
  }

  function compileShader(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('ME-MONUMENT shader error:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function createProgram(vsSrc, fsSrc) {
    const vs = compileShader(gl.VERTEX_SHADER, vsSrc);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.error('ME-MONUMENT link error:', gl.getProgramInfoLog(p));
      gl.deleteProgram(p);
      return null;
    }
    return p;
  }

  const progPart = createProgram(PARTICLE_VS, PARTICLE_FS);
  const progStele = createProgram(STELE_VS, STELE_FS);
  const progBg = createProgram(QUAD_VS, BG_FS);
  const progAscii = createProgram(QUAD_VS, ASCII_FS);
  const progBlur = createProgram(QUAD_VS, BLUR_FS);
  const progComp = createProgram(QUAD_VS, COMP_FS);
  if (!progPart || !progStele || !progBg || !progAscii || !progBlur || !progComp) return;

  /* ---------- Upload Static 3D Monument Geometry Once to GPU ---------- */
  const geom = buildMonumentGeometry();
  function makeBuffer(data) {
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return buf;
  }

  const bufClouds = makeBuffer(geom.clouds);
  const bufAdd = makeBuffer(geom.add);
  const bufDark = makeBuffer(geom.dark);
  const bufStele = makeBuffer(geom.stele);
  const bufQuad = makeBuffer(new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]));

  const countClouds = geom.clouds.length / 10;
  const countAdd = geom.add.length / 10;
  const countDark = geom.dark.length / 10;
  const countStele = geom.stele.length / 7;

  /* ---------- FBO & Texture Helpers ---------- */
  function createFBO(w, h, linear = true) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const f = linear ? gl.LINEAR : gl.NEAREST;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, f);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);

    const fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return { fb, tex, w, h };
  }

  function destroyFBO(fbo) {
    if (!fbo) return;
    gl.deleteFramebuffer(fbo.fb);
    gl.deleteTexture(fbo.tex);
  }

  /* ---------- Bake Ultra-Crisp Sohne Mono GPU Glyph Atlas Texture ---------- */
  const atlasCanvas = document.createElement('canvas');
  const atlasCtx = atlasCanvas.getContext('2d');
  const atlasTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, atlasTex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  function bakeGlyphAtlas(cellWpx, cellHpx) {
    const sw = Math.max(12, Math.min(44, Math.ceil(cellWpx * 2.2)));
    const sh = Math.max(20, Math.min(72, Math.ceil(cellHpx * 2.2)));
    atlasCanvas.width = ATLAS_COLS * sw;
    atlasCanvas.height = sh;

    atlasCtx.setTransform(1, 0, 0, 1, 0, 0);
    atlasCtx.clearRect(0, 0, atlasCanvas.width, atlasCanvas.height);
    atlasCtx.fillStyle = '#ffffff';
    atlasCtx.textAlign = 'center';
    atlasCtx.textBaseline = 'middle';

    const basePx = sh * 0.89;
    const halfW = sw * 0.5;
    const halfH = sh * 0.52;

    for (let i = 0; i < ATLAS_COLS; i++) {
      const spec = ATLAS_SPECS[i];
      const px = Math.max(4, basePx * spec.s);
      atlasCtx.font = `${spec.w} ${px.toFixed(2)}px ${FONT_FAMILY}`;
      atlasCtx.fillText(spec.ch, i * sw + halfW, halfH);
    }

    gl.bindTexture(gl.TEXTURE_2D, atlasTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);
  }

  /* ---------- High-Resolution Layout & FBO Lifecycle ---------- */
  let cssW = 0, cssH = 0, dpr = 1, bw = 0, bh = 0;
  let gridCols = 220, gridRows = 128;
  let fboScene = null, fboStele = null, fboAscii = null, fboBloomA = null, fboBloomB = null;

  function resize(force = false) {
    const rect = host.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    if (!force && w === cssW && h === cssH && nextDpr === dpr && fboScene) return false;

    cssW = w;
    cssH = h;
    dpr = nextDpr;
    bw = Math.max(1, Math.round(cssW * dpr));
    bh = Math.max(1, Math.round(cssH * dpr));
    canvas.width = bw;
    canvas.height = bh;

    // Fine sculptural Sohne Mono grid (~124-136 rows on desktop -> ultra-detailed silk & 7 crisp stele rails!)
    const targetCellH = cssW < 640 ? 6.4 : Math.max(6.2, Math.min(7.4, cssH / 128));
    gridRows = Math.max(76, Math.min(144, Math.round(cssH / targetCellH)));
    const actualCellH = cssH / gridRows;
    const actualCellW = actualCellH * CELL_ASPECT;
    gridCols = Math.max(82, Math.min(340, Math.round(cssW / actualCellW)));

    bakeGlyphAtlas(actualCellW * dpr, actualCellH * dpr);

    // 2.5x supersampled 3D scene & stele FBOs (capped cleanly at 960x540 for mobile/laptop GPU speed!)
    const sw = Math.min(960, Math.max(256, Math.round(gridCols * 2.5)));
    const sh = Math.min(540, Math.max(256, Math.round(gridRows * 2.5)));
    const blw = Math.max(64, Math.round(bw * 0.25));
    const blh = Math.max(64, Math.round(bh * 0.25));

    destroyFBO(fboScene);
    destroyFBO(fboStele);
    destroyFBO(fboAscii);
    destroyFBO(fboBloomA);
    destroyFBO(fboBloomB);

    fboScene = createFBO(sw, sh, true);
    fboStele = createFBO(sw, sh, true);
    fboAscii = createFBO(bw, bh, true);
    fboBloomA = createFBO(blw, blh, true);
    fboBloomB = createFBO(blw, blh, true);
    return true;
  }

  /* ---------- Cached Uniform / Attribute Locations ---------- */
  const locPart = {
    aPos: gl.getAttribLocation(progPart, 'aPos'),
    aCol: gl.getAttribLocation(progPart, 'aCol'),
    aAlpha: gl.getAttribLocation(progPart, 'aAlpha'),
    aSize: gl.getAttribLocation(progPart, 'aSize'),
    aFreedom: gl.getAttribLocation(progPart, 'aFreedom'),
    aCurl: gl.getAttribLocation(progPart, 'aCurl'),
    uVP: gl.getUniformLocation(progPart, 'uVP'),
    uTheta: gl.getUniformLocation(progPart, 'uTheta'),
    uPointScale: gl.getUniformLocation(progPart, 'uPointScale'),
    uBreathLight: gl.getUniformLocation(progPart, 'uBreathLight'),
    uSoftness: gl.getUniformLocation(progPart, 'uSoftness'),
    uIsDark: gl.getUniformLocation(progPart, 'uIsDark')
  };

  const locStele = {
    aPos: gl.getAttribLocation(progStele, 'aPos'),
    aMask: gl.getAttribLocation(progStele, 'aMask'),
    aAlpha: gl.getAttribLocation(progStele, 'aAlpha'),
    uVP: gl.getUniformLocation(progStele, 'uVP')
  };

  const locBg = {
    aQuad: gl.getAttribLocation(progBg, 'aQuad'),
    uBreathLight: gl.getUniformLocation(progBg, 'uBreathLight'),
    uAspect: gl.getUniformLocation(progBg, 'uAspect')
  };

  const locAscii = {
    aQuad: gl.getAttribLocation(progAscii, 'aQuad'),
    uScene: gl.getUniformLocation(progAscii, 'uScene'),
    uStele: gl.getUniformLocation(progAscii, 'uStele'),
    uAtlas: gl.getUniformLocation(progAscii, 'uAtlas'),
    uGrid: gl.getUniformLocation(progAscii, 'uGrid'),
    uSceneTexel: gl.getUniformLocation(progAscii, 'uSceneTexel'),
    uAtlasCols: gl.getUniformLocation(progAscii, 'uAtlasCols'),
    uTime: gl.getUniformLocation(progAscii, 'uTime'),
    uTheta: gl.getUniformLocation(progAscii, 'uTheta'),
    uIntro: gl.getUniformLocation(progAscii, 'uIntro'),
    uPointer: gl.getUniformLocation(progAscii, 'uPointer'),
    uPointerE: gl.getUniformLocation(progAscii, 'uPointerE'),
    uPulse0: gl.getUniformLocation(progAscii, 'uPulse0'),
    uPulse1: gl.getUniformLocation(progAscii, 'uPulse1'),
    uAspect: gl.getUniformLocation(progAscii, 'uAspect')
  };

  const locBlur = {
    aQuad: gl.getAttribLocation(progBlur, 'aQuad'),
    uTex: gl.getUniformLocation(progBlur, 'uTex'),
    uDir: gl.getUniformLocation(progBlur, 'uDir'),
    uThresh: gl.getUniformLocation(progBlur, 'uThresh')
  };

  const locComp = {
    aQuad: gl.getAttribLocation(progComp, 'aQuad'),
    uAscii: gl.getUniformLocation(progComp, 'uAscii'),
    uBloom: gl.getUniformLocation(progComp, 'uBloom'),
    uBloomGain: gl.getUniformLocation(progComp, 'uBloomGain')
  };

  function bindQuad(attrLoc) {
    gl.bindBuffer(gl.ARRAY_BUFFER, bufQuad);
    gl.enableVertexAttribArray(attrLoc);
    gl.vertexAttribPointer(attrLoc, 2, gl.FLOAT, false, 0, 0);
  }

  function drawParticleBatch(buf, count, softness, isDark, vp, theta, pointScale, breathLight) {
    gl.useProgram(progPart);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    const stride = 40;
    gl.enableVertexAttribArray(locPart.aPos);
    gl.vertexAttribPointer(locPart.aPos, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(locPart.aCol);
    gl.vertexAttribPointer(locPart.aCol, 3, gl.FLOAT, false, stride, 12);
    gl.enableVertexAttribArray(locPart.aAlpha);
    gl.vertexAttribPointer(locPart.aAlpha, 1, gl.FLOAT, false, stride, 24);
    gl.enableVertexAttribArray(locPart.aSize);
    gl.vertexAttribPointer(locPart.aSize, 1, gl.FLOAT, false, stride, 28);
    gl.enableVertexAttribArray(locPart.aFreedom);
    gl.vertexAttribPointer(locPart.aFreedom, 1, gl.FLOAT, false, stride, 32);
    gl.enableVertexAttribArray(locPart.aCurl);
    gl.vertexAttribPointer(locPart.aCurl, 1, gl.FLOAT, false, stride, 36);

    gl.uniformMatrix4fv(locPart.uVP, false, vp);
    gl.uniform1f(locPart.uTheta, theta);
    gl.uniform1f(locPart.uPointScale, pointScale);
    gl.uniform1f(locPart.uBreathLight, breathLight);
    gl.uniform1f(locPart.uSoftness, softness);
    gl.uniform1f(locPart.uIsDark, isDark ? 1.0 : 0.0);

    gl.enable(gl.BLEND);
    if (isDark) {
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    } else {
      gl.blendFunc(gl.ONE, gl.ONE);
    }
    gl.drawArrays(gl.POINTS, 0, count);
  }

  /* ---------- Interactive True-3D Apple Spring Orbit, Parallax & Click Wave ---------- */
  const yawSpring = createSpring(0, 0.72, 1.0);
  const pitchSpring = createSpring(0, 0.72, 1.0);
  const ptrESpring = createSpring(0, 0.45, 1.0);

  let pointerInside = false;
  let ptrUvX = 0.5, ptrUvY = 0.5;
  let smoothPtrX = 0.5, smoothPtrY = 0.5;
  let dragging = false;
  let dragMoved = 0;
  let dragStartX = 0, dragStartY = 0;
  let dragStartYaw = 0, dragStartPitch = 0;
  let lastDragX = 0, lastDragY = 0, lastDragT = 0;
  let velYaw = 0, velPitch = 0;
  const pulses = [];

  function easeClickPulse(t) {
    const x = Math.min(1, Math.max(0, t));
    const s = 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, x * 1.15));
    const out = 1 - Math.pow(1 - x, 2.2);
    return 0.35 * Math.sin(x * Math.PI * 0.5) + 0.65 * (0.45 * s + 0.55 * out);
  }

  function updatePointerUv(e) {
    const rect = host.getBoundingClientRect();
    ptrUvX = Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width)));
    ptrUvY = Math.min(1, Math.max(0, 1.0 - (e.clientY - rect.top) / Math.max(1, rect.height)));
  }

  host.addEventListener('pointerenter', (e) => {
    if (reducedMotion) return;
    pointerInside = true;
    updatePointerUv(e);
    smoothPtrX = ptrUvX;
    smoothPtrY = ptrUvY;
    ptrESpring.setTarget(1.0);
  }, { passive: true });

  host.addEventListener('pointermove', (e) => {
    if (reducedMotion) return;
    updatePointerUv(e);
    if (dragging) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragMoved = Math.max(dragMoved, Math.hypot(dx, dy));
      const nextYaw = Math.max(-1.08, Math.min(1.08, dragStartYaw + dx * 0.0048));
      const nextPitch = Math.max(-0.44, Math.min(0.44, dragStartPitch + dy * 0.0034));
      const now = performance.now();
      const dt = Math.max(0.004, (now - lastDragT) / 1000);
      velYaw = ((e.clientX - lastDragX) * 0.0048) / dt;
      velPitch = ((e.clientY - lastDragY) * 0.0034) / dt;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      lastDragT = now;
      yawSpring.setTarget(nextYaw);
      pitchSpring.setTarget(nextPitch);
    } else if (pointerInside) {
      yawSpring.setTarget((ptrUvX - 0.5) * 0.42);
      pitchSpring.setTarget((0.5 - ptrUvY) * 0.20);
    }
  }, { passive: true });

  host.addEventListener('pointerdown', (e) => {
    if (reducedMotion || e.button !== 0) return;
    updatePointerUv(e);
    dragging = true;
    dragMoved = 0;
    dragStartX = lastDragX = e.clientX;
    dragStartY = lastDragY = e.clientY;
    lastDragT = performance.now();
    dragStartYaw = yawSpring.value;
    dragStartPitch = pitchSpring.value;
    velYaw = 0;
    velPitch = 0;
    host.classList.add('is-dragging');
    try { host.setPointerCapture(e.pointerId); } catch (_) {}
  });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    host.classList.remove('is-dragging');
    try { if (e && e.pointerId != null) host.releasePointerCapture(e.pointerId); } catch (_) {}

    if (dragMoved < 8) {
      pulses.push({ x: ptrUvX, y: ptrUvY, start: performance.now() });
      if (pulses.length > 2) pulses.shift();
    } else {
      yawSpring.addVelocity(Math.max(-2.4, Math.min(2.4, velYaw * 0.25)));
      pitchSpring.addVelocity(Math.max(-1.2, Math.min(1.2, velPitch * 0.25)));
    }

    if (pointerInside) {
      yawSpring.setTarget((ptrUvX - 0.5) * 0.42);
      pitchSpring.setTarget((0.5 - ptrUvY) * 0.20);
    } else {
      yawSpring.setTarget(0);
      pitchSpring.setTarget(0);
    }
  }

  host.addEventListener('pointerup', endDrag);
  host.addEventListener('pointercancel', endDrag);
  host.addEventListener('pointerleave', () => {
    pointerInside = false;
    ptrESpring.setTarget(0.0);
    if (!dragging) {
      yawSpring.setTarget(0);
      pitchSpring.setTarget(0);
    }
  }, { passive: true });

  /* ---------- Main GPU Render Loop ---------- */
  let visible = true;
  let rafId = 0;
  let startTime = 0;
  let lastFrame = 0;

  function render(now, staticSnap = false) {
    rafId = 0;
    if (!fboScene) resize(true);
    if (!startTime) startTime = now - 950;
    const dt = lastFrame ? (now - lastFrame) / 1000 : 0.016;
    lastFrame = now;

    const elapsedSec = staticSnap ? 3.4 : (now - startTime) / 1000;
    const theta = (elapsedSec / 16.0) * Math.PI * 2;
    const breath01 = 0.5 - 0.5 * Math.cos(theta);
    const intro = staticSnap ? 1.0 : Math.min(1.0, elapsedSec / 2.2);

    const userYaw = staticSnap ? 0 : yawSpring.step(dt);
    const userPitch = staticSnap ? 0 : pitchSpring.step(dt);
    const ptrE = staticSnap ? 0 : ptrESpring.step(dt);
    smoothPtrX += (ptrUvX - smoothPtrX) * 0.16;
    smoothPtrY += (ptrUvY - smoothPtrY) * 0.16;

    // Graceful 3D orbital breath revealing all 7 receding rails cleanly (~9% top/bottom margin!)
    const yaw = 0.145 * Math.sin(theta) + userYaw;
    const pitch = 0.018 + 0.030 * Math.sin(theta - 0.65) + userPitch;
    const camDist = 5.02 - 0.14 * breath01;
    const breathLight = 0.96 + 0.11 * breath01;
    const aspect = fboScene.w / Math.max(1, fboScene.h);
    const vp = buildViewProj(yaw, pitch, camDist, aspect, 31.5, -0.01);
    const pointScale = fboScene.h / 410.0;

    // ── PASS 1A: Render True-3D Breathing Corpus into fboScene ──
    gl.bindFramebuffer(gl.FRAMEBUFFER, fboScene.fb);
    gl.viewport(0, 0, fboScene.w, fboScene.h);
    gl.disable(gl.BLEND);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.useProgram(progBg);
    bindQuad(locBg.aQuad);
    gl.uniform1f(locBg.uBreathLight, breathLight);
    gl.uniform1f(locBg.uAspect, aspect);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    drawParticleBatch(bufClouds, countClouds, 1.0, false, vp, theta, pointScale, breathLight);
    drawParticleBatch(bufAdd, countAdd, 0.25, false, vp, theta, pointScale, breathLight);
    drawParticleBatch(bufDark, countDark, 0.35, true, vp, theta, pointScale, 1.0);

    // ── PASS 1B: Render 7-Rail 3D Architectural Stele Monolith into fboStele ──
    gl.bindFramebuffer(gl.FRAMEBUFFER, fboStele.fb);
    gl.viewport(0, 0, fboStele.w, fboStele.h);
    gl.disable(gl.BLEND);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.useProgram(progStele);
    gl.bindBuffer(gl.ARRAY_BUFFER, bufStele);
    gl.enableVertexAttribArray(locStele.aPos);
    gl.vertexAttribPointer(locStele.aPos, 3, gl.FLOAT, false, 28, 0);
    gl.enableVertexAttribArray(locStele.aMask);
    gl.vertexAttribPointer(locStele.aMask, 3, gl.FLOAT, false, 28, 12);
    gl.enableVertexAttribArray(locStele.aAlpha);
    gl.vertexAttribPointer(locStele.aAlpha, 1, gl.FLOAT, false, 28, 24);
    gl.uniformMatrix4fv(locStele.uVP, false, vp);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.drawArrays(gl.LINES, 0, countStele);

    // Update click/tap 3.2s crystallization pulses
    const pVecs = [[0, 0, 0, 0], [0, 0, 0, 0]];
    let pulseBoost = 0;
    for (let i = pulses.length - 1; i >= 0; i--) {
      const pt = (now - pulses[i].start) / 3200;
      if (pt >= 1) {
        pulses.splice(i, 1);
      } else {
        const rad = easeClickPulse(pt) * 0.92;
        const bloomIn = Math.min(1, pt * 5.0);
        const sIn = bloomIn * bloomIn * (3 - 2 * bloomIn);
        const env = Math.min(1, sIn * Math.pow(1 - pt, 1.05) * 1.25);
        pulseBoost = Math.max(pulseBoost, env);
        if (i < 2) pVecs[i] = [pulses[i].x, pulses[i].y, rad, env];
      }
    }

    // ── PASS 2: High-Resolution Sohne Mono 3-Scale ASCII + Structural Stele Shader -> fboAscii ──
    gl.bindFramebuffer(gl.FRAMEBUFFER, fboAscii.fb);
    gl.viewport(0, 0, fboAscii.w, fboAscii.h);
    gl.disable(gl.BLEND);

    gl.useProgram(progAscii);
    bindQuad(locAscii.aQuad);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fboScene.tex);
    gl.uniform1i(locAscii.uScene, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, fboStele.tex);
    gl.uniform1i(locAscii.uStele, 1);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, atlasTex);
    gl.uniform1i(locAscii.uAtlas, 2);

    gl.uniform2f(locAscii.uGrid, gridCols, gridRows);
    gl.uniform2f(locAscii.uSceneTexel, 1.0 / fboScene.w, 1.0 / fboScene.h);
    gl.uniform1f(locAscii.uAtlasCols, ATLAS_COLS);
    gl.uniform1f(locAscii.uTime, elapsedSec);
    gl.uniform1f(locAscii.uTheta, theta);
    gl.uniform1f(locAscii.uIntro, intro);
    gl.uniform2f(locAscii.uPointer, smoothPtrX, smoothPtrY);
    gl.uniform1f(locAscii.uPointerE, ptrE);
    gl.uniform4f(locAscii.uPulse0, pVecs[0][0], pVecs[0][1], pVecs[0][2], pVecs[0][3]);
    gl.uniform4f(locAscii.uPulse1, pVecs[1][0], pVecs[1][1], pVecs[1][2], pVecs[1][3]);
    gl.uniform1f(locAscii.uAspect, bw / Math.max(1, bh));
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // ── PASS 3A: Horizontal Bright-Pass Bloom Blur -> fboBloomA ──
    gl.bindFramebuffer(gl.FRAMEBUFFER, fboBloomA.fb);
    gl.viewport(0, 0, fboBloomA.w, fboBloomA.h);
    gl.useProgram(progBlur);
    bindQuad(locBlur.aQuad);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fboAscii.tex);
    gl.uniform1i(locBlur.uTex, 0);
    gl.uniform2f(locBlur.uDir, 1.30 / fboBloomA.w, 0.0);
    gl.uniform1f(locBlur.uThresh, 0.44);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // ── PASS 3B: Vertical Bloom Blur -> fboBloomB ──
    gl.bindFramebuffer(gl.FRAMEBUFFER, fboBloomB.fb);
    gl.viewport(0, 0, fboBloomB.w, fboBloomB.h);
    gl.bindTexture(gl.TEXTURE_2D, fboBloomA.tex);
    gl.uniform2f(locBlur.uDir, 0.0, 1.30 / fboBloomB.h);
    gl.uniform1f(locBlur.uThresh, 0.0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // ── PASS 4: Final Darkroom Composite to Screen ──
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, bw, bh);
    gl.useProgram(progComp);
    bindQuad(locComp.aQuad);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fboAscii.tex);
    gl.uniform1i(locComp.uAscii, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, fboBloomB.tex);
    gl.uniform1i(locComp.uBloom, 1);
    gl.uniform1f(locComp.uBloomGain, 0.25 + 0.08 * breath01 + 0.14 * pulseBoost);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (!staticSnap && visible && !pageHidden && !reducedMotion) {
      rafId = requestAnimationFrame(render);
    }
  }

  function syncLoop() {
    if (visible && !pageHidden) {
      if (!fboScene) resize(true);
      if (reducedMotion) {
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        render(performance.now(), true);
      } else if (!rafId) {
        lastFrame = 0;
        rafId = requestAnimationFrame(render);
      }
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  /* ---------- Observers & Font Readiness ---------- */
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      if (resize(false) && (reducedMotion || !rafId)) {
        render(performance.now(), reducedMotion);
      }
    }).observe(host);
  } else {
    window.addEventListener('resize', () => resize(false), { passive: true });
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : false;
      syncLoop();
    }, { rootMargin: '120px 0px', threshold: 0.01 }).observe(host);
  }

  document.addEventListener('visibilitychange', () => {
    pageHidden = document.hidden;
    syncLoop();
  });

  reducedQuery?.addEventListener?.('change', () => {
    reducedMotion = reducedQuery.matches;
    syncLoop();
  });

  document.fonts?.ready.then(() => {
    resize(true);
    if (reducedMotion || !rafId) render(performance.now(), reducedMotion);
  });

  resize(true);
  syncLoop();
})();
