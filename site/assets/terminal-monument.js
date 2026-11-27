/* Slate Terminal — Real-Time WebGL2 Architectural Particle Monument (Pass 3 Exhibition Polish).
   Zero-dependency multi-pass GPU sculpture:
   - True 1-point symmetric 8-plane nested architectural glass-frame stele (screen-space AA hairlines)
   - High-density silky woven geodesic upper drapery (twin overlapping folds + continuous bell transition)
   - Razor-sculpted undulating pearl-white overhanging wave ribbon (airy spaced filament chains over pitch black)
   - Concentrated center-right microscopic volcanic obsidian collision core + lower abyssal smoke column
   - Dense frosty-white right-flank shockwave burst + restrained warm champagne / sapphire optical dispersion
   - Seamless circular gallery skylight, MSAA scene + selective halation + ACES filmic blue-noise composite */
(() => {
  'use strict';

  const host = document.querySelector('[data-media-id="engine"]');
  if (!host) return;

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedQuery.matches;

  host.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.className = 'st-monument-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);

  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: true,
    depth: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false
  });

  if (!gl) {
    const fallback = document.createElement('img');
    fallback.src = '../../assets/terminal/engine.svg';
    fallback.alt = 'Abstract particle structure with a luminous search trajectory.';
    fallback.width = 1600;
    fallback.height = 700;
    host.appendChild(fallback);
    return;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function mat4Perspective(out, fovY, aspect, near, far) {
    const f = 1.0 / Math.tan(fovY * 0.5);
    const nf = 1.0 / (near - far);
    out[0] = f / aspect; out[1] = 0; out[2] = 0; out[3] = 0;
    out[4] = 0; out[5] = f; out[6] = 0; out[7] = 0;
    out[8] = 0; out[9] = 0; out[10] = (far + near) * nf; out[11] = -1;
    out[12] = 0; out[13] = 0; out[14] = (2 * far * near) * nf; out[15] = 0;
    return out;
  }

  function mat4LookAt(out, eye, center, up) {
    let zx = eye[0] - center[0], zy = eye[1] - center[1], zz = eye[2] - center[2];
    let len = Math.hypot(zx, zy, zz) || 1;
    zx /= len; zy /= len; zz /= len;
    let xx = up[1] * zz - up[2] * zy;
    let xy = up[2] * zx - up[0] * zz;
    let xz = up[0] * zy - up[1] * zx;
    len = Math.hypot(xx, xy, xz) || 1;
    xx /= len; xy /= len; xz /= len;
    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;
    out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0;
    out[4] = xy; out[5] = yy; out[6] = zy; out[7] = 0;
    out[8] = xz; out[9] = yz; out[10] = zz; out[11] = 0;
    out[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2]);
    out[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2]);
    out[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2]);
    out[15] = 1;
    return out;
  }

  function mat4Multiply(out, a, b) {
    for (let c = 0; c < 4; c++) {
      const b0 = b[c * 4], b1 = b[c * 4 + 1], b2 = b[c * 4 + 2], b3 = b[c * 4 + 3];
      out[c * 4]     = a[0] * b0 + a[4] * b1 + a[8]  * b2 + a[12] * b3;
      out[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9]  * b2 + a[13] * b3;
      out[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
      out[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
    }
    return out;
  }

  function createProgram(vsSrc, fsSrc) {
    const vs = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vs, vsSrc);
    gl.compileShader(vs);
    if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
      console.error('Monument VS error:', gl.getShaderInfoLog(vs));
      return null;
    }
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fs, fsSrc);
    gl.compileShader(fs);
    if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
      console.error('Monument FS error:', gl.getShaderInfoLog(fs));
      return null;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('Monument link error:', gl.getProgramInfoLog(prog));
      return null;
    }
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return prog;
  }

  // ── Shared GLSL 3D Simplex Noise + Curl Field + Calibrated Sculptural Surfaces ──
  const GLSL_NOISE = /* glsl */ `
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

    float snoise(vec3 v) {
      const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i  = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      vec3 g  = step(x0.yzx, x0.xyz);
      vec3 l  = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      i = mod289(i);
      vec4 p = permute(permute(permute(
                i.z + vec4(0.0, i1.z, i2.z, 1.0))
              + i.y + vec4(0.0, i1.y, i2.y, 1.0))
              + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      float n_ = 0.142857142857;
      vec3 ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0) * 2.0 + 1.0;
      vec4 s1 = floor(b1) * 2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
      p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
    }

    vec3 curlField(vec3 p) {
      float e = 0.09;
      float n1 = snoise(p + vec3(0.0, e, 0.0)) - snoise(p - vec3(0.0, e, 0.0));
      float n2 = snoise(p + vec3(0.0, 0.0, e)) - snoise(p - vec3(0.0, 0.0, e));
      float n3 = snoise(p + vec3(e, 0.0, 0.0)) - snoise(p - vec3(e, 0.0, 0.0));
      float n4 = snoise(p + vec3(13.7, e, 5.1)) - snoise(p + vec3(13.7, -e, 5.1));
      float n5 = snoise(p + vec3(13.7, 0.0, 5.1 + e)) - snoise(p + vec3(13.7, 0.0, 5.1 - e));
      float n6 = snoise(p + vec3(13.7 + e, 0.0, 5.1)) - snoise(p + vec3(13.7 - e, 0.0, 5.1));
      return vec3(n1 - n5, n2 - n6, n3 - n4) / (2.0 * e);
    }

    // Upper luminous woven silk drapery sheets:
    // sheet 0 : Primary sculpted vortex funnel flaring cleanly down into the equatorial dark bell
    // sheet 1 : Overlapping upper-left diagonal silk curtain (twin-lobe top depth!)
    // sheet 2 : Delicate mid-right translucent woven wing arching behind right rails
    vec3 evalUpperSilk(float u, float v, float sheet, float t) {
      float ang = u * 6.28318530718;
      float breath = sin(t * 0.34 + v * 3.0) * 0.013;
      float ripple = sin(v * 15.0 - t * 0.85 + u * 6.2831853) * 0.007;

      if (sheet < 0.5) {
        // Crown (y = +1.10) -> compressed throat (v~0.76, y~+0.15) -> continuous outward flare into dark bell (v~1.0, y~-0.08)
        float y = mix(1.09, -0.09, pow(v, 0.94));
        // Ethereal top wisps curling softly above the y = +1.08 monolith crown
        y += exp(-v * 11.0) * (0.088 * sin(ang * 2.0 + 1.2 + t * 0.14) + 0.042 * cos(ang * 3.0 - 0.4));

        // Wide open crown (0.45) -> graceful hourglass waist (0.145 at v=0.72) -> sweeping bell base into wave
        float topFlare = 0.36 * exp(-pow(v / 0.36, 1.48));
        float bellFlare = 0.25 * smoothstep(0.68, 1.0, v);
        float rx = 0.145 + topFlare + bellFlare;
        float rz = (0.125 + 0.21 * exp(-pow(v / 0.42, 1.5)) + 0.16 * smoothstep(0.68, 1.0, v)) * 1.06;

        float cx = mix(0.055, -0.025, smoothstep(0.0, 0.92, v)) - 0.028 * sin(v * 3.14159);
        float cz = 0.02 + 0.055 * sin(v * 3.14159);

        float twist = 0.82 * v + sin(t * 0.20) * 0.045;
        float a = ang + twist;
        float ca = cos(a);
        float sa = sin(a);

        float pleat = 1.0 + 0.13 * sin(a * 2.0 + 0.65 - v * 1.9) * sin(v * 3.14159);
        float x = cx + ca * rx * pleat;
        float z = cz + sa * rz * pleat;

        // Upper-right lip flares slightly higher toward top-right skylight
        y += (1.0 - v) * smoothstep(0.0, 1.0, ca) * 0.09;

        vec3 p = vec3(x, y, z);
        vec3 disp = vec3(
          snoise(p * 1.95 + vec3(0.0, -t * 0.085, 1.7)),
          snoise(p * 1.95 + vec3(4.1, -t * 0.085, 3.2)),
          snoise(p * 1.95 + vec3(8.3, -t * 0.085, 6.1))
        );
        return p + disp * 0.022 + vec3(ca, 0.2, sa) * (breath + ripple);
      }

      if (sheet < 1.5) {
        // Overlapping upper-left sweeping silk curtain (fills left upper monolith cleanly!)
        float y = mix(1.06, -0.02, pow(v, 0.95));
        y += exp(-v * 10.0) * 0.062 * sin(u * 6.28318 + 0.35);

        float cx = mix(-0.28, -0.04, smoothstep(0.0, 0.92, v)) - 0.095 * sin(v * 3.14159);
        float cz = mix(0.11, 0.08, v) + 0.065 * sin(v * 3.14159);
        float rx = mix(0.255, 0.155, smoothstep(0.0, 0.86, v)) + 0.12 * smoothstep(0.76, 1.0, v);
        float rz = mix(0.22, 0.14, smoothstep(0.0, 0.88, v));

        float a = (u - 0.5) * 3.55 - 1.92 + v * 0.72 + sin(t * 0.18) * 0.04;
        float x = cx + cos(a) * rx;
        float z = cz + sin(a) * rz;

        vec3 p = vec3(x, y, z);
        vec3 disp = vec3(
          snoise(p * 2.05 + vec3(2.4, -t * 0.085, 0.8)),
          snoise(p * 2.05 + vec3(6.8, -t * 0.085, 4.1)),
          snoise(p * 2.05 + vec3(10.2, -t * 0.085, 7.6))
        );
        return p + disp * 0.021 + vec3(0.0, ripple * 0.7, breath);
      }

      // Sheet 2: Gossamer upper-right wing curving gently behind right vertical rails
      float y = mix(0.70, -0.06, v);
      float x = mix(0.10, 0.55, pow(u, 0.86)) + 0.045 * sin(v * 3.8 + t * 0.21);
      float z = mix(-0.14, 0.16, u) + 0.09 * sin(v * 3.14159) * cos(u * 3.14159);
      y += 0.135 * sin(u * 3.14159) * (1.0 - 0.45 * v);
      vec3 p = vec3(x, y, z);
      vec3 disp = vec3(
        snoise(p * 2.25 + vec3(1.5, -t * 0.095, 3.8)),
        snoise(p * 2.25 + vec3(5.2, -t * 0.095, 7.3)),
        snoise(p * 2.25 + vec3(8.7, -t * 0.095, 1.9))
      );
      return p + disp * 0.030;
    }

    // Knife-edged, undulating sculptural wave ribbon (NOT a plump donut!)
    // Matches the reference's crisp folded silk crest sweeping far-left + airy spaced filament rows cascading into black space!
    vec3 evalWaveCrest(float u, float v, float t) {
      // Sweep from curled back-left wing (3.45 rad) -> far-left horn (pi) -> front undulating lip (pi/2) -> right flank (0.05)
      float theta = mix(3.48, 0.02, u);
      float ct = cos(theta);
      float st = sin(theta);

      float leftWing = smoothstep(-0.15, -1.0, ct);
      float frontBelly = smoothstep(-0.15, 1.0, st);
      float rightShoulder = smoothstep(0.18, 1.0, ct);

      // Razor-sculpted S-fold ribbon profile along v (v=0 inner sloped dome -> v=0.28 sharp projecting lip -> v=1.0 airy cascading skirt)
      float lipProj = exp(-pow((v - 0.30) / 0.23, 2.0));
      float innerSlope = smoothstep(0.0, 0.30, v);
      float skirtTuck = smoothstep(0.32, 1.0, v);

      // Narrow waist slope flaring sharply out to the knife-edge wave lip, then sweeping cleanly inward/downward
      float radial = 0.26 + 0.34 * innerSlope + 0.14 * lipProj - 0.18 * pow(skirtTuck, 1.35);
      float rx = radial * (1.02 + 0.24 * leftWing);
      float rz = radial * (0.58 + 0.18 * frontBelly);

      float cx = -0.10 - 0.06 * leftWing;
      float cz = 0.10 + 0.09 * frontBelly * lipProj;

      float x = cx + ct * rx;
      float z = cz + st * rz;

      // Iconic asymmetric topographic ridge line matching reference:
      // Sweeps UP into the sharp curled left wing (y ~ -0.05), dips gently in left-center (-0.11),
      // arches gracefully across center-front (-0.075), and lifts smoothly toward right shoulder (-0.02)
      float waveUndulation = 0.075 * leftWing * (1.0 - 0.60 * skirtTuck)
                           + 0.042 * sin(theta * 2.2 - 0.55 + t * 0.22) * (0.4 + 0.6 * lipProj)
                           + 0.028 * cos(theta * 3.0 + 0.9) * lipProj
                           + 0.078 * rightShoulder * (1.0 - 0.55 * skirtTuck);

      // Vertical coordinate:
      // v < 0.28 slopes gently down from throat dome into the sharp projecting crest;
      // v > 0.28 fans WIDELY apart downward (pow 1.48!) so rows become airy, open dotted filaments over pitch black!
      float yBase = -0.065 + waveUndulation;
      float yDrop = v < 0.28
        ? (v / 0.28) * 0.065
        : 0.065 + pow((v - 0.28) / 0.72, 1.42) * (0.37 + 0.08 * frontBelly);

      float y = yBase - yDrop;

      vec3 p = vec3(x, y, z);
      // Organic low-frequency folding fluid wave
      float swell = snoise(vec3(x * 1.55, y * 1.75 - t * 0.065, z * 1.55)) * 0.028;
      p.y += swell + sin(v * 9.0 - t * 0.68 + theta) * 0.009;
      p.z += cos(theta * 2.0 - t * 0.26) * 0.014;
      return p;
    }
  `;

  // ── 1. Seamless Circular Gallery Spotlight Backdrop ──
  const BG_VS = `#version 300 es
    precision highp float;
    out vec2 vUv;
    void main() {
      vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
      vUv = p;
      gl_Position = vec4(p * 2.0 - 1.0, 0.9999, 1.0);
    }
  `;

  const BG_FS = `#version 300 es
    precision highp float;
    in vec2 vUv;
    uniform float uAspect;
    uniform vec2 uPointer;
    out vec4 fragColor;

    void main() {
      vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);

      // Keep spotlight gently anchored on the upper-right shoulder on BOTH wide desktop and narrow mobile!
      vec2 spotCenter = vec2(min(0.38, uAspect * 0.30), 0.31) + uPointer * vec2(0.03, 0.02);
      vec2 d = (p - spotCenter) / vec2(max(0.32, min(0.48, uAspect * 0.55)), 0.36);
      float spot = exp(-dot(d, d) * 1.50);

      vec2 crownCenter = vec2(0.05, 0.21);
      vec2 dc = (p - crownCenter) / vec2(0.34, 0.32);
      float crownGlow = exp(-dot(dc, dc) * 1.85);

      float rEdge = length((vUv - 0.5) * vec2(1.94, 1.92));
      float radialFade = 1.0 - smoothstep(0.56, 0.98, rEdge);

      float lum = (spot * 0.225 + crownGlow * 0.075) * radialFade;
      vec3 col = vec3(0.95, 0.97, 1.0) * lum;
      fragColor = vec4(col, 1.0);
    }
  `;

  // ── 2. Screen-Space Antialiased 3D Wireframe Ribbon Shader (8-Plane Symmetric Stele) ──
  const WIRE_VS = `#version 300 es
    precision highp float;
    layout(location = 0) in vec3 aStart;
    layout(location = 1) in vec3 aEnd;
    layout(location = 2) in vec3 aCorner;
    layout(location = 3) in float aPlaneDepth;

    uniform mat4 uViewProj;
    uniform vec2 uResolution;
    uniform float uDpr;
    uniform float uReveal;

    out float vEdgeDist;
    out float vAlpha;
    out vec3 vWorldPos;

    void main() {
      float planeReveal = smoothstep(aPlaneDepth * 0.32, aPlaneDepth * 0.32 + 0.68, uReveal);
      vec3 p0 = aStart;
      vec3 p1 = mix(aStart, aEnd, planeReveal);

      vec4 clip0 = uViewProj * vec4(p0, 1.0);
      vec4 clip1 = uViewProj * vec4(p1, 1.0);

      vec2 ndc0 = clip0.xy / clip0.w;
      vec2 ndc1 = clip1.xy / clip1.w;

      vec2 screen0 = ndc0 * uResolution * 0.5;
      vec2 screen1 = ndc1 * uResolution * 0.5;
      vec2 dir = screen1 - screen0;
      float segLen = length(dir);
      vec2 tangent = segLen > 0.0001 ? dir / segLen : vec2(1.0, 0.0);
      vec2 normal = vec2(-tangent.y, tangent.x);

      // Precision-etched architectural hairline
      float halfPx = 1.22 * uDpr;
      vec4 baseClip = mix(clip0, clip1, aCorner.x);
      vec2 offsetNdc = (normal * aCorner.y * halfPx) / (uResolution * 0.5);

      gl_Position = baseClip;
      gl_Position.xy += offsetNdc * baseClip.w;

      vEdgeDist = aCorner.y;
      vWorldPos = mix(p0, p1, aCorner.x);
      vAlpha = aCorner.z * planeReveal;
    }
  `;

  const WIRE_FS = `#version 300 es
    precision highp float;
    in float vEdgeDist;
    in float vAlpha;
    in vec3 vWorldPos;
    out vec4 fragColor;

    void main() {
      float d = abs(vEdgeDist);
      float core = 1.0 - smoothstep(0.14, 0.94, d);
      if (core < 0.01) discard;

      vec3 keyDir = normalize(vec3(0.55, 0.72, 0.42));
      float catchLight = 0.78 + 0.30 * clamp(dot(normalize(vWorldPos + vec3(0.0, 0.0, 0.15)), keyDir) * 0.5 + 0.5, 0.0, 1.0);

      vec3 col = vec3(0.91, 0.93, 0.96) * catchLight;
      fragColor = vec4(col, core * vAlpha);
    }
  `;

  // ── 3. Upper Woven Geodesic Silk Manifold Shader (High-Density Luminous Platinum Drapery!) ──
  const SILK_VS = `#version 300 es
    precision highp float;
    layout(location = 0) in vec4 aParams; // x: u, y: v, z: sheetId, w: rand
    layout(location = 1) in vec2 aMeta;   // x: sizeMult, y: sparkRand

    uniform mat4 uViewProj;
    uniform vec3 uCamPos;
    uniform float uTime;
    uniform float uDpr;
    uniform float uScalePx;
    uniform float uReveal;
    uniform float uMaxPointSize;

    out vec3 vColor;
    out float vAlpha;
    out float vSoft;

    ${GLSL_NOISE}

    void main() {
      float u = aParams.x;
      float v = aParams.y;
      float sheet = aParams.z;
      float rnd = aParams.w;

      vec3 pos = evalUpperSilk(u, v, sheet, uTime);

      float eps = 0.005;
      vec3 pu = evalUpperSilk(fract(u + eps), v, sheet, uTime);
      vec3 pv = evalUpperSilk(u, min(0.999, v + eps), sheet, uTime);
      vec3 nrm = normalize(cross(pu - pos, pv - pos) + vec3(0.0, 0.0, 0.0001));

      // Keep vertical jitter tiny so woven horizontal geodesic contour strands read crisply like silk mesh!
      pos += vec3(
        sin(rnd * 83.1 + u * 31.0) * 0.0038,
        cos(rnd * 59.7 + v * 47.0) * 0.0018,
        sin(rnd * 41.3 + (u + v) * 23.0) * 0.0038
      );

      float reveal = smoothstep(0.0, 1.0, uReveal * 1.25 - v * 0.25);
      pos.y += (1.0 - reveal) * 0.06;

      vec4 clip = uViewProj * vec4(pos, 1.0);
      gl_Position = clip;
      float dist = max(0.8, clip.w);

      vec3 V = normalize(uCamPos - pos);
      vec3 L = normalize(vec3(0.58, 0.72, 0.38));

      float ndotl = abs(dot(nrm, L));
      float ndotv = abs(dot(nrm, V));
      float grazing = pow(1.0 - ndotv, 1.45);

      // Silky woven contour highlight rhythm + smooth transition into the dark lower dome
      float weaveStrand = 0.86 + 0.14 * sin(v * 260.0);
      float lowerTransition = smoothstep(-0.08, 0.26, pos.y);
      float topLight = smoothstep(0.02, 0.94, pos.y);
      float lum = (0.36 + 0.44 * ndotl + 0.76 * grazing) * mix(0.28, 1.15, topLight) * weaveStrand;

      if (sheet > 1.5) {
        lum *= 0.66;
      }

      float edgeFade = 1.0;
      if (sheet < 0.5) {
        edgeFade = smoothstep(0.0, 0.05, v) * smoothstep(1.0, 0.80, v);
      } else if (sheet < 1.5) {
        edgeFade = smoothstep(0.0, 0.07, v) * smoothstep(1.0, 0.78, v)
                 * smoothstep(0.0, 0.13, u) * smoothstep(1.0, 0.87, u);
      } else {
        edgeFade = smoothstep(0.0, 0.16, u) * smoothstep(1.0, 0.72, u)
                 * smoothstep(0.0, 0.14, v) * smoothstep(1.0, 0.78, v);
      }

      float baseAlpha = sheet > 1.5 ? 0.17 : (sheet > 0.5 ? 0.22 : 0.23);
      float spark = 0.78 + 0.38 * aMeta.y;

      vColor = vec3(0.94, 0.96, 0.99) * lum * spark;
      vAlpha = clamp(baseAlpha * (0.65 + 0.95 * grazing) * mix(0.35, 1.0, lowerTransition) * edgeFade * reveal, 0.0, 0.72);
      vSoft = 0.30;

      gl_PointSize = clamp(aMeta.x * (4.35 / dist) * uScalePx * uDpr, 1.0 * uDpr, uMaxPointSize);
    }
  `;

  // ── 4. Razor-Sculpted Equatorial Overhanging Wave Pearl-White Filaments ──
  const WAVE_VS = `#version 300 es
    precision highp float;
    layout(location = 0) in vec4 aParams; // x: u, y: v, z: ringNorm, w: rand
    layout(location = 1) in vec2 aMeta;   // x: sizeMult, y: sparkRand

    uniform mat4 uViewProj;
    uniform float uTime;
    uniform float uDpr;
    uniform float uScalePx;
    uniform float uReveal;
    uniform float uMaxPointSize;

    out vec3 vColor;
    out float vAlpha;
    out float vSoft;

    ${GLSL_NOISE}

    void main() {
      float u = aParams.x;
      float v = aParams.y;
      float rnd = aParams.w;

      vec3 pos = evalWaveCrest(u, v, uTime);

      // Ultra-minimal jitter so every pearl contour arc reads with Swiss precision
      pos += vec3(
        sin(rnd * 71.3 + u * 45.0) * 0.0020,
        cos(rnd * 43.9 + v * 37.0) * 0.0014,
        sin(rnd * 29.1 + u * 19.0) * 0.0020
      );

      float reveal = smoothstep(0.0, 1.0, uReveal * 1.15 - 0.10);
      vec4 clip = uViewProj * vec4(pos, 1.0);
      gl_Position = clip;
      float dist = max(0.8, clip.w);

      // Knife-edged chiaroscuro across the folded ribbon:
      // 1) Inner upper slope (v < 0.22): deep charcoal-slate shadow emerging smoothly from the neck
      // 2) Sharp folded crest lip (v ~ 0.26..0.38): blazing crisp ivory-white beads!
      // 3) Dark sculptural trough immediately under the lip (v ~ 0.44..0.56): moody shadow relief!
      // 4) Lower airy cascading filament rows (v ~ 0.56..0.95): crisp widely spaced silver dots fading into black!
      float crestLip = exp(-pow((v - 0.30) / 0.11, 2.0));
      float underTrough = exp(-pow((v - 0.48) / 0.11, 2.0));
      float lowerFilaments = smoothstep(0.50, 0.72, v) * (1.0 - smoothstep(0.76, 1.0, v));
      float frontCrest = smoothstep(-0.08, 0.52, pos.z);
      float leftWingLit = smoothstep(-0.16, -0.74, pos.x);

      // Concentrated center-right obsidian collision shadow bite
      vec3 corePos = vec3(0.20, 0.03, 0.18);
      vec3 dCore = (pos - corePos) / vec3(0.16, 0.14, 0.18);
      float coreShadow = exp(-dot(dCore, dCore) * 2.4);

      // Subtle warm champagne glint near right underside collision
      vec3 dAmber = (pos - vec3(0.29, -0.11, 0.16)) / vec3(0.18, 0.15, 0.22);
      float amberTint = exp(-dot(dAmber, dAmber) * 2.2) * 0.38;

      float bright = 0.22
                   + 0.88 * crestLip * (0.55 + 0.45 * clamp(frontCrest + leftWingLit * 0.6, 0.0, 1.0))
                   + 0.42 * lowerFilaments * (0.45 + 0.55 * frontCrest)
                   - 0.22 * underTrough * (1.0 - leftWingLit * 0.5);
      bright *= (1.0 - 0.72 * coreShadow);

      // Airy progressive dissolve on lower filament rows so dots float delicately over pure black!
      float lowerSparsity = v > 0.48 ? step(mix(0.0, 0.58, (v - 0.48) / 0.52), rnd) : 1.0;

      float edgeFade = smoothstep(0.0, 0.06, u) * smoothstep(1.0, 0.86, u)
                     * smoothstep(0.0, 0.09, v) * smoothstep(1.0, 0.78, v);

      vec3 col = mix(vec3(0.86, 0.89, 0.94), vec3(1.0, 1.0, 1.0), clamp(bright, 0.0, 1.0));
      col = mix(col, vec3(0.92, 0.79, 0.62), amberTint);

      vColor = col * clamp(bright * (0.85 + 0.26 * aMeta.y), 0.10, 1.26);
      vAlpha = clamp((0.36 + 0.62 * clamp(crestLip + lowerFilaments * 0.65, 0.0, 1.0)) * edgeFade * lowerSparsity * reveal, 0.0, 0.98);
      vSoft = 0.22;

      // Crisp mineral pinpoint pearls (refined size, NEVER blobby!)
      float sizeMod = 0.85 + 0.36 * crestLip + 0.20 * smoothstep(0.24, 0.56, pos.z);
      gl_PointSize = clamp(aMeta.x * sizeMod * (4.3 / dist) * uScalePx * uDpr, 1.05 * uDpr, uMaxPointSize);
    }
  `;

  const DOT_FS = `#version 300 es
    precision highp float;
    in vec3 vColor;
    in float vAlpha;
    in float vSoft;
    out vec4 fragColor;

    void main() {
      vec2 p = gl_PointCoord * 2.0 - 1.0;
      float r2 = dot(p, p);
      if (r2 > 1.0) discard;
      float r = sqrt(r2);
      float disc = 1.0 - smoothstep(1.0 - vSoft, 1.0, r);
      float a = disc * vAlpha;
      if (a < 0.01) discard;
      fragColor = vec4(vColor, a);
    }
  `;

  // ── 5. Velvet Obsidian Hollow, Lower Abyssal Column & Center-Right Collision Core ──
  const OBSIDIAN_VS = `#version 300 es
    precision highp float;
    layout(location = 0) in vec3 aSeedPos;
    layout(location = 1) in vec4 aMeta; // x: kind (0=velvet dark cloud, 1=tight core micro-soot, 2=lower soot fleck), y: size, z: phase, w: density

    uniform mat4 uViewProj;
    uniform float uTime;
    uniform float uDpr;
    uniform float uScalePx;
    uniform float uReveal;
    uniform float uMaxPointSize;

    out vec3 vColor;
    out float vAlpha;
    out float vSoft;

    ${GLSL_NOISE}

    void main() {
      float kind = aMeta.x;
      float phase = aMeta.z;
      vec3 pos = aSeedPos;

      float slowT = uTime * (kind > 0.5 ? 0.12 : 0.07);
      vec3 c = curlField(pos * 1.55 + vec3(phase * 2.0, -slowT, phase * 1.4));
      pos += c * (kind < 0.5 ? 0.045 : 0.024);

      vec4 clip = uViewProj * vec4(pos, 1.0);
      gl_Position = clip;
      float dist = max(0.8, clip.w);

      if (kind < 0.5) {
        vColor = vec3(0.003, 0.004, 0.006);
        vAlpha = (0.15 + 0.24 * aMeta.w) * uReveal;
        vSoft = 0.96;
      } else if (kind < 1.5) {
        // Ultra-fine dark volcanic grains biting crisply into the bright white right-side cloud
        vColor = vec3(0.004, 0.005, 0.008);
        vAlpha = (0.68 + 0.28 * aMeta.w) * uReveal;
        vSoft = 0.40;
      } else {
        vColor = vec3(0.006, 0.007, 0.011);
        vAlpha = (0.54 + 0.30 * aMeta.w) * uReveal;
        vSoft = 0.45;
      }

      gl_PointSize = clamp(aMeta.y * (4.35 / dist) * uScalePx * uDpr, 1.0 * uDpr, uMaxPointSize);
    }
  `;

  const OBSIDIAN_FS = `#version 300 es
    precision highp float;
    in vec3 vColor;
    in float vAlpha;
    in float vSoft;
    out vec4 fragColor;

    void main() {
      vec2 p = gl_PointCoord * 2.0 - 1.0;
      float r2 = dot(p, p);
      if (r2 > 1.0) discard;
      float r = sqrt(r2);
      float mask = vSoft > 0.75 ? exp(-r2 * 3.5) * (1.0 - r2) : (1.0 - smoothstep(1.0 - vSoft, 1.0, r));
      float a = mask * vAlpha;
      if (a < 0.008) discard;
      fragColor = vec4(vColor, a);
    }
  `;

  // ── 6. Backlit Volumetric Prismatic Nebula & Frosted Mist Veils ──
  const VEIL_VS = `#version 300 es
    precision highp float;
    layout(location = 0) in vec3 aPos;
    layout(location = 1) in vec4 aColorAlpha;
    layout(location = 2) in vec2 aMeta;

    uniform mat4 uViewProj;
    uniform float uTime;
    uniform float uDpr;
    uniform float uScalePx;
    uniform float uReveal;
    uniform float uMaxPointSize;

    out vec4 vCol;

    void main() {
      vec3 pos = aPos;
      float ph = aMeta.y * 6.2831853;
      pos.x += sin(uTime * 0.16 + ph) * 0.025;
      pos.y += cos(uTime * 0.14 + ph * 1.3) * 0.022;
      pos.z += sin(uTime * 0.12 + ph * 0.8) * 0.016;

      vec4 clip = uViewProj * vec4(pos, 1.0);
      gl_Position = clip;
      float dist = max(0.8, clip.w);

      float pulse = 0.90 + 0.10 * sin(uTime * 0.28 + ph);
      vCol = vec4(aColorAlpha.rgb * pulse, aColorAlpha.a * uReveal);
      gl_PointSize = clamp(aMeta.x * (4.35 / dist) * uScalePx * uDpr, 6.0, uMaxPointSize);
    }
  `;

  const VEIL_FS = `#version 300 es
    precision highp float;
    in vec4 vCol;
    out vec4 fragColor;

    void main() {
      vec2 p = gl_PointCoord * 2.0 - 1.0;
      float r2 = dot(p, p);
      if (r2 > 1.0) discard;
      float g = exp(-r2 * 3.2) * (1.0 - r2);
      fragColor = vec4(vCol.rgb * g * vCol.a, g * vCol.a);
    }
  `;

  // ── 7. Kinetic Right-Flank Frosted Shockwave Spray, Prism Micro-Dust & Laminar Tracers ──
  const SPRAY_VS = `#version 300 es
    precision highp float;
    layout(location = 0) in vec4 aOrigin; // xyz + w: mode (0=dense right burst, 1=lower prism dust, 2=laminar tracer)
    layout(location = 1) in vec4 aMotion; // x: seedPhase, y: speed, z: spreadAngle, w: radialReach
    layout(location = 2) in vec3 aLook;   // x: size, y: toneMix, z: rand

    uniform mat4 uViewProj;
    uniform float uTime;
    uniform float uDpr;
    uniform float uScalePx;
    uniform float uReveal;
    uniform float uMaxPointSize;

    out vec3 vColor;
    out float vAlpha;
    out float vSoft;

    ${GLSL_NOISE}

    void main() {
      float mode = aOrigin.w;
      float life = fract(aMotion.x + uTime * aMotion.y);
      vec3 pos;
      vec3 col;
      float alpha;
      float sz = aLook.x;

      if (mode < 0.5) {
        // Luminous frosty-white right-wall aerodynamic eruption piercing cleanly past x = +0.48 rails!
        float ease = 1.0 - pow(1.0 - life, 1.9);
        float spread = aMotion.z;
        float reach = aMotion.w;

        vec3 dir = normalize(vec3(
          0.92 + 0.20 * cos(spread),
          -0.25 + 0.54 * sin(spread),
          0.16 * cos(spread * 2.0 + aLook.z * 6.283)
        ));
        pos = aOrigin.xyz + dir * (ease * reach);

        vec3 curl = curlField(pos * 1.9 + vec3(-uTime * 0.13, uTime * 0.055, aLook.z * 3.0));
        pos += curl * (0.032 + 0.135 * ease);

        vec3 frostWhite = vec3(0.96, 0.98, 1.00);
        vec3 champagne  = vec3(0.93, 0.79, 0.60);
        vec3 sapphire   = vec3(0.62, 0.74, 0.98);
        vec3 indigo     = vec3(0.51, 0.46, 0.87);

        vec3 dWarm = (pos - vec3(0.28, -0.10, 0.15)) / vec3(0.17, 0.14, 0.22);
        float warmZone = exp(-dot(dWarm, dWarm) * 2.0);
        float coolTail = smoothstep(-0.22, -0.60, pos.y) * smoothstep(0.10, 0.64, pos.x);

        // Dense bright white shockwave core near right wall crossing (x ~ 0.34..0.60, y ~ -0.18..+0.02)
        vec3 dBurst = (pos - vec3(0.42, -0.11, 0.14)) / vec3(0.24, 0.16, 0.24);
        float burstCore = exp(-dot(dBurst, dBurst) * 1.9);

        col = mix(frostWhite, champagne, clamp(warmZone * (0.62 + 0.28 * aLook.y), 0.0, 0.85));
        col = mix(col, mix(sapphire, indigo, aLook.y), clamp(coolTail * 0.76, 0.0, 0.82));
        col = mix(col, frostWhite * 1.12, burstCore * 0.55);

        float fadeIn = smoothstep(0.0, 0.10, life);
        float fadeOut = 1.0 - smoothstep(0.46, 1.0, life);
        alpha = fadeIn * fadeOut * (0.48 + 0.44 * aLook.z + 0.22 * burstCore) * uReveal;
        vSoft = mix(0.25, 0.56, ease);
        sz *= (1.02 - 0.30 * ease);

      } else if (mode < 1.5) {
        // Lower-right luminous optical sapphire / warm champagne crystalline dust field
        pos = aOrigin.xyz;
        vec3 drift = curlField(pos * 1.7 + vec3(aMotion.x * 4.0, -uTime * 0.075, aMotion.z));
        pos += drift * 0.050;
        pos.y += sin(uTime * 0.22 + aMotion.x * 6.283) * 0.020;

        vec3 dWarm = (pos - vec3(0.17, -0.51, 0.02)) / vec3(0.14, 0.17, 0.22);
        float warmCore = exp(-dot(dWarm, dWarm) * 2.0);

        vec3 dBright = (pos - vec3(0.29, -0.62, 0.03)) / vec3(0.22, 0.20, 0.24);
        float prismPeak = exp(-dot(dBright, dBright) * 1.75);

        vec3 sapphire = mix(vec3(0.64, 0.76, 1.00), vec3(0.52, 0.47, 0.89), aLook.y);
        vec3 warmGold = vec3(0.93, 0.81, 0.64);
        vec3 iceWhite = vec3(0.96, 0.98, 1.0);

        col = mix(sapphire, warmGold, clamp(warmCore * 0.90, 0.0, 0.90));
        col = mix(col, iceWhite, clamp(prismPeak * 0.52 * aLook.z, 0.0, 0.60));

        alpha = (0.28 + 0.58 * prismPeak + 0.28 * warmCore) * (0.65 + 0.35 * aLook.z) * uReveal;
        vSoft = 0.34;

      } else {
        // Laminar strategic decision tracers flowing silently downward through upper silk funnel
        float u = fract(aOrigin.x + uTime * 0.0065);
        float v = life;
        pos = evalUpperSilk(u, v, aOrigin.z, uTime);

        float throatBoost = exp(-pow((v - 0.72) / 0.22, 2.0));
        col = vec3(0.96, 0.98, 1.0);
        float env = smoothstep(0.0, 0.14, v) * smoothstep(1.0, 0.78, v);
        alpha = env * (0.34 + 0.42 * throatBoost) * uReveal;
        vSoft = 0.25;
        sz *= (0.95 + 0.26 * throatBoost);
      }

      vec4 clip = uViewProj * vec4(pos, 1.0);
      gl_Position = clip;
      float dist = max(0.8, clip.w);

      vColor = col;
      vAlpha = clamp(alpha, 0.0, 0.96);
      gl_PointSize = clamp(sz * (4.35 / dist) * uScalePx * uDpr, 1.0 * uDpr, uMaxPointSize);
    }
  `;

  const SPRAY_FS = `#version 300 es
    precision highp float;
    in vec3 vColor;
    in float vAlpha;
    in float vSoft;
    out vec4 fragColor;

    void main() {
      vec2 p = gl_PointCoord * 2.0 - 1.0;
      float r2 = dot(p, p);
      if (r2 > 1.0) discard;
      float r = sqrt(r2);
      float disc = 1.0 - smoothstep(1.0 - vSoft, 1.0, r);
      float core = exp(-r2 * 4.2) * 0.24;
      float a = clamp(disc + core, 0.0, 1.0) * vAlpha;
      if (a < 0.012) discard;
      fragColor = vec4(vColor, a);
    }
  `;

  // ── 8. Post-Processing: Highlight Halation + ACES Filmic Grading + Blue-Noise Dither ──
  const POST_VS = `#version 300 es
    precision highp float;
    out vec2 vUv;
    void main() {
      vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
      vUv = p;
      gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
    }
  `;

  const THRESHOLD_FS = `#version 300 es
    precision highp float;
    in vec2 vUv;
    uniform sampler2D uScene;
    out vec4 fragColor;
    void main() {
      vec3 c = texture(uScene, vUv).rgb;
      float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
      float knee = smoothstep(0.56, 0.98, lum);
      fragColor = vec4(c * knee, 1.0);
    }
  `;

  const BLUR_FS = `#version 300 es
    precision highp float;
    in vec2 vUv;
    uniform sampler2D uTex;
    uniform vec2 uDir;
    out vec4 fragColor;
    void main() {
      vec3 acc = texture(uTex, vUv).rgb * 0.227027;
      acc += texture(uTex, vUv + uDir * 1.384615).rgb * 0.316216;
      acc += texture(uTex, vUv - uDir * 1.384615).rgb * 0.316216;
      acc += texture(uTex, vUv + uDir * 3.230769).rgb * 0.070270;
      acc += texture(uTex, vUv - uDir * 3.230769).rgb * 0.070270;
      fragColor = vec4(acc, 1.0);
    }
  `;

  const COMPOSITE_FS = `#version 300 es
    precision highp float;
    in vec2 vUv;
    uniform sampler2D uScene;
    uniform sampler2D uBloom;
    out vec4 fragColor;

    float ign(vec2 p) {
      vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
      return fract(magic.z * fract(dot(p, magic.xy)));
    }

    vec3 acesFilm(vec3 x) {
      float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    void main() {
      vec3 scene = texture(uScene, vUv).rgb;
      vec3 bloom = texture(uBloom, vUv).rgb;

      vec3 hdr = scene + bloom * 0.34;
      vec3 mapped = acesFilm(hdr * 1.07);

      float edgeX = smoothstep(0.0, 0.03, vUv.x) * smoothstep(1.0, 0.97, vUv.x);
      float edgeY = smoothstep(0.0, 0.03, vUv.y) * smoothstep(1.0, 0.97, vUv.y);
      mapped *= edgeX * edgeY;

      float d = (ign(gl_FragCoord.xy) + ign(gl_FragCoord.xy + vec2(5.588238, 5.588238)) - 1.0) / 255.0;
      mapped = clamp(mapped + d * step(0.002, dot(mapped, vec3(1.0))), 0.0, 1.0);

      fragColor = vec4(mapped, 1.0);
    }
  `;

  const progBg        = createProgram(BG_VS, BG_FS);
  const progWire      = createProgram(WIRE_VS, WIRE_FS);
  const progSilk      = createProgram(SILK_VS, DOT_FS);
  const progWave      = createProgram(WAVE_VS, DOT_FS);
  const progObsidian  = createProgram(OBSIDIAN_VS, OBSIDIAN_FS);
  const progVeil      = createProgram(VEIL_VS, VEIL_FS);
  const progSpray     = createProgram(SPRAY_VS, SPRAY_FS);
  const progThreshold = createProgram(POST_VS, THRESHOLD_FS);
  const progBlur      = createProgram(POST_VS, BLUR_FS);
  const progComposite = createProgram(POST_VS, COMPOSITE_FS);

  if (!progBg || !progWire || !progSilk || !progWave || !progObsidian || !progVeil || !progSpray || !progThreshold || !progBlur || !progComposite) {
    return;
  }

  const isCompact = window.innerWidth <= 720 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  const maxPointSize = Math.min(256, (gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE) || [1, 64])[1]);

  // ── Geometry Builder 1: Symmetric 8-Plane Nested Architectural Stele ──
  function buildSteleGeometry() {
    const W = 0.48;
    const H = 1.08;
    const D = 0.48;
    const planes = 8;

    const backSegs = [];
    const frontSegs = [];

    function pushSeg(list, a, b, alpha, depthNorm) {
      const corners = [
        [0, -1], [1, -1], [1,  1],
        [0, -1], [1,  1], [0,  1]
      ];
      for (let i = 0; i < 6; i++) {
        list.push(
          a[0], a[1], a[2],
          b[0], b[1], b[2],
          corners[i][0], corners[i][1], alpha,
          depthNorm
        );
      }
    }

    for (let k = 0; k < planes; k++) {
      const t = k / (planes - 1);
      const z = D - t * (2 * D);
      const bucket = k < 3 ? frontSegs : backSegs;

      const sideAlpha = k === 0 ? 0.56 : (k === planes - 1 ? 0.30 : 0.44 - t * 0.20);
      const topAlpha  = k === 0 ? 0.58 : (k === planes - 1 ? 0.32 : 0.46 - t * 0.19);

      pushSeg(bucket, [-W,  H, z], [-W, -H, z], sideAlpha, t);
      pushSeg(bucket, [ W,  H, z], [ W, -H, z], sideAlpha, t);
      pushSeg(bucket, [-W,  H, z], [ W,  H, z], topAlpha, t);

      if (k === 0) {
        pushSeg(bucket, [-W, -H, z], [ W, -H, z], 0.56, t);
      } else if (k === planes - 1) {
        pushSeg(bucket, [-W, -H, z], [ W, -H, z], 0.38, t);
      }
    }

    const cornersXY = [[-W, H], [W, H], [-W, -H], [W, -H]];
    for (let i = 0; i < 4; i++) {
      const [cx, cy] = cornersXY[i];
      const railAlpha = cy < 0 ? 0.50 : 0.45;
      pushSeg(frontSegs, [cx, cy, D], [cx, cy, 0.10], railAlpha, 0.22);
      pushSeg(backSegs,  [cx, cy, 0.10], [cx, cy, -D], railAlpha * 0.82, 0.72);
    }

    function createWireVao(arr) {
      const data = new Float32Array(arr);
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const vbo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      const stride = 10 * 4;
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 3, gl.FLOAT, false, stride, 12);
      gl.enableVertexAttribArray(2);
      gl.vertexAttribPointer(2, 3, gl.FLOAT, false, stride, 24);
      gl.enableVertexAttribArray(3);
      gl.vertexAttribPointer(3, 1, gl.FLOAT, false, stride, 36);
      gl.bindVertexArray(null);
      return { vao, count: arr.length / 10 };
    }

    return {
      back: createWireVao(backSegs),
      front: createWireVao(frontSegs)
    };
  }

  // ── Geometry Builder 2: High-Density Upper Woven Platinum Silk Manifold ──
  function buildSilkGeometry() {
    const rand = mulberry32(42071);
    const data = [];

    function pushGrid(rows, cols, sheetId, szMin, szMax) {
      for (let r = 0; r < rows; r++) {
        const v = (r + 0.5) / rows;
        for (let c = 0; c < cols; c++) {
          const u = ((c + (r % 2) * 0.35) / cols) % 1.0;
          const rnd = rand();
          const spark = rand();
          const sz = szMin + (szMax - szMin) * Math.pow(rand(), 1.35);
          data.push(u, v, sheetId, rnd, sz, spark);
        }
      }
    }

    if (isCompact) {
      pushGrid(130, 136, 0.0, 1.05, 1.80); // Primary silky upper vortex (~17.6k)
      pushGrid(88,  106, 1.0, 1.02, 1.72); // Overlapping left diagonal silk drape (~9.3k)
      pushGrid(44,   64, 2.0, 1.00, 1.60); // Delicate right gossamer wing (~2.8k)
    } else {
      pushGrid(200, 200, 0.0, 1.08, 1.86); // Primary silky upper vortex (40,000)
      pushGrid(134, 152, 1.0, 1.04, 1.78); // Overlapping left diagonal silk drape (20,368)
      pushGrid(64,   92, 2.0, 1.02, 1.65); // Delicate right gossamer wing (5,888)
    }

    const arr = new Float32Array(data);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
    const stride = 6 * 4;
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, stride, 16);
    gl.bindVertexArray(null);
    return { vao, count: arr.length / 6 };
  }

  // ── Geometry Builder 3: Sculpted Knife-Edged Overhanging Wave Pearl Filament Chains ──
  function buildWaveGeometry() {
    const rand = mulberry32(55109);
    const data = [];

    // Airy, hyper-legible spaced contour lines (tighter near sharp folded lip, gracefully fanning apart below!)
    const rows = isCompact ? 20 : 26;
    const cols = isCompact ? 132 : 178;

    for (let r = 0; r < rows; r++) {
      const v = (r + 0.35) / rows;
      const ringNorm = r / (rows - 1);
      for (let c = 0; c < cols; c++) {
        const u = (c + 0.5) / cols;
        const rnd = rand();
        const spark = rand();
        const lipFactor = Math.exp(-Math.pow((v - 0.30) / 0.14, 2));
        // Refined mineral pearl sizes so individual dotted arcs float crisply over pitch black
        const sz = (1.12 + 0.56 * lipFactor) + rand() * 0.58;
        data.push(u, v, ringNorm, rnd, sz, spark);
      }
    }

    const arr = new Float32Array(data);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
    const stride = 6 * 4;
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, stride, 16);
    gl.bindVertexArray(null);
    return { vao, count: arr.length / 6 };
  }

  // ── Geometry Builder 4: Velvet Obsidian Hollow, Lower Abyssal Column & Concentrated Center-Right Core ──
  function buildObsidianGeometry() {
    const rand = mulberry32(88319);
    const baseData = [];
    const coreData = [];

    function gauss() {
      let u = 0, v = 0;
      while (u === 0) u = rand();
      while (v === 0) v = rand();
      return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    }

    const hollowClouds = isCompact ? 1100 : 2400;
    const lowerClouds  = isCompact ? 1800 : 4200;
    const lowerSoot    = isCompact ? 2000 : 4800;
    const coreSoot     = isCompact ? 2600 : 6800;

    // 4A. Velvet dark hollow immediately beneath the bright wave crest (gives spaced white dots pure-black contrast)
    for (let i = 0; i < hollowClouds; i++) {
      const x = -0.08 + gauss() * 0.25;
      const y = -0.15 + gauss() * 0.11;
      const z = 0.04 + gauss() * 0.14;
      const size = 14.0 + rand() * 24.0;
      baseData.push(x, y, z, 0.0, size, rand(), rand());
    }

    // 4B. Towering lower abyssal obsidian smoke column descending down to plinth floor (silhouettes against prism glow!)
    for (let i = 0; i < lowerClouds; i++) {
      const hT = rand();
      const y = -0.26 - hT * 0.79;
      const spineX = -0.02 - 0.06 * Math.sin(hT * 4.0) - 0.03 * hT;
      const spreadX = 0.19 * (1.0 - 0.30 * hT) + 0.045 * Math.sin(hT * 6.0);
      const x = spineX + gauss() * spreadX;
      const z = 0.02 + gauss() * 0.14;
      const size = 15.0 + rand() * 28.0;
      baseData.push(x, y, z, 0.0, size, rand(), rand());
    }

    // 4C. Fine dark soot texture along lower obsidian plume edge
    for (let i = 0; i < lowerSoot; i++) {
      const hT = rand();
      const y = -0.28 - hT * 0.77;
      const x = -0.02 + gauss() * 0.23;
      const z = 0.04 + gauss() * 0.16;
      const size = 1.15 + Math.pow(rand(), 1.9) * 2.4;
      baseData.push(x, y, z, 2.0, size, rand(), rand());
    }

    // 4D. Concentrated center-right microscopic volcanic obsidian collision core (x ~ +0.18..+0.28, y ~ +0.04)
    // Positioned specifically at the right shear collision so the left-center throat flows smoothly!
    for (let i = 0; i < coreSoot; i++) {
      const isSoftCloud = i < coreSoot * 0.16;
      const lobe = rand();
      let cx = 0.20, cy = 0.04, cz = 0.20, sx = 0.088, sy = 0.075, sz = 0.095;
      if (lobe > 0.68) {
        // Soot tendrils fracturing into the bright right-side cloud
        cx = 0.29; cy = 0.09; cz = 0.22; sx = 0.095, sy = 0.068, sz = 0.09;
      } else if (lobe > 0.42) {
        // Tight shadow knot bridging right edge of throat
        cx = 0.11; cy = -0.01; cz = 0.15; sx = 0.095, sy = 0.065, sz = 0.09;
      }
      const x = cx + gauss() * sx;
      const y = cy + gauss() * sy;
      const z = cz + gauss() * sz;
      if (isSoftCloud) {
        coreData.push(x, y, z, 0.0, 8.5 + rand() * 14.0, rand(), rand());
      } else {
        coreData.push(x, y, z, 1.0, 1.1 + Math.pow(rand(), 2.2) * 1.85, rand(), rand());
      }
    }

    function makeVao(arr) {
      const f = new Float32Array(arr);
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const vbo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW);
      const stride = 7 * 4;
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 4, gl.FLOAT, false, stride, 12);
      gl.bindVertexArray(null);
      return { vao, count: arr.length / 7 };
    }

    return {
      base: makeVao(baseData),
      core: makeVao(coreData)
    };
  }

  // ── Geometry Builder 5: Backlit Volumetric Prismatic Nebula & Right-Flank Frost Cloud ──
  function buildVeilGeometry() {
    const rand = mulberry32(19403);
    const data = [];

    function pushCluster(count, cx, cy, cz, rx, ry, rz, rgb, alphaMin, alphaMax, szMin, szMax) {
      for (let i = 0; i < count; i++) {
        const a = rand() * Math.PI * 2;
        const r = Math.pow(rand(), 0.65);
        const x = cx + Math.cos(a) * r * rx;
        const y = cy + Math.sin(a) * r * ry;
        const z = cz + (rand() - 0.5) * 2.0 * rz;
        const al = alphaMin + (alphaMax - alphaMin) * rand();
        const sz = szMin + (szMax - szMin) * rand();
        data.push(x, y, z, rgb[0], rgb[1], rgb[2], al, sz, rand());
      }
    }

    // 1. Warm smoked champagne-amber glow tucked directly underneath the obsidian collision
    pushCluster(38, 0.27, -0.09, 0.06, 0.16, 0.13, 0.12, [0.94, 0.79, 0.58], 0.032, 0.070, 38, 82);
    // 2. Luminous frosty-white mist heart exploding right across the right vertical rails!
    pushCluster(52, 0.43, -0.12, 0.08, 0.25, 0.15, 0.14, [0.92, 0.96, 1.00], 0.038, 0.084, 42, 96);
    // 3. Lower-right warm champagne caustic kernel nestled beside the dark lower smoke column
    pushCluster(40, 0.17, -0.51, -0.04, 0.13, 0.15, 0.12, [0.92, 0.78, 0.59], 0.040, 0.085, 36, 80);
    // 4. Lower-right luminous optical sapphire / periwinkle-indigo glass dispersion nebula
    pushCluster(58, 0.30, -0.62, -0.06, 0.22, 0.21, 0.14, [0.60, 0.73, 0.99], 0.040, 0.084, 46, 102);
    pushCluster(44, 0.24, -0.74, -0.08, 0.22, 0.19, 0.14, [0.48, 0.43, 0.86], 0.032, 0.068, 48, 106);
    // 5. Subtle misty charcoal backlight along lower-left chamber floor for obsidian plume relief
    pushCluster(28, -0.16, -0.70, -0.12, 0.22, 0.22, 0.14, [0.36, 0.39, 0.46], 0.016, 0.036, 50, 108);

    const arr = new Float32Array(data);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
    const stride = 9 * 4;
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, stride, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, stride, 28);
    gl.bindVertexArray(null);
    return { vao, count: arr.length / 9 };
  }

  // ── Geometry Builder 6: Kinetic Right-Wall Frosted Spray, Prism Dust & Laminar Tracers ──
  function buildSprayGeometry() {
    const rand = mulberry32(61907);
    const data = [];

    function gauss() {
      let u = 0, v = 0;
      while (u === 0) u = rand();
      while (v === 0) v = rand();
      return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    }

    const burstCount  = isCompact ? 10500 : 27000;
    const prismCount  = isCompact ? 5500  : 14000;
    const tracerCount = isCompact ? 2600  : 6400;

    // 6A. Dense frosty-white right-flank aerodynamic shockwave burst
    for (let i = 0; i < burstCount; i++) {
      const ox = 0.22 + gauss() * 0.10;
      const oy = -0.09 + gauss() * 0.11;
      const oz = 0.18 + gauss() * 0.13;
      const seedPhase = rand();
      const speed = 0.024 + rand() * 0.046;
      const spreadAngle = (rand() - 0.50) * 1.88;
      const reach = 0.16 + Math.pow(rand(), 0.72) * 0.78;
      const size = 1.02 + Math.pow(rand(), 1.65) * 2.05;
      data.push(ox, oy, oz, 0.0, seedPhase, speed, spreadAngle, reach, size, rand(), rand());
    }

    // 6B. Lower-right sapphire / champagne crystalline fine dust
    for (let i = 0; i < prismCount; i++) {
      const x = 0.26 + gauss() * 0.21;
      const y = -0.60 + gauss() * 0.21;
      const z = 0.02 + gauss() * 0.16;
      const size = 0.98 + Math.pow(rand(), 1.75) * 1.95;
      data.push(x, y, z, 1.0, rand(), 0.02, rand() * 6.28, 0.1, size, rand(), rand());
    }

    // 6C. Laminar strategic flow tracers gliding silently downward through upper silk funnel
    for (let i = 0; i < tracerCount; i++) {
      const u = rand();
      const sheet = rand() < 0.70 ? 0.0 : 1.0;
      const seedPhase = rand();
      const speed = 0.024 + rand() * 0.022;
      const size = 1.12 + Math.pow(rand(), 1.4) * 1.70;
      data.push(u, 0.0, sheet, 2.0, seedPhase, speed, 0.0, 0.0, size, rand(), rand());
    }

    const arr = new Float32Array(data);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
    const stride = 11 * 4;
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, stride, 16);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 3, gl.FLOAT, false, stride, 32);
    gl.bindVertexArray(null);
    return { vao, count: arr.length / 11 };
  }

  const stele    = buildSteleGeometry();
  const silk     = buildSilkGeometry();
  const wave     = buildWaveGeometry();
  const obsidian = buildObsidianGeometry();
  const veil     = buildVeilGeometry();
  const spray    = buildSprayGeometry();
  const emptyVao = gl.createVertexArray();

  // ── Offscreen MSAA Scene + Half-Res Highlight Halation Pipeline ──
  const post = {
    enabled: false,
    w: 0, h: 0, bw: 0, bh: 0,
    msaaFbo: null, msaaColor: null, msaaDepth: null,
    sceneFbo: null, sceneTex: null,
    bloomFboA: null, bloomTexA: null,
    bloomFboB: null, bloomTexB: null
  };

  function makeTex(w, h) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  }

  function destroyPost() {
    [post.msaaFbo, post.sceneFbo, post.bloomFboA, post.bloomFboB].forEach(f => f && gl.deleteFramebuffer(f));
    [post.msaaColor, post.msaaDepth].forEach(r => r && gl.deleteRenderbuffer(r));
    [post.sceneTex, post.bloomTexA, post.bloomTexB].forEach(t => t && gl.deleteTexture(t));
    post.msaaFbo = post.sceneFbo = post.bloomFboA = post.bloomFboB = null;
    post.msaaColor = post.msaaDepth = null;
    post.sceneTex = post.bloomTexA = post.bloomTexB = null;
    post.enabled = false;
  }

  function setupPost(w, h) {
    destroyPost();
    const bw = Math.max(2, w >> 1);
    const bh = Math.max(2, h >> 1);
    const maxSamples = gl.getParameter(gl.MAX_SAMPLES) || 0;
    const samples = Math.min(4, maxSamples);

    try {
      post.sceneTex = makeTex(w, h);
      post.sceneFbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, post.sceneFbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, post.sceneTex, 0);

      if (samples >= 2) {
        post.msaaFbo = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, post.msaaFbo);
        post.msaaColor = gl.createRenderbuffer();
        gl.bindRenderbuffer(gl.RENDERBUFFER, post.msaaColor);
        gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.RGBA8, w, h);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, post.msaaColor);

        post.msaaDepth = gl.createRenderbuffer();
        gl.bindRenderbuffer(gl.RENDERBUFFER, post.msaaDepth);
        gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH_COMPONENT24, w, h);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, post.msaaDepth);
      } else {
        post.msaaDepth = gl.createRenderbuffer();
        gl.bindRenderbuffer(gl.RENDERBUFFER, post.msaaDepth);
        gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, post.msaaDepth);
      }

      const s1 = gl.checkFramebufferStatus(gl.FRAMEBUFFER);

      post.bloomTexA = makeTex(bw, bh);
      post.bloomFboA = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, post.bloomFboA);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, post.bloomTexA, 0);
      const s2 = gl.checkFramebufferStatus(gl.FRAMEBUFFER);

      post.bloomTexB = makeTex(bw, bh);
      post.bloomFboB = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, post.bloomFboB);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, post.bloomTexB, 0);
      const s3 = gl.checkFramebufferStatus(gl.FRAMEBUFFER);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);

      if (s1 === gl.FRAMEBUFFER_COMPLETE && s2 === gl.FRAMEBUFFER_COMPLETE && s3 === gl.FRAMEBUFFER_COMPLETE) {
        post.w = w; post.h = h; post.bw = bw; post.bh = bh;
        post.enabled = true;
      } else {
        destroyPost();
      }
    } catch (e) {
      destroyPost();
    }
  }

  const loc = {
    bgAspect:    gl.getUniformLocation(progBg, 'uAspect'),
    bgPointer:   gl.getUniformLocation(progBg, 'uPointer'),

    wViewProj:   gl.getUniformLocation(progWire, 'uViewProj'),
    wRes:        gl.getUniformLocation(progWire, 'uResolution'),
    wDpr:        gl.getUniformLocation(progWire, 'uDpr'),
    wReveal:     gl.getUniformLocation(progWire, 'uReveal'),

    kViewProj:   gl.getUniformLocation(progSilk, 'uViewProj'),
    kCamPos:     gl.getUniformLocation(progSilk, 'uCamPos'),
    kTime:       gl.getUniformLocation(progSilk, 'uTime'),
    kDpr:        gl.getUniformLocation(progSilk, 'uDpr'),
    kScalePx:    gl.getUniformLocation(progSilk, 'uScalePx'),
    kReveal:     gl.getUniformLocation(progSilk, 'uReveal'),
    kMaxPt:      gl.getUniformLocation(progSilk, 'uMaxPointSize'),

    wvViewProj:  gl.getUniformLocation(progWave, 'uViewProj'),
    wvTime:      gl.getUniformLocation(progWave, 'uTime'),
    wvDpr:       gl.getUniformLocation(progWave, 'uDpr'),
    wvScalePx:   gl.getUniformLocation(progWave, 'uScalePx'),
    wvReveal:    gl.getUniformLocation(progWave, 'uReveal'),
    wvMaxPt:     gl.getUniformLocation(progWave, 'uMaxPointSize'),

    oViewProj:   gl.getUniformLocation(progObsidian, 'uViewProj'),
    oTime:       gl.getUniformLocation(progObsidian, 'uTime'),
    oDpr:        gl.getUniformLocation(progObsidian, 'uDpr'),
    oScalePx:    gl.getUniformLocation(progObsidian, 'uScalePx'),
    oReveal:     gl.getUniformLocation(progObsidian, 'uReveal'),
    oMaxPt:      gl.getUniformLocation(progObsidian, 'uMaxPointSize'),

    vViewProj:   gl.getUniformLocation(progVeil, 'uViewProj'),
    vTime:       gl.getUniformLocation(progVeil, 'uTime'),
    vDpr:        gl.getUniformLocation(progVeil, 'uDpr'),
    vScalePx:    gl.getUniformLocation(progVeil, 'uScalePx'),
    vReveal:     gl.getUniformLocation(progVeil, 'uReveal'),
    vMaxPt:      gl.getUniformLocation(progVeil, 'uMaxPointSize'),

    sViewProj:   gl.getUniformLocation(progSpray, 'uViewProj'),
    sTime:       gl.getUniformLocation(progSpray, 'uTime'),
    sDpr:        gl.getUniformLocation(progSpray, 'uDpr'),
    sScalePx:    gl.getUniformLocation(progSpray, 'uScalePx'),
    sReveal:     gl.getUniformLocation(progSpray, 'uReveal'),
    sMaxPt:      gl.getUniformLocation(progSpray, 'uMaxPointSize'),

    tScene:      gl.getUniformLocation(progThreshold, 'uScene'),
    bTex:        gl.getUniformLocation(progBlur, 'uTex'),
    bDir:        gl.getUniformLocation(progBlur, 'uDir'),
    cScene:      gl.getUniformLocation(progComposite, 'uScene'),
    cBloom:      gl.getUniformLocation(progComposite, 'uBloom')
  };

  let width = 1, height = 1, dpr = 1;
  let lastCssW = 0, lastCssH = 0;
  let isVisible = true;
  let isPageHidden = document.hidden;
  let rafId = 0;

  let targetPointerX = 0, targetPointerY = 0;
  let pointerX = 0, pointerY = 0;
  let scrollNorm = 0, smoothScroll = 0;

  const startTs = performance.now();
  let lastTs = startTs;
  let simTime = 14.0;

  const proj = new Float32Array(16);
  const view = new Float32Array(16);
  const viewProj = new Float32Array(16);

  function syncSize() {
    const rect = host.getBoundingClientRect();
    const cssW = Math.max(1, Math.round(rect.width));
    const cssH = Math.max(1, Math.round(rect.height));
    const maxDpr = isCompact ? 1.75 : 2.0;
    const nextDpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const pxW = Math.max(1, Math.round(cssW * nextDpr));
    const pxH = Math.max(1, Math.round(cssH * nextDpr));
    if (pxW === width && pxH === height && cssW === lastCssW && cssH === lastCssH) return;
    lastCssW = cssW;
    lastCssH = cssH;
    dpr = nextDpr;
    width = pxW;
    height = pxH;
    canvas.width = width;
    canvas.height = height;
    setupPost(width, height);
  }

  function updateScroll() {
    const rect = host.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    const center = rect.top + rect.height * 0.5;
    scrollNorm = Math.max(-1, Math.min(1, (vh * 0.5 - center) / (vh * 0.85)));
  }

  window.addEventListener('pointermove', (e) => {
    if (reducedMotion || isCompact) return;
    const rect = host.getBoundingClientRect();
    if (e.clientY < rect.top - 140 || e.clientY > rect.bottom + 140) {
      targetPointerX = 0;
      targetPointerY = 0;
      return;
    }
    targetPointerX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2.0));
    targetPointerY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2.0));
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    targetPointerX = 0;
    targetPointerY = 0;
  }, { passive: true });

  window.addEventListener('scroll', updateScroll, { passive: true });
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      syncSize();
      if (reducedMotion) renderFrame(performance.now());
    }).observe(host);
  }
  window.addEventListener('resize', () => {
    syncSize();
    if (reducedMotion) renderFrame(performance.now());
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      isVisible = entries[0] ? entries[0].isIntersecting : true;
      syncLoop();
    }, { rootMargin: '160px 0px' }).observe(host);
  }

  document.addEventListener('visibilitychange', () => {
    isPageHidden = document.hidden;
    if (!isPageHidden) lastTs = performance.now();
    syncLoop();
  });

  reducedQuery.addEventListener?.('change', () => {
    reducedMotion = reducedQuery.matches;
    syncLoop();
    if (reducedMotion) renderFrame(performance.now());
  });

  function renderFrame(now) {
    syncSize();

    const dt = Math.min(0.05, Math.max(0.0, (now - lastTs) * 0.001));
    lastTs = now;
    if (!reducedMotion) {
      simTime += dt;
    }

    const elapsed = (now - startTs) * 0.001;
    const reveal = reducedMotion ? 1.0 : Math.min(1.0, elapsed / 1.0);
    const easedReveal = 1.0 - Math.pow(1.0 - reveal, 3.0);

    pointerX += (targetPointerX - pointerX) * 0.045;
    pointerY += (targetPointerY - pointerY) * 0.045;
    smoothScroll += (scrollNorm - smoothScroll) * 0.06;

    const aspect = width / Math.max(1, height);
    const camDist = aspect < 0.78 ? 4.45 / Math.max(0.56, aspect / 0.78) : 4.25;
    const scalePx = Math.max(0.76, Math.min(1.24, (height / dpr) / 860.0));

    const idleYaw   = reducedMotion ? 0.0 : Math.sin(simTime * 0.20) * 0.022;
    const idlePitch = reducedMotion ? 0.0 : Math.cos(simTime * 0.16) * 0.012;
    const yaw   = idleYaw + pointerX * 0.135;
    const pitch = 0.010 + idlePitch - pointerY * 0.060 - smoothScroll * 0.040;

    const camX = Math.sin(yaw) * Math.cos(pitch) * camDist;
    const camY = Math.sin(pitch) * camDist * 0.52 - smoothScroll * 0.16;
    const camZ = Math.cos(yaw) * Math.cos(pitch) * camDist;

    const camPos = [camX, camY, camZ];
    const target = [0.0, -0.02 - smoothScroll * 0.04, 0.0];

    mat4Perspective(proj, (33.5 * Math.PI) / 180, aspect, 0.2, 24.0);
    mat4LookAt(view, camPos, target, [0, 1, 0]);
    mat4Multiply(viewProj, proj, view);

    if (post.enabled) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, post.msaaFbo || post.sceneFbo);
    } else {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    gl.viewport(0, 0, width, height);
    gl.clearColor(0.0, 0.0, 0.0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.disable(gl.DEPTH_TEST);
    gl.depthMask(false);

    // ── PASS 1: Seamless Circular Gallery Skylight ──
    gl.disable(gl.BLEND);
    gl.useProgram(progBg);
    gl.uniform1f(loc.bgAspect, aspect);
    gl.uniform2f(loc.bgPointer, pointerX, pointerY);
    gl.bindVertexArray(emptyVao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.enable(gl.BLEND);

    // ── PASS 2: Rear 5 Planes of Nested Architectural Stele ──
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(progWire);
    gl.uniformMatrix4fv(loc.wViewProj, false, viewProj);
    gl.uniform2f(loc.wRes, width, height);
    gl.uniform1f(loc.wDpr, dpr);
    gl.uniform1f(loc.wReveal, easedReveal);
    gl.bindVertexArray(stele.back.vao);
    gl.drawArrays(gl.TRIANGLES, 0, stele.back.count);

    // ── PASS 3: Backlit Volumetric Prismatic Nebula & Right-Flank Frost Mist ──
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(progVeil);
    gl.uniformMatrix4fv(loc.vViewProj, false, viewProj);
    gl.uniform1f(loc.vTime, simTime);
    gl.uniform1f(loc.vDpr, dpr);
    gl.uniform1f(loc.vScalePx, scalePx);
    gl.uniform1f(loc.vReveal, easedReveal);
    gl.uniform1f(loc.vMaxPt, maxPointSize);
    gl.bindVertexArray(veil.vao);
    gl.drawArrays(gl.POINTS, 0, veil.count);

    // ── PASS 4: Velvet Obsidian Hollow & Towering Lower Abyssal Smoke Column ──
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(progObsidian);
    gl.uniformMatrix4fv(loc.oViewProj, false, viewProj);
    gl.uniform1f(loc.oTime, simTime);
    gl.uniform1f(loc.oDpr, dpr);
    gl.uniform1f(loc.oScalePx, scalePx);
    gl.uniform1f(loc.oReveal, easedReveal);
    gl.uniform1f(loc.oMaxPt, maxPointSize);
    gl.bindVertexArray(obsidian.base.vao);
    gl.drawArrays(gl.POINTS, 0, obsidian.base.count);

    // ── PASS 5: High-Density Upper Woven Platinum Silk Manifold ──
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.useProgram(progSilk);
    gl.uniformMatrix4fv(loc.kViewProj, false, viewProj);
    gl.uniform3f(loc.kCamPos, camPos[0], camPos[1], camPos[2]);
    gl.uniform1f(loc.kTime, simTime);
    gl.uniform1f(loc.kDpr, dpr);
    gl.uniform1f(loc.kScalePx, scalePx);
    gl.uniform1f(loc.kReveal, easedReveal);
    gl.uniform1f(loc.kMaxPt, maxPointSize);
    gl.bindVertexArray(silk.vao);
    gl.drawArrays(gl.POINTS, 0, silk.count);

    // ── PASS 6: Front 3 Planes of Nested Architectural Stele ──
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(progWire);
    gl.bindVertexArray(stele.front.vao);
    gl.drawArrays(gl.TRIANGLES, 0, stele.front.count);

    // ── PASS 7: Sculpted Overhanging Wave Pearl-White Filament Chains ──
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(progWave);
    gl.uniformMatrix4fv(loc.wvViewProj, false, viewProj);
    gl.uniform1f(loc.wvTime, simTime);
    gl.uniform1f(loc.wvDpr, dpr);
    gl.uniform1f(loc.wvScalePx, scalePx);
    gl.uniform1f(loc.wvReveal, easedReveal);
    gl.uniform1f(loc.wvMaxPt, maxPointSize);
    gl.bindVertexArray(wave.vao);
    gl.drawArrays(gl.POINTS, 0, wave.count);

    // ── PASS 8: Kinetic Right-Wall Frosted Shockwave Spray, Prism Dust & Laminar Tracers ──
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.useProgram(progSpray);
    gl.uniformMatrix4fv(loc.sViewProj, false, viewProj);
    gl.uniform1f(loc.sTime, simTime);
    gl.uniform1f(loc.sDpr, dpr);
    gl.uniform1f(loc.sScalePx, scalePx);
    gl.uniform1f(loc.sReveal, easedReveal);
    gl.uniform1f(loc.sMaxPt, maxPointSize);
    gl.bindVertexArray(spray.vao);
    gl.drawArrays(gl.POINTS, 0, spray.count);

    // ── PASS 9: Concentrated Center-Right Microscopic Obsidian Collision Core ──
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(progObsidian);
    gl.bindVertexArray(obsidian.core.vao);
    gl.drawArrays(gl.POINTS, 0, obsidian.core.count);

    // ── POST-PROCESSING: MSAA Resolve -> Selective Highlight Halation -> ACES Filmic Dither ──
    if (post.enabled) {
      if (post.msaaFbo) {
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, post.msaaFbo);
        gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, post.sceneFbo);
        gl.blitFramebuffer(0, 0, width, height, 0, 0, width, height, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      }

      gl.disable(gl.BLEND);
      gl.bindVertexArray(emptyVao);

      gl.bindFramebuffer(gl.FRAMEBUFFER, post.bloomFboA);
      gl.viewport(0, 0, post.bw, post.bh);
      gl.useProgram(progThreshold);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, post.sceneTex);
      gl.uniform1i(loc.tScene, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.bindFramebuffer(gl.FRAMEBUFFER, post.bloomFboB);
      gl.useProgram(progBlur);
      gl.bindTexture(gl.TEXTURE_2D, post.bloomTexA);
      gl.uniform1i(loc.bTex, 0);
      gl.uniform2f(loc.bDir, 1.45 / post.bw, 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.bindFramebuffer(gl.FRAMEBUFFER, post.bloomFboA);
      gl.bindTexture(gl.TEXTURE_2D, post.bloomTexB);
      gl.uniform2f(loc.bDir, 0.0, 1.45 / post.bh);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.bindFramebuffer(gl.FRAMEBUFFER, post.bloomFboB);
      gl.bindTexture(gl.TEXTURE_2D, post.bloomTexA);
      gl.uniform2f(loc.bDir, 2.4 / post.bw, 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.bindFramebuffer(gl.FRAMEBUFFER, post.bloomFboA);
      gl.bindTexture(gl.TEXTURE_2D, post.bloomTexB);
      gl.uniform2f(loc.bDir, 0.0, 2.4 / post.bh);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, width, height);
      gl.useProgram(progComposite);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, post.sceneTex);
      gl.uniform1i(loc.cScene, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, post.bloomTexA);
      gl.uniform1i(loc.cBloom, 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    gl.bindVertexArray(null);
  }

  function loop(now) {
    rafId = 0;
    if (!isVisible || isPageHidden || reducedMotion) return;
    renderFrame(now);
    rafId = requestAnimationFrame(loop);
  }

  function syncLoop() {
    const shouldRun = isVisible && !isPageHidden && !reducedMotion;
    if (shouldRun && !rafId) {
      lastTs = performance.now();
      rafId = requestAnimationFrame(loop);
    } else if (!shouldRun && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  syncSize();
  updateScroll();
  renderFrame(performance.now());
  syncLoop();
})();
