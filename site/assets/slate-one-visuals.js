/* ==========================================================================
   Slate One — 29 Plain-English, Guided Cause-and-Effect Light-Mode Visuals
   Every slot tells a 1-second everyday business story with silky Apple motion.
   ========================================================================== */
(() => {
  'use strict';

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Crisp 1.6px SF-Style Monochrome Vector Glyphs ---------- */
  const ICO = {
    check: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg>',
    alert: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.6 14 13H2L8 2.6Z"/><path d="M8 6.4v3"/><circle cx="8" cy="11.3" r="0.6" fill="currentColor" stroke="none"/></svg>',
    arrowUpRight: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"/></svg>',
    search: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="7.2" cy="7.2" r="4.5"/><path d="m10.7 10.7 3 3"/></svg>',
    layers: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5 13.8 5.6 8 8.7 2.2 5.6 8 2.5Z"/><path d="M2.2 8.4 8 11.5l5.8-3.1"/><path d="M2.2 11.1 8 14.2l5.8-3.1"/></svg>',
    doc: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2.2h5.2l3 3v8.6H4V2.2Z"/><path d="M6.2 8.5h3.6M6.2 11h2.4"/></svg>',
    clock: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="5.6"/><path d="M8 4.8V8l2.2 1.4"/></svg>',
    spark: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M8 1.8 9.6 6.4 14.2 8 9.6 9.6 8 14.2 6.4 9.6 1.8 8 6.4 6.4 8 1.8Z"/></svg>',
    paperclip: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M11.6 4.8 6.2 10.2a1.7 1.7 0 0 0 2.4 2.4l5.4-5.4a3.2 3.2 0 1 0-4.5-4.5L3.8 8.4a4.7 4.7 0 0 0 6.6 6.6l4-4"/></svg>',
    compass: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="5.8"/><path d="m10.4 5.6-1.4 3.4-3.4 1.4 1.4-3.4 3.4-1.4Z" fill="currentColor" stroke="none"/></svg>'
  };

  /* ---------- Smooth rAF Split-Numeral Roller & Blur-Swap Helper ---------- */
  function formatVal(val, dec, prefix, suffix) {
    const num = dec > 0 ? val.toFixed(dec) : String(Math.round(val));
    return `${prefix}${num}${suffix}`;
  }

  function animateValue(el, from, to, dec, prefix, suffix, duration = 840) {
    if (!el) return;
    if (reduced) {
      el.textContent = formatVal(to, dec, prefix, suffix);
      return;
    }
    const start = performance.now();
    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatVal(from + (to - from) * eased, dec, prefix, suffix);
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function blurSwap(el, html) {
    if (!el) return;
    if (reduced) {
      el.innerHTML = html;
      return;
    }
    el.classList.add('is-swapping');
    setTimeout(() => {
      el.innerHTML = html;
      requestAnimationFrame(() => el.classList.remove('is-swapping'));
    }, 240);
  }

  /* ---------- Helper: Watch-Grade Porcelain Radial Tick SVG ---------- */
  function buildRadialTicks(total, litCount, highlightEnd = false) {
    const cx = 70, cy = 70, rOuter = 61, rInner = 50;
    let lines = '';
    for (let i = 0; i < total; i++) {
      const rad = ((-90 + (i * 360) / total) * Math.PI) / 180;
      const x1 = (cx + rInner * Math.cos(rad)).toFixed(2);
      const y1 = (cy + rInner * Math.sin(rad)).toFixed(2);
      const x2 = (cx + rOuter * Math.cos(rad)).toFixed(2);
      const y2 = (cy + rOuter * Math.sin(rad)).toFixed(2);
      const isLit = i < litCount;
      const isTip = highlightEnd && i === litCount - 1;
      lines += `<line class="lt-dial-tick ${isLit ? 'is-lit' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${isTip ? '#D91B28' : '#1D1D1F'}" stroke-width="${isTip ? '3.1' : '2.3'}" stroke-linecap="round" style="--d:${120 + i * 22}ms"/>`;
    }
    return `<svg viewBox="0 0 140 140" fill="none">${lines}</svg>`;
  }

  /* ---------- Helper: Persistent Light macOS Pro Window for #depth 01–05 ---------- */
  function buildDepthShell(activeStep, innerHtml) {
    const nav = [
      ['01', 'Overview'],
      ['02', 'Alternatives'],
      ['03', 'Evidence'],
      ['04', 'Action'],
      ['05', 'What follows']
    ];
    const sideItems = nav.map(([num, label], idx) => `
      <div class="lt-side-item ${idx === activeStep ? 'is-active' : ''}">
        <span>${label}</span>
        <span style="font-size:10.5px;color:${idx === activeStep ? '#D91B28' : '#A4A4AE'};font-variant-numeric:tabular-nums">${num}</span>
      </div>
    `).join('');

    return `
      <div class="lt-stage is-silk is-depth-stage" data-depth-step="${activeStep}">
        <div class="lt-macwin">
          <div class="lt-macwin-bar">
            <div class="lt-lights"><i></i><i></i><i></i></div>
            <div class="lt-macwin-title">Slate One <span style="opacity:0.38;margin:0 6px">/</span> More Production Capacity</div>
            <span class="lt-tag is-soft">0${activeStep + 1} / 05</span>
          </div>
          <div class="lt-macwin-body">
            <aside class="lt-sidebar">
              <div class="lt-side-group">Walkthrough</div>
              ${sideItems}
              <div style="margin-top:auto;padding:10px;border-radius:12px;background:#FFFFFF;border:1px solid rgba(16,16,20,0.06)">
                <div class="lt-kicker">Prepared with</div>
                <div style="font-size:12px;font-weight:500;margin-top:3px;color:#111113">Markets Eye</div>
              </div>
            </aside>
            <div class="lt-main">
              ${innerHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ---------- Clean Offscreen-Paused Scheduler Helper ---------- */
  function createLoop(fn, intervalMs, runImmediately = true) {
    let timer = null;
    let timeouts = [];
    let active = false;
    function clearAll() {
      clearInterval(timer);
      timer = null;
      timeouts.forEach(clearTimeout);
      timeouts = [];
    }
    const ctx = {
      after(ms, cb) {
        if (!active) return;
        const id = setTimeout(() => { if (active) cb(); }, ms);
        timeouts.push(id);
      }
    };
    return {
      start() {
        if (active) return;
        active = true;
        if (runImmediately) fn(ctx);
        if (!reduced && intervalMs > 0) {
          timer = setInterval(() => { if (active) fn(ctx); }, intervalMs);
        }
      },
      stop() {
        active = false;
        clearAll();
      }
    };
  }

  /* ==========================================================================
     ALL 29 PLAIN-ENGLISH LIGHT-MODE VISUAL BUILDERS
     ========================================================================== */
  const BUILDERS = {
    /* 01. HERO — Guided 3-Panel Pearl-Silk Workspace */
    'so-hero': () => `
      <div class="lt-stage is-silk is-hero-stage">
        <div class="lt-menubar">
          <div class="lt-menubar-l">
            <span style="font-weight:600;letter-spacing:-0.02em">Slate One</span>
            <span class="lt-menubar-muted">Overview</span>
            <span class="lt-menubar-muted">Decisions</span>
            <span class="lt-menubar-muted">Teams</span>
          </div>
          <div class="lt-menubar-r">
            <span class="lt-menubar-muted">Markets Eye</span>
            <span style="font-variant-numeric:tabular-nums;font-weight:500">9:41</span>
          </div>
        </div>

        <div class="lt-hero-top lt-reveal" style="--d:30ms">
          <div class="lt-pill">
            <span class="lt-badge-ico is-ink" style="width:18px;height:18px">${ICO.check}</span>
            <span>Q3 Profit <strong style="font-weight:600;margin-left:3px">+$340K</strong></span>
            <span style="width:1px;height:13px;background:rgba(16,16,20,0.12)"></span>
            <span style="color:#D91B28;font-weight:500">2 decisions ready</span>
          </div>
        </div>

        <div class="lt-hero-grid">
          <div class="lt-card lt-glass lt-hero-card is-left lt-reveal" style="--d:90ms" data-hero-panel="0">
            <div class="lt-row-between">
              <div>
                <div class="lt-kicker">Profit This Quarter</div>
                <div class="lt-num lt-num-lg" style="margin-top:6px"><span data-hero-profit>+$340</span><span class="lt-unit">K</span></div>
              </div>
              <span class="lt-tag is-soft">+12%</span>
            </div>
            <div class="lt-hero-spark">
              <svg viewBox="0 0 240 72" fill="none">
                <defs>
                  <linearGradient id="ltHeroFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#111113" stop-opacity="0.10"/>
                    <stop offset="100%" stop-color="#111113" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path d="M4 58 C 44 55, 62 42, 96 44 C 132 46, 154 24, 188 22 C 208 20, 224 12, 236 8 L 236 70 L 4 70 Z" fill="url(#ltHeroFill)"/>
                <path class="lt-draw" style="--len:280;--d:180ms" d="M4 58 C 44 55, 62 42, 96 44 C 132 46, 154 24, 188 22 C 208 20, 224 12, 236 8" stroke="#111113" stroke-width="2.4" stroke-linecap="round"/>
                <circle cx="236" cy="8" r="4" fill="#D91B28" stroke="#FFFFFF" stroke-width="2"/>
              </svg>
            </div>
            <div class="lt-row-between" style="font-size:11.5px;color:#7A7A84">
              <span>Up from Q2</span>
              <span style="color:#111113;font-weight:500">+$40K ahead</span>
            </div>
          </div>

          <div class="lt-card lt-glass lt-hero-card is-center is-guided lt-reveal" style="--d:40ms" data-hero-panel="1">
            <div class="lt-row-between">
              <div>
                <div class="lt-kicker">Decision Ready</div>
                <div class="lt-heading" style="margin-top:4px;font-size:clamp(16px,2.4cqi,20px)">Second Location</div>
              </div>
              <span class="lt-tag is-red">Due Fri</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px">
              <div class="lt-hero-opt" data-hero-opt="0">
                <div>
                  <div style="font-weight:500;color:#4B4B52">Buy Building</div>
                  <div style="font-size:11px;color:#7A7A84;margin-top:2px">$1.4M upfront · 12 mo</div>
                </div>
                <span class="lt-num lt-num-sm" style="color:#7A7A84">4.5<span class="lt-unit"> yr</span></span>
              </div>
              <div class="lt-hero-opt is-picked" data-hero-opt="1">
                <div style="display:flex;align-items:center;gap:10px">
                  <span class="lt-badge-ico is-ink" style="width:21px;height:21px">${ICO.check}</span>
                  <div>
                    <div style="font-weight:600;color:#111113">Rent Space</div>
                    <div style="font-size:11px;color:#4B4B52;margin-top:2px">$20K/mo · Ready in 3 wks</div>
                  </div>
                </div>
                <span class="lt-num lt-num-sm" style="color:#111113">2.1<span class="lt-unit"> yr</span></span>
              </div>
            </div>
            <div class="lt-row-between" style="padding-top:2px">
              <span style="font-size:11.5px;color:#7A7A84">Markets Eye · Numbers verified</span>
              <span class="lt-hero-cta">Review Brief ${ICO.arrowUpRight}</span>
            </div>
          </div>

          <div class="lt-card lt-glass lt-hero-card is-right lt-reveal" style="--d:150ms;align-items:center" data-hero-panel="2">
            <div class="lt-row-between" style="width:100%">
              <div class="lt-kicker">Goals On Track</div>
              <span class="lt-tag is-soft">Q3</span>
            </div>
            <div class="lt-dial-wrap" style="margin:auto">
              ${buildRadialTicks(32, 30, true)}
              <div class="lt-dial-center">
                <div class="lt-num lt-num-lg"><span data-hero-pct>94</span><span class="lt-unit">%</span></div>
                <div class="lt-kicker">On Plan</div>
              </div>
            </div>
            <div style="font-size:11.5px;color:#7A7A84;text-align:center">11 of 12 goals on track</div>
          </div>
        </div>

        <div class="lt-hero-dock-wrap lt-reveal" style="--d:200ms">
          <div class="lt-dock">
            <span class="lt-dock-seg" data-hero-dock="0">Profit</span>
            <span class="lt-dock-seg is-active" data-hero-dock="1">Decisions</span>
            <span class="lt-dock-seg lt-mob-hide" data-hero-dock="2">Goals</span>
            <span class="lt-dock-sep"></span>
            <span class="lt-dock-ask">${ICO.search}<span>Ask Slate One…</span></span>
          </div>
        </div>
      </div>
    `,

    /* 02. SYSTEM PANORAMA — Guided 3-Stage Convergence */
    'so-system': () => `
      <div class="lt-stage">
        <div class="lt-sys-tray">
          <div class="lt-card lt-sys-card is-side lt-reveal" style="--d:70ms" data-sys-side="0">
            <div class="lt-row-between">
              <div class="lt-heading">Your Business</div>
              <span class="lt-kicker">Live</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:7px">
              <div class="lt-sys-row"><span style="color:#4B4B52">Sales &amp; profit</span><span style="font-weight:600">+$340K</span></div>
              <div class="lt-sys-row"><span style="color:#4B4B52">Costs &amp; staff</span><span style="font-weight:500">Updated</span></div>
              <div class="lt-sys-row"><span style="color:#4B4B52">Open projects</span><span style="font-weight:500">6 active</span></div>
            </div>
          </div>

          <div class="lt-card lt-sys-card is-core lt-reveal" style="--d:130ms" data-sys-core>
            <div class="lt-kicker">One Environment</div>
            <div class="lt-core-ring">
              <svg viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="44" stroke="rgba(16,16,20,0.09)" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="32" stroke="rgba(16,16,20,0.06)" stroke-width="1.5"/>
                <path class="lt-core-sweep" d="M50 6 A44 44 0 0 1 94 50" stroke="#D91B28" stroke-width="2.2" stroke-linecap="round"/>
                <path class="lt-core-sweep" d="M50 94 A44 44 0 0 1 6 50" stroke="#1D1D1F" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <div style="display:flex;flex-direction:column;align-items:center;gap:2px">
                <span style="font-size:13px;font-weight:600;letter-spacing:-0.02em">Slate One</span>
                <span style="font-size:10px;color:#7A7A84">Shared view</span>
              </div>
            </div>
            <div class="lt-sys-cycle">
              <span class="lt-sys-chip is-on" data-sys-chip="0">Findings</span>
              <span class="lt-sys-chip" data-sys-chip="1">Decisions</span>
              <span class="lt-sys-chip" data-sys-chip="2">Results</span>
            </div>
          </div>

          <div class="lt-card lt-sys-card is-side lt-reveal" style="--d:190ms" data-sys-side="1">
            <div class="lt-row-between">
              <div class="lt-heading">Markets Eye</div>
              <span class="lt-kicker">Connected</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:7px">
              <div class="lt-sys-row"><span style="font-weight:500">Market research</span><span class="lt-badge-ico is-ink" style="width:18px;height:18px">${ICO.check}</span></div>
              <div class="lt-sys-row"><span style="font-weight:500">Contract check</span><span style="color:#D91B28;font-size:11.5px;font-weight:500">1 flag</span></div>
              <div class="lt-sys-row"><span style="font-weight:500">Financial models</span><span style="color:#7A7A84;font-size:11.5px">Ready</span></div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 03. EXECUTIVE OVERVIEW — The Signature Light Signal Fold (6 Updates -> 2 Real Decisions) */
    'so-executive': () => `
      <div class="lt-stage is-silk">
        <div class="lt-macwin lt-reveal" style="--d:40ms">
          <div class="lt-macwin-bar">
            <div class="lt-lights"><i></i><i></i><i></i></div>
            <div class="lt-seg" style="--cols:2;--idx:0" data-exec-seg>
              <span class="lt-seg-thumb"></span>
              <span class="is-on" data-exec-tab="0">All updates (6)</span>
              <span data-exec-tab="1">Needs you (2)</span>
            </div>
            <span class="lt-tag is-soft lt-mob-hide">Today</span>
          </div>
          <div class="lt-macwin-body">
            <aside class="lt-sidebar">
              <div class="lt-side-group">Your Business</div>
              <div class="lt-side-item is-active"><span>Today</span></div>
              <div class="lt-side-item"><span>Decisions</span><span style="color:#D91B28;font-weight:600">2</span></div>
              <div class="lt-side-item"><span>Companies</span><span style="opacity:0.55">3</span></div>
              <div class="lt-side-item"><span>Teams</span></div>
              <div class="lt-side-group" style="margin-top:8px">Advisory</div>
              <div class="lt-side-item"><span>Markets Eye</span></div>
            </aside>
            <div class="lt-main" style="justify-content:center">
              <div class="lt-fold-list" data-exec-fold>
                <div class="lt-fold-wrap is-noise"><div>
                  <div class="lt-fold-row"><span style="color:#7A7A84">Weekly shipping report uploaded</span><span class="lt-kicker">Routine</span></div>
                </div></div>
                <div class="lt-fold-wrap is-noise"><div>
                  <div class="lt-fold-row"><span style="color:#7A7A84">Warehouse utility bill paid</span><span class="lt-kicker">Auto-paid</span></div>
                </div></div>
                <div class="lt-fold-wrap"><div>
                  <div class="lt-fold-row is-signal is-red">
                    <div>
                      <div style="font-weight:600;color:#111113">Supplier contract renewal</div>
                      <div class="lt-kicker" style="color:#D91B28;margin-top:2px">Your sign-off needed · Reviewed by Markets Eye</div>
                    </div>
                    <span class="lt-tag is-red">Save $180K</span>
                  </div>
                </div></div>
                <div class="lt-fold-wrap is-noise"><div>
                  <div class="lt-fold-row"><span style="color:#7A7A84">Monthly payroll filed</span><span class="lt-kicker">Done</span></div>
                </div></div>
                <div class="lt-fold-wrap"><div>
                  <div class="lt-fold-row is-signal">
                    <div>
                      <div style="font-weight:600;color:#111113">Q3 price adjustment</div>
                      <div class="lt-kicker" style="margin-top:2px">Ready to send to sales team</div>
                    </div>
                    <span class="lt-tag is-ink">+$340K/yr</span>
                  </div>
                </div></div>
                <div class="lt-fold-wrap is-noise"><div>
                  <div class="lt-fold-row"><span style="color:#7A7A84">Inventory count matched</span><span class="lt-kicker">Done</span></div>
                </div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 04. PERFORMANCE — Live Apple Switch Flips ON & Splits +$340K Into 3 Drivers */
    'so-performance': () => {
      const bars = [
        [52,'g1'],[64,'g1'],[78,'g1'],[92,'g1'],[96,'g1'],[86,'g1'],[74,'g1'],[82,'g1'],[68,'g1'],[62,'g1'],
        [58,'g2'],[72,'g2'],[80,'g2'],[68,'g2'],[60,'g2'],[52,'g2'],[48,'g2'],[44,'g2'],
        [36,'g3'],[42,'g3'],[38,'g3'],[32,'g3'],[28,'g3'],[24,'g3']
      ];
      return `
        <div class="lt-stage">
          <div class="lt-card lt-widget lt-perf-card lt-reveal" data-perf-card>
            <div class="lt-row-between">
              <div>
                <div class="lt-kicker">Q3 Profit</div>
                <div class="lt-num lt-num-lg" style="margin-top:4px"><span data-perf-num>+$340</span><span class="lt-unit">K</span></div>
              </div>
              <div class="lt-switch" data-perf-sw>
                <span>Why</span>
                <span class="lt-switch-track"><span class="lt-switch-knob"></span></span>
              </div>
            </div>
            <div class="lt-eq-bars">
              ${bars.map(([h, g], idx) => `<span class="lt-eq-bar is-${g}" style="--h:${h}%;--d:${70 + idx * 18}ms"></span>`).join('')}
            </div>
            <div class="lt-perf-drivers">
              <div class="lt-perf-driver is-top" style="--dd:60ms">
                <div style="font-size:13px;font-weight:600;color:#D91B28">+$185K</div>
                <div class="lt-kicker">Price lift</div>
              </div>
              <div class="lt-perf-driver" style="--dd:150ms">
                <div style="font-size:13px;font-weight:600;color:#111113">+$110K</div>
                <div class="lt-kicker">New accounts</div>
              </div>
              <div class="lt-perf-driver" style="--dd:240ms">
                <div style="font-size:13px;font-weight:600;color:#4B4B52">+$45K</div>
                <div class="lt-kicker">Lower shipping</div>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    /* 05. PORTFOLIO — Fanned Paper Wallet Consolidating Two Companies Under One Roof */
    'so-portfolio': () => `
      <div class="lt-stage">
        <div class="lt-wallet lt-reveal" data-wallet>
          <div class="lt-wallet-back">
            <span style="font-weight:500">Harbor Delivery</span>
            <span style="font-variant-numeric:tabular-nums">$18K/mo rent</span>
          </div>
          <div class="lt-wallet-mid">
            <span style="font-weight:500">Northside Goods</span>
            <span style="font-variant-numeric:tabular-nums">42% empty space</span>
          </div>
          <div class="lt-card lt-card-lg lt-wallet-front">
            <div class="lt-row-between">
              <div>
                <div class="lt-kicker">Across Your Companies</div>
                <div class="lt-heading" style="margin-top:3px">Combine Under One Roof</div>
              </div>
              <span class="lt-tag is-soft">2 Companies</span>
            </div>
            <div class="lt-num lt-num-xl"><span data-wallet-num>Save $216</span><span class="lt-unit">K/yr</span></div>
            <div class="lt-wallet-save">
              <span style="color:#4B4B52">Move Harbor into Northside’s open space</span>
              <span style="color:#D91B28;font-weight:600">Shared asset</span>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 06. MARKET — Porcelain Watch Dial + Guided 3-Point Texas Market Scan */
    'so-market': () => `
      <div class="lt-stage">
        <div class="lt-duo">
          <div class="lt-card lt-dial-card lt-reveal" style="--d:60ms">
            <div class="lt-dial-wrap">
              ${buildRadialTicks(36, 29, true)}
              <div class="lt-dial-center">
                <div class="lt-num lt-num-lg"><span data-mkt-score>82</span></div>
                <div class="lt-kicker">Good Fit</div>
              </div>
            </div>
            <div style="font-size:11.5px;color:#111113;font-weight:500">Ready to Enter</div>
          </div>

          <div class="lt-card lt-reveal" style="--d:130ms;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:8px">
            <div>
              <div class="lt-kicker">New Market</div>
              <div class="lt-heading" style="margin-top:2px">Expanding into Texas</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px">
              <div class="lt-mkt-row" data-mkt-row="0">
                <div class="lt-row-between" style="font-size:12px"><span style="color:#4B4B52">Competitors</span><span style="font-weight:600">3 rivals</span></div>
              </div>
              <div class="lt-mkt-row" data-mkt-row="1">
                <div class="lt-row-between" style="font-size:12px"><span style="color:#4B4B52">Typical margin</span><span style="font-weight:600">28%</span></div>
              </div>
              <div class="lt-mkt-row is-hurdle" data-mkt-row="2">
                <div class="lt-row-between" style="font-size:12px"><span style="color:#D91B28;font-weight:500">Biggest hurdle</span><span style="font-weight:600;color:#D91B28">4 mo to hire</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 07. OPPORTUNITIES — Existing Asset -> Unlocked Annual Plan */
    'so-opportunities': () => {
      const segs = Array.from({ length: 16 }, (_, i) => {
        const cls = i < 11 ? 'is-lit' : (i < 14 ? 'is-red' : '');
        return `<span class="${cls}" style="--d:${80 + i * 26}ms"></span>`;
      }).join('');
      return `
        <div class="lt-stage">
          <div class="lt-cascade">
            <div class="lt-cascade-pill lt-reveal" style="--d:40ms" data-opp-top>
              <span>What you already have</span>
              <span style="color:#111113;font-weight:600">4,120 repeat buyers</span>
            </div>

            <div class="lt-card lt-card-lg lt-cascade-hero lt-reveal" style="--d:110ms" data-opp-hero>
              <div class="lt-row-between">
                <div>
                  <div class="lt-kicker">Unlocked Opportunity</div>
                  <div class="lt-heading" style="margin-top:3px">Launch an Annual Plan</div>
                </div>
                <div class="lt-num lt-num-md" style="color:#D91B28"><span data-opp-val>+$600</span><span class="lt-unit">K/yr</span></div>
              </div>
              <div class="lt-seg-meter">${segs}</div>
              <div class="lt-row-between" style="font-size:11.5px;color:#7A7A84">
                <span>Uses existing buyers · Zero new ad spend</span>
                <span style="color:#111113;font-weight:500">Ready now</span>
              </div>
            </div>

            <div class="lt-cascade-pill lt-reveal" style="--d:180ms">
              <span>Sell direct to teams</span>
              <span style="color:#111113;font-weight:500">+$240K/yr</span>
            </div>
          </div>
        </div>
      `;
    },

    /* 08. DECISION MATH — Live Priority Segmented Control Elevating Rent / Buy Rival / Build */
    'so-decision-math': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-widget-wide lt-reveal">
          <div class="lt-row-between">
            <div>
              <div class="lt-kicker">What Matters Most</div>
              <div class="lt-heading" style="margin-top:3px">Compare 3 Investments</div>
            </div>
            <div class="lt-seg" style="--cols:3;--idx:0" data-dm-seg>
              <span class="lt-seg-thumb"></span>
              <span class="is-on" data-dm-tab="0">Speed</span>
              <span data-dm-tab="1">Scale</span>
              <span data-dm-tab="2">Control</span>
            </div>
          </div>

          <div class="lt-opt-list">
            <div class="lt-opt-row is-win" data-dm-opt="0">
              <div style="display:flex;align-items:center;gap:10px">
                <span class="lt-badge-ico is-red" style="width:20px;height:20px" data-dm-ico="0">${ICO.check}</span>
                <div>
                  <div style="font-size:13px;font-weight:600">Rent Space</div>
                  <div class="lt-kicker">$20K/mo · Ready in 3 weeks</div>
                </div>
              </div>
              <span class="lt-tag is-red" data-dm-tag="0">Fastest</span>
            </div>

            <div class="lt-opt-row" data-dm-opt="1">
              <div style="display:flex;align-items:center;gap:10px">
                <span class="lt-badge-ico is-soft" style="width:20px;height:20px" data-dm-ico="1">${ICO.check}</span>
                <div>
                  <div style="font-size:13px;font-weight:600">Buy a Rival</div>
                  <div class="lt-kicker">$2.0M · Instant clients Day 1</div>
                </div>
              </div>
              <span class="lt-tag is-soft" data-dm-tag="1">Day-1 scale</span>
            </div>

            <div class="lt-opt-row" data-dm-opt="2">
              <div style="display:flex;align-items:center;gap:10px">
                <span class="lt-badge-ico is-soft" style="width:20px;height:20px" data-dm-ico="2">${ICO.check}</span>
                <div>
                  <div style="font-size:13px;font-weight:600">Build New</div>
                  <div class="lt-kicker">$1.2M · Ready in 12 months</div>
                </div>
              </div>
              <span class="lt-tag is-soft" data-dm-tag="2">Full control</span>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 09. SECOND OPINION — Guided Contract Review Scanning All 3 Clauses */
    'so-second-opinion': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal">
          <div class="lt-row-between">
            <div>
              <div class="lt-kicker">Before You Sign</div>
              <div class="lt-heading" style="margin-top:3px">Supplier Agreement</div>
            </div>
            <span class="lt-tag is-red" data-so-status>1 term flagged</span>
          </div>
          <div class="lt-clause-list">
            <div class="lt-clause" data-so-row="0">
              <span style="color:#4B4B52">Unit prices · Fair market rate</span>
              <span class="lt-badge-ico is-soft" style="width:20px;height:20px" data-so-ico="0">${ICO.check}</span>
            </div>
            <div class="lt-clause is-flagged" data-so-row="1">
              <div style="display:flex;align-items:center;gap:10px;min-width:0">
                <span class="lt-badge-ico is-red" style="width:23px;height:23px">${ICO.alert}</span>
                <div style="min-width:0">
                  <div style="font-weight:600;color:#111113">3-year auto-renewal</div>
                  <div style="font-size:11px;color:#D91B28;margin-top:1px">$180K above market · Counter ready</div>
                </div>
              </div>
              <span class="lt-tag is-ink" data-so-save>Save $180K</span>
            </div>
            <div class="lt-clause" data-so-row="2">
              <span style="color:#4B4B52">Delivery timing · Standard</span>
              <span class="lt-badge-ico is-soft" style="width:20px;height:20px" data-so-ico="2">${ICO.check}</span>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 10. ACTION SPACE — Domino Wave Sequence (If You Launch in Q3) */
    'so-action-space': () => {
      const dots = Array.from({ length: 56 }, (_, i) => {
        const col = i % 14;
        const wave = col < 5 ? 1 : (col < 10 ? 2 : 3);
        return `<span class="lt-dot" data-as-dot="${wave}"></span>`;
      }).join('');
      return `
        <div class="lt-stage">
          <div class="lt-card lt-widget lt-reveal">
            <div class="lt-row-baseline">
              <div>
                <div class="lt-kicker">If You Launch in Q3</div>
                <div class="lt-heading" style="margin-top:3px">What Follows Next</div>
              </div>
              <div class="lt-num lt-num-md">3<span class="lt-unit"> steps</span></div>
            </div>
            <div class="lt-dot-grid">${dots}</div>
            <div class="lt-step-pills">
              <div class="lt-step-pill is-red" data-as-step="1">
                <span style="font-size:10px;color:#D91B28;font-weight:600">01 MAY</span>
                <span style="font-weight:500">Hire 2 leads</span>
              </div>
              <div class="lt-step-pill" data-as-step="2">
                <span style="font-size:10px;color:#4B4B52;font-weight:600">02 JUNE</span>
                <span style="font-weight:500">Cash dips $120K</span>
              </div>
              <div class="lt-step-pill" data-as-step="3">
                <span style="font-size:10px;color:#7A7A84;font-weight:600">03 READY</span>
                <span style="font-weight:500">Credit line set</span>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    /* 11. DYNAMIC PLANNING — Live Alert + Smooth Rebalancing */
    'so-dynamic-planning': () => `
      <div class="lt-stage">
        <div class="lt-dyn-stack is-shifted" data-dyn-stack>
          <div class="lt-pill lt-dyn-alert">
            <span class="lt-badge-ico is-red" style="width:20px;height:20px">${ICO.alert}</span>
            <span>Top buyer cut orders <strong style="color:#D91B28">30%</strong></span>
            <span class="lt-tag is-soft" data-dyn-badge>Plan updated</span>
          </div>

          <div class="lt-card lt-widget" style="width:100%">
            <div class="lt-row-between">
              <span class="lt-kicker">Operating Plan</span>
              <span style="font-size:12px;color:#111113;font-weight:600;font-variant-numeric:tabular-nums">Cash protected +$<span data-dyn-cash>240</span>K</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px">
              <div class="lt-gantt-track">
                <div class="lt-gantt-pill" data-dyn-hire style="left:62%;width:34%;background:rgba(217,27,40,0.10);border:1px solid rgba(217,27,40,0.30);color:#B8121E">New hires<span data-dyn-paused style="margin-left:5px;transition:opacity 420ms ease">· Paused</span></div>
              </div>
              <div class="lt-gantt-track">
                <div class="lt-gantt-pill" data-dyn-site style="left:58%;width:38%;background:#E7E7EE;color:#4B4B52">Second site</div>
              </div>
              <div class="lt-gantt-track">
                <div class="lt-gantt-pill" style="left:6%;width:56%;background:#111113;color:#FFFFFF">Core business</div>
              </div>
              <div class="lt-row-between" style="padding:0 6px;font-size:10.5px;color:#7A7A84;font-variant-numeric:tabular-nums">
                <span>Q2</span><span>Q3</span><span>Q4</span><span>Q1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 12. NEW UNDERTAKING — Live Spotlight Typing + 3 Steps Unfolding */
    'so-new-undertaking': () => `
      <div class="lt-stage is-silk">
        <div class="lt-spotlight-wrap">
          <div class="lt-glass lt-spotlight-bar lt-reveal" style="--d:40ms">
            <span class="lt-badge-ico is-red" style="width:28px;height:28px">${ICO.spark}</span>
            <div style="min-width:0;flex:1">
              <div class="lt-kicker">Something You Want to Accomplish</div>
              <div style="font-size:clamp(13px,2.4cqi,16px);font-weight:500;color:#111113;margin-top:2px;min-height:1.3em">
                <span data-nu-typed>“Buy a smaller competitor”</span><span class="lt-caret" data-nu-caret></span>
              </div>
            </div>
          </div>

          <div class="lt-glass lt-spotlight-sheet">
            <div class="lt-spot-tile is-shown" data-nu-tile="0">
              <div class="lt-kicker">Step 01</div>
              <div style="font-size:13px;font-weight:600;color:#111113">Shortlist 6 targets</div>
              <div style="font-size:10.5px;color:#7A7A84">Fit &amp; size</div>
            </div>
            <div class="lt-spot-tile is-shown" data-nu-tile="1">
              <div class="lt-kicker">Step 02</div>
              <div style="font-size:13px;font-weight:600;color:#111113">Model payback</div>
              <div style="font-size:10.5px;color:#D91B28;font-weight:500">Price &amp; cash</div>
            </div>
            <div class="lt-spot-tile is-shown" data-nu-tile="2">
              <div class="lt-kicker">Step 03</div>
              <div style="font-size:13px;font-weight:600;color:#111113">Draft outreach</div>
              <div style="font-size:10.5px;color:#7A7A84">Markets Eye</div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 13. CAPABILITY ATLAS — Guided 2x2 Route Narrowing */
    'so-capability-atlas': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal">
          <div class="lt-row-between">
            <div>
              <div class="lt-kicker">Capability Needed</div>
              <div class="lt-heading" style="margin-top:3px">In-House Delivery</div>
            </div>
            <span class="lt-tag is-soft">4 Routes</span>
          </div>
          <div class="lt-route-grid">
            <div class="lt-route-tile" data-ca-tile="0">
              <div style="font-size:13px;font-weight:500;color:#4B4B52">Build</div>
              <div class="lt-kicker">9 mo · $480K</div>
            </div>
            <div class="lt-route-tile" data-ca-tile="1">
              <div style="font-size:13px;font-weight:500;color:#4B4B52">Buy</div>
              <div class="lt-kicker">5 mo · $1.1M</div>
            </div>
            <div class="lt-route-tile is-picked" data-ca-tile="2">
              <div class="lt-row-between">
                <span style="font-size:13px;font-weight:600;color:#111113">Partner</span>
                <span class="lt-badge-ico is-red" style="width:19px;height:19px">${ICO.check}</span>
              </div>
              <div style="font-size:11px;color:#D91B28;font-weight:500">4 wks · $35K · Best fit</div>
            </div>
            <div class="lt-route-tile" data-ca-tile="3">
              <div style="font-size:13px;font-weight:500;color:#4B4B52">Contract</div>
              <div class="lt-kicker">2 wks · Higher cost</div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 14. CONTEXT — Corner-Cropped Shared Brief With Cascade Team Sync */
    'so-context': () => `
      <div class="lt-stage is-corner">
        <div class="lt-corner-sheet">
          <div class="lt-macwin-bar" style="height:36px">
            <div class="lt-lights"><i></i><i></i><i></i></div>
            <div class="lt-macwin-title">Shared Brief · Price Change Approved</div>
            <span class="lt-tag is-soft">3 Teams</span>
          </div>
          <div style="padding:14px 18px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;flex:1">
            <div class="lt-well" style="padding:10px 13px">
              <div class="lt-kicker" style="color:#D91B28">Why We Decided</div>
              <div style="font-size:12.5px;color:#111113;margin-top:3px;line-height:1.35">Protect margins after shipping costs rose 8%.</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px">
              <div class="lt-ctx-row is-done" data-ctx-row="0">
                <span><strong style="font-weight:600">Sales</strong> <span style="color:#7A7A84;margin-left:6px">New rate card</span></span>
                <span class="lt-badge-ico is-ink" style="width:19px;height:19px" data-ctx-ico="0">${ICO.check}</span>
              </div>
              <div class="lt-ctx-row is-done" data-ctx-row="1">
                <span><strong style="font-weight:600">Finance</strong> <span style="color:#7A7A84;margin-left:6px">+4% margin goal</span></span>
                <span class="lt-badge-ico is-ink" style="width:19px;height:19px" data-ctx-ico="1">${ICO.check}</span>
              </div>
              <div class="lt-ctx-row is-done" data-ctx-row="2">
                <span><strong style="font-weight:600">Operations</strong> <span style="color:#7A7A84;margin-left:6px">Key customer list</span></span>
                <span class="lt-badge-ico is-ink" style="width:19px;height:19px" data-ctx-ico="2">${ICO.check}</span>
              </div>
            </div>
            <div class="lt-row-between" style="font-size:11px;color:#7A7A84">
              <span>Everyone sees the reasoning</span>
              <span style="color:#111113;font-weight:500">All synced</span>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 15. RESULTS — Goal vs Actual Dual Ring Sweep */
    'so-results': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal">
          <div class="lt-rings-layout">
            <div class="lt-rings-box is-filled" data-res-rings>
              <svg viewBox="0 0 140 140" fill="none">
                <circle cx="70" cy="70" r="56" stroke="rgba(16,16,20,0.08)" stroke-width="10"/>
                <circle class="lt-ring-arc" cx="70" cy="70" r="56" stroke="#111113" stroke-width="10" stroke-linecap="round" style="--circ:352;--end:22"/>
                <circle cx="70" cy="70" r="39" stroke="rgba(217,27,40,0.12)" stroke-width="9"/>
                <circle class="lt-ring-arc" cx="70" cy="70" r="39" stroke="#D91B28" stroke-width="9" stroke-linecap="round" style="--circ:245;--end:0;transition-delay:260ms"/>
              </svg>
              <div style="text-align:center">
                <div class="lt-num lt-num-md"><span data-res-pct>113</span><span class="lt-unit">%</span></div>
                <div class="lt-kicker" style="font-size:9.5px">of goal</div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:11px">
              <div>
                <div class="lt-kicker">10% Price Lift · March</div>
                <div class="lt-num lt-num-lg" style="margin-top:4px"><span data-res-val>+$340</span><span class="lt-unit">K</span></div>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;font-size:12px">
                <div class="lt-row-between">
                  <span style="color:#4B4B52">Goal</span>
                  <span style="font-weight:500">+$300K</span>
                </div>
                <div class="lt-row-between">
                  <span style="color:#4B4B52">Actual result</span>
                  <span style="font-weight:600;color:#D91B28">+$40K ahead</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 16. CONTACT CONTEXT — Live Typing Dots -> Markets Eye Reply */
    'so-contact-context': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal" style="gap:11px">
          <div class="lt-row-between" style="padding-bottom:8px;border-bottom:1px solid var(--me-hairline)">
            <div style="display:flex;align-items:center;gap:7px;font-size:11.5px;color:#4B4B52">
              ${ICO.paperclip}
              <span>Attached: <strong style="color:#111113;font-weight:500">Supplier Contract · Sec 4</strong></span>
            </div>
            <span class="lt-tag is-soft">Direct</span>
          </div>

          <div class="lt-bubble-client is-shown" data-msg-client>
            Is this renewal price fair?
          </div>

          <div class="lt-bubble-me is-shown" data-msg-me>
            <div style="font-size:10.5px;font-weight:600;color:#D91B28">Markets Eye</div>
            <div class="lt-blur-swap" data-msg-body>
              <div>$180K above market. Counter-offer attached.</div>
              <div style="display:inline-flex;align-items:center;gap:6px;margin-top:7px;padding:4px 10px;border-radius:999px;background:#F3F3F7;font-size:11px;color:#111113;font-weight:500">
                ${ICO.doc}<span>Counter-Offer.pdf</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 17. MEETINGS — Classic Calendar + Guided Sequential Check-Off */
    'so-meetings': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-widget-wide lt-reveal">
          <div class="lt-cal-grid">
            <div class="lt-cal-icon">
              <div class="lt-cal-head">TUE</div>
              <div class="lt-cal-body">
                <div class="lt-num" style="font-size:38px;line-height:0.95">14</div>
                <div class="lt-kicker" style="margin-top:2px">2:00 PM</div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;justify-content:space-between;gap:8px">
              <div class="lt-cal-item is-checked" data-mtg-row="0">
                <div>
                  <div style="font-size:12.5px;font-weight:500;color:#111113">1 decision to make</div>
                  <div class="lt-kicker">Second location lease</div>
                </div>
                <span class="lt-badge-ico is-soft" style="width:20px;height:20px">${ICO.check}</span>
              </div>
              <div class="lt-cal-item is-checked" data-mtg-row="1">
                <div>
                  <div style="font-size:12.5px;font-weight:500;color:#111113">2 options side by side</div>
                  <div class="lt-kicker">Rent vs. buy compared</div>
                </div>
                <span class="lt-badge-ico is-soft" style="width:20px;height:20px">${ICO.check}</span>
              </div>
              <div class="lt-cal-item is-checked" data-mtg-row="2">
                <div>
                  <div style="font-size:12.5px;font-weight:500;color:#111113">Numbers verified</div>
                  <div class="lt-kicker">Cash &amp; payback loaded</div>
                </div>
                <span class="lt-badge-ico is-soft" style="width:20px;height:20px">${ICO.check}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 18. DEPARTMENTAL WORK — Live Status Resolution (Operations Unblocking) */
    'so-departmental-work': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal" style="gap:9px">
          <div class="lt-row-between" style="margin-bottom:2px">
            <div class="lt-heading">Across Your Teams</div>
            <span class="lt-tag is-soft">4 Teams</span>
          </div>
          <div class="lt-dept-row">
            <div><div style="font-size:12.5px;font-weight:500">Finance</div><div class="lt-kicker">Budget &amp; cash model</div></div>
            <div class="lt-track"><span style="width:100%"></span></div>
            <span class="lt-badge-ico is-ink" style="width:19px;height:19px">${ICO.check}</span>
          </div>
          <div class="lt-dept-row">
            <div><div style="font-size:12.5px;font-weight:500">Sales</div><div class="lt-kicker">New pricing rollout</div></div>
            <div class="lt-track"><span style="width:82%"></span></div>
            <span class="lt-tag is-soft">On track</span>
          </div>
          <div class="lt-dept-row" data-dept-ops>
            <div><div style="font-size:12.5px;font-weight:500">Operations</div><div class="lt-kicker">Site shortlist</div></div>
            <div class="lt-track"><span data-dept-bar style="width:55%;background:#D91B28;transform:scaleX(1)"></span></div>
            <span class="lt-tag is-red lt-blur-swap" data-dept-tag>Needs help</span>
          </div>
          <div class="lt-dept-row">
            <div><div style="font-size:12.5px;font-weight:500">Legal</div><div class="lt-kicker">Supplier counter-offer</div></div>
            <div class="lt-track"><span style="width:94%;background:#4B4B52"></span></div>
            <span class="lt-tag is-soft">Ready</span>
          </div>
        </div>
      </div>
    `,

    /* 19. DECISION CONTINUITY — Guided Memory Sweep (Mar -> Apr -> Oct) */
    'so-decision-continuity': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal">
          <div class="lt-row-between">
            <div>
              <div class="lt-kicker">Saved Decision</div>
              <div class="lt-heading" style="margin-top:3px">Second Location</div>
            </div>
            <span class="lt-tag is-red">Resumed · 6 mo</span>
          </div>
          <div class="lt-mile-track">
            <div class="lt-mile-line"><span data-dc-line style="--prog:1"></span></div>
            <div class="lt-mile-node is-passed" data-dc-node="0">
              <span class="lt-mile-dot"></span>
              <div style="font-size:12px;font-weight:500">Mar 4</div>
              <div class="lt-kicker">Explored</div>
            </div>
            <div class="lt-mile-node is-passed" data-dc-node="1">
              <span class="lt-mile-dot"></span>
              <div style="font-size:12px;font-weight:500">Apr 2</div>
              <div class="lt-kicker">Paused</div>
            </div>
            <div class="lt-mile-node is-now" data-dc-node="2">
              <span class="lt-mile-dot"></span>
              <div style="font-size:12px;font-weight:600;color:#D91B28">Oct 14</div>
              <div class="lt-kicker" style="color:#111113">Picked back up</div>
            </div>
          </div>
          <div class="lt-well lt-blur-swap" data-dc-note style="padding:10px 13px;font-size:12px;color:#4B4B52">
            March notes, numbers &amp; options intact — zero rework.
          </div>
        </div>
      </div>
    `,

    /* 20. DEPTH 01 — Demand Surge Crossing Ceiling Wave */
    'so-depth-1': () => {
      const heights = [28,31,34,36,39,42,45,48,50,52,55,58,61,64,67,70,73,76,79,82,85,87,90,92,94,96,97,98];
      return buildDepthShell(0, `
        <div class="lt-row-between">
          <div>
            <div class="lt-kicker">01 · Overview</div>
            <div class="lt-heading" style="font-size:clamp(16px,2.4cqi,23px);margin-top:2px">Need +35% More Capacity</div>
          </div>
          <span class="lt-tag is-red">Decide by Aug</span>
        </div>
        <div class="lt-depth-kpis">
          <div class="lt-depth-tile">
            <div class="lt-kicker">Shortfall</div>
            <div class="lt-num lt-num-md" style="color:#D91B28">+35<span class="lt-unit">%</span></div>
          </div>
          <div class="lt-depth-tile">
            <div class="lt-kicker">Budget Range</div>
            <div class="lt-num lt-num-md">$0.6<span class="lt-unit">–8M</span></div>
          </div>
          <div class="lt-depth-tile">
            <div class="lt-kicker">Team Involved</div>
            <div class="lt-num lt-num-md">4<span class="lt-unit"> leads</span></div>
          </div>
        </div>
        <div class="lt-d1-wave">
          <div class="lt-row-between">
            <span class="lt-kicker">Orders vs Current Limit</span>
            <span style="font-size:11px;color:#D91B28;font-weight:600">Crosses limit in Q3</span>
          </div>
          <div class="lt-d1-bars">
            <div class="lt-d1-ceil"></div>
            ${heights.map((h, i) => `<span class="lt-d1-bar ${h > 56 ? 'is-over' : ''}" style="--h:${h}%;--d:${60 + i * 24}ms"></span>`).join('')}
          </div>
        </div>
      `);
    },

    /* 21. DEPTH 02 — 3 Routes Racing Against August Target Cutoff */
    'so-depth-2': () => buildDepthShell(1, `
      <div class="lt-row-between">
        <div>
          <div class="lt-kicker">02 · Alternatives</div>
          <div class="lt-heading" style="font-size:clamp(16px,2.4cqi,23px);margin-top:2px">3 Ways to Add Capacity</div>
        </div>
        <span class="lt-tag is-red">Partner fits August</span>
      </div>
      <div class="lt-d2-board">
        <div class="lt-d2-cutoff">
          <span style="position:absolute;top:-2px;left:6px;font-size:10px;font-weight:600;color:#D91B28;white-space:nowrap">Aug target</span>
        </div>
        <div class="lt-d2-row is-fit">
          <div class="lt-row-between" style="font-size:12.5px">
            <span style="display:inline-flex;align-items:center;gap:8px;font-weight:600"><span class="lt-badge-ico is-red" style="width:18px;height:18px">${ICO.check}</span>Contract partner</span>
            <span style="font-weight:600">4 mo · $600K</span>
          </div>
          <div class="lt-d2-bar"><span style="width:38%;background:#111113;--d:120ms"></span></div>
        </div>
        <div class="lt-d2-row">
          <div class="lt-row-between" style="font-size:12.5px">
            <span style="font-weight:500;color:#4B4B52">Hybrid setup</span>
            <span class="lt-kicker">8 mo · $2.4M</span>
          </div>
          <div class="lt-d2-bar"><span style="width:62%;background:#A4A4AE;--d:260ms"></span></div>
        </div>
        <div class="lt-d2-row">
          <div class="lt-row-between" style="font-size:12.5px">
            <span style="font-weight:500;color:#4B4B52">Build internally</span>
            <span class="lt-kicker">14 mo · $8.4M</span>
          </div>
          <div class="lt-d2-bar"><span style="width:92%;background:#C8C8D2;--d:400ms"></span></div>
        </div>
      </div>
    `),

    /* 22. DEPTH 03 — Live Split-Pane Evidence Inspector */
    'so-depth-3': () => buildDepthShell(2, `
      <div class="lt-row-between">
        <div>
          <div class="lt-kicker">03 · Evidence</div>
          <div class="lt-heading" style="font-size:clamp(16px,2.4cqi,23px);margin-top:2px">Proof Behind the Recommendation</div>
        </div>
        <span class="lt-tag is-soft">3 Verified</span>
      </div>
      <div class="lt-depth-split">
        <div style="display:flex;flex-direction:column;justify-content:space-between;gap:8px">
          <div class="lt-d3-item is-selected" data-d3-item="0">
            <div><div style="font-size:13px;font-weight:600">Demand forecast</div><div class="lt-kicker">Top 18 buyers</div></div>
            <span class="lt-badge-ico is-ink" style="width:19px;height:19px">${ICO.check}</span>
          </div>
          <div class="lt-d3-item" data-d3-item="1">
            <div><div style="font-size:13px;font-weight:600">Site capacity check</div><div class="lt-kicker">Current ceiling</div></div>
            <span class="lt-badge-ico is-soft" style="width:19px;height:19px">${ICO.check}</span>
          </div>
          <div class="lt-d3-item" data-d3-item="2">
            <div><div style="font-size:13px;font-weight:600">Partner quote</div><div class="lt-kicker">Fixed 12-mo rate</div></div>
            <span class="lt-badge-ico is-soft" style="width:19px;height:19px">${ICO.check}</span>
          </div>
        </div>
        <div class="lt-well lt-blur-swap" data-d3-preview style="padding:18px;display:flex;flex-direction:column;justify-content:space-between;background:#FAFAFC">
          <div class="lt-row-between">
            <span class="lt-kicker">Demand Forecast</span>
            <span class="lt-tag is-red">+35% Confirmed</span>
          </div>
          <div class="lt-num lt-num-xl" style="margin:6px 0">+35<span class="lt-unit">% orders</span></div>
          <div style="font-size:12.5px;color:#4B4B52;line-height:1.4">Top 18 customers confirmed Q3–Q4 volume well above current capacity.</div>
        </div>
      </div>
    `),

    /* 23. DEPTH 04 — Sequential Execution Handoff Chain */
    'so-depth-4': () => buildDepthShell(3, `
      <div class="lt-row-between">
        <div>
          <div class="lt-kicker">04 · Action</div>
          <div class="lt-heading" style="font-size:clamp(16px,2.4cqi,23px);margin-top:2px">Who Does What, and When</div>
        </div>
        <span class="lt-tag is-ink">Budget $600K</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;flex:1;justify-content:center">
        <div class="lt-d4-row is-done" data-d4-row="0">
          <div><div style="font-size:12.5px;font-weight:600">01 · Operations</div><div class="lt-kicker">Sign partner · May</div></div>
          <div class="lt-track"><span style="width:100%;transform:scaleX(0);transform-origin:left"></span></div>
          <span class="lt-tag is-ink">May</span>
        </div>
        <div class="lt-d4-row" data-d4-row="1">
          <div><div style="font-size:12.5px;font-weight:600">02 · Finance</div><div class="lt-kicker">Release $600K · June</div></div>
          <div class="lt-track"><span style="width:100%;transform:scaleX(0);transform-origin:left"></span></div>
          <span class="lt-tag is-soft">June</span>
        </div>
        <div class="lt-d4-row" data-d4-row="2">
          <div><div style="font-size:12.5px;font-weight:600">03 · Legal</div><div class="lt-kicker">Finalize terms · June</div></div>
          <div class="lt-track"><span style="width:100%;transform:scaleX(0);transform-origin:left"></span></div>
          <span class="lt-tag is-soft">June</span>
        </div>
        <div class="lt-d4-row" data-d4-row="3">
          <div><div style="font-size:12.5px;font-weight:600">04 · Launch</div><div class="lt-kicker">+35% output · August</div></div>
          <div class="lt-track"><span style="width:100%;background:#D91B28;transform:scaleX(0);transform-origin:left"></span></div>
          <span class="lt-tag is-red">Aug</span>
        </div>
      </div>
    `),

    /* 24. DEPTH 05 — Readiness Ring + Watch Triggers */
    'so-depth-5': () => buildDepthShell(4, `
      <div class="lt-row-between">
        <div>
          <div class="lt-kicker">05 · What Follows</div>
          <div class="lt-heading" style="font-size:clamp(16px,2.4cqi,23px);margin-top:2px">What Opens Up Next</div>
        </div>
        <span class="lt-tag is-soft">Always tracked</span>
      </div>
      <div class="lt-depth-split" style="grid-template-columns:minmax(0,1.05fr) minmax(0,1fr)">
        <div class="lt-well" style="padding:18px;display:flex;align-items:center;gap:16px;background:#F7F7FA">
          <div class="lt-rings-box is-filled" style="width:104px;height:104px;flex-shrink:0">
            <svg viewBox="0 0 140 140" fill="none">
              <circle cx="70" cy="70" r="54" stroke="rgba(16,16,20,0.08)" stroke-width="11"/>
              <circle class="lt-ring-arc" cx="70" cy="70" r="54" stroke="#D91B28" stroke-width="11" stroke-linecap="round" style="--circ:339;--end:71"/>
            </svg>
            <div style="text-align:center"><div class="lt-num lt-num-md">79<span class="lt-unit">%</span></div><div class="lt-kicker" style="font-size:9px">ready</div></div>
          </div>
          <div>
            <div class="lt-kicker">Opens Next</div>
            <div style="font-size:15px;font-weight:600;margin-top:4px">West Coast Accounts</div>
            <div class="lt-num lt-num-md" style="color:#D91B28;margin-top:6px">+$4.2<span class="lt-unit">M/yr</span></div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="lt-well" style="flex:1;padding:14px 16px;background:rgba(217,27,40,0.065);border-color:rgba(217,27,40,0.22);display:flex;flex-direction:column;justify-content:center">
            <div style="font-size:10.5px;font-weight:600;color:#D91B28">Reconsider If</div>
            <div style="font-size:13px;font-weight:500;color:#111113;margin-top:3px">Unit costs rise more than 8%</div>
          </div>
          <div class="lt-well" style="flex:1;padding:14px 16px;display:flex;flex-direction:column;justify-content:center">
            <div style="font-size:10.5px;font-weight:600;color:#4B4B52">Reconsider If</div>
            <div style="font-size:13px;font-weight:500;color:#111113;margin-top:3px">Orders dip below 70%</div>
          </div>
        </div>
      </div>
    `),

    /* 25. PERSPECTIVES — 3-Lens Rotating Spotlight */
    'so-perspectives': () => `
      <div class="lt-stage is-silk">
        <div class="lt-persp-wrap">
          <div class="lt-pill lt-reveal" style="--d:30ms">
            ${ICO.layers}
            <span>Same Decision <strong style="opacity:0.38;margin:0 4px">/</strong> Second Location</span>
          </div>

          <div class="lt-persp-grid">
            <div class="lt-card lt-persp-card is-focus lt-reveal" style="--d:80ms" data-persp-card="0">
              <div class="lt-row-between">
                <div class="lt-heading">Leadership</div>
                <span class="lt-tag is-ink">Approved</span>
              </div>
              <div class="lt-num lt-num-xl">+$1.8<span class="lt-unit">M/yr</span></div>
              <div class="lt-sys-row" style="font-size:12px">
                <span style="color:#4B4B52">Payback</span>
                <span style="color:#111113;font-weight:600">2.1 years</span>
              </div>
            </div>

            <div class="lt-card lt-persp-card lt-reveal" style="--d:140ms" data-persp-card="1">
              <div class="lt-row-between">
                <div class="lt-heading">Your People</div>
                <span class="lt-tag is-soft">3 Next Steps</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px">
                <div class="lt-sys-row"><span style="color:#4B4B52">Sign lease</span><span style="font-weight:600">Done</span></div>
                <div class="lt-sys-row"><span style="color:#4B4B52">Hire 2 leads</span><span style="color:#D91B28;font-weight:500">In progress</span></div>
                <div class="lt-sys-row"><span style="color:#4B4B52">Open doors</span><span style="color:#7A7A84">Aug 1</span></div>
              </div>
            </div>

            <div class="lt-card lt-persp-card lt-reveal" style="--d:200ms" data-persp-card="2">
              <div class="lt-row-between">
                <div class="lt-heading">Markets Eye</div>
                <span class="lt-tag is-red">Active</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px">
                <div class="lt-sys-row"><span style="color:#4B4B52">3 quotes checked</span><span style="font-weight:600">Verified</span></div>
                <div class="lt-sys-row"><span style="color:#4B4B52">Cash model</span><span>Live</span></div>
                <div class="lt-sys-row"><span style="color:#4B4B52">Next check-in</span><span style="font-weight:600">Thu 2pm</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 26. CONTINUITY — Progressive Advancing Engagement Memory Bar */
    'so-continuity': () => {
      const ticks = Array.from({ length: 49 }, (_, i) => {
        const major = i % 16 === 0;
        return `<span class="lt-ruler-tick ${major ? 'is-major' : ''}" data-ct-tick="${i}"></span>`;
      }).join('');
      return `
        <div class="lt-stage is-horizon">
          <div class="lt-cont-wrap">
            <div class="lt-pill lt-reveal" style="--d:30ms">
              ${ICO.clock}
              <span>4 Connected Engagements <strong style="opacity:0.38;margin:0 4px">·</strong> One Memory</span>
            </div>
            <div class="lt-glass lt-cont-bar lt-reveal" style="--d:100ms">
              <div class="lt-cont-chapters">
                <div class="lt-cont-ch" data-ct-ch="0">
                  <div class="lt-kicker">01 · Audit</div>
                  <div style="font-size:13px;font-weight:600">Found Savings</div>
                  <div style="font-size:11px;color:#4B4B52">Saved $240K</div>
                </div>
                <div class="lt-cont-ch" data-ct-ch="1">
                  <div class="lt-kicker">02 · Advisory</div>
                  <div style="font-size:13px;font-weight:600">Raised Margin</div>
                  <div style="font-size:11px;color:#4B4B52">+$340K profit</div>
                </div>
                <div class="lt-cont-ch is-now" data-ct-ch="2">
                  <div class="lt-kicker" style="color:#D91B28">03 · Expansion</div>
                  <div style="font-size:13px;font-weight:600">Second Location</div>
                  <div style="font-size:11px;color:#4B4B52">Built on prior work</div>
                </div>
                <div class="lt-cont-ch" data-ct-ch="3">
                  <div class="lt-kicker">04 · Next Move</div>
                  <div style="font-size:13px;font-weight:600">New Region</div>
                  <div style="font-size:11px;color:#7A7A84">Ready when you are</div>
                </div>
              </div>
              <div class="lt-ruler">${ticks}</div>
            </div>
          </div>
        </div>
      `;
    },

    /* 27. ENGAGEMENTS — Guided Focus Hub */
    'so-engagements': () => {
      const items = [
        ['Audit', 'Done', 'is-soft'],
        ['Private Advisory', 'Active', 'is-red'],
        ['Extended Advisory', 'Ongoing', 'is-soft'],
        ['Executive Session', 'Prepared', 'is-soft'],
        ['Flyout', 'Field notes', 'is-soft'],
        ['Summit', 'Annual plan', 'is-soft']
      ];
      return `
        <div class="lt-stage">
          <div class="lt-card lt-card-lg lt-eng-hub lt-reveal">
            <div class="lt-row-between" style="padding-bottom:8px;border-bottom:1px solid var(--me-hairline)">
              <div>
                <div class="lt-kicker">Markets Eye</div>
                <div class="lt-heading" style="margin-top:2px">All Engagements</div>
              </div>
              <span class="lt-tag is-ink">1 Workspace</span>
            </div>
            ${items.map(([name, status, cls], idx) => `
              <div class="lt-eng-row ${idx === 1 ? 'is-focus' : ''}" data-eng-row>
                <span style="font-size:13.5px;font-weight:500;color:#111113">${name}</span>
                <span class="lt-tag ${cls}">${status}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    },

    /* 28. SLATE TERMINAL — Guided Scenario Fan */
    'so-slate-terminal': () => `
      <div class="lt-stage">
        <div class="lt-card lt-card-lg lt-term-console lt-reveal">
          <div class="lt-row-between">
            <div style="display:flex;align-items:center;gap:9px">
              <span class="lt-badge-ico is-red" style="width:26px;height:26px">${ICO.compass}</span>
              <div>
                <div class="lt-heading">Slate Terminal</div>
                <div class="lt-kicker">Explore Possible Futures</div>
              </div>
            </div>
            <span class="lt-tag is-soft">4 Futures Tested</span>
          </div>

          <div class="lt-term-svg-box">
            <div class="lt-pill lt-term-callout" style="padding:4px 11px;font-size:11px;border-color:rgba(217,27,40,0.28)">
              <span style="color:#D91B28;font-weight:600">Best Path · +$14.8M</span>
            </div>
            <svg viewBox="0 0 460 110" fill="none">
              <defs>
                <linearGradient id="ltTermGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#D91B28" stop-opacity="0.16"/>
                  <stop offset="100%" stop-color="#D91B28" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <path class="lt-draw" style="--len:460;--d:120ms" d="M12 78 C 140 78, 280 94, 444 98" stroke="rgba(16,16,20,0.16)" stroke-width="1.6" stroke-linecap="round"/>
              <path class="lt-draw" style="--len:460;--d:170ms" d="M12 78 C 150 74, 290 66, 444 62" stroke="rgba(16,16,20,0.26)" stroke-width="1.7" stroke-linecap="round"/>
              <path class="lt-draw" style="--len:470;--d:220ms" d="M12 78 C 140 66, 290 46, 444 38" stroke="rgba(16,16,20,0.40)" stroke-width="1.8" stroke-linecap="round"/>
              <path d="M12 78 C 138 58, 278 26, 444 14 L 444 106 L 12 106 Z" fill="url(#ltTermGlow)"/>
              <path class="lt-draw" style="--len:490;--d:280ms" d="M12 78 C 138 58, 278 26, 444 14" stroke="#D91B28" stroke-width="2.6" stroke-linecap="round"/>
              <circle cx="12" cy="78" r="4" fill="#111113"/>
              <circle cx="444" cy="14" r="5" fill="#D91B28" stroke="#FFFFFF" stroke-width="2.2"/>
            </svg>
          </div>

          <div class="lt-term-knobs">
            <div class="lt-term-knob">
              <div class="lt-row-between" style="font-size:11px"><span class="lt-kicker">Budget</span><span style="font-weight:500">$2.4M</span></div>
              <div class="lt-track"><span class="lt-bar-fill" style="width:52%;--d:240ms"></span></div>
            </div>
            <div class="lt-term-knob">
              <div class="lt-row-between" style="font-size:11px"><span class="lt-kicker">Timing</span><span style="font-weight:500">Q2 Start</span></div>
              <div class="lt-track"><span class="lt-bar-fill" style="width:76%;background:#D91B28;--d:320ms"></span></div>
            </div>
            <div class="lt-term-knob">
              <div class="lt-row-between" style="font-size:11px"><span class="lt-kicker">Risk</span><span style="font-weight:500">Low</span></div>
              <div class="lt-track"><span class="lt-bar-fill" style="width:88%;background:#4B4B52;--d:400ms"></span></div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 29. SPACE — Silent Sculptural Pearl-Silk Frontier */
    'so-space': () => `
      <div class="lt-stage is-space-silk">
        <div class="lt-space-pill lt-reveal" style="--d:80ms">
          <div class="lt-space-sheen"></div>
          <span class="lt-space-emblem"></span>
          <span style="font-size:clamp(15px,2.4cqi,18px);font-weight:500;letter-spacing:-0.025em;color:#111113">Space</span>
          <span style="width:1px;height:16px;background:rgba(16,16,20,0.16)"></span>
          <span style="font-size:clamp(12px,1.8cqi,13.5px);color:#4B4B52;letter-spacing:-0.01em">Forthcoming Frontier</span>
        </div>
      </div>
    `
  };

  /* ==========================================================================
     GUIDED CAUSE-AND-EFFECT CHOREOGRAPHY FOR ALL 29 SLOTS
     ========================================================================== */
  function attachChoreography(id, stage) {
    if (reduced) {
      stage.classList.add('is-live', 'is-animated');
      return null;
    }

    switch (id) {
      case 'so-hero': {
        const panels = [0, 1, 2].map(i => stage.querySelector(`[data-hero-panel="${i}"]`));
        const docks = [0, 1, 2].map(i => stage.querySelector(`[data-hero-dock="${i}"]`));
        const prof = stage.querySelector('[data-hero-profit]');
        const pct = stage.querySelector('[data-hero-pct]');
        let step = 0;
        let rolled = false;
        return createLoop(() => {
          if (!rolled) {
            rolled = true;
            animateValue(prof, 240, 340, 0, '+$', '', 920);
            animateValue(pct, 68, 94, 0, '', '', 920);
          }
          const order = [1, 0, 2];
          const active = order[step % 3];
          panels.forEach((p, i) => p?.classList.toggle('is-guided', i === active));
          docks.forEach((d, i) => d?.classList.toggle('is-active', i === active));
          step++;
        }, 3200);
      }

      case 'so-system': {
        const sides = [0, 1].map(i => stage.querySelector(`[data-sys-side="${i}"]`));
        const core = stage.querySelector('[data-sys-core]');
        const chips = [0, 1, 2].map(i => stage.querySelector(`[data-sys-chip="${i}"]`));
        let idx = 0;
        return createLoop(() => {
          chips.forEach((c, i) => c?.classList.toggle('is-on', i === idx));
          sides.forEach(s => s?.classList.toggle('is-lit', idx === 0 || idx === 2));
          core?.classList.toggle('is-lit', idx === 1);
          idx = (idx + 1) % 3;
        }, 2500);
      }

      case 'so-executive': {
        const seg = stage.querySelector('[data-exec-seg]');
        const tabs = [0, 1].map(i => stage.querySelector(`[data-exec-tab="${i}"]`));
        const fold = stage.querySelector('[data-exec-fold]');
        let focused = false;
        return createLoop((ctx) => {
          // Start expanded (all 6 updates), then smoothly fold away routine noise to 2 decisions
          focused = false;
          seg?.style.setProperty('--idx', '0');
          tabs[0]?.classList.add('is-on');
          tabs[1]?.classList.remove('is-on');
          fold?.classList.remove('is-focused');

          ctx.after(1500, () => {
            focused = true;
            seg?.style.setProperty('--idx', '1');
            tabs[0]?.classList.remove('is-on');
            tabs[1]?.classList.add('is-on');
            fold?.classList.add('is-focused');
          });
        }, 5600);
      }

      case 'so-performance': {
        const card = stage.querySelector('[data-perf-card]');
        const sw = stage.querySelector('[data-perf-sw]');
        const num = stage.querySelector('[data-perf-num]');
        let first = true;
        return createLoop((ctx) => {
          if (first) {
            first = false;
            animateValue(num, 180, 340, 0, '+$', '', 860);
          }
          card?.classList.remove('is-split');
          sw?.classList.remove('is-on');
          ctx.after(1300, () => {
            card?.classList.add('is-split');
            sw?.classList.add('is-on');
          });
        }, 5400);
      }

      case 'so-portfolio': {
        const wallet = stage.querySelector('[data-wallet]');
        const num = stage.querySelector('[data-wallet-num]');
        return createLoop((ctx) => {
          wallet?.classList.remove('is-merged');
          ctx.after(1400, () => {
            wallet?.classList.add('is-merged');
            animateValue(num, 96, 216, 0, 'Save $', '', 820);
          });
        }, 5200);
      }

      case 'so-market': {
        const rows = [0, 1, 2].map(i => stage.querySelector(`[data-mkt-row="${i}"]`));
        const score = stage.querySelector('[data-mkt-score]');
        let idx = 0;
        let rolled = false;
        return createLoop(() => {
          if (!rolled) {
            rolled = true;
            animateValue(score, 40, 82, 0, '', '', 900);
          }
          rows.forEach((r, i) => r?.classList.toggle('is-spot', i === idx));
          idx = (idx + 1) % 3;
        }, 2100);
      }

      case 'so-opportunities': {
        const top = stage.querySelector('[data-opp-top]');
        const hero = stage.querySelector('[data-opp-hero]');
        const val = stage.querySelector('[data-opp-val]');
        return createLoop((ctx) => {
          top?.classList.add('is-spot');
          hero?.classList.remove('is-spot');
          ctx.after(1400, () => {
            top?.classList.remove('is-spot');
            hero?.classList.add('is-spot');
            animateValue(val, 220, 600, 0, '+$', '', 820);
          });
        }, 5200);
      }

      case 'so-decision-math': {
        const seg = stage.querySelector('[data-dm-seg]');
        const tabs = [0, 1, 2].map(i => stage.querySelector(`[data-dm-tab="${i}"]`));
        const opts = [0, 1, 2].map(i => stage.querySelector(`[data-dm-opt="${i}"]`));
        const icos = [0, 1, 2].map(i => stage.querySelector(`[data-dm-ico="${i}"]`));
        const tags = [0, 1, 2].map(i => stage.querySelector(`[data-dm-tag="${i}"]`));
        let idx = 0;
        return createLoop(() => {
          seg?.style.setProperty('--idx', String(idx));
          tabs.forEach((t, i) => t?.classList.toggle('is-on', i === idx));
          opts.forEach((o, i) => o?.classList.toggle('is-win', i === idx));
          icos.forEach((ic, i) => {
            ic?.classList.toggle('is-red', i === idx);
            ic?.classList.toggle('is-soft', i !== idx);
          });
          tags.forEach((tg, i) => {
            tg?.classList.toggle('is-red', i === idx);
            tg?.classList.toggle('is-soft', i !== idx);
          });
          idx = (idx + 1) % 3;
        }, 2700);
      }

      case 'so-second-opinion': {
        const rows = [0, 1, 2].map(i => stage.querySelector(`[data-so-row="${i}"]`));
        const ico0 = stage.querySelector('[data-so-ico="0"]');
        const ico2 = stage.querySelector('[data-so-ico="2"]');
        return createLoop((ctx) => {
          rows.forEach(r => r?.classList.remove('is-active-scan', 'is-flagged'));
          ico0?.classList.remove('is-ink'); ico0?.classList.add('is-soft');
          ico2?.classList.remove('is-ink'); ico2?.classList.add('is-soft');

          rows[0]?.classList.add('is-active-scan');
          ctx.after(800, () => {
            rows[0]?.classList.remove('is-active-scan');
            ico0?.classList.remove('is-soft'); ico0?.classList.add('is-ink');
            rows[1]?.classList.add('is-flagged');
          });
          ctx.after(2000, () => {
            rows[2]?.classList.add('is-active-scan');
          });
          ctx.after(2700, () => {
            rows[2]?.classList.remove('is-active-scan');
            ico2?.classList.remove('is-soft'); ico2?.classList.add('is-ink');
          });
        }, 5600);
      }

      case 'so-action-space': {
        const dots = [...stage.querySelectorAll('[data-as-dot]')];
        const steps = [1, 2, 3].map(n => stage.querySelector(`[data-as-step="${n}"]`));
        return createLoop((ctx) => {
          dots.forEach(d => d.classList.remove('is-w1', 'is-w2', 'is-w3'));
          steps.forEach(s => s?.classList.remove('is-lit'));

          const lightWave = (w) => {
            dots.forEach(d => { if (Number(d.dataset.asDot) === w) d.classList.add(`is-w${w}`); });
            steps[w - 1]?.classList.add('is-lit');
          };
          ctx.after(220, () => lightWave(1));
          ctx.after(1150, () => lightWave(2));
          ctx.after(2100, () => lightWave(3));
        }, 5200);
      }

      case 'so-dynamic-planning': {
        const stack = stage.querySelector('[data-dyn-stack]');
        const hire = stage.querySelector('[data-dyn-hire]');
        const paused = stage.querySelector('[data-dyn-paused]');
        const site = stage.querySelector('[data-dyn-site]');
        const cash = stage.querySelector('[data-dyn-cash]');
        return createLoop((ctx) => {
          // State 1: Original Q2/Q3 plan
          stack?.classList.remove('is-shifted');
          if (hire) {
            hire.style.left = '8%'; hire.style.width = '36%';
            hire.style.background = '#E7E7EE'; hire.style.borderColor = 'transparent'; hire.style.color = '#4B4B52';
          }
          if (paused) paused.style.opacity = '0';
          if (site) { site.style.left = '32%'; site.style.width = '38%'; }
          animateValue(cash, 240, 0, 0, '', '', 620);

          // State 2: Alert arrives -> plan rebalances smoothly
          ctx.after(1700, () => {
            stack?.classList.add('is-shifted');
            if (hire) {
              hire.style.left = '58%'; hire.style.width = '38%';
              hire.style.background = 'rgba(217,27,40,0.10)'; hire.style.borderColor = 'rgba(217,27,40,0.30)'; hire.style.color = '#B8121E';
            }
            if (paused) paused.style.opacity = '1';
            if (site) { site.style.left = '58%'; site.style.width = '38%'; }
            animateValue(cash, 0, 240, 0, '', '', 760);
          });
        }, 5600);
      }

      case 'so-new-undertaking': {
        const typedEl = stage.querySelector('[data-nu-typed]');
        const caret = stage.querySelector('[data-nu-caret]');
        const tiles = [0, 1, 2].map(i => stage.querySelector(`[data-nu-tile="${i}"]`));
        const full = '“Buy a smaller competitor”';
        return createLoop((ctx) => {
          tiles.forEach(t => t?.classList.remove('is-shown'));
          caret?.classList.remove('is-done');
          if (typedEl) typedEl.textContent = '';

          for (let i = 1; i <= full.length; i++) {
            ctx.after(i * 42, () => {
              if (typedEl) typedEl.textContent = full.slice(0, i);
            });
          }
          const doneAt = full.length * 42 + 180;
          ctx.after(doneAt, () => caret?.classList.add('is-done'));
          ctx.after(doneAt + 140, () => tiles[0]?.classList.add('is-shown'));
          ctx.after(doneAt + 340, () => tiles[1]?.classList.add('is-shown'));
          ctx.after(doneAt + 540, () => tiles[2]?.classList.add('is-shown'));
        }, 5800);
      }

      case 'so-capability-atlas': {
        const tiles = [0, 1, 2, 3].map(i => stage.querySelector(`[data-ca-tile="${i}"]`));
        return createLoop((ctx) => {
          tiles.forEach(t => t?.classList.remove('is-scan', 'is-picked'));
          ctx.after(150, () => tiles[0]?.classList.add('is-scan'));
          ctx.after(750, () => { tiles[0]?.classList.remove('is-scan'); tiles[1]?.classList.add('is-scan'); });
          ctx.after(1350, () => { tiles[1]?.classList.remove('is-scan'); tiles[3]?.classList.add('is-scan'); });
          ctx.after(1950, () => { tiles[3]?.classList.remove('is-scan'); tiles[2]?.classList.add('is-picked'); });
        }, 5200);
      }

      case 'so-context': {
        const rows = [0, 1, 2].map(i => stage.querySelector(`[data-ctx-row="${i}"]`));
        const icos = [0, 1, 2].map(i => stage.querySelector(`[data-ctx-ico="${i}"]`));
        return createLoop((ctx) => {
          rows.forEach(r => r?.classList.remove('is-done'));
          icos.forEach(ic => { ic?.classList.remove('is-ink'); ic?.classList.add('is-soft'); });

          [0, 1, 2].forEach((i) => {
            ctx.after(450 + i * 680, () => {
              rows[i]?.classList.add('is-done');
              icos[i]?.classList.remove('is-soft');
              icos[i]?.classList.add('is-ink');
            });
          });
        }, 5200);
      }

      case 'so-results': {
        const box = stage.querySelector('[data-res-rings]');
        const pct = stage.querySelector('[data-res-pct]');
        const val = stage.querySelector('[data-res-val]');
        return createLoop((ctx) => {
          box?.classList.remove('is-filled');
          ctx.after(180, () => {
            box?.classList.add('is-filled');
            animateValue(pct, 60, 113, 0, '', '', 980);
            animateValue(val, 180, 340, 0, '+$', '', 980);
          });
        }, 6000);
      }

      case 'so-contact-context': {
        const client = stage.querySelector('[data-msg-client]');
        const me = stage.querySelector('[data-msg-me]');
        const body = stage.querySelector('[data-msg-body]');
        const typingHtml = '<div class="lt-typing"><i></i><i></i><i></i></div>';
        const replyHtml = `<div>$180K above market. Counter-offer attached.</div><div style="display:inline-flex;align-items:center;gap:6px;margin-top:7px;padding:4px 10px;border-radius:999px;background:#F3F3F7;font-size:11px;color:#111113;font-weight:500">${ICO.doc}<span>Counter-Offer.pdf</span></div>`;
        return createLoop((ctx) => {
          client?.classList.remove('is-shown');
          me?.classList.remove('is-shown');
          if (body) body.innerHTML = typingHtml;

          ctx.after(200, () => client?.classList.add('is-shown'));
          ctx.after(950, () => me?.classList.add('is-shown'));
          ctx.after(2150, () => blurSwap(body, replyHtml));
        }, 6200);
      }

      case 'so-meetings': {
        const rows = [0, 1, 2].map(i => stage.querySelector(`[data-mtg-row="${i}"]`));
        return createLoop((ctx) => {
          rows.forEach(r => r?.classList.remove('is-checked'));
          [0, 1, 2].forEach((i) => {
            ctx.after(450 + i * 720, () => rows[i]?.classList.add('is-checked'));
          });
        }, 5200);
      }

      case 'so-departmental-work': {
        const bar = stage.querySelector('[data-dept-bar]');
        const tag = stage.querySelector('[data-dept-tag]');
        return createLoop((ctx) => {
          if (bar) { bar.style.width = '48%'; bar.style.background = '#D91B28'; }
          if (tag) { tag.className = 'lt-tag is-red lt-blur-swap'; blurSwap(tag, 'Needs help'); }
          ctx.after(2100, () => {
            if (bar) { bar.style.width = '78%'; bar.style.background = '#111113'; }
            if (tag) { tag.className = 'lt-tag is-ink lt-blur-swap'; blurSwap(tag, 'In review'); }
          });
        }, 5400);
      }

      case 'so-decision-continuity': {
        const line = stage.querySelector('[data-dc-line]');
        const nodes = [0, 1, 2].map(i => stage.querySelector(`[data-dc-node="${i}"]`));
        return createLoop((ctx) => {
          line?.style.setProperty('--prog', '0');
          nodes.forEach(n => n?.classList.remove('is-passed', 'is-now'));

          ctx.after(220, () => { nodes[0]?.classList.add('is-passed'); line?.style.setProperty('--prog', '0.5'); });
          ctx.after(1100, () => { nodes[1]?.classList.add('is-passed'); line?.style.setProperty('--prog', '1'); });
          ctx.after(1950, () => { nodes[2]?.classList.add('is-now'); });
        }, 5200);
      }

      case 'so-depth-1':
      case 'so-depth-2': {
        return createLoop((ctx) => {
          stage.classList.remove('is-animated');
          ctx.after(120, () => stage.classList.add('is-animated'));
        }, 0); // replays cleanly every time panel becomes visible!
      }

      case 'so-depth-3': {
        const items = [0, 1, 2].map(i => stage.querySelector(`[data-d3-item="${i}"]`));
        const preview = stage.querySelector('[data-d3-preview]');
        const panes = [
          `<div class="lt-row-between"><span class="lt-kicker">Demand Forecast</span><span class="lt-tag is-red">+35% Confirmed</span></div><div class="lt-num lt-num-xl" style="margin:6px 0">+35<span class="lt-unit">% orders</span></div><div style="font-size:12.5px;color:#4B4B52;line-height:1.4">Top 18 customers confirmed Q3–Q4 volume well above current capacity.</div>`,
          `<div class="lt-row-between"><span class="lt-kicker">Site Capacity Check</span><span class="lt-tag is-soft">96% Full</span></div><div class="lt-num lt-num-xl" style="margin:6px 0">96<span class="lt-unit">% ceiling</span></div><div style="font-size:12.5px;color:#4B4B52;line-height:1.4">Existing floor hits maximum safe output next quarter without outside help.</div>`,
          `<div class="lt-row-between"><span class="lt-kicker">Partner Quote</span><span class="lt-tag is-ink">Locked Rate</span></div><div class="lt-num lt-num-xl" style="margin:6px 0">$600<span class="lt-unit">K cap</span></div><div style="font-size:12.5px;color:#4B4B52;line-height:1.4">Vetted partner delivers +35% capacity in 4 months with zero new building.</div>`
        ];
        let idx = 0;
        return createLoop(() => {
          items.forEach((el, i) => {
            el?.classList.toggle('is-selected', i === idx);
            const ico = el?.querySelector('.lt-badge-ico');
            if (ico) {
              ico.classList.toggle('is-ink', i === idx);
              ico.classList.toggle('is-soft', i !== idx);
            }
          });
          blurSwap(preview, panes[idx]);
          idx = (idx + 1) % 3;
        }, 3000);
      }

      case 'so-depth-4': {
        const rows = [0, 1, 2, 3].map(i => stage.querySelector(`[data-d4-row="${i}"]`));
        return createLoop((ctx) => {
          rows.forEach(r => r?.classList.remove('is-done'));
          [0, 1, 2, 3].forEach((i) => {
            ctx.after(300 + i * 650, () => rows[i]?.classList.add('is-done'));
          });
        }, 5600);
      }

      case 'so-depth-5': {
        const box = stage.querySelector('.lt-rings-box');
        return createLoop((ctx) => {
          box?.classList.remove('is-filled');
          ctx.after(140, () => box?.classList.add('is-filled'));
        }, 0);
      }

      case 'so-perspectives': {
        const cards = [0, 1, 2].map(i => stage.querySelector(`[data-persp-card="${i}"]`));
        let idx = 0;
        return createLoop(() => {
          cards.forEach((c, i) => c?.classList.toggle('is-focus', i === idx));
          idx = (idx + 1) % 3;
        }, 2800);
      }

      case 'so-continuity': {
        const chs = [0, 1, 2, 3].map(i => stage.querySelector(`[data-ct-ch="${i}"]`));
        const ticks = [...stage.querySelectorAll('[data-ct-tick]')];
        const stops = [8, 22, 36, 46];
        let idx = 0;
        return createLoop(() => {
          const stop = stops[idx];
          chs.forEach((c, i) => c?.classList.toggle('is-now', i === idx));
          ticks.forEach((t, i) => {
            t.classList.toggle('is-passed', i < stop);
            t.classList.toggle('is-now', i === stop);
          });
          idx = (idx + 1) % 4;
        }, 2400);
      }

      case 'so-engagements': {
        const rows = [...stage.querySelectorAll('[data-eng-row]')];
        let idx = 0;
        return createLoop(() => {
          rows.forEach((r, i) => r.classList.toggle('is-focus', i === idx));
          idx = (idx + 1) % rows.length;
        }, 2200);
      }

      case 'so-slate-terminal': {
        const knobs = [...stage.querySelectorAll('.lt-term-knob')];
        let idx = 0;
        return createLoop(() => {
          knobs.forEach((k, i) => {
            k.style.background = i === idx ? '#FFFFFF' : '#F6F6F9';
            k.style.borderColor = i === idx ? 'rgba(16,16,20,0.16)' : 'rgba(16,16,20,0.055)';
          });
          idx = (idx + 1) % knobs.length;
        }, 2200);
      }

      default:
        return null;
    }
  }

  /* ---------- Mount All 29 Instruments + Viewport & Depth Tab Lifecycle ---------- */
  function init() {
    const slots = document.querySelectorAll('.so-media[data-media-id]');
    if (!slots.length) return;

    const loops = new Map();
    const depthLoops = new Map();
    const stages = [];

    slots.forEach((slot) => {
      const id = slot.getAttribute('data-media-id');
      const builder = BUILDERS[id];
      if (!builder) return;

      slot.innerHTML = builder();
      const stage = slot.firstElementChild;
      if (!stage) return;

      const loop = attachChoreography(id, stage);
      if (id.startsWith('so-depth-')) {
        stage.classList.add('is-live', 'is-animated');
        if (loop) depthLoops.set(slot.closest('.so-depth-panel'), { stage, loop });
      } else if (loop) {
        loops.set(stage, loop);
      }

      stages.push({ id, slot, stage });
    });

    if (reduced || !('IntersectionObserver' in window)) {
      stages.forEach(({ stage }) => stage.classList.add('is-live', 'is-animated'));
      return;
    }

    // Observe normal slots
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const stage = entry.target;
        const loop = loops.get(stage);
        if (entry.isIntersecting) {
          stage.classList.add('is-live', 'is-animated');
          loop?.start();
        } else {
          loop?.stop();
        }
      });
    }, { threshold: 0.16 });

    stages.forEach(({ id, stage }) => {
      if (id.startsWith('so-depth-')) return;
      if (id === 'so-hero') {
        requestAnimationFrame(() => {
          stage.classList.add('is-live', 'is-animated');
          loops.get(stage)?.start();
        });
      }
      io.observe(stage);
    });

    // Observe #depth section visibility + tab panel switches cleanly
    const depthSection = document.getElementById('depth');
    if (depthSection && depthLoops.size) {
      let depthVisible = false;
      const syncDepth = () => {
        depthLoops.forEach(({ loop }, panel) => {
          if (depthVisible && panel && !panel.hidden) {
            loop.start();
          } else {
            loop.stop();
          }
        });
      };

      new IntersectionObserver((entries) => {
        depthVisible = entries[0].isIntersecting;
        syncDepth();
      }, { threshold: 0.16 }).observe(depthSection);

      depthLoops.forEach((_, panel) => {
        if (!panel) return;
        new MutationObserver(syncDepth).observe(panel, { attributes: true, attributeFilter: ['hidden'] });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
