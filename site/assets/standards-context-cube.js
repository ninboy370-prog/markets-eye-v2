/* Markets Eye Standards — Real-Time 3D WebGL Isometric Volumetric Context Field.
   Layered topographic & industrial blueprint relief inside a smoked-ruby glass prism,
   harmonized with the sovereign medallion ruby and Contact aurora crimson-rose gradient. */
(() => {
  'use strict';

  const host = document.querySelector('[data-media-id="std-organizational-context"]');
  if (!host) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'std-gl-canvas';
  canvas.setAttribute('aria-label', 'Interactive 3D volumetric enterprise context model');
  host.appendChild(canvas);

  const gl = canvas.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  if (!gl) return;

  // ── Deterministic noise & enterprise terrain relief function ──
  const hash = (x, y) => {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return s - Math.floor(s);
  };
  const vnoise = (x, y) => {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    const a = hash(ix, iy), b = hash(ix + 1, iy);
    const c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  };
  const ridgeFbm = (x, y) => {
    let v = 0, a = 0.55;
    for (let i = 0; i < 4; i++) {
      const n = 1.0 - Math.abs(vnoise(x, y) * 2.0 - 1.0);
      v += a * n * n;
      x = x * 2.08 + 1.3; y = y * 2.08 + 2.7; a *= 0.48;
    }
    return v;
  };

  // Terrain domain: x, z in [-1, 1]
  // Dramatic mountain ridge along rear-left (z < -0.18 || x < -0.42),
  // flattening cleanly into an industrial/commercial site basin in front-center.
  function terrainY(x, z) {
    const rearRidge = Math.max(0, (-z - 0.08) * 0.92 + (-x * 0.35));
    const leftRidge = Math.max(0, (-x - 0.42) * 0.85);
    const ridgeMask = Math.min(1, Math.pow(Math.max(rearRidge, leftRidge * 0.85), 1.25));
    const mountain = ridgeMask * (0.28 + 0.48 * ridgeFbm(x * 2.4 + 4.1, z * 2.4 + 2.3));

    // Basin gentle undulation + subtle industrial terrace
    const basinNoise = (vnoise(x * 3.8 + 7.2, z * 3.8 + 1.9) - 0.5) * 0.055;
    // Slight front-right slope lip
    const frontSlope = Math.max(0, (x + z - 0.95)) * 0.08;
    // Slight soft valley depression in the industrial site core
    const dSite = Math.hypot(x - 0.10, z - 0.18);
    const siteFlatten = Math.exp(-dSite * dSite * 3.4);
    const base = -0.05 + mountain * (1 - siteFlatten * 0.72) + basinNoise * (1 - siteFlatten * 0.65) - frontSlope;
    return Math.max(-0.18, Math.min(0.68, base));
  }

  // ── Shaders ──
  // 1. Volumetric Shaded Terrain Relief Shader
  const TERRAIN_VS = `
    attribute vec3 aPos;
    attribute vec3 aNorm;
    uniform mat4 uMVP;
    varying vec3 vPos;
    varying vec3 vNorm;
    void main() {
      vPos = aPos;
      vNorm = aNorm;
      gl_Position = uMVP * vec4(aPos, 1.0);
    }
  `;
  const TERRAIN_FS = `
    precision highp float;
    uniform float uTime;
    varying vec3 vPos;
    varying vec3 vNorm;

    void main() {
      vec3 N = normalize(vNorm);
      float h = clamp((vPos.y + 0.16) / 0.74, 0.0, 1.0);
      float slope = 1.0 - clamp(N.y, 0.0, 1.0);

      // Directional holographic light from front-top-right
      vec3 L = normalize(vec3(0.45, 0.85, 0.52));
      float diff = max(dot(N, L), 0.0);
      float rim = pow(clamp(1.0 - max(N.y, 0.0), 0.0, 1.0), 1.6);

      // Markets Eye 01 Sovereign Crimson (Hue 356° — #2F0306 -> #6B070E -> #B80E19 -> #EE2B38 -> #F9CCCF)
      // Deep obsidian-garnet valleys -> true blood-ruby ridges -> fierce arterial Sovereign Crimson front shelf
      float frontZone = smoothstep(-0.26, 0.94, vPos.z * 0.72 + vPos.x * 0.48);
      vec3 abyss = vec3(0.095, 0.005, 0.009);
      vec3 ridgeCrimson = vec3(0.54, 0.025, 0.044);
      vec3 peakGlow = vec3(0.93, 0.17, 0.22);
      vec3 frontCrimson = vec3(0.78, 0.052, 0.088);
      vec3 crimsonHighlight = vec3(0.98, 0.72, 0.74);

      vec3 baseCol = mix(abyss, ridgeCrimson, smoothstep(0.06, 0.68, h) * 0.88 + slope * 0.48);
      baseCol = mix(baseCol, peakGlow, smoothstep(0.56, 0.96, h) * 0.62);
      baseCol = mix(baseCol, frontCrimson, frontZone * 0.80);
      baseCol += crimsonHighlight * frontZone * smoothstep(0.26, 0.92, diff) * 0.28;

      // Topographic contour isolines etched cleanly in Sovereign Crimson flare
      float contourFreq = 26.0;
      float cf = abs(fract(vPos.y * contourFreq) - 0.5);
      float contour = 1.0 - smoothstep(0.0, 0.065, cf);
      baseCol += mix(vec3(0.86, 0.12, 0.17), vec3(0.98, 0.78, 0.80), frontZone) * contour * 0.22;

      // Subtle traveling longitudinal context scan wave
      float scanPos = mod(uTime * 0.34, 2.8) - 1.4;
      float scanDist = abs((vPos.x * 0.45 + vPos.z * 0.85) - scanPos);
      float scanWave = exp(-scanDist * scanDist * 38.0);
      baseCol += vec3(0.98, 0.80, 0.81) * scanWave * 0.40;

      // Soft crimson rim near outer prism boundary
      float edgeDist = max(abs(vPos.x), abs(vPos.z));
      float edgeRim = smoothstep(0.92, 1.0, edgeDist);
      baseCol += vec3(0.88, 0.11, 0.16) * edgeRim * 0.25;

      // Volumetric lighting & rim sheen
      vec3 col = baseCol * (0.36 + 0.80 * diff) + vec3(0.82, 0.09, 0.14) * rim * 0.28;
      float alpha = mix(0.88, 0.97, frontZone * 0.5 + h * 0.5);
      gl_FragColor = vec4(col, alpha);
    }
  `;

  // 2. General Colored Line / Point / Ribbon Shader (supports glow & pulse)
  const LINE_VS = `
    attribute vec3 aPos;
    attribute vec4 aCol;
    attribute float aSize;
    uniform mat4 uMVP;
    uniform float uPointScale;
    varying vec4 vCol;
    void main() {
      vCol = aCol;
      gl_Position = uMVP * vec4(aPos, 1.0);
      gl_PointSize = aSize * uPointScale;
    }
  `;
  const LINE_FS = `
    precision highp float;
    uniform float uAlpha;
    varying vec4 vCol;
    void main() {
      gl_FragColor = vec4(vCol.rgb, vCol.a * uAlpha);
    }
  `;
  const POINT_FS = `
    precision highp float;
    uniform float uAlpha;
    varying vec4 vCol;
    void main() {
      vec2 p = gl_PointCoord - 0.5;
      float d = length(p) * 2.0;
      if (d > 1.0) discard;
      float glow = pow(1.0 - d, 2.2);
      gl_FragColor = vec4(vCol.rgb, vCol.a * glow * uAlpha);
    }
  `;

  // 3. Volumetric Additive Light Column Shader (3 chartreuse-gold beams)
  const BEAM_VS = `
    attribute vec3 aPos;
    attribute vec2 aUv;
    attribute float aPhase;
    uniform mat4 uMVP;
    varying vec2 vUv;
    varying float vPhase;
    void main() {
      vUv = aUv;
      vPhase = aPhase;
      gl_Position = uMVP * vec4(aPos, 1.0);
    }
  `;
  const BEAM_FS = `
    precision highp float;
    uniform float uTime;
    varying vec2 vUv;
    varying float vPhase;
    void main() {
      // vUv.x across beam width [0..1], vUv.y along vertical height [0..1]
      float dx = abs(vUv.x - 0.5) * 2.0;
      float core = exp(-dx * dx * 28.0);
      float halo = exp(-dx * dx * 4.5) * 0.42;
      // Rising energy packet traveling from physical site up to top canonical datum grid
      float pulsePos = fract(uTime * 0.36 + vPhase);
      float pDist = abs(vUv.y - pulsePos);
      float pulse = exp(-pDist * pDist * 45.0) * 0.85;
      // Bright base contact & top receptor flare
      float endFlare = exp(-vUv.y * 14.0) * 0.65 + exp(-(1.0 - vUv.y) * 14.0) * 0.72;
      float intensity = (core * 0.92 + halo) * (0.72 + pulse + endFlare);
      vec3 col = mix(vec3(0.93, 0.14, 0.20), vec3(1.0, 0.94, 0.94), clamp(core * 0.95 + pulse * 0.55, 0.0, 1.0));
      gl_FragColor = vec4(col * intensity, clamp(intensity, 0.0, 1.0));
    }
  `;

  function makeProg(vsSrc, fsSrc) {
    const comp = (t, s) => {
      const sh = gl.createShader(t);
      gl.shaderSource(sh, s);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.error('ContextCube shader:', gl.getShaderInfoLog(sh));
        return null;
      }
      return sh;
    };
    const p = gl.createProgram();
    gl.attachShader(p, comp(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(p, comp(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(p);
    return p;
  }

  const progTerrain = makeProg(TERRAIN_VS, TERRAIN_FS);
  const progLine = makeProg(LINE_VS, LINE_FS);
  const progPoint = makeProg(LINE_VS, POINT_FS);
  const progBeam = makeProg(BEAM_VS, BEAM_FS);

  // ── Build Terrain Relief Mesh (96x96 grid) ──
  function buildTerrain() {
    const N = 96;
    const verts = [], norms = [], idx = [];
    const eps = 0.018;
    for (let j = 0; j <= N; j++) {
      const z = -1 + (j / N) * 2;
      for (let i = 0; i <= N; i++) {
        const x = -1 + (i / N) * 2;
        const y = terrainY(x, z);
        verts.push(x, y, z);
        const hx = terrainY(x + eps, z) - terrainY(x - eps, z);
        const hz = terrainY(x, z + eps) - terrainY(x, z - eps);
        const nx = -hx, ny = 2 * eps, nz = -hz;
        const l = Math.hypot(nx, ny, nz) || 1;
        norms.push(nx / l, ny / l, nz / l);
      }
    }
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const a = j * (N + 1) + i;
        const b = a + 1;
        const c = a + (N + 1);
        const d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    const vBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    const nBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, nBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(norms), gl.STATIC_DRAW);
    const iBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, iBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    return { vBuf, nBuf, iBuf, count: idx.length };
  }

  // ── Helper to build colored 3D line segments & glowing points ──
  const linePos = [], lineCol = [];
  const ptPos = [], ptCol = [], ptSize = [];

  const seg = (x0, y0, z0, x1, y1, z1, r, g, b, a = 1) => {
    linePos.push(x0, y0, z0, x1, y1, z1);
    lineCol.push(r, g, b, a, r, g, b, a);
  };
  const segGrad = (x0, y0, z0, x1, y1, z1, c0, c1) => {
    linePos.push(x0, y0, z0, x1, y1, z1);
    lineCol.push(c0[0], c0[1], c0[2], c0[3], c1[0], c1[1], c1[2], c1[3]);
  };
  const addPt = (x, y, z, r, g, b, a, sz) => {
    ptPos.push(x, y, z);
    ptCol.push(r, g, b, a);
    ptSize.push(sz);
  };

  // Drape a 2D line segment onto the 3D terrain surface cleanly
  const drapeSeg = (x0, z0, x1, z1, r, g, b, a, steps = 12, lift = 0.008) => {
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps, t1 = (i + 1) / steps;
      const ax = x0 + (x1 - x0) * t0, az = z0 + (z1 - z0) * t0;
      const bx = x0 + (x1 - x0) * t1, bz = z0 + (z1 - z0) * t1;
      seg(ax, terrainY(ax, az) + lift, az, bx, terrainY(bx, bz) + lift, bz, r, g, b, a);
    }
  };
  const drapeRect = (cx, cz, w, d, r, g, b, a, lift = 0.01) => {
    const hw = w / 2, hd = d / 2;
    drapeSeg(cx - hw, cz - hd, cx + hw, cz - hd, r, g, b, a, 5, lift);
    drapeSeg(cx + hw, cz - hd, cx + hw, cz + hd, r, g, b, a, 5, lift);
    drapeSeg(cx + hw, cz + hd, cx - hw, cz + hd, r, g, b, a, 5, lift);
    drapeSeg(cx - hw, cz + hd, cx - hw, cz - hd, r, g, b, a, 5, lift);
  };

  // 1. Glass Containment Cube Frame ([-1.02..1.02], y: [-0.28..0.88])
  const BX = 1.02, BY0 = -0.26, BY1 = 0.88;
  const boxCorners = [
    [-BX, BY0, -BX], [BX, BY0, -BX], [BX, BY0, BX], [-BX, BY0, BX],
    [-BX, BY1, -BX], [BX, BY1, -BX], [BX, BY1, BX], [-BX, BY1, BX],
  ];
  const boxEdges = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  boxEdges.forEach(([i, j]) => {
    const p0 = boxCorners[i], p1 = boxCorners[j];
    const isTop = i >= 4 && j >= 4;
    seg(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], 0.88, 0.13, 0.18, isTop ? 0.68 : 0.42);
  });
  // Secondary recessed upper wireframe plane
  for (let k = -3; k <= 3; k++) {
    const u = k * 0.28;
    seg(u, BY1, -BX, u, BY1, BX, 0.72, 0.08, 0.13, 0.14);
    seg(-BX, BY1, u, BX, BY1, u, 0.72, 0.08, 0.13, 0.14);
  }

  // 2. Twin Glowing Sovereign Crimson Base Measurement Plinths
  for (const [pad, yy, col] of [
    [1.08, -0.32, [0.93, 0.17, 0.22, 0.78]],
    [1.16, -0.39, [0.56, 0.05, 0.08, 0.38]],
  ]) {
    seg(-pad, yy, -pad, pad, yy, -pad, ...col);
    seg(pad, yy, -pad, pad, yy, pad, ...col);
    seg(pad, yy, pad, -pad, yy, pad, ...col);
    seg(-pad, yy, pad, -pad, yy, -pad, ...col);
  }

  // 3. Vertical Ribbed Geological Skirt along front cut edges (z = +1 & x = +1)
  const RIBS = 62;
  for (let i = 0; i <= RIBS; i++) {
    const u = -1 + (i / RIBS) * 2;
    const yf = terrainY(u, 1.0);
    segGrad(u, yf, 1.0, u, -0.31, 1.0, [0.88, 0.11, 0.16, 0.48], [0.28, 0.02, 0.03, 0.08]);
    const yr = terrainY(1.0, u);
    segGrad(1.0, yr, u, 1.0, -0.31, u, [0.82, 0.09, 0.14, 0.40], [0.24, 0.015, 0.025, 0.06]);
  }

  // 4. Rear-Left Vertical Coordinate Matrix Wall (Sovereign Crimson grid + crisp calibration dots)
  const WX = -1.18, WY0 = -0.26, WY1 = 0.96, WZ0 = -1.06, WZ1 = 1.06;
  const WCOLS = 18, WROWS = 11;
  for (let i = 0; i <= WCOLS; i++) {
    const z = WZ0 + (i / WCOLS) * (WZ1 - WZ0);
    const edge = i === 0 || i === WCOLS;
    seg(WX, WY0, z, WX, WY1, z, 0.78, 0.09, 0.14, edge ? 0.56 : 0.20);
    addPt(WX, WY1 + 0.025, z, 0.98, 0.84, 0.85, 0.88, 3.2);
  }
  for (let j = 0; j <= WROWS; j++) {
    const y = WY0 + (j / WROWS) * (WY1 - WY0);
    const edge = j === 0 || j === WROWS;
    seg(WX, y, WZ0, WX, y, WZ1, 0.78, 0.09, 0.14, edge ? 0.56 : 0.20);
    addPt(WX, y, WZ1 + 0.025, 0.98, 0.84, 0.85, 0.82, 3.0);
  }

  // 5. Industrial Enterprise Site Blueprint Draped onto Terrain Basin
  const arteries = [
    [-0.78, 0.32, 0.82, 0.14],
    [-0.65, 0.56, 0.72, 0.44],
    [-0.52, -0.14, 0.68, -0.26],
    [-0.36, -0.32, -0.24, 0.74],
    [0.14, -0.34, 0.26, 0.78],
    [0.54, -0.36, 0.62, 0.64],
    [-0.58, 0.06, 0.44, 0.66],
    [-0.18, 0.02, 0.76, -0.06],
  ];
  arteries.forEach(([x0, z0, x1, z1]) => drapeSeg(x0, z0, x1, z1, 0.98, 0.74, 0.76, 0.64, 16, 0.01));

  // Industrial facility footprints, modular wings & operating yards
  const facilities = [
    [-0.46, 0.18, 0.24, 0.16],
    [-0.44, 0.42, 0.20, 0.14],
    [-0.12, 0.26, 0.28, 0.18],
    [-0.08, 0.50, 0.22, 0.12],
    [0.26, 0.22, 0.26, 0.20],
    [0.32, 0.52, 0.18, 0.14],
    [0.56, -0.14, 0.22, 0.18],
    [0.08, -0.12, 0.26, 0.14],
    [0.58, 0.28, 0.16, 0.20],
    [-0.22, -0.06, 0.14, 0.12],
  ];
  facilities.forEach(([cx, cz, w, d]) => {
    drapeRect(cx, cz, w, d, 0.99, 0.84, 0.85, 0.78, 0.012);
    // Subtle internal bay divider
    drapeSeg(cx, cz - d / 2, cx, cz + d / 2, 0.95, 0.46, 0.50, 0.44, 4, 0.012);
  });

  // 6. Three Incandescent Sovereign Crimson-White Vertical Projection Shafts + Suspended Top Receptor Grids
  const PINS = [
    { x: -0.46, z: 0.18, phase: 0.0, topY: 0.80 },  // 01 Operations / Capacity
    { x: 0.26, z: 0.22, phase: 0.34, topY: 0.80 },  // 02 Economics / Flow
    { x: 0.56, z: -0.14, phase: 0.68, topY: 0.80 }, // 03 Market Field / Demand
  ];

  // Build volumetric crossed beam quads for each pin
  const beamPos = [], beamUv = [], beamPhase = [];
  const pushQuad = (ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, ph) => {
    beamPos.push(ax, ay, az, bx, by, bz, cx, cy, cz, ax, ay, az, cx, cy, cz, dx, dy, dz);
    beamUv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1);
    beamPhase.push(ph, ph, ph, ph, ph, ph);
  };

  PINS.forEach(pin => {
    const gy = terrainY(pin.x, pin.z) + 0.01;
    const hw = 0.055;
    // Two perpendicular vertical ribbon quads so the glowing shaft looks volumetric from any angle
    pushQuad(pin.x - hw, gy, pin.z, pin.x + hw, gy, pin.z, pin.x + hw, pin.topY, pin.z, pin.x - hw, pin.topY, pin.z, pin.phase);
    pushQuad(pin.x, gy, pin.z - hw, pin.x, gy, pin.z + hw, pin.x, pin.topY, pin.z + hw, pin.x, pin.topY, pin.z - hw, pin.phase);

    // Crisp incandescent crimson-white center filament
    seg(pin.x, gy, pin.z, pin.x, pin.topY, pin.z, 1.0, 0.94, 0.94, 0.94);
    // Ground contact node glow
    addPt(pin.x, gy + 0.006, pin.z, 0.99, 0.84, 0.85, 1.0, 11.0);
    // Ground radial ring
    for (let k = 0; k < 20; k++) {
      const a0 = (k / 20) * Math.PI * 2, a1 = ((k + 1) / 20) * Math.PI * 2;
      const rr = 0.075;
      seg(
        pin.x + Math.cos(a0) * rr, gy + 0.008, pin.z + Math.sin(a0) * rr,
        pin.x + Math.cos(a1) * rr, gy + 0.008, pin.z + Math.sin(a1) * rr,
        0.96, 0.42, 0.46, 0.72
      );
    }

    // Suspended 5x5 luminous Sovereign Crimson receptor grid at top datum plane
    const G = 0.135;
    const CELLS = 5;
    for (let k = 0; k <= CELLS; k++) {
      const off = -G + (k / CELLS) * (2 * G);
      const isBorder = k === 0 || k === CELLS;
      const al = isBorder ? 0.95 : 0.60;
      seg(pin.x - G, pin.topY, pin.z + off, pin.x + G, pin.topY, pin.z + off, 0.99, 0.78, 0.80, al);
      seg(pin.x + off, pin.topY, pin.z - G, pin.x + off, pin.topY, pin.z + G, 0.99, 0.78, 0.80, al);
    }
    // Soft uniform Sovereign Crimson bloom inside each 5x5 suspended receptor square
    for (let k = 0; k <= 14; k++) {
      const off = -G + (k / 14) * (2 * G);
      seg(pin.x - G, pin.topY, pin.z + off, pin.x + G, pin.topY, pin.z + off, 0.92, 0.14, 0.20, 0.18);
      seg(pin.x + off, pin.topY, pin.z - G, pin.x + off, pin.topY, pin.z + G, 0.92, 0.14, 0.20, 0.18);
    }
    // Outer soft frame halo around each receptor square
    const G2 = G * 1.45;
    seg(pin.x - G2, pin.topY, pin.z - G2, pin.x + G2, pin.topY, pin.z - G2, 0.90, 0.16, 0.22, 0.24);
    seg(pin.x + G2, pin.topY, pin.z - G2, pin.x + G2, pin.topY, pin.z + G2, 0.90, 0.16, 0.22, 0.24);
    seg(pin.x + G2, pin.topY, pin.z + G2, pin.x - G2, pin.topY, pin.z + G2, 0.90, 0.16, 0.22, 0.24);
    seg(pin.x - G2, pin.topY, pin.z + G2, pin.x - G2, pin.topY, pin.z - G2, 0.90, 0.16, 0.22, 0.24);
    addPt(pin.x, pin.topY, pin.z, 1.0, 0.93, 0.94, 0.96, 9.5);
  });

  // Faint canonical linkage lines connecting the 3 suspended top receptor grids
  for (let i = 0; i < PINS.length; i++) {
    const a = PINS[i], b = PINS[(i + 1) % PINS.length];
    seg(a.x, a.topY, a.z, b.x, b.topY, b.z, 0.95, 0.36, 0.40, 0.22);
  }

  // Upload static GPU buffers
  const terrain = buildTerrain();

  const makeBuf = arr => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.STATIC_DRAW);
    return b;
  };
  const linePosBuf = makeBuf(linePos);
  const lineColBuf = makeBuf(lineCol);
  const lineCount = linePos.length / 3;

  const ptPosBuf = makeBuf(ptPos);
  const ptColBuf = makeBuf(ptCol);
  const ptSizeBuf = makeBuf(ptSize);
  const ptCount = ptPos.length / 3;

  const beamPosBuf = makeBuf(beamPos);
  const beamUvBuf = makeBuf(beamUv);
  const beamPhaseBuf = makeBuf(beamPhase);
  const beamCount = beamPos.length / 3;

  // Dynamic rear wall live structural trace buffer (updated every frame)
  const traceCount = 48;
  const tracePosArr = new Float32Array(traceCount * 3);
  const traceColArr = new Float32Array(traceCount * 4);
  for (let i = 0; i < traceCount; i++) {
    traceColArr[i * 4] = 0.98;
    traceColArr[i * 4 + 1] = 0.44;
    traceColArr[i * 4 + 2] = 0.48;
    traceColArr[i * 4 + 3] = 0.80;
  }
  const tracePosBuf = gl.createBuffer();
  const traceColBuf = makeBuf(traceColArr);

  // Matrix helpers
  const persp = (fov, asp, n, f) => {
    const t = 1 / Math.tan(fov / 2), nf = 1 / (n - f);
    return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) * nf, -1, 0, 0, 2 * f * n * nf, 0]);
  };
  const mul4 = (a, b) => {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return o;
  };
  const rotX = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); };
  const rotY = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };
  const trans = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);

  // Subtle interactive pointer orbit
  let ptrX = 0, ptrY = 0, curX = 0, curY = 0;
  let dragging = false, lastX = 0, lastY = 0, dragYaw = 0, dragPitch = 0;
  canvas.style.cursor = 'grab';
  canvas.addEventListener('pointerdown', e => {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
  });
  canvas.addEventListener('pointermove', e => {
    const rect = canvas.getBoundingClientRect();
    ptrX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    ptrY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    if (!dragging) return;
    dragYaw = Math.max(-0.55, Math.min(0.55, dragYaw + (e.clientX - lastX) * 0.0045));
    dragPitch = Math.max(-0.28, Math.min(0.28, dragPitch + (e.clientY - lastY) * 0.0035));
    lastX = e.clientX; lastY = e.clientY;
  });
  const endDrag = () => { dragging = false; canvas.style.cursor = 'grab'; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', () => { ptrX = 0; ptrY = 0; });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false, raf = 0, startT = performance.now();

  function resize() {
    const rect = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w; canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  function render(now) {
    raf = 0;
    resize();
    const t = reduced ? 1.2 : (now - startT) * 0.001;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (!dragging) {
      dragYaw *= 0.975;
      dragPitch *= 0.975;
    }
    curX += (ptrX - curX) * 0.05;
    curY += (ptrY - curY) * 0.05;

    // Classic architectural 3/4 isometric perspective
    const aspect = canvas.width / Math.max(1, canvas.height);
    const fov = aspect > 1.8 ? 28.5 : 35.0;
    const dist = aspect > 1.8 ? 4.98 : 5.45;
    const proj = persp(fov * Math.PI / 180, aspect, 0.1, 30);

    const yaw = -0.68 + (reduced ? 0 : Math.sin(t * 0.22) * 0.09) + dragYaw + curX * 0.14;
    const pitch = 0.44 + (reduced ? 0 : Math.cos(t * 0.18) * 0.03) + dragPitch + curY * 0.08;
    const view = mul4(trans(0.04, -0.04, -dist), mul4(rotX(pitch), rotY(yaw)));
    const mvp = mul4(proj, view);

    gl.clearColor(0.0, 0.0, 0.0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);

    // 1. Draw volumetric terrain relief mesh
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(true);
    gl.useProgram(progTerrain);
    gl.uniformMatrix4fv(gl.getUniformLocation(progTerrain, 'uMVP'), false, mvp);
    gl.uniform1f(gl.getUniformLocation(progTerrain, 'uTime'), t);
    gl.bindBuffer(gl.ARRAY_BUFFER, terrain.vBuf);
    const tPosLoc = gl.getAttribLocation(progTerrain, 'aPos');
    gl.enableVertexAttribArray(tPosLoc);
    gl.vertexAttribPointer(tPosLoc, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, terrain.nBuf);
    const tNormLoc = gl.getAttribLocation(progTerrain, 'aNorm');
    gl.enableVertexAttribArray(tNormLoc);
    gl.vertexAttribPointer(tNormLoc, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, terrain.iBuf);
    gl.drawElements(gl.TRIANGLES, terrain.count, gl.UNSIGNED_SHORT, 0);

    // 2. Draw glowing blueprint, glass prism, rear coordinate wall & top receptors (additive-blended)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.depthMask(false);
    gl.useProgram(progLine);
    gl.uniformMatrix4fv(gl.getUniformLocation(progLine, 'uMVP'), false, mvp);
    gl.uniform1f(gl.getUniformLocation(progLine, 'uAlpha'), 1.0);
    gl.uniform1f(gl.getUniformLocation(progLine, 'uPointScale'), dpr);

    const lPosLoc = gl.getAttribLocation(progLine, 'aPos');
    const lColLoc = gl.getAttribLocation(progLine, 'aCol');
    gl.bindBuffer(gl.ARRAY_BUFFER, linePosBuf);
    gl.enableVertexAttribArray(lPosLoc);
    gl.vertexAttribPointer(lPosLoc, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, lineColBuf);
    gl.enableVertexAttribArray(lColLoc);
    gl.vertexAttribPointer(lColLoc, 4, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.LINES, 0, lineCount);

    // 2b. Live cross-section profile curve sweeping along rear coordinate matrix wall
    const scanSliceX = Math.sin(t * 0.42) * 0.65;
    for (let i = 0; i < traceCount; i++) {
      const z = -1.0 + (i / (traceCount - 1)) * 2.0;
      const y = terrainY(scanSliceX, z) + 0.14;
      tracePosArr[i * 3] = WX + 0.015;
      tracePosArr[i * 3 + 1] = y;
      tracePosArr[i * 3 + 2] = z;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, tracePosBuf);
    gl.bufferData(gl.ARRAY_BUFFER, tracePosArr, gl.DYNAMIC_DRAW);
    gl.vertexAttribPointer(lPosLoc, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, traceColBuf);
    gl.vertexAttribPointer(lColLoc, 4, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.LINE_STRIP, 0, traceCount);

    // 3. Draw 3 volumetric chartreuse-gold vertical light beams
    gl.useProgram(progBeam);
    gl.uniformMatrix4fv(gl.getUniformLocation(progBeam, 'uMVP'), false, mvp);
    gl.uniform1f(gl.getUniformLocation(progBeam, 'uTime'), t);
    const bPos = gl.getAttribLocation(progBeam, 'aPos');
    const bUv = gl.getAttribLocation(progBeam, 'aUv');
    const bPh = gl.getAttribLocation(progBeam, 'aPhase');
    gl.bindBuffer(gl.ARRAY_BUFFER, beamPosBuf);
    gl.enableVertexAttribArray(bPos);
    gl.vertexAttribPointer(bPos, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, beamUvBuf);
    gl.enableVertexAttribArray(bUv);
    gl.vertexAttribPointer(bUv, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, beamPhaseBuf);
    gl.enableVertexAttribArray(bPh);
    gl.vertexAttribPointer(bPh, 1, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, beamCount);

    // 4. Draw luminous calibration vertices & pin impact points
    gl.useProgram(progPoint);
    gl.uniformMatrix4fv(gl.getUniformLocation(progPoint, 'uMVP'), false, mvp);
    gl.uniform1f(gl.getUniformLocation(progPoint, 'uAlpha'), 1.0);
    gl.uniform1f(gl.getUniformLocation(progPoint, 'uPointScale'), dpr);
    const pPos = gl.getAttribLocation(progPoint, 'aPos');
    const pCol = gl.getAttribLocation(progPoint, 'aCol');
    const pSz = gl.getAttribLocation(progPoint, 'aSize');
    gl.bindBuffer(gl.ARRAY_BUFFER, ptPosBuf);
    gl.enableVertexAttribArray(pPos);
    gl.vertexAttribPointer(pPos, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, ptColBuf);
    gl.enableVertexAttribArray(pCol);
    gl.vertexAttribPointer(pCol, 4, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, ptSizeBuf);
    gl.enableVertexAttribArray(pSz);
    gl.vertexAttribPointer(pSz, 1, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.POINTS, 0, ptCount);

    gl.depthMask(true);

    if (visible && !reduced) raf = requestAnimationFrame(render);
  }

  const io = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(render);
  }, { rootMargin: '160px' });
  io.observe(host);

  window.addEventListener('resize', () => {
    resize();
    if (!raf) raf = requestAnimationFrame(render);
  });
  // Initial render once even before visible so there is never a blank flash
  raf = requestAnimationFrame(render);
})();
