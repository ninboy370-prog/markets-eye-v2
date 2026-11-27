/* Markets Eye Standards — Swiss Archival Typographic Context Plate.
   Faithfully follows the museum-grade negative-space geometry, diagonal A/B staircases,
   converging/diverging letter-matrix taper, two-tone justified typography, dual-column
   ledger, and 3-line colophon on a clean, satin-anodized obsidian physical plate. */
(() => {
  'use strict';

  const host = document.querySelector('[data-media-id="std-interoperability"]');
  if (!host) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'std-gl-canvas';
  canvas.setAttribute('aria-label', 'Animated Swiss typographic context transport specification plate');
  host.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Block A: Ascending diagonal A-staircase + converging horizontal C O N T E X T taper
  // (enterprise records normalizing into canonical standard context)
  const BLOCK_A = [
    { prefix: 'A', indent: 0.000, spreadEnd: 0.905, tokens: ['C', 'O', 'N', 'T', 'E', 'X', 'T'], code: '01' },
    { prefix: 'A', indent: 0.132, spreadEnd: 0.870, tokens: ['C', 'O', 'N', 'T', 'E', 'X', 'T'], code: '18' },
    { prefix: 'A', indent: 0.264, spreadEnd: 0.835, tokens: ['C', 'O', 'N', 'T', 'E', 'X', 'T'], code: '9.23' },
    { prefix: 'A', indent: 0.396, spreadEnd: 0.800, tokens: ['C', 'O', 'N', 'T', 'E', 'X', 'T'], code: '14' },
  ];

  // Block B: Mirror descending B-staircase + symmetrically expanding C O N T E X T taper
  // (canonical standard expanding losslessly across departments & intelligent systems)
  const BLOCK_B = [
    { prefix: 'B', indent: 0.396, spreadEnd: 0.800, tokens: ['C', 'O', 'N', 'T', 'E', 'X', 'T'], code: '23' },
    { prefix: 'B', indent: 0.264, spreadEnd: 0.835, tokens: ['C', 'O', 'N', 'T', 'E', 'X', 'T'], code: '8.23' },
    { prefix: 'B', indent: 0.132, spreadEnd: 0.870, tokens: ['C', 'O', 'N', 'T', 'E', 'X', 'T'], code: '17' },
    { prefix: 'B', indent: 0.000, spreadEnd: 0.905, tokens: ['C', 'O', 'N', 'T', 'E', 'X', 'T'], code: 'SYNC' },
  ];

  // Two-tone edge-to-edge statement (dim connective words + crisp bright subjects, exact OG cadence)
  const STATEMENT = [
    { t: 'STANDARD', b: false },
    { t: 'DEFINED', b: false },
    { t: 'BY', b: false },
    { t: 'MARKETS', b: true },
    { t: 'EYE', b: true },
    { t: 'AND', b: false },
    { t: 'OWNED', b: false },
    { t: 'BY', b: false },
    { t: 'ENTERPRISE', b: true },
  ];

  // Lower-left specification ledger (matching OG's exact 4-block typographic rhythm & line count)
  const LEFT_SPECS = [
    {
      title: 'OPERATING LEDGER',
      lines: ['REVENUE, COST STRUCTURE, CAPITAL, UTILIZATION'],
    },
    {
      title: 'COMMERCIAL REALITY',
      lines: [
        'CONTRACTS, PRICING, CAPACITY, SUPPLY CHAIN,',
        'CUSTOMER CONCENTRATION, MARKET POSITION',
      ],
    },
    {
      title: 'EVIDENCE PROVENANCE',
      lines: ['SOURCE RECORDS, LINEAGE, TIMESTAMPS'],
    },
    {
      title: 'GOVERNANCE & CONTROL',
      lines: ['CLIENT SOVEREIGNTY, PERMISSIONS'],
    },
  ];

  // Lower-right flush-right receiving disciplines & systems (exact OG 2-group cadence)
  const RIGHT_TARGETS = [
    {
      group: 'DISCIPLINES',
      items: [
        'FINANCE & TREASURY',
        'INDUSTRIAL OPERATIONS',
        'COMMERCIAL STRATEGY',
        'PORTFOLIO DILIGENCE',
        'EXECUTIVE GOVERNANCE',
      ],
    },
    {
      group: 'INTELLIGENT SYSTEMS',
      items: [
        'INTERNAL ERP & LEDGER',
        'SLATE ONE ENVIRONMENT',
        'INDEPENDENT ADVISERS',
        'EXTERNAL AI MODELS',
      ],
    },
  ];

  const TOTAL_RIGHT_ITEMS = RIGHT_TARGETS.reduce((n, g) => n + g.items.length, 0);

  // Asymmetric 3-line edge-to-edge colophon (exact OG 7 / 5 / 4 cadence)
  const COLOPHON = [
    [
      { t: 'SPECIFICATION', b: false },
      { t: 'BY', b: false },
      { t: 'MARKETS EYE', b: true },
      { t: 'UNDER', b: false },
      { t: 'OPEN', b: true },
      { t: 'VENDOR-NEUTRAL', b: false },
      { t: 'GOVERNANCE', b: false },
    ],
    [
      { t: 'PROVENANCE', b: false },
      { t: 'PRESERVED', b: false },
      { t: 'AT', b: false },
      { t: 'SOURCE', b: true },
      { t: 'RECORD', b: false },
    ],
    [
      { t: 'PORTABLE', b: false },
      { t: 'ACROSS', b: false },
      { t: 'EVERY', b: true },
      { t: 'INTELLIGENCE', b: false },
    ],
  ];

  const SANS = '"Helvetica Now Display", "Helvetica Neue", Helvetica, Arial, sans-serif';
  const MONO = '"Sohne Mono", "SFMono-Regular", Consolas, monospace';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false, raf = 0, startT = performance.now();

  // Gentle pointer-reactive satin gallery sheen (tactile physical skeuomorphism)
  let ptrX = 0.28, ptrY = 0.18, curX = 0.28, curY = 0.18;
  host.addEventListener('pointermove', e => {
    const r = host.getBoundingClientRect();
    ptrX = Math.max(0.05, Math.min(0.95, (e.clientX - r.left) / r.width));
    ptrY = Math.max(0.05, Math.min(0.95, (e.clientY - r.top) / r.height));
  }, { passive: true });
  host.addEventListener('pointerleave', () => {
    ptrX = 0.28;
    ptrY = 0.18;
  }, { passive: true });

  function drawJustifiedTokens(items, x0, x1, y, fs, family, dimColor, brightColor, activeIdx = -1) {
    ctx.textBaseline = 'middle';
    const n = items.length;
    const widths = items.map(it => {
      const label = typeof it === 'string' ? it : it.t;
      const isBold = typeof it === 'object' && it.b;
      ctx.font = `${isBold ? 500 : 400} ${fs}px ${family}`;
      return ctx.measureText(label).width;
    });
    const totalW = widths.reduce((a, b) => a + b, 0);
    const gap = n > 1 ? Math.max(4, (x1 - x0 - totalW) / (n - 1)) : 0;

    let x = x0;
    for (let i = 0; i < n; i++) {
      const it = items[i];
      const label = typeof it === 'string' ? it : it.t;
      const isBold = typeof it === 'object' && it.b;
      const isAct = i === activeIdx;
      ctx.font = `${isBold || isAct ? 500 : 400} ${fs}px ${family}`;
      ctx.textAlign = 'left';
      ctx.fillStyle = isAct ? '#ffffff' : (isBold ? brightColor : dimColor);
      ctx.fillText(label, x, y);
      x += widths[i] + gap;
    }
  }

  function drawEvenSpread(chars, x0, x1, y, font, baseColor, highlightIdx = -1, highlightGlow = 0) {
    ctx.font = font;
    ctx.textBaseline = 'middle';
    const n = chars.length;
    for (let i = 0; i < n; i++) {
      const frac = n > 1 ? i / (n - 1) : 0;
      const x = x0 + frac * (x1 - x0);
      ctx.textAlign = i === 0 ? 'left' : (i === n - 1 ? 'right' : 'center');
      if (i === highlightIdx && highlightGlow > 0.02) {
        const a = 0.80 + 0.20 * highlightGlow;
        ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`;
      } else {
        ctx.fillStyle = baseColor;
      }
      ctx.fillText(chars[i], x, y);
    }
  }

  function render(now) {
    raf = 0;
    const rect = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.max(1, Math.round(rect.width * dpr));
    const H = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }

    const t = reduced ? 1.6 : (now - startT) * 0.001;
    curX += (ptrX - curX) * 0.045;
    curY += (ptrY - curY) * 0.045;

    // Continuous hypnotic transport cycle across 8 rows (A0..A3 -> B0..B3)
    const rowDur = 1.65;
    const totalStep = Math.floor(t / rowDur);
    const rowPhase = (t % rowDur) / rowDur; // 0..1 smooth pass within active row
    const activeGlobalRow = totalStep % 8;
    const activeSpecIdx = Math.floor(totalStep / 2) % LEFT_SPECS.length;
    const activeTargetIdx = totalStep % TOTAL_RIGHT_ITEMS;
    // Smooth eased horizontal traversal across the 7 letters of C O N T E X T
    const sweep = rowPhase < 0.78 ? Math.pow(rowPhase / 0.78, 1.08) : 1.0;

    // ── 1. Clean Satin-Anodized Obsidian Physical Plate (subtle skeuomorphism, ZERO grime) ──
    const baseGrad = ctx.createLinearGradient(0, 0, W * 0.85, H);
    baseGrad.addColorStop(0.0, '#161618');
    baseGrad.addColorStop(0.32, '#101012');
    baseGrad.addColorStop(0.72, '#0b0b0d');
    baseGrad.addColorStop(1.0, '#08080a');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle overhead gallery directional satin sheen (shifts softly with pointer + breath)
    const driftX = reduced ? 0.28 : curX + Math.sin(t * 0.24) * 0.04;
    const driftY = reduced ? 0.18 : curY + Math.cos(t * 0.19) * 0.03;
    const sheen = ctx.createRadialGradient(
      W * driftX, H * driftY, W * 0.02,
      W * driftX, H * driftY, W * 0.88
    );
    sheen.addColorStop(0.0, 'rgba(255,255,255,0.042)');
    sheen.addColorStop(0.45, 'rgba(255,255,255,0.012)');
    sheen.addColorStop(1.0, 'rgba(0,0,0,0.18)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, W, H);

    // Whisper-soft top bevel catchlight + bottom physical depth vignette
    const topLip = ctx.createLinearGradient(0, 0, 0, H * 0.08);
    topLip.addColorStop(0, 'rgba(255,255,255,0.035)');
    topLip.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = topLip;
    ctx.fillRect(0, 0, W, H * 0.08);

    const botDepth = ctx.createLinearGradient(0, H * 0.86, 0, H);
    botDepth.addColorStop(0, 'rgba(0,0,0,0)');
    botDepth.addColorStop(1, 'rgba(0,0,0,0.34)');
    ctx.fillStyle = botDepth;
    ctx.fillRect(0, H * 0.86, W, H * 0.14);

    // Crisp architectural inset margins (exact OG breathing proportions)
    const padX = W * 0.056;
    const padY = H * 0.044;
    const xL = padX;
    const xR = W - padX;
    const innerW = xR - xL;

    // Fine museum-grade Swiss typographic scale — strictly proportional to plate width
    // so desktop (1920px) and mobile (390px) preserve identical airy negative space
    const fsHead = Math.max(6.2 * dpr, W * 0.0155);
    const fsMatrix = Math.max(5.8 * dpr, W * 0.0145);
    const fsStmt = Math.max(5.2 * dpr, W * 0.0126);
    const fsLedgerHead = Math.max(5.0 * dpr, W * 0.0118);
    const fsLedgerSub = Math.max(4.6 * dpr, W * 0.0108);
    const fsColophon = Math.max(4.8 * dpr, W * 0.0112);

    // Subtle letterpress depth shadow so white ink sits physically on matte obsidian
    ctx.shadowColor = 'rgba(0,0,0,0.88)';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = Math.max(1, dpr * 0.75);

    // ── 2. Top Edge-to-Edge Title: S  T  A  N  D  A  R  D  S ──
    const topChars = ['S', 'T', 'A', 'N', 'D', 'A', 'R', 'D', 'S'];
    const headIdx = reduced ? -1 : Math.floor(((t * 0.55) % 1) * topChars.length);
    drawEvenSpread(
      topChars,
      xL, xR, padY,
      `500 ${fsHead}px ${SANS}`,
      'rgba(232,232,228,0.82)',
      headIdx,
      0.85
    );

    // ── 3. Diagonal A & B Staircases + Converging/Diverging C O N T E X T Hourglass ──
    const drawMatrixBlock = (rows, yStart, rowStep, globalOffset) => {
      const colStart = xL + innerW * 0.465;

      rows.forEach((row, rIdx) => {
        const y = yStart + rIdx * rowStep;
        const gIdx = globalOffset + rIdx;
        const isAct = !reduced && gIdx === activeGlobalRow;
        const prefixX = xL + row.indent * innerW;

        // Slight architectural breathing modulation on the tapered spread
        const breathe = reduced ? 0 : Math.sin(t * 0.9 + gIdx * 0.55) * 0.004;
        const colEnd = xL + (row.spreadEnd + breathe) * innerW;

        // Left diagonal staircase index (A or B)
        ctx.font = `${isAct ? 500 : 400} ${fsMatrix}px ${SANS}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        const prefixAlpha = isAct ? 0.98 : 0.62;
        ctx.fillStyle = `rgba(238,238,234,${prefixAlpha})`;
        ctx.fillText(row.prefix, prefixX, y);

        // Tapered horizontal letter-matrix: C  O  N  T  E  X  T
        const toks = row.tokens;
        for (let k = 0; k < toks.length; k++) {
          const frac = k / (toks.length - 1);
          const tx = colStart + frac * (colEnd - colStart);
          let alpha = 0.66;
          if (isAct) {
            const d = Math.abs(frac - sweep);
            const wave = Math.exp(-d * d * 18.0);
            alpha = 0.72 + wave * 0.28;
          }
          ctx.font = `${isAct && alpha > 0.88 ? 500 : 400} ${fsMatrix}px ${SANS}`;
          ctx.textAlign = 'center';
          ctx.fillStyle = `rgba(244,244,240,${alpha.toFixed(3)})`;
          ctx.fillText(toks[k], tx, y);
        }

        // Flush-right specification index / parity code
        ctx.font = `400 ${fsMatrix * 0.96}px ${MONO}`;
        ctx.textAlign = 'right';
        const codeLock = isAct && rowPhase > 0.66 && rowPhase < 0.96;
        ctx.fillStyle = codeLock
          ? 'rgba(255,255,255,0.98)'
          : (isAct ? 'rgba(236,236,232,0.84)' : 'rgba(205,205,200,0.58)');
        ctx.fillText(row.code, xR, y);
      });
    };

    const rowStep = H * 0.0295;
    drawMatrixBlock(BLOCK_A, H * 0.132, rowStep, 0);
    drawMatrixBlock(BLOCK_B, H * 0.305, rowStep, 4);

    // ── 4. Mid Full-Width Two-Tone Statement (exact OG middle anchor, NO dividing line) ──
    drawJustifiedTokens(
      STATEMENT,
      xL, xR, H * 0.482,
      fsStmt,
      SANS,
      'rgba(218,218,214,0.68)',
      'rgba(248,248,245,0.96)'
    );

    // ── 5. Lower-Left Specification Ledger (clean negative-space separation, ends ~0.75H) ──
    let ly = H * 0.556;
    const subStep = H * 0.0195;
    const lineStep = H * 0.0185;
    const blockSpacing = H * 0.032;
    LEFT_SPECS.forEach((sp, idx) => {
      const isAct = !reduced && idx === activeSpecIdx;
      const pulse = isAct ? (0.5 + 0.5 * Math.sin(rowPhase * Math.PI)) : 0;

      ctx.font = `500 ${fsLedgerHead}px ${SANS}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = `rgba(255,255,255,${(0.84 + pulse * 0.16).toFixed(3)})`;
      ctx.fillText(sp.title, xL, ly);
      ly += subStep;

      ctx.font = `400 ${fsLedgerSub}px ${SANS}`;
      ctx.fillStyle = `rgba(214,214,210,${(0.58 + pulse * 0.24).toFixed(3)})`;
      sp.lines.forEach((line, lIdx) => {
        ctx.fillText(line, xL, ly);
        if (lIdx < sp.lines.length - 1) ly += lineStep;
      });
      ly += blockSpacing;
    });

    // ── 6. Lower-Right Interoperable Disciplines & Systems (ends ~0.76H, matched cleanly) ──
    let ry = H * 0.556;
    let flatIdx = 0;
    RIGHT_TARGETS.forEach(group => {
      ctx.font = `500 ${fsLedgerHead}px ${SANS}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(246,246,242,0.92)';
      ctx.fillText(group.group, xR, ry);
      ry += subStep;

      group.items.forEach((item, iIdx) => {
        const isAct = !reduced && flatIdx === activeTargetIdx;
        const glow = isAct ? (0.5 + 0.5 * Math.sin(rowPhase * Math.PI)) : 0;
        ctx.font = `${isAct ? 500 : 400} ${fsLedgerSub}px ${SANS}`;
        ctx.fillStyle = `rgba(232,232,228,${(0.56 + glow * 0.42).toFixed(3)})`;
        ctx.fillText(item, xR, ry);
        if (iIdx < group.items.length - 1) ry += lineStep;
        flatIdx++;
      });
      ry += H * 0.034;
    });

    // ── 7. 3-Line Asymmetric Edge-to-Edge Colophon (exact OG footer credit block, generous air) ──
    const colStartY = H * 0.842;
    const colStep = H * 0.0215;
    COLOPHON.forEach((lineTokens, idx) => {
      drawJustifiedTokens(
        lineTokens,
        xL, xR, colStartY + idx * colStep,
        fsColophon,
        SANS,
        'rgba(212,212,208,0.62)',
        'rgba(246,246,242,0.92)'
      );
    });

    // ── 8. Bottom Edge-to-Edge Title: P  O  R  T  A  B  L  E ──
    const botChars = ['P', 'O', 'R', 'T', 'A', 'B', 'L', 'E'];
    const botIdx = reduced ? -1 : Math.floor((((t * 0.55) + 0.5) % 1) * botChars.length);
    drawEvenSpread(
      botChars,
      xL, xR, H - padY,
      `400 ${fsHead}px ${SANS}`,
      'rgba(226,226,222,0.78)',
      botIdx,
      0.85
    );

    ctx.shadowColor = 'transparent';
    ctx.shadowOffsetY = 0;

    if (visible && !reduced) raf = requestAnimationFrame(render);
  }

  const io = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(render);
  }, { rootMargin: '160px' });
  io.observe(host);

  window.addEventListener('resize', () => {
    if (!raf) raf = requestAnimationFrame(render);
  });

  raf = requestAnimationFrame(render);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!raf) raf = requestAnimationFrame(render);
    });
  }
})();
