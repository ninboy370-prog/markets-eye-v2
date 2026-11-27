/* ==========================================================================
   Slate One — 29 Plain-English, Dynamic Cause-and-Effect Light-Mode Visuals v2.0
   Popping, smooth-eased, expansive & crystal-clear across every single slot.
   Zero generic AI star icons — pure Markets Eye × Apple architectural craft.
   ========================================================================== */
(() => {
  'use strict';

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Crisp 1.7px Architectural Vector Glyphs (ZERO AI Stars!) ---------- */
  const ICO = {
    check: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg>',
    alert: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.6 14 13H2L8 2.6Z"/><path d="M8 6.4v3"/><circle cx="8" cy="11.3" r="0.65" fill="currentColor" stroke="none"/></svg>',
    arrowUpRight: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"/></svg>',
    search: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="7.2" cy="7.2" r="4.5"/><path d="m10.7 10.7 3 3"/></svg>',
    plus: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 3.2v9.6M3.2 8h9.6"/></svg>',
    layers: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5 13.8 5.6 8 8.7 2.2 5.6 8 2.5Z"/><path d="M2.2 8.4 8 11.5l5.8-3.1"/><path d="M2.2 11.1 8 14.2l5.8-3.1"/></svg>',
    doc: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2.2h5.2l3 3v8.6H4V2.2Z"/><path d="M6.2 8.5h3.6M6.2 11h2.4"/></svg>',
    clock: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="5.6"/><path d="M8 4.8V8l2.2 1.4"/></svg>',
    paperclip: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M11.6 4.8 6.2 10.2a1.7 1.7 0 0 0 2.4 2.4l5.4-5.4a3.2 3.2 0 1 0-4.5-4.5L3.8 8.4a4.7 4.7 0 0 0 6.6 6.6l4-4"/></svg>',
    compass: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="5.8"/><path d="m10.4 5.6-1.4 3.4-3.4 1.4 1.4-3.4 3.4-1.4Z" fill="currentColor" stroke="none"/></svg>'
  };

  /* ---------- Smooth rAF Numeral Roller, Sheen Trigger & Blur-Swap Helper ---------- */
  function formatVal(val, dec, prefix, suffix) {
    const num = dec > 0 ? val.toFixed(dec) : String(Math.round(val));
    return `${prefix}${num}${suffix}`;
  }

  function animateValue(el, from, to, dec, prefix, suffix, duration = 820) {
    if (!el) return;
    if (reduced) {
      el.textContent = formatVal(to, dec, prefix, suffix);
      return;
    }
    const start = performance.now();
    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3.2);
      el.textContent = formatVal(from + (to - from) * eased, dec, prefix, suffix);
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function triggerSheen(el) {
    if (!el || reduced) return;
    el.classList.remove('is-sheening');
    void el.offsetWidth;
    el.classList.add('is-sheening');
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
    }, 220);
  }

  /* ---------- Helper: Watch-Grade Porcelain Radial Tick SVG ---------- */
  function buildRadialTicks(total, litCount, highlightEnd = false) {
    const cx = 70, cy = 70, rOuter = 61, rInner = 49;
    let lines = '';
    for (let i = 0; i < total; i++) {
      const rad = ((-90 + (i * 360) / total) * Math.PI) / 180;
      const x1 = (cx + rInner * Math.cos(rad)).toFixed(2);
      const y1 = (cy + rInner * Math.sin(rad)).toFixed(2);
      const x2 = (cx + rOuter * Math.cos(rad)).toFixed(2);
      const y2 = (cy + rOuter * Math.sin(rad)).toFixed(2);
      const isLit = i < litCount;
      const isTip = highlightEnd && i === litCount - 1;
      lines += `<line class="lt-dial-tick ${isLit ? 'is-lit' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${isTip ? '#D91B28' : '#141417'}" stroke-width="${isTip ? '3.4' : '2.4'}" stroke-linecap="round" style="--d:${40 + i * 20}ms"/>`;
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
        <span style="font-size:11px;color:${idx === activeStep ? '#D91B28' : '#9898A3'};font-weight:${idx === activeStep ? '600' : '400'};font-variant-numeric:tabular-nums">${num}</span>
      </div>
    `).join('');

    return `
      <div class="lt-stage is-silk is-depth-stage" data-depth-step="${activeStep}">
        <div class="lt-macwin">
          <div class="lt-macwin-bar">
            <div class="lt-lights"><i></i><i></i><i></i></div>
            <div class="lt-macwin-title">Slate One <span style="opacity:0.35;margin:0 6px">/</span> More Production Capacity</div>
            <span class="lt-tag is-soft">0${activeStep + 1} / 05</span>
          </div>
          <div class="lt-macwin-body">
            <aside class="lt-sidebar">
              <div class="lt-side-group">Walkthrough</div>
              ${sideItems}
              <div style="margin-top:auto;padding:11px;border-radius:12px;background:#FFFFFF;border:1px solid rgba(16,16,20,0.07)">
                <div class="lt-kicker">Prepared with</div>
                <div style="font-size:12.5px;font-weight:600;margin-top:3px;color:#0E0E11">Markets Eye</div>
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
    /* 01. HERO — Dynamic 3-Panel Pearl-Silk Workspace With Expanding Active Insights */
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
            <span class="lt-pulse-dot"></span>
            <span>Q3 Profit <strong style="font-weight:600;margin-left:3px">+$340K</strong></span>
            <span style="width:1px;height:13px;background:rgba(16,16,20,0.12)"></span>
            <span style="color:#D91B28;font-weight:600">2 decisions ready</span>
          </div>
        </div>

        <div class="lt-hero-grid">
          <div class="lt-card lt-glass lt-hero-card lt-sheen is-left lt-reveal" style="--d:80ms" data-hero-panel="0">
            <div class="lt-row-between">
              <div>
                <div class="lt-kicker">Profit This Quarter</div>
                <div class="lt-num lt-num-lg" style="margin-top:6px"><span data-hero-profit>+$340</span><span class="lt-unit">K</span></div>
              </div>
              <span class="lt-tag is-red">+12%</span>
            </div>
            <div class="lt-hero-spark">
              <svg viewBox="0 0 240 76" fill="none">
                <defs>
                  <linearGradient id="ltHeroFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#D91B28" stop-opacity="0.14"/>
                    <stop offset="100%" stop-color="#D91B28" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path d="M4 62 C 44 58, 62 44, 96 46 C 132 48, 154 24, 188 21 C 208 19, 224 12, 236 8 L 236 74 L 4 74 Z" fill="url(#ltHeroFill)"/>
                <path data-hero-line class="lt-draw" style="--len:285;--d:160ms" d="M4 62 C 44 58, 62 44, 96 46 C 132 48, 154 24, 188 21 C 208 19, 224 12, 236 8" stroke="#0E0E11" stroke-width="2.6" stroke-linecap="round"/>
                <circle cx="236" cy="8" r="5" fill="#D91B28" stroke="#FFFFFF" stroke-width="2.2"/>
              </svg>
            </div>
            <div class="lt-row-between" style="font-size:12px;color:#6C6C76">
              <span>Up from Q2</span>
              <span style="color:#0E0E11;font-weight:600">+$40K ahead</span>
            </div>
          </div>

          <div class="lt-card lt-glass lt-hero-card lt-sheen is-center is-guided lt-reveal" style="--d:40ms" data-hero-panel="1">
            <div class="lt-row-between">
              <div>
                <div class="lt-kicker">Decision Ready</div>
                <div class="lt-heading" style="margin-top:4px;font-size:clamp(17px,2.5cqi,22px)">Second Location</div>
              </div>
              <span class="lt-tag is-red">Due Fri</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:9px">
              <div class="lt-hero-opt" data-hero-opt="0">
                <div class="lt-row-between">
                  <div>
                    <div style="font-weight:500;color:#3F3F46">Buy Building</div>
                    <div style="font-size:11.5px;color:#6C6C76;margin-top:2px">$1.4M upfront · 12 mo</div>
                  </div>
                  <span class="lt-num lt-num-sm" style="color:#6C6C76">4.5<span class="lt-unit"> yr</span></span>
                </div>
              </div>
              <div class="lt-hero-opt is-picked" data-hero-opt="1">
                <div class="lt-row-between">
                  <div style="display:flex;align-items:center;gap:10px">
                    <span class="lt-badge-ico is-red" style="width:22px;height:22px">${ICO.check}</span>
                    <div>
                      <div style="font-weight:600;color:#0E0E11">Rent Space</div>
                      <div style="font-size:11.5px;color:#3F3F46;margin-top:2px">$20K/mo · Ready in 3 wks</div>
                    </div>
                  </div>
                  <span class="lt-num lt-num-sm" style="color:#0E0E11">2.1<span class="lt-unit"> yr</span></span>
                </div>
                <div class="lt-drawer is-open" data-hero-drawer>
                  <div>
                    <div style="padding-top:8px;border-top:1px solid rgba(217,27,40,0.16);display:flex;justify-content:space-between;align-items:center;font-size:11.5px">
                      <span style="color:#D91B28;font-weight:600">Recommended · Keeps $1.16M liquid</span>
                      <span style="color:#0E0E11;font-weight:500">Lowest risk</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="lt-row-between" style="padding-top:2px">
              <span style="font-size:12px;color:#6C6C76">Markets Eye · Numbers verified</span>
              <span class="lt-hero-cta">Review Brief ${ICO.arrowUpRight}</span>
            </div>
          </div>

          <div class="lt-card lt-glass lt-hero-card lt-sheen is-right lt-reveal" style="--d:140ms;align-items:center" data-hero-panel="2">
            <div class="lt-row-between" style="width:100%">
              <div class="lt-kicker">Goals On Track</div>
              <span class="lt-tag is-soft">Q3</span>
            </div>
            <div class="lt-dial-wrap is-swept" data-sweep-dial data-hero-dial style="margin:auto">
              ${buildRadialTicks(32, 30, true)}
              <div class="lt-dial-center">
                <div class="lt-num lt-num-lg"><span data-hero-pct>94</span><span class="lt-unit">%</span></div>
                <div class="lt-kicker">On Plan</div>
              </div>
            </div>
            <div style="font-size:12px;color:#6C6C76;text-align:center"><strong style="color:#0E0E11;font-weight:600">11 of 12</strong> goals on track</div>
          </div>
        </div>

        <div class="lt-hero-dock-wrap lt-reveal" style="--d:190ms">
          <div class="lt-dock">
            <div class="lt-dock-seg-group" data-hero-dock-group style="--idx:1">
              <span class="lt-dock-thumb"></span>
              <span class="lt-dock-seg" data-hero-dock="0">Profit</span>
              <span class="lt-dock-seg is-active" data-hero-dock="1">Decisions</span>
              <span class="lt-dock-seg lt-mob-hide" data-hero-dock="2">Goals</span>
            </div>
            <span class="lt-dock-sep"></span>
            <span class="lt-dock-ask">${ICO.search}<span>Ask Slate One…</span></span>
          </div>
        </div>
      </div>
    `,

    /* 02. SYSTEM PANORAMA — Live Connected Signal-Flow Triptych */
    'so-system': () => `
      <div class="lt-stage">
        <div class="lt-sys-stage">
          <div class="lt-card lt-sys-card lt-sheen is-side lt-reveal" style="--d:60ms" data-sys-side="0">
            <div class="lt-row-between">
              <div class="lt-heading">Your Business</div>
              <span class="lt-tag is-soft">Live data</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px">
              <div class="lt-sys-row" data-sys-lrow="0"><span style="color:#3F3F46">Sales &amp; profit</span><span style="font-weight:600">+$340K</span></div>
              <div class="lt-sys-row" data-sys-lrow="1"><span style="color:#3F3F46">Costs &amp; staff</span><span style="font-weight:500">Updated</span></div>
              <div class="lt-sys-row" data-sys-lrow="2"><span style="color:#3F3F46">Open projects</span><span style="font-weight:600">6 active</span></div>
            </div>
          </div>

          <div class="lt-sys-conduit is-flowing" data-sys-conduit="0">
            <svg viewBox="0 0 52 44" fill="none">
              <path d="M0 22 H52" stroke="rgba(16,16,20,0.14)" stroke-width="2" stroke-dasharray="4 4"/>
              <circle class="lt-flow-packet" r="4.5" cy="22" fill="#D91B28">
                <animate attributeName="cx" values="4;48" dur="1.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1"/>
              </circle>
            </svg>
          </div>

          <div class="lt-card lt-sys-card lt-sheen is-core lt-reveal" style="--d:120ms" data-sys-core>
            <div class="lt-kicker">One Shared Environment</div>
            <div class="lt-core-ring">
              <svg viewBox="0 0 134 134" fill="none">
                <circle cx="67" cy="67" r="61" stroke="rgba(16,16,20,0.09)" stroke-width="1.6"/>
                <circle cx="67" cy="67" r="50" stroke="rgba(16,16,20,0.06)" stroke-width="1.5"/>
                <path class="lt-core-sweep" d="M67 6 A61 61 0 0 1 128 67" stroke="#D91B28" stroke-width="2.6" stroke-linecap="round"/>
                <path class="lt-core-sweep-rev" d="M67 117 A50 50 0 0 1 17 67" stroke="#0E0E11" stroke-width="2.1" stroke-linecap="round"/>
              </svg>
              <div style="display:flex;flex-direction:column;align-items:center;gap:2px">
                <span style="font-size:14px;font-weight:600;letter-spacing:-0.025em">Slate One</span>
                <span class="lt-blur-swap" data-sys-sub style="font-size:10px;color:#D91B28;font-weight:500">Syncing findings</span>
              </div>
            </div>
            <div class="lt-sys-cycle">
              <span class="lt-sys-chip is-on" data-sys-chip="0">Findings</span>
              <span class="lt-sys-chip" data-sys-chip="1">Decisions</span>
              <span class="lt-sys-chip" data-sys-chip="2">Results</span>
            </div>
          </div>

          <div class="lt-sys-conduit is-flowing" data-sys-conduit="1">
            <svg viewBox="0 0 52 44" fill="none">
              <path d="M0 22 H52" stroke="rgba(16,16,20,0.14)" stroke-width="2" stroke-dasharray="4 4"/>
              <circle class="lt-flow-packet" r="4.5" cy="22" fill="#0E0E11">
                <animate attributeName="cx" values="48;4" dur="1.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1"/>
              </circle>
            </svg>
          </div>

          <div class="lt-card lt-sys-card lt-sheen is-side lt-reveal" style="--d:180ms" data-sys-side="1">
            <div class="lt-row-between">
              <div class="lt-heading">Markets Eye</div>
              <span class="lt-tag is-red">Connected</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px">
              <div class="lt-sys-row" data-sys-rrow="0"><span style="font-weight:500">Market research</span><span class="lt-badge-ico is-ink" style="width:19px;height:19px">${ICO.check}</span></div>
              <div class="lt-sys-row" data-sys-rrow="1"><span style="font-weight:500">Contract check</span><span style="color:#D91B28;font-size:12px;font-weight:600">1 flag</span></div>
              <div class="lt-sys-row" data-sys-rrow="2"><span style="font-weight:500">Financial models</span><span style="color:#6C6C76;font-size:12px;font-weight:500">Ready</span></div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 03. EXECUTIVE OVERVIEW — Signature Signal Fold (6 Updates -> 2 Expanded Decisions!) */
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
            <span class="lt-tag is-soft lt-mob-hide" data-exec-pill>6 total</span>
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
                  <div class="lt-fold-row"><div class="lt-row-between"><span style="color:#6C6C76">Weekly shipping report uploaded</span><span class="lt-kicker">Routine</span></div></div>
                </div></div>
                <div class="lt-fold-wrap is-noise"><div>
                  <div class="lt-fold-row"><div class="lt-row-between"><span style="color:#6C6C76">Warehouse utility bill paid</span><span class="lt-kicker">Auto-paid</span></div></div>
                </div></div>
                <div class="lt-fold-wrap"><div>
                  <div class="lt-fold-row is-signal is-red">
                    <div class="lt-row-between">
                      <div>
                        <div style="font-weight:600;color:#0E0E11">Supplier contract renewal</div>
                        <div class="lt-kicker" style="color:#D91B28;margin-top:2px">Sign-off required · Reviewed by Markets Eye</div>
                      </div>
                      <span class="lt-tag is-red">Save $180K</span>
                    </div>
                    <div class="lt-fold-detail"><div>
                      <div style="padding-top:10px;border-top:1px solid rgba(217,27,40,0.16);display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:12px">
                        <span style="color:#3F3F46">Counter-offer caps renewal at 1 yr instead of 3-yr auto-lock.</span>
                        <span class="lt-tag is-ink" style="flex-shrink:0">Approve counter ${ICO.arrowUpRight}</span>
                      </div>
                    </div></div>
                  </div>
                </div></div>
                <div class="lt-fold-wrap is-noise"><div>
                  <div class="lt-fold-row"><div class="lt-row-between"><span style="color:#6C6C76">Monthly payroll filed</span><span class="lt-kicker">Done</span></div></div>
                </div></div>
                <div class="lt-fold-wrap"><div>
                  <div class="lt-fold-row is-signal">
                    <div class="lt-row-between">
                      <div>
                        <div style="font-weight:600;color:#0E0E11">Q3 price adjustment</div>
                        <div class="lt-kicker" style="margin-top:2px">Ready to release to sales leadership</div>
                      </div>
                      <span class="lt-tag is-ink">+$340K/yr</span>
                    </div>
                    <div class="lt-fold-detail"><div>
                      <div style="padding-top:10px;border-top:1px solid rgba(16,16,20,0.09);display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:12px">
                        <span style="color:#3F3F46">Rate cards modeled across top 40 accounts; zero churn risk flagged.</span>
                        <span class="lt-tag is-soft" style="flex-shrink:0">Send to Sales ${ICO.arrowUpRight}</span>
                      </div>
                    </div></div>
                  </div>
                </div></div>
                <div class="lt-fold-wrap is-noise"><div>
                  <div class="lt-fold-row"><div class="lt-row-between"><span style="color:#6C6C76">Inventory count matched</span><span class="lt-kicker">Done</span></div></div>
                </div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 04. PERFORMANCE — Live Apple Switch Flips ON & Splits +$340K Into 3 Ranked Drivers */
    'so-performance': () => {
      const bars = [
        [52,'g1'],[64,'g1'],[78,'g1'],[92,'g1'],[98,'g1'],[88,'g1'],[76,'g1'],[84,'g1'],[70,'g1'],[64,'g1'],
        [58,'g2'],[72,'g2'],[82,'g2'],[68,'g2'],[60,'g2'],[54,'g2'],[48,'g2'],[44,'g2'],
        [36,'g3'],[42,'g3'],[38,'g3'],[32,'g3'],[28,'g3'],[24,'g3']
      ];
      return `
        <div class="lt-stage">
          <div class="lt-card lt-widget lt-perf-card lt-sheen lt-reveal" data-perf-card>
            <div class="lt-row-between">
              <div>
                <div class="lt-kicker">Q3 Profit Growth</div>
                <div class="lt-num lt-num-lg" style="margin-top:4px"><span data-perf-num>+$340</span><span class="lt-unit">K</span></div>
              </div>
              <div class="lt-switch" data-perf-sw>
                <span>Show drivers</span>
                <span class="lt-switch-track"><span class="lt-switch-knob"></span></span>
              </div>
            </div>
            <div class="lt-eq-bars">
              ${bars.map(([h, g], idx) => `<span class="lt-eq-bar is-${g}" style="--h:${h}%;--d:${50 + idx * 16}ms"></span>`).join('')}
            </div>
            <div class="lt-perf-drivers">
              <div class="lt-perf-driver is-top" style="--dd:40ms">
                <div style="font-size:14px;font-weight:600;color:#D91B28">+$185K</div>
                <div class="lt-kicker">Price lift · 54%</div>
                <div class="lt-perf-share"><span style="width:100%;background:#D91B28"></span></div>
              </div>
              <div class="lt-perf-driver" style="--dd:130ms">
                <div style="font-size:14px;font-weight:600;color:#0E0E11">+$110K</div>
                <div class="lt-kicker">New accounts · 32%</div>
                <div class="lt-perf-share"><span style="width:62%;background:#0E0E11"></span></div>
              </div>
              <div class="lt-perf-driver" style="--dd:220ms">
                <div style="font-size:14px;font-weight:600;color:#3F3F46">+$45K</div>
                <div class="lt-kicker">Lower freight · 14%</div>
                <div class="lt-perf-share"><span style="width:32%;background:#8E8E9B"></span></div>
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
            <span style="font-weight:600">Harbor Delivery</span>
            <span style="font-variant-numeric:tabular-nums">$18K/mo separate rent</span>
          </div>
          <div class="lt-wallet-mid">
            <span style="font-weight:600">Northside Goods</span>
            <span style="font-variant-numeric:tabular-nums">42% unused space</span>
          </div>
          <div class="lt-card lt-card-lg lt-wallet-front lt-sheen" data-wallet-front>
            <div class="lt-row-between">
              <div>
                <div class="lt-kicker">Across Your Companies</div>
                <div class="lt-heading" style="margin-top:3px">Combine Under One Roof</div>
              </div>
              <span class="lt-tag is-soft" data-wallet-tag>2 Companies</span>
            </div>
            <div class="lt-num lt-num-xl"><span data-wallet-num>Save $216</span><span class="lt-unit">K/yr</span></div>
            <div class="lt-wallet-save">
              <span style="color:#3F3F46">Move Harbor into Northside’s open space</span>
              <span style="color:#D91B28;font-weight:600">Shared asset</span>
            </div>
            <div class="lt-drawer" data-wallet-drawer><div>
              <div class="lt-row-between" style="font-size:12px;color:#6C6C76;padding-top:4px">
                <span>Zero new lease required</span>
                <span style="color:#0E0E11;font-weight:600">-$18K/mo overhead</span>
              </div>
            </div></div>
          </div>
        </div>
      </div>
    `,

    /* 06. MARKET — Sweeping Porcelain Watch Dial + Expanding Market Factor Cards */
    'so-market': () => `
      <div class="lt-stage">
        <div class="lt-duo">
          <div class="lt-card lt-dial-card lt-reveal" style="--d:60ms">
            <div class="lt-dial-wrap is-swept" data-sweep-dial data-mkt-dial>
              ${buildRadialTicks(36, 30, true)}
              <div class="lt-dial-center">
                <div class="lt-num lt-num-lg"><span data-mkt-score>82</span></div>
                <div class="lt-kicker">Strong Fit</div>
              </div>
            </div>
            <span class="lt-tag is-ink">Ready to Enter</span>
          </div>

          <div class="lt-card lt-reveal" style="--d:120ms;padding:18px;display:flex;flex-direction:column;justify-content:space-between;gap:10px">
            <div>
              <div class="lt-kicker">Target Market</div>
              <div class="lt-heading" style="margin-top:3px">Expanding into Texas</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:7px">
              <div class="lt-mkt-row" data-mkt-row="0">
                <div class="lt-row-between" style="font-size:12.5px"><span style="color:#3F3F46">Competitors</span><span style="font-weight:600">3 rivals</span></div>
                <div class="lt-drawer" data-mkt-drawer="0"><div><div style="font-size:11px;color:#6C6C76;padding-top:3px">Fragmented regional share · Room to lead</div></div></div>
              </div>
              <div class="lt-mkt-row" data-mkt-row="1">
                <div class="lt-row-between" style="font-size:12.5px"><span style="color:#3F3F46">Typical margin</span><span style="font-weight:600">28%</span></div>
                <div class="lt-drawer" data-mkt-drawer="1"><div><div style="font-size:11px;color:#6C6C76;padding-top:3px">+6 pts above current home territory</div></div></div>
              </div>
              <div class="lt-mkt-row is-hurdle" data-mkt-row="2">
                <div class="lt-row-between" style="font-size:12.5px"><span style="color:#D91B28;font-weight:600">Biggest hurdle</span><span style="font-weight:600;color:#D91B28">4 mo to hire</span></div>
                <div class="lt-drawer" data-mkt-drawer="2"><div><div style="font-size:11px;color:#B5111D;padding-top:3px">Start regional recruiting in Q2 to hit launch</div></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 07. OPPORTUNITIES — Animated Energy Conduit + Expanding Revenue Opportunity */
    'so-opportunities': () => {
      const segs = Array.from({ length: 16 }, (_, i) => {
        const cls = i < 11 ? 'is-lit' : (i < 14 ? 'is-red' : '');
        return `<span class="${cls}" style="--d:${60 + i * 24}ms"></span>`;
      }).join('');
      return `
        <div class="lt-stage">
          <div class="lt-cascade" data-opp-cascade>
            <div class="lt-cascade-pill lt-reveal" style="--d:40ms" data-opp-top>
              <span>What you already have</span>
              <span style="color:#0E0E11;font-weight:600">4,120 repeat buyers</span>
            </div>

            <div class="lt-cascade-link"></div>

            <div class="lt-card lt-card-lg lt-cascade-hero lt-sheen lt-reveal" style="--d:110ms" data-opp-hero>
              <div class="lt-row-between">
                <div>
                  <div class="lt-kicker">Unlocked Opportunity</div>
                  <div class="lt-heading" style="margin-top:3px">Launch an Annual Plan</div>
                </div>
                <div class="lt-num lt-num-md" style="color:#D91B28"><span data-opp-val>+$600</span><span class="lt-unit">K/yr</span></div>
              </div>
              <div class="lt-seg-meter">${segs}</div>
              <div class="lt-drawer" data-opp-drawer><div>
                <div class="lt-row-between" style="font-size:12px;color:#6C6C76;padding-top:3px">
                  <span>18% projected uptake · Zero ad spend</span>
                  <span style="color:#0E0E11;font-weight:600">Ready now</span>
                </div>
              </div></div>
            </div>

            <div style="height:10px"></div>

            <div class="lt-cascade-pill lt-reveal" style="--d:180ms">
              <span>Sell direct to enterprise teams</span>
              <span style="color:#0E0E11;font-weight:600">+$240K/yr</span>
            </div>
          </div>
        </div>
      `;
    },

    /* 08. DECISION MATH — Sliding Priority Control Physically Expanding the Winning Route */
    'so-decision-math': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-widget-wide lt-reveal">
          <div class="lt-row-between">
            <div>
              <div class="lt-kicker">Priority Filter</div>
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
              <div class="lt-row-between">
                <div style="display:flex;align-items:center;gap:10px">
                  <span class="lt-badge-ico is-red" style="width:21px;height:21px" data-dm-ico="0">${ICO.check}</span>
                  <div>
                    <div style="font-size:13.5px;font-weight:600">Rent Space</div>
                    <div class="lt-kicker">$20K/mo · Ready in 3 weeks</div>
                  </div>
                </div>
                <span class="lt-tag is-red" data-dm-tag="0">Fastest</span>
              </div>
              <div class="lt-drawer is-open" data-dm-drawer="0"><div>
                <div style="padding-top:8px;border-top:1px solid rgba(217,27,40,0.14);display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:11.5px">
                  <div><div class="lt-kicker">Payback</div><div style="font-weight:600;margin-top:2px">2.1 yrs</div></div>
                  <div><div class="lt-kicker">Capital freed</div><div style="font-weight:600;color:#D91B28;margin-top:2px">+$1.16M</div></div>
                </div>
              </div></div>
            </div>

            <div class="lt-opt-row" data-dm-opt="1">
              <div class="lt-row-between">
                <div style="display:flex;align-items:center;gap:10px">
                  <span class="lt-badge-ico is-soft" style="width:21px;height:21px" data-dm-ico="1">${ICO.check}</span>
                  <div>
                    <div style="font-size:13.5px;font-weight:600">Buy a Rival</div>
                    <div class="lt-kicker">$2.0M · Instant clients Day 1</div>
                  </div>
                </div>
                <span class="lt-tag is-soft" data-dm-tag="1">Day-1 scale</span>
              </div>
              <div class="lt-drawer" data-dm-drawer="1"><div>
                <div style="padding-top:8px;border-top:1px solid rgba(217,27,40,0.14);display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:11.5px">
                  <div><div class="lt-kicker">New accounts</div><div style="font-weight:600;margin-top:2px">+38 active</div></div>
                  <div><div class="lt-kicker">Year-1 lift</div><div style="font-weight:600;color:#D91B28;margin-top:2px">+$2.6M rev</div></div>
                </div>
              </div></div>
            </div>

            <div class="lt-opt-row" data-dm-opt="2">
              <div class="lt-row-between">
                <div style="display:flex;align-items:center;gap:10px">
                  <span class="lt-badge-ico is-soft" style="width:21px;height:21px" data-dm-ico="2">${ICO.check}</span>
                  <div>
                    <div style="font-size:13.5px;font-weight:600">Build New</div>
                    <div class="lt-kicker">$1.2M · Ready in 12 months</div>
                  </div>
                </div>
                <span class="lt-tag is-soft" data-dm-tag="2">Full control</span>
              </div>
              <div class="lt-drawer" data-dm-drawer="2"><div>
                <div style="padding-top:8px;border-top:1px solid rgba(217,27,40,0.14);display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:11.5px">
                  <div><div class="lt-kicker">10-yr asset</div><div style="font-weight:600;margin-top:2px">100% owned</div></div>
                  <div><div class="lt-kicker">Unit margin</div><div style="font-weight:600;color:#D91B28;margin-top:2px">+4.8 pts</div></div>
                </div>
              </div></div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 09. SECOND OPINION — Live Optical Scan Beam + Expanding Redline Counter-Offer */
    'so-second-opinion': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal">
          <div class="lt-row-between">
            <div>
              <div class="lt-kicker">Before You Sign</div>
              <div class="lt-heading" style="margin-top:3px">Supplier Agreement</div>
            </div>
            <span class="lt-tag is-red" data-so-status>Scanning…</span>
          </div>
          <div class="lt-clause-list" data-so-list>
            <div class="lt-scan-beam" data-so-beam></div>

            <div class="lt-clause" data-so-row="0">
              <div class="lt-row-between">
                <span style="color:#3F3F46;font-weight:500">Unit prices · Fair market rate</span>
                <span class="lt-badge-ico is-soft" style="width:21px;height:21px" data-so-ico="0">${ICO.check}</span>
              </div>
            </div>

            <div class="lt-clause" data-so-row="1">
              <div class="lt-row-between">
                <div style="display:flex;align-items:center;gap:10px;min-width:0">
                  <span class="lt-badge-ico is-red" style="width:23px;height:23px">${ICO.alert}</span>
                  <div style="min-width:0">
                    <div style="font-weight:600;color:#0E0E11">3-year auto-renewal clause</div>
                    <div style="font-size:11.5px;color:#D91B28;margin-top:1px">$180K above market benchmark</div>
                  </div>
                </div>
                <span class="lt-tag is-ink" data-so-save>Save $180K</span>
              </div>
              <div class="lt-drawer" data-so-drawer><div>
                <div style="padding-top:8px;border-top:1px solid rgba(217,27,40,0.16);display:flex;justify-content:space-between;align-items:center;font-size:11.5px">
                  <span style="color:#3F3F46">Redline prepared: cap term at 12 mo + 4% price ceiling</span>
                  <span style="color:#D91B28;font-weight:600">Ready</span>
                </div>
              </div></div>
            </div>

            <div class="lt-clause" data-so-row="2">
              <div class="lt-row-between">
                <span style="color:#3F3F46;font-weight:500">Delivery timing · Standard SLA</span>
                <span class="lt-badge-ico is-soft" style="width:21px;height:21px" data-so-ico="2">${ICO.check}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 10. ACTION SPACE — Staggered Diagonal Domino Matrix + Connected Step Cards */
    'so-action-space': () => {
      const dots = Array.from({ length: 56 }, (_, i) => {
        const col = i % 14;
        const row = Math.floor(i / 14);
        const wave = col < 5 ? 1 : (col < 10 ? 2 : 3);
        const localCol = wave === 1 ? col : (wave === 2 ? col - 5 : col - 10);
        const delay = localCol * 36 + row * 24;
        return `<span class="lt-dot" data-as-dot="${wave}" style="--dd:${delay}ms"></span>`;
      }).join('');
      return `
        <div class="lt-stage">
          <div class="lt-card lt-widget lt-reveal">
            <div class="lt-row-baseline">
              <div>
                <div class="lt-kicker">If You Launch in Q3</div>
                <div class="lt-heading" style="margin-top:3px">Downstream Sequence</div>
              </div>
              <div class="lt-num lt-num-md">3<span class="lt-unit"> linked steps</span></div>
            </div>
            <div class="lt-dot-grid">${dots}</div>
            <div class="lt-step-pills">
              <div class="lt-step-pill is-red" data-as-step="1">
                <span style="font-size:10.5px;color:#D91B28;font-weight:600">01 · MAY</span>
                <span style="font-weight:600">Hire 2 leads</span>
              </div>
              <div class="lt-step-pill" data-as-step="2">
                <span style="font-size:10.5px;color:#3F3F46;font-weight:600">02 · JUNE</span>
                <span style="font-weight:600">Cash dips $120K</span>
              </div>
              <div class="lt-step-pill" data-as-step="3">
                <span style="font-size:10.5px;color:#6C6C76;font-weight:600">03 · READY</span>
                <span style="font-weight:600">Credit line set</span>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    /* 11. DYNAMIC PLANNING — Live Shock Event + Smooth Rebalancing Gantt */
    'so-dynamic-planning': () => `
      <div class="lt-stage">
        <div class="lt-dyn-stack is-shifted" data-dyn-stack>
          <div class="lt-pill lt-dyn-alert">
            <span class="lt-pulse-dot"></span>
            <span>Top buyer cut orders <strong style="color:#D91B28">-30%</strong></span>
            <span class="lt-tag is-red" data-dyn-badge>Plan rebalanced</span>
          </div>

          <div class="lt-card lt-widget lt-sheen" data-dyn-card style="width:100%">
            <div class="lt-row-between">
              <span class="lt-kicker">Operating Schedule</span>
              <span style="font-size:12.5px;color:#0E0E11;font-weight:600;font-variant-numeric:tabular-nums">Cash protected <span style="color:#D91B28">+$<span data-dyn-cash>240</span>K</span></span>
            </div>
            <div style="display:flex;flex-direction:column;gap:9px">
              <div class="lt-gantt-track">
                <div class="lt-gantt-pill" data-dyn-hire style="left:60%;width:36%;background:rgba(217,27,40,0.11);border:1px solid rgba(217,27,40,0.34);color:#B5111D">New hires<span data-dyn-paused style="margin-left:5px;transition:opacity 400ms ease">· Paused</span></div>
              </div>
              <div class="lt-gantt-track">
                <div class="lt-gantt-pill" data-dyn-site style="left:58%;width:38%;background:#E6E6EE;color:#3F3F46">Second site</div>
              </div>
              <div class="lt-gantt-track">
                <div class="lt-gantt-pill" style="left:4%;width:58%;background:#0E0E11;color:#FFFFFF">Core business · Protected</div>
              </div>
              <div class="lt-row-between" style="padding:0 6px;font-size:11px;color:#6C6C76;font-variant-numeric:tabular-nums">
                <span>Q2</span><span>Q3</span><span>Q4</span><span>Q1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 12. NEW UNDERTAKING — Clean Architectural Command Bar + Unfolding 3-Step Plan (ZERO AI STAR!) */
    'so-new-undertaking': () => `
      <div class="lt-stage is-silk">
        <div class="lt-spotlight-wrap">
          <div class="lt-glass lt-spotlight-bar lt-sheen lt-reveal" data-nu-bar style="--d:40ms">
            <span class="lt-badge-ico is-ink" style="width:30px;height:30px">${ICO.plus}</span>
            <div style="min-width:0;flex:1">
              <div class="lt-kicker">New Undertaking · Markets Eye</div>
              <div style="font-size:clamp(14px,2.5cqi,17px);font-weight:500;color:#0E0E11;margin-top:2px;min-height:1.35em">
                <span data-nu-typed>“Buy a smaller competitor”</span><span class="lt-caret" data-nu-caret></span>
              </div>
            </div>
            <span class="lt-tag is-soft" data-nu-badge>Scoped</span>
          </div>

          <div class="lt-drawer is-open" data-nu-drawer><div>
            <div class="lt-glass lt-spotlight-sheet">
              <div class="lt-spot-tile is-shown" data-nu-tile="0">
                <div class="lt-kicker">Step 01</div>
                <div style="font-size:13.5px;font-weight:600;color:#0E0E11">Shortlist 6 targets</div>
                <div style="font-size:11px;color:#6C6C76">Fit, overlap &amp; size</div>
                <div class="lt-track" style="margin-top:4px;height:4px"><span style="width:100%"></span></div>
              </div>
              <div class="lt-spot-tile is-shown" data-nu-tile="1">
                <div class="lt-kicker">Step 02</div>
                <div style="font-size:13.5px;font-weight:600;color:#0E0E11">Model payback</div>
                <div style="font-size:11px;color:#D91B28;font-weight:500">Price, cash &amp; risk</div>
                <div class="lt-track" style="margin-top:4px;height:4px"><span style="width:82%;background:#D91B28"></span></div>
              </div>
              <div class="lt-spot-tile is-shown" data-nu-tile="2">
                <div class="lt-kicker">Step 03</div>
                <div style="font-size:13.5px;font-weight:600;color:#0E0E11">Direct outreach</div>
                <div style="font-size:11px;color:#6C6C76">Led by Markets Eye</div>
                <div class="lt-track" style="margin-top:4px;height:4px"><span style="width:65%;background:#4B4B52"></span></div>
              </div>
            </div>
          </div></div>
        </div>
      </div>
    `,

    /* 13. CAPABILITY ATLAS — Guided 2x2 Route Narrowing + Expanding Verdict Strip */
    'so-capability-atlas': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal">
          <div class="lt-row-between">
            <div>
              <div class="lt-kicker">Capability Needed</div>
              <div class="lt-heading" style="margin-top:3px">In-House Delivery Network</div>
            </div>
            <span class="lt-tag is-soft" data-ca-status>Evaluating 4</span>
          </div>
          <div class="lt-route-grid">
            <div class="lt-route-tile" data-ca-tile="0">
              <div class="lt-row-between"><span style="font-size:13.5px;font-weight:600;color:#3F3F46">Build</span><span class="lt-kicker">9 mo</span></div>
              <div class="lt-kicker">$480K upfront</div>
              <div class="lt-track" style="height:4px"><span style="width:36%;background:#A4A4B0"></span></div>
            </div>
            <div class="lt-route-tile" data-ca-tile="1">
              <div class="lt-row-between"><span style="font-size:13.5px;font-weight:600;color:#3F3F46">Acquire</span><span class="lt-kicker">5 mo</span></div>
              <div class="lt-kicker">$1.1M upfront</div>
              <div class="lt-track" style="height:4px"><span style="width:52%;background:#A4A4B0"></span></div>
            </div>
            <div class="lt-route-tile is-picked" data-ca-tile="2">
              <div class="lt-row-between">
                <span style="font-size:13.5px;font-weight:600;color:#0E0E11">Partner</span>
                <span class="lt-badge-ico is-red" style="width:20px;height:20px">${ICO.check}</span>
              </div>
              <div style="font-size:11.5px;color:#D91B28;font-weight:600">4 wks · $35K · Best fit</div>
              <div class="lt-track" style="height:4px"><span style="width:94%;background:#D91B28"></span></div>
            </div>
            <div class="lt-route-tile" data-ca-tile="3">
              <div class="lt-row-between"><span style="font-size:13.5px;font-weight:600;color:#3F3F46">Contract</span><span class="lt-kicker">2 wks</span></div>
              <div class="lt-kicker">Higher unit cost</div>
              <div class="lt-track" style="height:4px"><span style="width:60%;background:#A4A4B0"></span></div>
            </div>
          </div>
          <div class="lt-drawer is-open" data-ca-verdict><div>
            <div class="lt-well" style="padding:9px 13px;display:flex;justify-content:space-between;align-items:center;font-size:12px">
              <span style="color:#3F3F46">Recommended: <strong style="color:#0E0E11">Regional Partner</strong></span>
              <span style="color:#D91B28;font-weight:600">3 vetted options ready</span>
            </div>
          </div></div>
        </div>
      </div>
    `,

    /* 14. CONTEXT — Corner-Cropped Shared Brief With Sequential Team Broadcast */
    'so-context': () => `
      <div class="lt-stage is-corner">
        <div class="lt-corner-sheet">
          <div class="lt-macwin-bar" style="height:38px">
            <div class="lt-lights"><i></i><i></i><i></i></div>
            <div class="lt-macwin-title">Shared Brief · Price Change Approved</div>
            <span class="lt-tag is-ink" data-ctx-count>3 / 3 Synced</span>
          </div>
          <div style="padding:16px 20px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;flex:1">
            <div class="lt-well" data-ctx-banner style="padding:11px 14px;background:rgba(217,27,40,0.065);border-color:rgba(217,27,40,0.22)">
              <div class="lt-kicker" style="color:#D91B28;font-weight:600">Why We Decided</div>
              <div style="font-size:13px;color:#0E0E11;margin-top:3px;line-height:1.36;font-weight:500">Protect gross margin after freight rates rose 8%.</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:7px">
              <div class="lt-ctx-row is-done" data-ctx-row="0">
                <span><strong style="font-weight:600">Sales</strong> <span style="color:#6C6C76;margin-left:6px">Updated rate card &amp; talking points</span></span>
                <span class="lt-badge-ico is-ink" style="width:20px;height:20px" data-ctx-ico="0">${ICO.check}</span>
              </div>
              <div class="lt-ctx-row is-done" data-ctx-row="1">
                <span><strong style="font-weight:600">Finance</strong> <span style="color:#6C6C76;margin-left:6px">+4% margin target loaded</span></span>
                <span class="lt-badge-ico is-ink" style="width:20px;height:20px" data-ctx-ico="1">${ICO.check}</span>
              </div>
              <div class="lt-ctx-row is-done" data-ctx-row="2">
                <span><strong style="font-weight:600">Operations</strong> <span style="color:#6C6C76;margin-left:6px">Priority customer list synced</span></span>
                <span class="lt-badge-ico is-ink" style="width:20px;height:20px" data-ctx-ico="2">${ICO.check}</span>
              </div>
            </div>
            <div class="lt-row-between" style="font-size:11.5px;color:#6C6C76">
              <span>Original reasoning stays attached</span>
              <span style="color:#0E0E11;font-weight:600">Every team aligned</span>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 15. RESULTS — Goal vs Actual Dual Ring Sweep + Variance Pop */
    'so-results': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-sheen lt-reveal" data-res-card>
          <div class="lt-rings-layout">
            <div class="lt-rings-box is-filled" data-res-rings>
              <svg viewBox="0 0 140 140" fill="none">
                <circle cx="70" cy="70" r="56" stroke="rgba(16,16,20,0.08)" stroke-width="11"/>
                <circle class="lt-ring-arc" cx="70" cy="70" r="56" stroke="#0E0E11" stroke-width="11" stroke-linecap="round" style="--circ:352;--end:22"/>
                <circle cx="70" cy="70" r="38" stroke="rgba(217,27,40,0.12)" stroke-width="10"/>
                <circle class="lt-ring-arc" cx="70" cy="70" r="38" stroke="#D91B28" stroke-width="10" stroke-linecap="round" style="--circ:239;--end:0;transition-delay:240ms"/>
              </svg>
              <div style="text-align:center">
                <div class="lt-num lt-num-md"><span data-res-pct>113</span><span class="lt-unit">%</span></div>
                <div class="lt-kicker" style="font-size:10px">of goal</div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px">
              <div>
                <div class="lt-kicker">10% Price Lift · Executed March</div>
                <div class="lt-num lt-num-lg" style="margin-top:4px"><span data-res-val>+$340</span><span class="lt-unit">K</span></div>
              </div>
              <div style="display:flex;flex-direction:column;gap:7px;font-size:12.5px">
                <div class="lt-row-between">
                  <span style="color:#3F3F46">Original goal</span>
                  <span style="font-weight:500">+$300K</span>
                </div>
                <div class="lt-row-between">
                  <span style="color:#3F3F46">Verified actual</span>
                  <span class="lt-tag is-red" data-res-badge>+$40K ahead</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 16. CONTACT CONTEXT — Live Context-Attached Thread + Expanding Analytical Reply */
    'so-contact-context': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal" style="gap:12px">
          <div class="lt-row-between" style="padding-bottom:9px;border-bottom:1px solid var(--me-hairline)">
            <div style="display:flex;align-items:center;gap:7px;font-size:12px;color:#3F3F46">
              ${ICO.paperclip}
              <span>Context: <strong style="color:#0E0E11;font-weight:600">Supplier Contract · Sec 4</strong></span>
            </div>
            <span class="lt-tag is-red">Direct line</span>
          </div>

          <div class="lt-bubble-client is-shown" data-msg-client>
            Is this renewal price fair before we sign Friday?
          </div>

          <div class="lt-bubble-me lt-sheen is-shown" data-msg-me>
            <div class="lt-row-between">
              <span style="font-size:11px;font-weight:600;color:#D91B28">Markets Eye Advisory</span>
              <span style="font-size:10.5px;color:#6C6C76">Just now</span>
            </div>
            <div class="lt-blur-swap" data-msg-body>
              <div>$180K above benchmark. Counter-offer is attached and ready to send.</div>
              <div style="display:inline-flex;align-items:center;gap:7px;margin-top:8px;padding:5px 12px;border-radius:999px;background:#F2F2F8;font-size:11.5px;color:#0E0E11;font-weight:600;border:1px solid rgba(16,16,20,0.08)">
                ${ICO.doc}<span>Counter-Offer.pdf</span><span style="color:#D91B28">Save $180K</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 17. MEETINGS — Calendar + Live Readiness Counter + Sequential Briefing Check-Off */
    'so-meetings': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-widget-wide lt-reveal">
          <div class="lt-cal-grid">
            <div class="lt-cal-icon">
              <div class="lt-cal-head">TUE</div>
              <div class="lt-cal-body">
                <div class="lt-num" style="font-size:42px;line-height:0.95">14</div>
                <div class="lt-kicker" style="margin-top:2px">2:00 PM</div>
                <span class="lt-tag is-red" data-mtg-ready style="margin-top:6px;font-size:10.5px;padding:3px 9px">3 / 3 Ready</span>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;justify-content:space-between;gap:9px">
              <div class="lt-cal-item is-checked" data-mtg-row="0">
                <div>
                  <div style="font-size:13px;font-weight:600;color:#0E0E11">1 decision to make</div>
                  <div class="lt-kicker">Second location lease approval</div>
                </div>
                <span class="lt-badge-ico is-soft" style="width:21px;height:21px">${ICO.check}</span>
              </div>
              <div class="lt-cal-item is-checked" data-mtg-row="1">
                <div>
                  <div style="font-size:13px;font-weight:600;color:#0E0E11">2 options side by side</div>
                  <div class="lt-kicker">Rent vs. buy economics loaded</div>
                </div>
                <span class="lt-badge-ico is-soft" style="width:21px;height:21px">${ICO.check}</span>
              </div>
              <div class="lt-cal-item is-checked" data-mtg-row="2">
                <div>
                  <div style="font-size:13px;font-weight:600;color:#0E0E11">Numbers verified</div>
                  <div class="lt-kicker">Cash, payback &amp; risks briefed</div>
                </div>
                <span class="lt-badge-ico is-soft" style="width:21px;height:21px">${ICO.check}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 18. DEPARTMENTAL WORK — Live Bottleneck Unblocking Drawer & Surge */
    'so-departmental-work': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal" style="gap:9px">
          <div class="lt-row-between" style="margin-bottom:2px">
            <div class="lt-heading">Across Your Teams</div>
            <span class="lt-tag is-soft">4 Departments</span>
          </div>
          <div class="lt-dept-row">
            <div class="lt-dept-row-main">
              <div><div style="font-size:13px;font-weight:600">Finance</div><div class="lt-kicker">Budget &amp; cash model</div></div>
              <div class="lt-track"><span style="width:100%"></span></div>
              <span class="lt-badge-ico is-ink" style="width:20px;height:20px">${ICO.check}</span>
            </div>
          </div>
          <div class="lt-dept-row">
            <div class="lt-dept-row-main">
              <div><div style="font-size:13px;font-weight:600">Sales</div><div class="lt-kicker">New pricing rollout</div></div>
              <div class="lt-track"><span style="width:82%"></span></div>
              <span class="lt-tag is-soft">On track</span>
            </div>
          </div>
          <div class="lt-dept-row" data-dept-ops>
            <div class="lt-dept-row-main">
              <div><div style="font-size:13px;font-weight:600">Operations</div><div class="lt-kicker">Site shortlist</div></div>
              <div class="lt-track"><span data-dept-bar style="width:48%;background:#D91B28"></span></div>
              <span class="lt-tag is-red lt-blur-swap" data-dept-tag>Needs help</span>
            </div>
            <div class="lt-drawer" data-dept-drawer><div>
              <div style="padding-top:7px;font-size:11.5px;color:#3F3F46;display:flex;justify-content:space-between">
                <span>Markets Eye delivered 3 vetted facilities</span>
                <span style="color:#0E0E11;font-weight:600">86% complete</span>
              </div>
            </div></div>
          </div>
          <div class="lt-dept-row">
            <div class="lt-dept-row-main">
              <div><div style="font-size:13px;font-weight:600">Legal</div><div class="lt-kicker">Supplier counter-offer</div></div>
              <div class="lt-track"><span style="width:94%;background:#3F3F46"></span></div>
              <span class="lt-tag is-soft">Ready</span>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 19. DECISION CONTINUITY — Sweeping Memory Beam + Live Milestone Context Swap */
    'so-decision-continuity': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal">
          <div class="lt-row-between">
            <div>
              <div class="lt-kicker">Persistent Memory</div>
              <div class="lt-heading" style="margin-top:3px">Second Location</div>
            </div>
            <span class="lt-tag is-red" data-dc-badge>Resumed · 6 mo</span>
          </div>
          <div class="lt-mile-track">
            <div class="lt-mile-line"><span data-dc-line style="--prog:1"></span></div>
            <div class="lt-mile-node is-passed" data-dc-node="0">
              <span class="lt-mile-dot"></span>
              <div style="font-size:12.5px;font-weight:600">Mar 4</div>
              <div class="lt-kicker">Explored</div>
            </div>
            <div class="lt-mile-node is-passed" data-dc-node="1">
              <span class="lt-mile-dot"></span>
              <div style="font-size:12.5px;font-weight:600">Apr 2</div>
              <div class="lt-kicker">Paused</div>
            </div>
            <div class="lt-mile-node is-now" data-dc-node="2">
              <span class="lt-mile-dot"></span>
              <div style="font-size:12.5px;font-weight:600;color:#D91B28">Oct 14</div>
              <div class="lt-kicker" style="color:#0E0E11">Picked back up</div>
            </div>
          </div>
          <div class="lt-well lt-blur-swap" data-dc-note style="padding:11px 14px;font-size:12.5px;color:#3F3F46;line-height:1.38">
            March notes, numbers &amp; options intact — pick up immediately with zero rework.
          </div>
        </div>
      </div>
    `,

    /* 20. DEPTH 01 — Animated Demand Surge Crossing Ceiling Line */
    'so-depth-1': () => {
      const heights = [26,29,33,36,39,42,45,48,51,54,57,60,63,66,69,72,75,78,81,84,87,89,91,93,95,97,98,100];
      return buildDepthShell(0, `
        <div class="lt-row-between">
          <div>
            <div class="lt-kicker">01 · Overview</div>
            <div class="lt-heading" style="font-size:clamp(17px,2.5cqi,24px);margin-top:2px">Need +35% More Capacity</div>
          </div>
          <span class="lt-tag is-red">Decide by Aug</span>
        </div>
        <div class="lt-depth-kpis">
          <div class="lt-depth-tile">
            <div class="lt-kicker">Projected Shortfall</div>
            <div class="lt-num lt-num-md" style="color:#D91B28"><span data-d1-short>+35</span><span class="lt-unit">%</span></div>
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
            <span class="lt-kicker">Orders vs Current Ceiling</span>
            <span style="font-size:11.5px;color:#D91B28;font-weight:600;display:inline-flex;align-items:center;gap:6px"><span class="lt-pulse-dot" style="width:6px;height:6px"></span>Crosses limit in Q3</span>
          </div>
          <div class="lt-d1-bars">
            <div class="lt-d1-ceil"></div>
            ${heights.map((h, i) => `<span class="lt-d1-bar ${h > 56 ? 'is-over' : ''}" style="--h:${h}%;--d:${50 + i * 24}ms"></span>`).join('')}
          </div>
        </div>
      `);
    },

    /* 21. DEPTH 02 — 3 Routes Racing Against August Target Cutoff */
    'so-depth-2': () => buildDepthShell(1, `
      <div class="lt-row-between">
        <div>
          <div class="lt-kicker">02 · Alternatives</div>
          <div class="lt-heading" style="font-size:clamp(17px,2.5cqi,24px);margin-top:2px">3 Ways to Add Capacity</div>
        </div>
        <span class="lt-tag is-red">Partner fits August</span>
      </div>
      <div class="lt-d2-board">
        <div class="lt-d2-cutoff">
          <span style="position:absolute;top:-2px;left:7px;font-size:10.5px;font-weight:600;color:#D91B28;white-space:nowrap">Aug target</span>
        </div>
        <div class="lt-d2-row is-fit" data-d2-win>
          <div class="lt-row-between" style="font-size:13px">
            <span style="display:inline-flex;align-items:center;gap:8px;font-weight:600"><span class="lt-badge-ico is-red" style="width:19px;height:19px">${ICO.check}</span>Contract partner</span>
            <span style="font-weight:600">4 mo · $600K</span>
          </div>
          <div class="lt-d2-bar"><span style="width:38%;background:#D91B28;--d:100ms"></span></div>
        </div>
        <div class="lt-d2-row">
          <div class="lt-row-between" style="font-size:13px">
            <span style="font-weight:500;color:#3F3F46">Hybrid setup</span>
            <span class="lt-kicker">8 mo · $2.4M</span>
          </div>
          <div class="lt-d2-bar"><span style="width:64%;background:#8E8E9B;--d:260ms"></span></div>
        </div>
        <div class="lt-d2-row">
          <div class="lt-row-between" style="font-size:13px">
            <span style="font-weight:500;color:#3F3F46">Build internally</span>
            <span class="lt-kicker">14 mo · $8.4M</span>
          </div>
          <div class="lt-d2-bar"><span style="width:94%;background:#C4C4D0;--d:420ms"></span></div>
        </div>
      </div>
    `),

    /* 22. DEPTH 03 — Clickable + Auto-Cycling Split-Pane Evidence Inspector */
    'so-depth-3': () => buildDepthShell(2, `
      <div class="lt-row-between">
        <div>
          <div class="lt-kicker">03 · Evidence</div>
          <div class="lt-heading" style="font-size:clamp(17px,2.5cqi,24px);margin-top:2px">Proof Behind the Recommendation</div>
        </div>
        <span class="lt-tag is-soft">3 Verified Sources</span>
      </div>
      <div class="lt-depth-split">
        <div style="display:flex;flex-direction:column;justify-content:space-between;gap:9px">
          <div class="lt-d3-item is-selected" data-d3-item="0">
            <div><div style="font-size:13.5px;font-weight:600">Demand forecast</div><div class="lt-kicker">Top 18 buyers</div></div>
            <span class="lt-badge-ico is-ink" style="width:20px;height:20px">${ICO.check}</span>
          </div>
          <div class="lt-d3-item" data-d3-item="1">
            <div><div style="font-size:13.5px;font-weight:600">Site capacity check</div><div class="lt-kicker">Current ceiling</div></div>
            <span class="lt-badge-ico is-soft" style="width:20px;height:20px">${ICO.check}</span>
          </div>
          <div class="lt-d3-item" data-d3-item="2">
            <div><div style="font-size:13.5px;font-weight:600">Partner quote</div><div class="lt-kicker">Fixed 12-mo rate</div></div>
            <span class="lt-badge-ico is-soft" style="width:20px;height:20px">${ICO.check}</span>
          </div>
        </div>
        <div class="lt-well lt-blur-swap" data-d3-preview style="padding:20px;display:flex;flex-direction:column;justify-content:space-between;background:#FAFAFD">
          <div class="lt-row-between">
            <span class="lt-kicker">Demand Forecast</span>
            <span class="lt-tag is-red">+35% Confirmed</span>
          </div>
          <div class="lt-num lt-num-xl" style="margin:6px 0">+35<span class="lt-unit">% orders</span></div>
          <div class="lt-track" style="height:6px;margin:4px 0"><span style="width:88%;background:#D91B28"></span></div>
          <div style="font-size:13px;color:#3F3F46;line-height:1.42">Top 18 customers confirmed Q3–Q4 volume well above current capacity.</div>
        </div>
      </div>
    `),

    /* 23. DEPTH 04 — Sequential Execution Handoff Chain */
    'so-depth-4': () => buildDepthShell(3, `
      <div class="lt-row-between">
        <div>
          <div class="lt-kicker">04 · Action</div>
          <div class="lt-heading" style="font-size:clamp(17px,2.5cqi,24px);margin-top:2px">Who Does What, and When</div>
        </div>
        <span class="lt-tag is-ink">Budget $600K</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:9px;flex:1;justify-content:center">
        <div class="lt-d4-row is-done" data-d4-row="0">
          <div><div style="font-size:13px;font-weight:600">01 · Operations</div><div class="lt-kicker">Sign vetted partner · May</div></div>
          <div class="lt-track"><span style="width:100%;transform:scaleX(0);transform-origin:left"></span></div>
          <span class="lt-tag is-ink">May</span>
        </div>
        <div class="lt-d4-row" data-d4-row="1">
          <div><div style="font-size:13px;font-weight:600">02 · Finance</div><div class="lt-kicker">Release $600K tranche · June</div></div>
          <div class="lt-track"><span style="width:100%;transform:scaleX(0);transform-origin:left"></span></div>
          <span class="lt-tag is-soft">June</span>
        </div>
        <div class="lt-d4-row" data-d4-row="2">
          <div><div style="font-size:13px;font-weight:600">03 · Legal</div><div class="lt-kicker">Lock fixed rate card · June</div></div>
          <div class="lt-track"><span style="width:100%;transform:scaleX(0);transform-origin:left"></span></div>
          <span class="lt-tag is-soft">June</span>
        </div>
        <div class="lt-d4-row" data-d4-row="3">
          <div><div style="font-size:13px;font-weight:600">04 · Launch</div><div class="lt-kicker">+35% output online · August</div></div>
          <div class="lt-track"><span style="width:100%;background:#D91B28;transform:scaleX(0);transform-origin:left"></span></div>
          <span class="lt-tag is-red">Aug</span>
        </div>
      </div>
    `),

    /* 24. DEPTH 05 — Readiness Ring + Alternating Watch Triggers */
    'so-depth-5': () => buildDepthShell(4, `
      <div class="lt-row-between">
        <div>
          <div class="lt-kicker">05 · What Follows</div>
          <div class="lt-heading" style="font-size:clamp(17px,2.5cqi,24px);margin-top:2px">What Opens Up Next</div>
        </div>
        <span class="lt-tag is-soft">Continuously monitored</span>
      </div>
      <div class="lt-depth-split" style="grid-template-columns:minmax(0,1.06fr) minmax(0,1fr)">
        <div class="lt-well" style="padding:20px;display:flex;align-items:center;gap:18px;background:#F6F6FA">
          <div class="lt-rings-box is-filled" data-d5-ring style="width:116px;height:116px;flex-shrink:0">
            <svg viewBox="0 0 140 140" fill="none">
              <circle cx="70" cy="70" r="54" stroke="rgba(16,16,20,0.08)" stroke-width="11"/>
              <circle class="lt-ring-arc" cx="70" cy="70" r="54" stroke="#D91B28" stroke-width="11" stroke-linecap="round" style="--circ:339;--end:71"/>
            </svg>
            <div style="text-align:center"><div class="lt-num lt-num-md"><span data-d5-pct>79</span><span class="lt-unit">%</span></div><div class="lt-kicker" style="font-size:9.5px">ready</div></div>
          </div>
          <div>
            <div class="lt-kicker">Unlocks Next</div>
            <div style="font-size:16px;font-weight:600;margin-top:4px">West Coast Accounts</div>
            <div class="lt-num lt-num-md" style="color:#D91B28;margin-top:6px">+$4.2<span class="lt-unit">M/yr</span></div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="lt-well lt-d5-watch is-alert" data-d5-watch="0">
            <div style="font-size:11px;font-weight:600;color:#D91B28">Reconsider If</div>
            <div style="font-size:13.5px;font-weight:600;color:#0E0E11;margin-top:3px">Unit costs rise more than 8%</div>
          </div>
          <div class="lt-well lt-d5-watch" data-d5-watch="1">
            <div style="font-size:11px;font-weight:600;color:#3F3F46">Reconsider If</div>
            <div style="font-size:13.5px;font-weight:600;color:#0E0E11;margin-top:3px">Orders dip below 70%</div>
          </div>
        </div>
      </div>
    `),

    /* 25. PERSPECTIVES — Live Role Switcher Pill + Lifting 3-Lens Spotlight */
    'so-perspectives': () => `
      <div class="lt-stage is-silk">
        <div class="lt-persp-wrap">
          <div class="lt-row-between" style="flex-wrap:wrap;justify-content:center;gap:12px">
            <div class="lt-pill lt-reveal" style="--d:30ms">
              ${ICO.layers}
              <span>Same Decision <strong style="opacity:0.36;margin:0 4px">/</strong> Second Location</span>
            </div>
            <div class="lt-seg lt-mob-hide lt-reveal" style="--d:60ms;--cols:3;--idx:0" data-persp-seg>
              <span class="lt-seg-thumb"></span>
              <span class="is-on" data-persp-tab="0">Leadership</span>
              <span data-persp-tab="1">Your People</span>
              <span data-persp-tab="2">Markets Eye</span>
            </div>
          </div>

          <div class="lt-persp-grid">
            <div class="lt-card lt-persp-card lt-sheen is-focus lt-reveal" style="--d:80ms" data-persp-card="0">
              <div class="lt-row-between">
                <div class="lt-heading">Leadership</div>
                <span class="lt-tag is-ink">Approved</span>
              </div>
              <div class="lt-num lt-num-xl">+$1.8<span class="lt-unit">M/yr</span></div>
              <div class="lt-sys-row" style="font-size:12.5px">
                <span style="color:#3F3F46">Payback horizon</span>
                <span style="color:#0E0E11;font-weight:600">2.1 years</span>
              </div>
            </div>

            <div class="lt-card lt-persp-card lt-sheen lt-reveal" style="--d:140ms" data-persp-card="1">
              <div class="lt-row-between">
                <div class="lt-heading">Your People</div>
                <span class="lt-tag is-soft">3 Next Steps</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:7px">
                <div class="lt-sys-row"><span style="color:#3F3F46">Sign lease</span><span style="font-weight:600">Done</span></div>
                <div class="lt-sys-row"><span style="color:#3F3F46">Hire 2 leads</span><span style="color:#D91B28;font-weight:600">In progress</span></div>
                <div class="lt-sys-row"><span style="color:#3F3F46">Open doors</span><span style="color:#6C6C76">Aug 1</span></div>
              </div>
            </div>

            <div class="lt-card lt-persp-card lt-sheen lt-reveal" style="--d:200ms" data-persp-card="2">
              <div class="lt-row-between">
                <div class="lt-heading">Markets Eye</div>
                <span class="lt-tag is-red">Active</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:7px">
                <div class="lt-sys-row"><span style="color:#3F3F46">3 quotes checked</span><span style="font-weight:600">Verified</span></div>
                <div class="lt-sys-row"><span style="color:#3F3F46">Cash model</span><span style="font-weight:600">Live</span></div>
                <div class="lt-sys-row"><span style="color:#3F3F46">Next check-in</span><span style="font-weight:600">Thu 2pm</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 26. CONTINUITY — Gliding Crimson Scrubber Playhead + Cumulative Value Tracker */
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
              <span>4 Connected Engagements <strong style="opacity:0.35;margin:0 4px">·</strong></span>
              <span class="lt-blur-swap" data-ct-cum style="color:#D91B28;font-weight:600">+$2.38M cumulative</span>
            </div>
            <div class="lt-glass lt-cont-bar lt-reveal" style="--d:90ms">
              <div class="lt-cont-chapters">
                <div class="lt-cont-ch" data-ct-ch="0">
                  <div class="lt-kicker">01 · Audit</div>
                  <div style="font-size:13.5px;font-weight:600">Found Savings</div>
                  <div style="font-size:11.5px;color:#3F3F46">Saved $240K/yr</div>
                </div>
                <div class="lt-cont-ch" data-ct-ch="1">
                  <div class="lt-kicker">02 · Advisory</div>
                  <div style="font-size:13.5px;font-weight:600">Raised Margin</div>
                  <div style="font-size:11.5px;color:#3F3F46">+$340K profit</div>
                </div>
                <div class="lt-cont-ch is-now" data-ct-ch="2">
                  <div class="lt-kicker" style="color:#D91B28">03 · Expansion</div>
                  <div style="font-size:13.5px;font-weight:600">Second Location</div>
                  <div style="font-size:11.5px;color:#3F3F46">+$1.8M · Built on prior</div>
                </div>
                <div class="lt-cont-ch" data-ct-ch="3">
                  <div class="lt-kicker">04 · Next Move</div>
                  <div style="font-size:13.5px;font-weight:600">New Region</div>
                  <div style="font-size:11.5px;color:#6C6C76">Ready when you are</div>
                </div>
              </div>
              <div class="lt-ruler">
                <span class="lt-ruler-needle" data-ct-needle style="--needle:62%"></span>
                ${ticks}
              </div>
            </div>
          </div>
        </div>
      `;
    },

    /* 27. ENGAGEMENTS — Expanding Active Row Hub Inside Unified Workspace */
    'so-engagements': () => {
      const items = [
        ['Audit', 'Done', 'is-soft', '14 baseline findings saved & linked across all models'],
        ['Private Advisory', 'Active', 'is-red', 'Supplier counter-offer ready · Save $180K before Friday'],
        ['Extended Advisory', 'Ongoing', 'is-soft', '4 departments synced on Q3 capacity & pricing plan'],
        ['Executive Session', 'Prepared', 'is-soft', 'Tue 2pm briefing deck & options loaded automatically'],
        ['Flyout', 'Field notes', 'is-soft', 'Texas site visits & distributor intel folded into dossier'],
        ['Summit', 'Annual plan', 'is-soft', 'Multi-year capital roadmap connected to live progress']
      ];
      return `
        <div class="lt-stage">
          <div class="lt-card lt-card-lg lt-eng-hub lt-reveal">
            <div class="lt-row-between" style="padding-bottom:9px;border-bottom:1px solid var(--me-hairline)">
              <div>
                <div class="lt-kicker">Markets Eye</div>
                <div class="lt-heading" style="margin-top:2px">All Engagements</div>
              </div>
              <span class="lt-tag is-ink">1 Workspace</span>
            </div>
            ${items.map(([name, status, cls, note], idx) => `
              <div class="lt-eng-row ${idx === 1 ? 'is-focus' : ''}" data-eng-row="${idx}">
                <div class="lt-row-between">
                  <span style="font-size:13.5px;font-weight:600;color:#0E0E11">${name}</span>
                  <span class="lt-tag ${cls}">${status}</span>
                </div>
                <div class="lt-drawer ${idx === 1 ? 'is-open' : ''}" data-eng-drawer="${idx}"><div>
                  <div style="font-size:11.5px;color:#3F3F46;padding-top:4px;line-height:1.35">${note}</div>
                </div></div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    },

    /* 28. SLATE TERMINAL — Continuously Sweeping Scenario Fan + Traveling Crimson Tracer */
    'so-slate-terminal': () => `
      <div class="lt-stage">
        <div class="lt-card lt-card-lg lt-term-console lt-sheen lt-reveal" data-term-card>
          <div class="lt-row-between">
            <div style="display:flex;align-items:center;gap:10px">
              <span class="lt-badge-ico is-red" style="width:28px;height:28px">${ICO.compass}</span>
              <div>
                <div class="lt-heading">Slate Terminal</div>
                <div class="lt-kicker">Explore Possible Futures</div>
              </div>
            </div>
            <span class="lt-tag is-soft">4 Futures Tested</span>
          </div>

          <div class="lt-term-svg-box">
            <div class="lt-pill lt-term-callout" style="padding:5px 12px;font-size:11.5px;border-color:rgba(217,27,40,0.32)">
              <span class="lt-pulse-dot" style="width:6px;height:6px"></span>
              <span class="lt-blur-swap" data-term-callout style="color:#D91B28;font-weight:600">Best Path · +$14.8M</span>
            </div>
            <svg viewBox="0 0 460 116" fill="none">
              <defs>
                <linearGradient id="ltTermGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#D91B28" stop-opacity="0.18"/>
                  <stop offset="100%" stop-color="#D91B28" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <path class="lt-draw" style="--len:460;--d:100ms" d="M12 82 C 140 82, 280 98, 444 102" stroke="rgba(16,16,20,0.16)" stroke-width="1.6" stroke-linecap="round"/>
              <path class="lt-draw" style="--len:460;--d:150ms" d="M12 82 C 150 76, 290 68, 444 64" stroke="rgba(16,16,20,0.26)" stroke-width="1.8" stroke-linecap="round"/>
              <path class="lt-draw" style="--len:470;--d:200ms" d="M12 82 C 140 68, 290 48, 444 38" stroke="rgba(16,16,20,0.40)" stroke-width="1.9" stroke-linecap="round"/>
              <path d="M12 82 C 138 60, 278 26, 444 14 L 444 112 L 12 112 Z" fill="url(#ltTermGlow)"/>
              <path id="ltTermOptimalPath" class="lt-draw" style="--len:490;--d:260ms" d="M12 82 C 138 60, 278 26, 444 14" stroke="#D91B28" stroke-width="2.8" stroke-linecap="round"/>
              <circle cx="12" cy="82" r="4.5" fill="#0E0E11"/>
              <circle cx="444" cy="14" r="5.5" fill="#D91B28" stroke="#FFFFFF" stroke-width="2.2"/>
              <circle r="4" fill="#D91B28" opacity="0.9">
                <animateMotion dur="2.8s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1">
                  <mpath href="#ltTermOptimalPath"/>
                </animateMotion>
              </circle>
            </svg>
          </div>

          <div class="lt-term-knobs">
            <div class="lt-term-knob is-active" data-term-knob="0">
              <div class="lt-row-between" style="font-size:11.5px"><span class="lt-kicker">Budget</span><span data-term-val="0" style="font-weight:600">$2.4M</span></div>
              <div class="lt-track"><span data-term-bar="0" style="width:52%"></span></div>
            </div>
            <div class="lt-term-knob" data-term-knob="1">
              <div class="lt-row-between" style="font-size:11.5px"><span class="lt-kicker">Timing</span><span data-term-val="1" style="font-weight:600">Q2 Start</span></div>
              <div class="lt-track"><span data-term-bar="1" style="width:78%;background:#D91B28"></span></div>
            </div>
            <div class="lt-term-knob" data-term-knob="2">
              <div class="lt-row-between" style="font-size:11.5px"><span class="lt-kicker">Risk</span><span data-term-val="2" style="font-weight:600">Low</span></div>
              <div class="lt-track"><span data-term-bar="2" style="width:88%;background:#3F3F46"></span></div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 29. SPACE — Breathing Concentric Horizon Rings + Sculptural Frosted Monolith */
    'so-space': () => `
      <div class="lt-stage is-space-silk">
        <div class="lt-space-scene">
          <div class="lt-space-ring r1"></div>
          <div class="lt-space-ring r2"></div>
          <div class="lt-space-ring r3"></div>
          <div class="lt-space-pill lt-reveal" style="--d:70ms">
            <div class="lt-space-sheen"></div>
            <span class="lt-space-emblem"></span>
            <span style="font-size:clamp(16px,2.5cqi,19px);font-weight:600;letter-spacing:-0.025em;color:#0E0E11">Space</span>
            <span style="width:1px;height:16px;background:rgba(16,16,20,0.18)"></span>
            <span style="font-size:clamp(12.5px,1.9cqi,14px);color:#3F3F46;letter-spacing:-0.01em">Forthcoming Frontier</span>
          </div>
        </div>
      </div>
    `
  };

  /* ==========================================================================
     DYNAMIC CAUSE-AND-EFFECT CHOREOGRAPHY FOR ALL 29 SLOTS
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
        const dockGroup = stage.querySelector('[data-hero-dock-group]');
        const drawer = stage.querySelector('[data-hero-drawer]');
        const line = stage.querySelector('[data-hero-line]');
        const dial = stage.querySelector('[data-hero-dial]');
        const prof = stage.querySelector('[data-hero-profit]');
        const pct = stage.querySelector('[data-hero-pct]');
        const order = [1, 0, 2];
        let step = 0;

        return createLoop((ctx) => {
          const active = order[step % 3];
          panels.forEach((p, i) => {
            p?.classList.toggle('is-guided', i === active);
            if (i === active) triggerSheen(p);
          });
          docks.forEach((d, i) => d?.classList.toggle('is-active', i === active));
          const isMob = window.innerWidth <= 720;
          dockGroup?.style.setProperty('--idx', String(isMob ? Math.min(1, active) : active));
          drawer?.classList.toggle('is-open', active === 1);

          if (active === 0) {
            animateValue(prof, 240, 340, 0, '+$', '', 880);
            if (line) {
              line.style.transition = 'none';
              line.style.strokeDashoffset = '285';
              void line.getBoundingClientRect();
              line.style.transition = '';
              line.style.strokeDashoffset = '0';
            }
          } else if (active === 2) {
            animateValue(pct, 66, 94, 0, '', '', 880);
            dial?.classList.remove('is-swept');
            ctx.after(70, () => dial?.classList.add('is-swept'));
          }
          step++;
        }, 3100);
      }

      case 'so-system': {
        const sides = [0, 1].map(i => stage.querySelector(`[data-sys-side="${i}"]`));
        const core = stage.querySelector('[data-sys-core]');
        const chips = [0, 1, 2].map(i => stage.querySelector(`[data-sys-chip="${i}"]`));
        const lrows = [0, 1, 2].map(i => stage.querySelector(`[data-sys-lrow="${i}"]`));
        const rrows = [0, 1, 2].map(i => stage.querySelector(`[data-sys-rrow="${i}"]`));
        const sub = stage.querySelector('[data-sys-sub]');
        const subs = ['Syncing findings', 'Weighing options', 'Tracking results'];
        let idx = 0;

        return createLoop(() => {
          chips.forEach((c, i) => c?.classList.toggle('is-on', i === idx));
          lrows.forEach((r, i) => r?.classList.toggle('is-active', i === idx));
          rrows.forEach((r, i) => r?.classList.toggle('is-active', i === idx));
          sides[0]?.classList.toggle('is-lit', idx === 0);
          core?.classList.toggle('is-lit', idx === 1);
          sides[1]?.classList.toggle('is-lit', idx === 2);
          if (idx === 1) triggerSheen(core);
          blurSwap(sub, subs[idx]);
          idx = (idx + 1) % 3;
        }, 2400);
      }

      case 'so-executive': {
        const seg = stage.querySelector('[data-exec-seg]');
        const tabs = [0, 1].map(i => stage.querySelector(`[data-exec-tab="${i}"]`));
        const fold = stage.querySelector('[data-exec-fold]');
        const pill = stage.querySelector('[data-exec-pill]');

        return createLoop((ctx) => {
          seg?.style.setProperty('--idx', '0');
          tabs[0]?.classList.add('is-on');
          tabs[1]?.classList.remove('is-on');
          fold?.classList.remove('is-focused');
          if (pill) { pill.className = 'lt-tag is-soft lt-mob-hide'; pill.textContent = '6 updates'; }

          ctx.after(1450, () => {
            seg?.style.setProperty('--idx', '1');
            tabs[0]?.classList.remove('is-on');
            tabs[1]?.classList.add('is-on');
            fold?.classList.add('is-focused');
            if (pill) { pill.className = 'lt-tag is-red lt-mob-hide'; pill.textContent = '2 need you'; }
          });
        }, 5600);
      }

      case 'so-performance': {
        const card = stage.querySelector('[data-perf-card]');
        const sw = stage.querySelector('[data-perf-sw]');
        const num = stage.querySelector('[data-perf-num]');

        return createLoop((ctx) => {
          card?.classList.remove('is-split');
          sw?.classList.remove('is-on');
          ctx.after(1250, () => {
            card?.classList.add('is-split');
            sw?.classList.add('is-on');
            triggerSheen(card);
            animateValue(num, 185, 340, 0, '+$', '', 800);
          });
        }, 5200);
      }

      case 'so-portfolio': {
        const wallet = stage.querySelector('[data-wallet]');
        const front = stage.querySelector('[data-wallet-front]');
        const tag = stage.querySelector('[data-wallet-tag]');
        const drawer = stage.querySelector('[data-wallet-drawer]');
        const num = stage.querySelector('[data-wallet-num]');

        return createLoop((ctx) => {
          wallet?.classList.remove('is-merged');
          drawer?.classList.remove('is-open');
          if (tag) { tag.className = 'lt-tag is-soft'; tag.textContent = '2 Companies'; }

          ctx.after(1350, () => {
            wallet?.classList.add('is-merged');
            drawer?.classList.add('is-open');
            triggerSheen(front);
            if (tag) { tag.className = 'lt-tag is-red'; tag.textContent = 'Match found'; }
            animateValue(num, 72, 216, 0, 'Save $', '', 860);
          });
        }, 5400);
      }

      case 'so-market': {
        const rows = [0, 1, 2].map(i => stage.querySelector(`[data-mkt-row="${i}"]`));
        const drawers = [0, 1, 2].map(i => stage.querySelector(`[data-mkt-drawer="${i}"]`));
        const dial = stage.querySelector('[data-mkt-dial]');
        const score = stage.querySelector('[data-mkt-score]');
        let idx = 0;

        return createLoop((ctx) => {
          if (idx === 0) {
            dial?.classList.remove('is-swept');
            ctx.after(70, () => dial?.classList.add('is-swept'));
            animateValue(score, 44, 82, 0, '', '', 880);
          }
          rows.forEach((r, i) => r?.classList.toggle('is-spot', i === idx));
          drawers.forEach((d, i) => d?.classList.toggle('is-open', i === idx));
          idx = (idx + 1) % 3;
        }, 2150);
      }

      case 'so-opportunities': {
        const cascade = stage.querySelector('[data-opp-cascade]');
        const top = stage.querySelector('[data-opp-top]');
        const hero = stage.querySelector('[data-opp-hero]');
        const drawer = stage.querySelector('[data-opp-drawer]');
        const val = stage.querySelector('[data-opp-val]');

        return createLoop((ctx) => {
          cascade?.classList.remove('is-unlocked');
          top?.classList.add('is-spot');
          hero?.classList.remove('is-spot');
          drawer?.classList.remove('is-open');

          ctx.after(1350, () => {
            cascade?.classList.add('is-unlocked');
            top?.classList.remove('is-spot');
            hero?.classList.add('is-spot');
            drawer?.classList.add('is-open');
            triggerSheen(hero);
            animateValue(val, 180, 600, 0, '+$', '', 860);
          });
        }, 5200);
      }

      case 'so-decision-math': {
        const seg = stage.querySelector('[data-dm-seg]');
        const tabs = [0, 1, 2].map(i => stage.querySelector(`[data-dm-tab="${i}"]`));
        const opts = [0, 1, 2].map(i => stage.querySelector(`[data-dm-opt="${i}"]`));
        const drawers = [0, 1, 2].map(i => stage.querySelector(`[data-dm-drawer="${i}"]`));
        const icos = [0, 1, 2].map(i => stage.querySelector(`[data-dm-ico="${i}"]`));
        const tags = [0, 1, 2].map(i => stage.querySelector(`[data-dm-tag="${i}"]`));
        let idx = 0;

        return createLoop(() => {
          seg?.style.setProperty('--idx', String(idx));
          tabs.forEach((t, i) => t?.classList.toggle('is-on', i === idx));
          opts.forEach((o, i) => o?.classList.toggle('is-win', i === idx));
          drawers.forEach((d, i) => d?.classList.toggle('is-open', i === idx));
          icos.forEach((ic, i) => {
            ic?.classList.toggle('is-red', i === idx);
            ic?.classList.toggle('is-soft', i !== idx);
          });
          tags.forEach((tg, i) => {
            tg?.classList.toggle('is-red', i === idx);
            tg?.classList.toggle('is-soft', i !== idx);
          });
          idx = (idx + 1) % 3;
        }, 2650);
      }

      case 'so-second-opinion': {
        const rows = [0, 1, 2].map(i => stage.querySelector(`[data-so-row="${i}"]`));
        const beam = stage.querySelector('[data-so-beam]');
        const drawer = stage.querySelector('[data-so-drawer]');
        const status = stage.querySelector('[data-so-status]');
        const ico0 = stage.querySelector('[data-so-ico="0"]');
        const ico2 = stage.querySelector('[data-so-ico="2"]');

        return createLoop((ctx) => {
          rows.forEach(r => r?.classList.remove('is-active-scan', 'is-flagged'));
          drawer?.classList.remove('is-open');
          ico0?.classList.remove('is-ink'); ico0?.classList.add('is-soft');
          ico2?.classList.remove('is-ink'); ico2?.classList.add('is-soft');
          if (status) { status.className = 'lt-tag is-soft'; status.textContent = 'Scanning…'; }

          if (beam) { beam.classList.remove('is-red'); beam.style.top = '18px'; beam.style.opacity = '1'; }
          rows[0]?.classList.add('is-active-scan');

          ctx.after(780, () => {
            rows[0]?.classList.remove('is-active-scan');
            ico0?.classList.remove('is-soft'); ico0?.classList.add('is-ink');
            if (beam) { beam.classList.add('is-red'); beam.style.top = '50%'; }
            rows[1]?.classList.add('is-flagged');
            drawer?.classList.add('is-open');
            if (status) { status.className = 'lt-tag is-red'; status.textContent = '1 term flagged'; }
          });

          ctx.after(2350, () => {
            if (beam) { beam.classList.remove('is-red'); beam.style.top = '88%'; }
            rows[2]?.classList.add('is-active-scan');
          });

          ctx.after(3050, () => {
            rows[2]?.classList.remove('is-active-scan');
            ico2?.classList.remove('is-soft'); ico2?.classList.add('is-ink');
            if (beam) beam.style.opacity = '0';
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
          ctx.after(180, () => lightWave(1));
          ctx.after(1100, () => lightWave(2));
          ctx.after(2050, () => lightWave(3));
        }, 5000);
      }

      case 'so-dynamic-planning': {
        const stack = stage.querySelector('[data-dyn-stack]');
        const card = stage.querySelector('[data-dyn-card]');
        const hire = stage.querySelector('[data-dyn-hire]');
        const paused = stage.querySelector('[data-dyn-paused]');
        const site = stage.querySelector('[data-dyn-site]');
        const cash = stage.querySelector('[data-dyn-cash]');
        const badge = stage.querySelector('[data-dyn-badge]');

        return createLoop((ctx) => {
          stack?.classList.remove('is-shifted');
          if (badge) { badge.className = 'lt-tag is-soft'; badge.textContent = 'Original plan'; }
          if (hire) {
            hire.style.left = '6%'; hire.style.width = '36%';
            hire.style.background = '#E6E6EE'; hire.style.borderColor = 'transparent'; hire.style.color = '#3F3F46';
          }
          if (paused) paused.style.opacity = '0';
          if (site) { site.style.left = '30%'; site.style.width = '38%'; }
          animateValue(cash, 240, 0, 0, '', '', 580);

          ctx.after(1650, () => {
            stack?.classList.add('is-shifted');
            triggerSheen(card);
            if (badge) { badge.className = 'lt-tag is-red'; badge.textContent = 'Plan rebalanced'; }
            if (hire) {
              hire.style.left = '60%'; hire.style.width = '36%';
              hire.style.background = 'rgba(217,27,40,0.11)'; hire.style.borderColor = 'rgba(217,27,40,0.34)'; hire.style.color = '#B5111D';
            }
            if (paused) paused.style.opacity = '1';
            if (site) { site.style.left = '58%'; site.style.width = '38%'; }
            animateValue(cash, 0, 240, 0, '', '', 780);
          });
        }, 5600);
      }

      case 'so-new-undertaking': {
        const bar = stage.querySelector('[data-nu-bar]');
        const typedEl = stage.querySelector('[data-nu-typed]');
        const caret = stage.querySelector('[data-nu-caret]');
        const badge = stage.querySelector('[data-nu-badge]');
        const drawer = stage.querySelector('[data-nu-drawer]');
        const tiles = [0, 1, 2].map(i => stage.querySelector(`[data-nu-tile="${i}"]`));
        const full = '“Buy a smaller competitor”';

        return createLoop((ctx) => {
          tiles.forEach(t => t?.classList.remove('is-shown'));
          drawer?.classList.remove('is-open');
          bar?.classList.add('is-active');
          caret?.classList.remove('is-done');
          if (badge) { badge.className = 'lt-tag is-soft'; badge.textContent = 'Drafting…'; }
          if (typedEl) typedEl.textContent = '';

          for (let i = 1; i <= full.length; i++) {
            ctx.after(i * 38, () => {
              if (typedEl) typedEl.textContent = full.slice(0, i);
            });
          }
          const doneAt = full.length * 38 + 160;
          ctx.after(doneAt, () => {
            caret?.classList.add('is-done');
            triggerSheen(bar);
            if (badge) { badge.className = 'lt-tag is-red'; badge.textContent = '3-step plan'; }
            drawer?.classList.add('is-open');
          });
          ctx.after(doneAt + 150, () => tiles[0]?.classList.add('is-shown'));
          ctx.after(doneAt + 340, () => tiles[1]?.classList.add('is-shown'));
          ctx.after(doneAt + 530, () => tiles[2]?.classList.add('is-shown'));
        }, 5600);
      }

      case 'so-capability-atlas': {
        const tiles = [0, 1, 2, 3].map(i => stage.querySelector(`[data-ca-tile="${i}"]`));
        const status = stage.querySelector('[data-ca-status]');
        const verdict = stage.querySelector('[data-ca-verdict]');

        return createLoop((ctx) => {
          tiles.forEach(t => t?.classList.remove('is-scan', 'is-picked'));
          verdict?.classList.remove('is-open');
          if (status) { status.className = 'lt-tag is-soft'; status.textContent = 'Evaluating 4'; }

          ctx.after(140, () => tiles[0]?.classList.add('is-scan'));
          ctx.after(680, () => { tiles[0]?.classList.remove('is-scan'); tiles[1]?.classList.add('is-scan'); });
          ctx.after(1220, () => { tiles[1]?.classList.remove('is-scan'); tiles[3]?.classList.add('is-scan'); });
          ctx.after(1780, () => {
            tiles[3]?.classList.remove('is-scan');
            tiles[2]?.classList.add('is-picked');
            verdict?.classList.add('is-open');
            if (status) { status.className = 'lt-tag is-red'; status.textContent = 'Partner selected'; }
          });
        }, 5200);
      }

      case 'so-context': {
        const rows = [0, 1, 2].map(i => stage.querySelector(`[data-ctx-row="${i}"]`));
        const icos = [0, 1, 2].map(i => stage.querySelector(`[data-ctx-ico="${i}"]`));
        const count = stage.querySelector('[data-ctx-count]');

        return createLoop((ctx) => {
          rows.forEach(r => r?.classList.remove('is-done'));
          icos.forEach(ic => { ic?.classList.remove('is-ink'); ic?.classList.add('is-soft'); });
          if (count) { count.className = 'lt-tag is-soft'; count.textContent = '0 / 3 Synced'; }

          [0, 1, 2].forEach((i) => {
            ctx.after(420 + i * 640, () => {
              rows[i]?.classList.add('is-done');
              icos[i]?.classList.remove('is-soft');
              icos[i]?.classList.add('is-ink');
              if (count) {
                count.textContent = `${i + 1} / 3 Synced`;
                if (i === 2) count.className = 'lt-tag is-ink';
              }
            });
          });
        }, 5000);
      }

      case 'so-results': {
        const card = stage.querySelector('[data-res-card]');
        const box = stage.querySelector('[data-res-rings]');
        const pct = stage.querySelector('[data-res-pct]');
        const val = stage.querySelector('[data-res-val]');

        return createLoop((ctx) => {
          box?.classList.remove('is-filled');
          ctx.after(160, () => {
            box?.classList.add('is-filled');
            animateValue(pct, 42, 113, 0, '', '', 1020);
            animateValue(val, 140, 340, 0, '+$', '', 1020);
            ctx.after(820, () => triggerSheen(card));
          });
        }, 5600);
      }

      case 'so-contact-context': {
        const client = stage.querySelector('[data-msg-client]');
        const me = stage.querySelector('[data-msg-me]');
        const body = stage.querySelector('[data-msg-body]');
        const typingHtml = '<div class="lt-typing"><i></i><i></i><i></i></div>';
        const replyHtml = `<div>$180K above benchmark. Counter-offer is attached and ready to send.</div><div style="display:inline-flex;align-items:center;gap:7px;margin-top:8px;padding:5px 12px;border-radius:999px;background:#F2F2F8;font-size:11.5px;color:#0E0E11;font-weight:600;border:1px solid rgba(16,16,20,0.08)">${ICO.doc}<span>Counter-Offer.pdf</span><span style="color:#D91B28">Save $180K</span></div>`;

        return createLoop((ctx) => {
          client?.classList.remove('is-shown');
          me?.classList.remove('is-shown');
          if (body) body.innerHTML = typingHtml;

          ctx.after(180, () => client?.classList.add('is-shown'));
          ctx.after(880, () => me?.classList.add('is-shown'));
          ctx.after(2000, () => {
            blurSwap(body, replyHtml);
            ctx.after(280, () => triggerSheen(me));
          });
        }, 5800);
      }

      case 'so-meetings': {
        const rows = [0, 1, 2].map(i => stage.querySelector(`[data-mtg-row="${i}"]`));
        const ready = stage.querySelector('[data-mtg-ready]');

        return createLoop((ctx) => {
          rows.forEach(r => r?.classList.remove('is-checked'));
          if (ready) { ready.className = 'lt-tag is-soft'; ready.textContent = '0 / 3 Ready'; }

          [0, 1, 2].forEach((i) => {
            ctx.after(420 + i * 680, () => {
              rows[i]?.classList.add('is-checked');
              if (ready) {
                ready.textContent = `${i + 1} / 3 Ready`;
                if (i === 2) ready.className = 'lt-tag is-red';
              }
            });
          });
        }, 5200);
      }

      case 'so-departmental-work': {
        const ops = stage.querySelector('[data-dept-ops]');
        const bar = stage.querySelector('[data-dept-bar]');
        const tag = stage.querySelector('[data-dept-tag]');
        const drawer = stage.querySelector('[data-dept-drawer]');

        return createLoop((ctx) => {
          ops?.classList.remove('is-active-ops');
          drawer?.classList.remove('is-open');
          if (bar) { bar.style.width = '48%'; bar.style.background = '#D91B28'; }
          if (tag) { tag.className = 'lt-tag is-red lt-blur-swap'; blurSwap(tag, 'Needs help'); }

          ctx.after(1900, () => {
            ops?.classList.add('is-active-ops');
            drawer?.classList.add('is-open');
            if (bar) { bar.style.width = '86%'; bar.style.background = '#0E0E11'; }
            if (tag) { tag.className = 'lt-tag is-ink lt-blur-swap'; blurSwap(tag, 'Unblocked'); }
          });
        }, 5400);
      }

      case 'so-decision-continuity': {
        const line = stage.querySelector('[data-dc-line]');
        const nodes = [0, 1, 2].map(i => stage.querySelector(`[data-dc-node="${i}"]`));
        const note = stage.querySelector('[data-dc-note]');
        const notes = [
          'Mar 4: Shortlisted 3 spaces; renting preserved $1.16M in cash.',
          'Apr 2: Paused cleanly during Q2 peak season — all models archived.',
          'Oct 14: Picked right back up — notes, quotes & reasoning intact.'
        ];

        return createLoop((ctx) => {
          line?.style.setProperty('--prog', '0');
          nodes.forEach(n => n?.classList.remove('is-passed', 'is-now'));

          ctx.after(180, () => {
            nodes[0]?.classList.add('is-passed');
            line?.style.setProperty('--prog', '0.5');
            blurSwap(note, notes[0]);
          });
          ctx.after(1450, () => {
            nodes[1]?.classList.add('is-passed');
            line?.style.setProperty('--prog', '1');
            blurSwap(note, notes[1]);
          });
          ctx.after(2750, () => {
            nodes[2]?.classList.add('is-now');
            blurSwap(note, notes[2]);
          });
        }, 5800);
      }

      case 'so-depth-1': {
        const short = stage.querySelector('[data-d1-short]');
        return createLoop((ctx) => {
          stage.classList.remove('is-animated');
          ctx.after(140, () => {
            stage.classList.add('is-animated');
            animateValue(short, 12, 35, 0, '+', '', 900);
          });
        }, 5800);
      }

      case 'so-depth-2': {
        const win = stage.querySelector('[data-d2-win]');
        return createLoop((ctx) => {
          stage.classList.remove('is-animated');
          win?.classList.remove('is-fit');
          ctx.after(140, () => stage.classList.add('is-animated'));
          ctx.after(1050, () => win?.classList.add('is-fit'));
        }, 5600);
      }

      case 'so-depth-3': {
        const items = [0, 1, 2].map(i => stage.querySelector(`[data-d3-item="${i}"]`));
        const preview = stage.querySelector('[data-d3-preview]');
        const panes = [
          `<div class="lt-row-between"><span class="lt-kicker">Demand Forecast</span><span class="lt-tag is-red">+35% Confirmed</span></div><div class="lt-num lt-num-xl" style="margin:6px 0">+35<span class="lt-unit">% orders</span></div><div class="lt-track" style="height:6px;margin:4px 0"><span style="width:88%;background:#D91B28"></span></div><div style="font-size:13px;color:#3F3F46;line-height:1.42">Top 18 customers confirmed Q3–Q4 volume well above current capacity.</div>`,
          `<div class="lt-row-between"><span class="lt-kicker">Site Capacity Check</span><span class="lt-tag is-soft">96% Full</span></div><div class="lt-num lt-num-xl" style="margin:6px 0">96<span class="lt-unit">% ceiling</span></div><div class="lt-track" style="height:6px;margin:4px 0"><span style="width:96%;background:#0E0E11"></span></div><div style="font-size:13px;color:#3F3F46;line-height:1.42">Existing floor hits maximum safe output next quarter without outside help.</div>`,
          `<div class="lt-row-between"><span class="lt-kicker">Partner Quote</span><span class="lt-tag is-ink">Locked Rate</span></div><div class="lt-num lt-num-xl" style="margin:6px 0">$600<span class="lt-unit">K cap</span></div><div class="lt-track" style="height:6px;margin:4px 0"><span style="width:72%;background:#D91B28"></span></div><div style="font-size:13px;color:#3F3F46;line-height:1.42">Vetted partner delivers +35% capacity in 4 months with zero new building.</div>`
        ];
        let idx = 0;

        function selectEvidence(targetIdx) {
          idx = targetIdx;
          items.forEach((el, i) => {
            el?.classList.toggle('is-selected', i === idx);
            const ico = el?.querySelector('.lt-badge-ico');
            if (ico) {
              ico.classList.toggle('is-ink', i === idx);
              ico.classList.toggle('is-soft', i !== idx);
            }
          });
          blurSwap(preview, panes[idx]);
        }

        items.forEach((el, i) => el?.addEventListener('click', () => selectEvidence(i)));

        return createLoop(() => {
          selectEvidence(idx);
          idx = (idx + 1) % 3;
        }, 3000);
      }

      case 'so-depth-4': {
        const rows = [0, 1, 2, 3].map(i => stage.querySelector(`[data-d4-row="${i}"]`));
        return createLoop((ctx) => {
          rows.forEach(r => r?.classList.remove('is-done'));
          [0, 1, 2, 3].forEach((i) => {
            ctx.after(260 + i * 620, () => rows[i]?.classList.add('is-done'));
          });
        }, 5400);
      }

      case 'so-depth-5': {
        const box = stage.querySelector('[data-d5-ring]');
        const pct = stage.querySelector('[data-d5-pct]');
        const watches = [0, 1].map(i => stage.querySelector(`[data-d5-watch="${i}"]`));
        let wIdx = 0;
        return createLoop((ctx) => {
          if (wIdx % 2 === 0) {
            box?.classList.remove('is-filled');
            ctx.after(120, () => {
              box?.classList.add('is-filled');
              animateValue(pct, 34, 79, 0, '', '', 960);
            });
          }
          watches.forEach((w, i) => w?.classList.toggle('is-alert', i === (wIdx % 2)));
          wIdx++;
        }, 2800);
      }

      case 'so-perspectives': {
        const cards = [0, 1, 2].map(i => stage.querySelector(`[data-persp-card="${i}"]`));
        const seg = stage.querySelector('[data-persp-seg]');
        const tabs = [0, 1, 2].map(i => stage.querySelector(`[data-persp-tab="${i}"]`));
        let idx = 0;
        return createLoop(() => {
          seg?.style.setProperty('--idx', String(idx));
          tabs.forEach((t, i) => t?.classList.toggle('is-on', i === idx));
          cards.forEach((c, i) => {
            c?.classList.toggle('is-focus', i === idx);
            if (i === idx) triggerSheen(c);
          });
          idx = (idx + 1) % 3;
        }, 2700);
      }

      case 'so-continuity': {
        const chs = [0, 1, 2, 3].map(i => stage.querySelector(`[data-ct-ch="${i}"]`));
        const ticks = [...stage.querySelectorAll('[data-ct-tick]')];
        const needle = stage.querySelector('[data-ct-needle]');
        const cum = stage.querySelector('[data-ct-cum]');
        const stops = [8, 22, 36, 46];
        const pcts = ['16%', '45%', '73%', '94%'];
        const totals = ['Saved $240K/yr', '+$580K cumulative', '+$2.38M cumulative', 'Next region ready'];
        let idx = 0;
        return createLoop(() => {
          const stop = stops[idx];
          chs.forEach((c, i) => c?.classList.toggle('is-now', i === idx));
          needle?.style.setProperty('--needle', pcts[idx]);
          ticks.forEach((t, i) => t.classList.toggle('is-passed', i <= stop));
          blurSwap(cum, totals[idx]);
          idx = (idx + 1) % 4;
        }, 2400);
      }

      case 'so-engagements': {
        const rows = [...stage.querySelectorAll('[data-eng-row]')];
        const drawers = [...stage.querySelectorAll('[data-eng-drawer]')];
        let idx = 0;
        return createLoop(() => {
          rows.forEach((r, i) => r.classList.toggle('is-focus', i === idx));
          drawers.forEach((d, i) => d.classList.toggle('is-open', i === idx));
          idx = (idx + 1) % rows.length;
        }, 2400);
      }

      case 'so-slate-terminal': {
        const card = stage.querySelector('[data-term-card]');
        const knobs = [0, 1, 2].map(i => stage.querySelector(`[data-term-knob="${i}"]`));
        const bars = [0, 1, 2].map(i => stage.querySelector(`[data-term-bar="${i}"]`));
        const vals = [0, 1, 2].map(i => stage.querySelector(`[data-term-val="${i}"]`));
        const callout = stage.querySelector('[data-term-callout]');
        const states = [
          { label: 'Best Path · +$14.8M', w: ['52%', '78%', '88%'], v: ['$2.4M', 'Q2 Start', 'Low'] },
          { label: 'Fast Expansion · +$12.4M', w: ['74%', '92%', '68%'], v: ['$3.6M', 'Immediate', 'Moderate'] },
          { label: 'Capital Lean · +$11.9M', w: ['34%', '60%', '95%'], v: ['$1.2M', 'Q3 Start', 'Minimal'] }
        ];
        let idx = 0;
        return createLoop(() => {
          const st = states[idx];
          knobs.forEach((k, i) => k?.classList.toggle('is-active', i === idx));
          bars.forEach((b, i) => { if (b) b.style.width = st.w[i]; });
          vals.forEach((v, i) => { if (v) v.textContent = st.v[i]; });
          blurSwap(callout, st.label);
          if (idx === 0) triggerSheen(card);
          idx = (idx + 1) % states.length;
        }, 2600);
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
    }, { threshold: 0.14 });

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
      }, { threshold: 0.14 }).observe(depthSection);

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
