/* ==========================================================================
   Slate One — 29 Apple-Precision Light-Mode Visual Instruments
   Real Critically Damped Spring Physics · GPU Compositor-Only Motion
   Purposeful Once-and-Rest Choreography · Instant Interruptible Interaction
   ========================================================================== */
(() => {
  'use strict';

  const reducedMq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = Boolean(reducedMq && reducedMq.matches);
  reducedMq?.addEventListener?.('change', (e) => { reduced = e.matches; });

  /* ---------- Crisp 1.6px SF-Style Monochrome Vector Glyphs (NO AI Star) ---------- */
  const ICO = {
    check: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg>',
    alert: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.6 14 13H2L8 2.6Z"/><path d="M8 6.4v3"/><circle cx="8" cy="11.3" r="0.65" fill="currentColor" stroke="none"/></svg>',
    arrowUpRight: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"/></svg>',
    search: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="7.2" cy="7.2" r="4.5"/><path d="m10.7 10.7 3 3"/></svg>',
    layers: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5 13.8 5.6 8 8.7 2.2 5.6 8 2.5Z"/><path d="M2.2 8.4 8 11.5l5.8-3.1"/><path d="M2.2 11.1 8 14.2l5.8-3.1"/></svg>',
    doc: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2.2h5.2l3 3v8.6H4V2.2Z"/><path d="M6.2 8.5h3.6M6.2 11h2.4"/></svg>',
    clock: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="5.6"/><path d="M8 4.8V8l2.2 1.4"/></svg>',
    plus: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M8 3.2v9.6M3.2 8h9.6"/></svg>',
    paperclip: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M11.6 4.8 6.2 10.2a1.7 1.7 0 0 0 2.4 2.4l5.4-5.4a3.2 3.2 0 1 0-4.5-4.5L3.8 8.4a4.7 4.7 0 0 0 6.6 6.6l4-4"/></svg>',
    compass: '<svg class="lt-svg-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="5.8"/><path d="m10.4 5.6-1.4 3.4-3.4 1.4 1.4-3.4 3.4-1.4Z" fill="currentColor" stroke="none"/></svg>'
  };

  /* ---------- Authentic Apple WWDC Damped Spring Integrator ---------- */
  // Uses Apple's (response, dampingRatio) parameterization:
  //   omega = 2π / response, stiffness = omega^2, damping = 2 * zeta * omega
  // Starts from live presentation value and blends live velocity on mid-flight interrupt.
  function createSpring(initial, { response = 0.36, dampingRatio = 1.0 } = {}, onUpdate) {
    let x = initial;
    let v = 0;
    let target = initial;
    let rafId = 0;
    let lastTime = 0;

    const omega = (2 * Math.PI) / Math.max(0.08, response);
    const k = omega * omega;
    const c = 2 * dampingRatio * omega;

    function tick(now) {
      const totalDt = Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Substep <= 4ms for unconditional numerical stability at any refresh rate
      const steps = Math.max(1, Math.ceil(totalDt / 0.004));
      const dt = totalDt / steps;
      for (let i = 0; i < steps; i++) {
        const force = k * (target - x) - c * v;
        v += force * dt;
        x += v * dt;
      }

      if (Math.abs(target - x) < 0.0005 && Math.abs(v) < 0.002) {
        x = target;
        v = 0;
        rafId = 0;
        onUpdate(x);
        return;
      }

      onUpdate(x);
      rafId = requestAnimationFrame(tick);
    }

    onUpdate(x);

    return {
      set(nextTarget, immediate = false) {
        target = nextTarget;
        if (immediate || reduced) {
          if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
          x = target;
          v = 0;
          onUpdate(x);
          return;
        }
        if (Math.abs(target - x) < 0.0005 && Math.abs(v) < 0.002) {
          x = target;
          v = 0;
          onUpdate(x);
          return;
        }
        if (!rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      get value() { return x; },
      stop() {
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      }
    };
  }

  /* ---------- Cancellation-Safe Numeric Counter (Never Counts Backwards) ---------- */
  const valueRafMap = new WeakMap();
  function formatVal(val, dec, prefix, suffix) {
    const num = dec > 0 ? val.toFixed(dec) : String(Math.round(val));
    return `${prefix}${num}${suffix}`;
  }

  function animateValue(el, from, to, dec, prefix, suffix, duration = 760) {
    if (!el) return;
    const prev = valueRafMap.get(el);
    if (prev) cancelAnimationFrame(prev);

    if (reduced || duration <= 0) {
      el.textContent = formatVal(to, dec, prefix, suffix);
      valueRafMap.delete(el);
      return;
    }

    const start = performance.now();
    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3.4);
      el.textContent = formatVal(from + (to - from) * eased, dec, prefix, suffix);
      if (t < 1) {
        valueRafMap.set(el, requestAnimationFrame(frame));
      } else {
        valueRafMap.delete(el);
      }
    }
    valueRafMap.set(el, requestAnimationFrame(frame));
  }

  /* ---------- Generation-Safe Compositor Crossfade (ZERO filter: blur!) ---------- */
  const swapGenMap = new WeakMap();
  function swapContent(el, html) {
    if (!el) return;
    const gen = (swapGenMap.get(el) || 0) + 1;
    swapGenMap.set(el, gen);

    if (reduced) {
      el.classList.remove('is-swapping');
      el.innerHTML = html;
      return;
    }

    el.classList.add('is-swapping');
    setTimeout(() => {
      if (swapGenMap.get(el) !== gen) return;
      el.innerHTML = html;
      requestAnimationFrame(() => {
        if (swapGenMap.get(el) !== gen) return;
        el.classList.remove('is-swapping');
      });
    }, 185);
  }

  /* ---------- Generation-Safe One-Shot Scene Scheduler ---------- */
  // Replaces setInterval teardown loops. Every scheduled beat is bound to a generation
  // token; user interaction immediately cancels queued demo beats cleanly.
  function createScene(handlers) {
    let gen = 0;
    let entered = false;
    let demoCancelled = false;
    let timers = [];

    function clearTimers() {
      timers.forEach(clearTimeout);
      timers = [];
    }

    function after(ms, cb) {
      const myGen = gen;
      const id = setTimeout(() => {
        if (myGen !== gen || demoCancelled) return;
        cb();
      }, ms);
      timers.push(id);
    }

    return {
      enter(forceReplay = false) {
        if (entered && !forceReplay) return;
        entered = true;
        demoCancelled = false;
        gen++;
        clearTimers();
        handlers.onEnter?.({ after });
      },
      resetHidden() {
        gen++;
        clearTimers();
        entered = false;
        demoCancelled = false;
        handlers.onResetHidden?.();
      },
      cancelDemo() {
        demoCancelled = true;
        clearTimers();
      },
      settleImmediate() {
        gen++;
        clearTimers();
        entered = true;
        demoCancelled = true;
        handlers.onSettleImmediate?.();
      }
    };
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
      lines += `<line class="lt-dial-tick ${isLit ? 'is-lit' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${isTip ? '#D91B28' : '#1D1D1F'}" stroke-width="${isTip ? '3.1' : '2.2'}" stroke-linecap="round" style="--d:${80 + i * 16}ms"/>`;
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
      <div class="lt-side-item lt-tap ${idx === activeStep ? 'is-active' : ''}" data-depth-nav="${idx}">
        <span>${label}</span>
        <span style="font-size:10.5px;color:${idx === activeStep ? '#D91B28' : '#86868B'};font-variant-numeric:tabular-nums">${num}</span>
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
              <div style="margin-top:auto;padding:10px;border-radius:12px;background:#FFFFFF;border:1px solid rgba(29,29,31,0.06)">
                <div class="lt-kicker">Prepared with</div>
                <div style="font-size:12px;font-weight:500;margin-top:3px;color:#1D1D1F">Markets Eye</div>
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

  /* ==========================================================================
     ALL 29 PLAIN-ENGLISH LIGHT-MODE VISUAL BUILDERS
     ========================================================================== */
  const BUILDERS = {
    /* 01. HERO — Calm Pearl-Silk macOS Workspace With Spring Dock */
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

        <div class="lt-hero-top lt-reveal" style="--d:20ms">
          <div class="lt-pill">
            <span class="lt-badge-ico is-ink" style="width:18px;height:18px">${ICO.check}</span>
            <span>Q3 Profit <strong style="font-weight:600;margin-left:3px">+$340K</strong></span>
            <span style="width:1px;height:13px;background:rgba(29,29,31,0.12)"></span>
            <span style="color:#D91B28;font-weight:500">2 decisions ready</span>
          </div>
        </div>

        <div class="lt-hero-grid">
          <div class="lt-card lt-glass lt-hero-card is-left lt-reveal" style="--d:80ms" data-hero-panel="0">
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
                    <stop offset="0%" stop-color="#1D1D1F" stop-opacity="0.10"/>
                    <stop offset="100%" stop-color="#1D1D1F" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path d="M4 58 C 44 55, 62 42, 96 44 C 132 46, 154 24, 188 22 C 208 20, 224 12, 236 8 L 236 70 L 4 70 Z" fill="url(#ltHeroFill)"/>
                <path class="lt-draw" style="--len:280;--d:160ms" d="M4 58 C 44 55, 62 42, 96 44 C 132 46, 154 24, 188 22 C 208 20, 224 12, 236 8" stroke="#1D1D1F" stroke-width="2.3" stroke-linecap="round"/>
                <circle cx="236" cy="8" r="4" fill="#D91B28" stroke="#FFFFFF" stroke-width="2"/>
              </svg>
            </div>
            <div class="lt-row-between" style="font-size:11.5px;color:#6E6E73">
              <span>Up from Q2</span>
              <span style="color:#1D1D1F;font-weight:500">+$40K ahead</span>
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
                <div style="display:flex;align-items:center;gap:10px">
                  <span class="lt-badge-ico is-soft" style="width:21px;height:21px" data-hero-opt-ico="0">${ICO.check}</span>
                  <div>
                    <div style="font-weight:500;color:#515154" data-hero-opt-title="0">Buy Building</div>
                    <div style="font-size:11px;color:#6E6E73;margin-top:2px">$1.4M upfront · 12 mo</div>
                  </div>
                </div>
                <span class="lt-num lt-num-sm" style="color:#6E6E73" data-hero-opt-val="0">4.5<span class="lt-unit"> yr</span></span>
              </div>
              <div class="lt-hero-opt is-picked" data-hero-opt="1">
                <div style="display:flex;align-items:center;gap:10px">
                  <span class="lt-badge-ico is-ink" style="width:21px;height:21px" data-hero-opt-ico="1">${ICO.check}</span>
                  <div>
                    <div style="font-weight:600;color:#1D1D1F" data-hero-opt-title="1">Rent Space</div>
                    <div style="font-size:11px;color:#515154;margin-top:2px">$20K/mo · Ready in 3 wks</div>
                  </div>
                </div>
                <span class="lt-num lt-num-sm" style="color:#1D1D1F" data-hero-opt-val="1">2.1<span class="lt-unit"> yr</span></span>
              </div>
            </div>
            <div class="lt-row-between" style="padding-top:2px">
              <span style="font-size:11.5px;color:#6E6E73">Markets Eye · Numbers verified</span>
              <span class="lt-hero-cta">Review Brief ${ICO.arrowUpRight}</span>
            </div>
          </div>

          <div class="lt-card lt-glass lt-hero-card is-right lt-reveal" style="--d:120ms;align-items:center" data-hero-panel="2">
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
            <div style="font-size:11.5px;color:#6E6E73;text-align:center">11 of 12 goals on track</div>
          </div>
        </div>

        <div class="lt-hero-dock-wrap lt-reveal" style="--d:160ms">
          <div class="lt-dock">
            <div class="lt-dock-group" data-hero-dock-group>
              <span class="lt-dock-indicator" data-hero-dock-thumb></span>
              <span class="lt-dock-seg" data-hero-dock="0">Profit</span>
              <span class="lt-dock-seg is-active" data-hero-dock="1">Decisions</span>
              <span class="lt-dock-seg" data-hero-dock="2">Goals</span>
            </div>
            <span class="lt-dock-sep"></span>
            <span class="lt-dock-ask">${ICO.search}<span>Ask Slate One…</span></span>
          </div>
        </div>
      </div>
    `,

    /* 02. SYSTEM PANORAMA — Architectural Triptych & Spring Phase Control */
    'so-system': () => `
      <div class="lt-stage">
        <div class="lt-sys-tray">
          <div class="lt-card lt-sys-card is-side is-lit lt-reveal" style="--d:50ms" data-sys-side="0">
            <div class="lt-row-between">
              <div class="lt-heading">Your Business</div>
              <span class="lt-kicker">Live</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:7px">
              <div class="lt-sys-row" data-sys-row="0"><span style="color:#515154">Sales &amp; profit</span><span style="font-weight:600">+$340K</span></div>
              <div class="lt-sys-row" data-sys-row="1"><span style="color:#515154">Costs &amp; staff</span><span style="font-weight:500">Updated</span></div>
              <div class="lt-sys-row" data-sys-row="2"><span style="color:#515154">Open projects</span><span style="font-weight:500">6 active</span></div>
            </div>
          </div>

          <div class="lt-card lt-sys-card is-core lt-reveal" style="--d:90ms" data-sys-core>
            <div class="lt-kicker">One Environment</div>
            <div class="lt-core-ring">
              <svg viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="44" stroke="rgba(29,29,31,0.09)" stroke-width="1.5"/>
                <circle cx="50" cy="50" r="32" stroke="rgba(29,29,31,0.06)" stroke-width="1.5"/>
                <g class="lt-core-arc" data-sys-arc>
                  <path d="M50 6 A44 44 0 0 1 94 50" stroke="#D91B28" stroke-width="2.2" stroke-linecap="round"/>
                  <path d="M50 94 A44 44 0 0 1 6 50" stroke="#1D1D1F" stroke-width="2" stroke-linecap="round"/>
                </g>
              </svg>
              <div style="display:flex;flex-direction:column;align-items:center;gap:2px">
                <span style="font-size:13px;font-weight:600;letter-spacing:-0.02em">Slate One</span>
                <span style="font-size:10px;color:#6E6E73">Shared view</span>
              </div>
            </div>
            <div class="lt-seg" style="--cols:3" data-sys-seg>
              <span class="lt-seg-thumb" data-sys-thumb></span>
              <span class="is-on" data-sys-tab="0">Findings</span>
              <span data-sys-tab="1">Decisions</span>
              <span data-sys-tab="2">Results</span>
            </div>
          </div>

          <div class="lt-card lt-sys-card is-side is-lit lt-reveal" style="--d:130ms" data-sys-side="1">
            <div class="lt-row-between">
              <div class="lt-heading">Markets Eye</div>
              <span class="lt-kicker">Connected</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:7px">
              <div class="lt-sys-row" data-sys-mrow="0"><span style="font-weight:500">Market research</span><span class="lt-badge-ico is-ink" style="width:18px;height:18px">${ICO.check}</span></div>
              <div class="lt-sys-row" data-sys-mrow="1"><span style="font-weight:500">Contract check</span><span style="color:#D91B28;font-size:11.5px;font-weight:500">1 flag</span></div>
              <div class="lt-sys-row" data-sys-mrow="2"><span style="font-weight:500">Financial models</span><span style="color:#6E6E73;font-size:11.5px">Ready</span></div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 03. EXECUTIVE OVERVIEW — Pure GPU Signal Fold (6 Updates -> 2 Decisions) */
    'so-executive': () => `
      <div class="lt-stage is-silk">
        <div class="lt-macwin lt-reveal" style="--d:30ms">
          <div class="lt-macwin-bar">
            <div class="lt-lights"><i></i><i></i><i></i></div>
            <div class="lt-seg" style="--cols:2" data-exec-seg>
              <span class="lt-seg-thumb" data-exec-thumb></span>
              <span class="is-on" data-exec-tab="0">All updates (6)</span>
              <span data-exec-tab="1">Needs you (2)</span>
            </div>
            <span class="lt-tag is-soft lt-mob-hide">Today</span>
          </div>
          <div class="lt-macwin-body">
            <aside class="lt-sidebar">
              <div class="lt-side-group">Your Business</div>
              <div class="lt-side-item lt-tap is-active" data-exec-side="0"><span>Today</span></div>
              <div class="lt-side-item lt-tap" data-exec-side="1"><span>Decisions</span><span style="color:#D91B28;font-weight:600">2</span></div>
              <div class="lt-side-item"><span>Companies</span><span style="opacity:0.55">3</span></div>
              <div class="lt-side-item"><span>Teams</span></div>
              <div class="lt-side-group" style="margin-top:8px">Advisory</div>
              <div class="lt-side-item"><span>Markets Eye</span></div>
            </aside>
            <div class="lt-main" style="justify-content:center">
              <div class="lt-fold-stage" data-exec-fold>
                <div class="lt-fold-item is-noise">
                  <span style="color:#6E6E73">Weekly shipping report uploaded</span>
                  <span class="lt-kicker">Routine</span>
                </div>
                <div class="lt-fold-item is-noise">
                  <span style="color:#6E6E73">Warehouse utility bill paid</span>
                  <span class="lt-kicker">Auto-paid</span>
                </div>
                <div class="lt-fold-item is-signal is-red" data-exec-sig="0">
                  <div>
                    <div style="font-weight:600;color:#1D1D1F">Supplier contract renewal</div>
                    <div class="lt-kicker" style="color:#D91B28;margin-top:2px">Your sign-off needed · Reviewed by Markets Eye</div>
                  </div>
                  <span class="lt-tag is-red">Save $180K</span>
                </div>
                <div class="lt-fold-item is-noise">
                  <span style="color:#6E6E73">Monthly payroll filed</span>
                  <span class="lt-kicker">Done</span>
                </div>
                <div class="lt-fold-item is-signal" data-exec-sig="1">
                  <div>
                    <div style="font-weight:600;color:#1D1D1F">Q3 price adjustment</div>
                    <div class="lt-kicker" style="margin-top:2px">Ready to send to sales team</div>
                  </div>
                  <span class="lt-tag is-ink">+$340K/yr</span>
                </div>
                <div class="lt-fold-item is-noise">
                  <span style="color:#6E6E73">Inventory count matched</span>
                  <span class="lt-kicker">Done</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 04. PERFORMANCE — Live Apple iOS Switch Splits +$340K Into 3 Drivers */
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
              <div class="lt-switch lt-tap" data-perf-sw>
                <span>Why</span>
                <span class="lt-switch-track"><span class="lt-switch-knob" data-perf-knob></span></span>
              </div>
            </div>
            <div class="lt-eq-bars">
              ${bars.map(([h, g], idx) => `<span class="lt-eq-bar is-${g}" style="--h:${h}%;--d:${50 + idx * 14}ms"></span>`).join('')}
            </div>
            <div class="lt-perf-drivers">
              <div class="lt-perf-driver is-top" style="--dd:40ms">
                <div style="font-size:13px;font-weight:600;color:#D91B28">+$185K</div>
                <div class="lt-kicker">Price lift</div>
              </div>
              <div class="lt-perf-driver" style="--dd:110ms">
                <div style="font-size:13px;font-weight:600;color:#1D1D1F">+$110K</div>
                <div class="lt-kicker">New accounts</div>
              </div>
              <div class="lt-perf-driver" style="--dd:180ms">
                <div style="font-size:13px;font-weight:600;color:#515154">+$45K</div>
                <div class="lt-kicker">Lower shipping</div>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    /* 05. PORTFOLIO — Tactile Paper Wallet Consolidating 2 Companies */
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
              <span class="lt-mode-pill" data-wallet-toggle>Combined</span>
            </div>
            <div class="lt-num lt-num-xl"><span data-wallet-num>Save $216</span><span class="lt-unit">K/yr</span></div>
            <div class="lt-wallet-save">
              <span style="color:#515154">Move Harbor into Northside’s open space</span>
              <span style="color:#D91B28;font-weight:600;white-space:nowrap">Shared asset</span>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 06. MARKET — Porcelain Watch Dial + Interactive 3-Point Texas Market Scan */
    'so-market': () => `
      <div class="lt-stage">
        <div class="lt-duo">
          <div class="lt-card lt-dial-card lt-reveal" style="--d:40ms">
            <div class="lt-dial-wrap">
              ${buildRadialTicks(36, 29, true)}
              <div class="lt-dial-center">
                <div class="lt-num lt-num-lg"><span data-mkt-score>82</span></div>
                <div class="lt-kicker">Good Fit</div>
              </div>
            </div>
            <div style="font-size:11.5px;color:#1D1D1F;font-weight:500">Ready to Enter</div>
          </div>

          <div class="lt-card lt-reveal" style="--d:100ms;padding:17px;display:flex;flex-direction:column;justify-content:space-between;gap:8px">
            <div>
              <div class="lt-kicker">New Market</div>
              <div class="lt-heading" style="margin-top:2px">Expanding into Texas</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px">
              <div class="lt-mkt-row" data-mkt-row="0">
                <div class="lt-row-between" style="font-size:12px"><span style="color:#515154">Competitors</span><span style="font-weight:600">3 rivals</span></div>
              </div>
              <div class="lt-mkt-row" data-mkt-row="1">
                <div class="lt-row-between" style="font-size:12px"><span style="color:#515154">Typical margin</span><span style="font-weight:600">28%</span></div>
              </div>
              <div class="lt-mkt-row is-hurdle is-spot" data-mkt-row="2">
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
        return `<span class="${cls}" style="--d:${60 + i * 20}ms"></span>`;
      }).join('');
      return `
        <div class="lt-stage">
          <div class="lt-cascade">
            <div class="lt-cascade-pill lt-reveal" style="--d:30ms" data-opp-top>
              <span>What you already have</span>
              <span style="color:#1D1D1F;font-weight:600">4,120 repeat buyers</span>
            </div>

            <div class="lt-card lt-card-lg lt-cascade-hero lt-reveal" style="--d:90ms" data-opp-hero>
              <div class="lt-row-between">
                <div>
                  <div class="lt-kicker">Unlocked Opportunity</div>
                  <div class="lt-heading" style="margin-top:3px">Launch an Annual Plan</div>
                </div>
                <div class="lt-num lt-num-md" style="color:#D91B28"><span data-opp-val>+$600</span><span class="lt-unit">K/yr</span></div>
              </div>
              <div class="lt-seg-meter">${segs}</div>
              <div class="lt-row-between" style="font-size:11.5px;color:#6E6E73">
                <span>Uses existing buyers · Zero new ad spend</span>
                <span style="color:#1D1D1F;font-weight:500">Ready now</span>
              </div>
            </div>

            <div class="lt-cascade-pill lt-reveal" style="--d:150ms">
              <span>Sell direct to teams</span>
              <span style="color:#1D1D1F;font-weight:500">+$240K/yr</span>
            </div>
          </div>
        </div>
      `;
    },

    /* 08. DECISION MATH — Interactive Spring Segmented Control Elevating Options */
    'so-decision-math': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-widget-wide lt-reveal">
          <div class="lt-row-between">
            <div>
              <div class="lt-kicker">What Matters Most</div>
              <div class="lt-heading" style="margin-top:3px">Compare 3 Investments</div>
            </div>
            <div class="lt-seg" style="--cols:3" data-dm-seg>
              <span class="lt-seg-thumb" data-dm-thumb></span>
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

    /* 09. SECOND OPINION — Clean Clause Inspection (NO Laser Beam, NO Drawer Clip) */
    'so-second-opinion': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal">
          <div class="lt-row-between">
            <div>
              <div class="lt-kicker">Before You Sign</div>
              <div class="lt-heading" style="margin-top:3px">Supplier Agreement</div>
            </div>
            <span class="lt-tag is-soft" data-so-status>Reviewing</span>
          </div>
          <div class="lt-clause-list">
            <div class="lt-clause" data-so-row="0">
              <span style="color:#515154">Unit prices · Fair market rate</span>
              <span class="lt-badge-ico is-soft" style="width:20px;height:20px" data-so-ico="0">${ICO.check}</span>
            </div>
            <div class="lt-clause" data-so-row="1">
              <div style="display:flex;align-items:center;gap:10px;min-width:0">
                <span class="lt-badge-ico is-red" style="width:23px;height:23px">${ICO.alert}</span>
                <div style="min-width:0">
                  <div style="font-weight:600;color:#1D1D1F">3-year auto-renewal</div>
                  <div style="font-size:11px;color:#D91B28;margin-top:1px">$180K above market · Counter ready</div>
                </div>
              </div>
              <span class="lt-tag is-ink">Save $180K</span>
            </div>
            <div class="lt-clause" data-so-row="2">
              <span style="color:#515154">Delivery timing · Standard</span>
              <span class="lt-badge-ico is-soft" style="width:20px;height:20px" data-so-ico="2">${ICO.check}</span>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 10. ACTION SPACE — Precision Dot-Matrix Waves + Interactive Horizon Pills */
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
                <span style="font-size:10px;color:#515154;font-weight:600">02 JUNE</span>
                <span style="font-weight:500">Cash dips $120K</span>
              </div>
              <div class="lt-step-pill" data-as-step="3">
                <span style="font-size:10px;color:#6E6E73;font-weight:600">03 READY</span>
                <span style="font-weight:500">Credit line set</span>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    /* 11. DYNAMIC PLANNING — 100% GPU translate3d Rebalancing + Interactive Toggle */
    'so-dynamic-planning': () => `
      <div class="lt-stage">
        <div class="lt-dyn-stack" data-dyn-stack>
          <div class="lt-pill lt-dyn-alert">
            <span class="lt-badge-ico is-red" style="width:20px;height:20px">${ICO.alert}</span>
            <span>Top buyer cut orders <strong style="color:#D91B28">30%</strong></span>
            <span class="lt-mode-pill" data-dyn-toggle>Original plan</span>
          </div>

          <div class="lt-card lt-widget" style="width:100%">
            <div class="lt-row-between">
              <span class="lt-kicker">Operating Plan</span>
              <span style="font-size:12px;color:#1D1D1F;font-weight:600;font-variant-numeric:tabular-nums">Cash protected <span data-dyn-cash>+$0</span>K</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px">
              <div class="lt-gantt-track">
                <div class="lt-gantt-pill is-hire">New hires<span class="lt-dyn-paused">· Paused</span></div>
              </div>
              <div class="lt-gantt-track">
                <div class="lt-gantt-pill is-site">Second site</div>
              </div>
              <div class="lt-gantt-track">
                <div class="lt-gantt-pill is-core">Core business</div>
              </div>
              <div class="lt-row-between" style="padding:0 6px;font-size:10.5px;color:#6E6E73;font-variant-numeric:tabular-nums">
                <span>Q2</span><span>Q3</span><span>Q4</span><span>Q1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 12. NEW UNDERTAKING — Clean Command Surface + 3-Step Cascade (NO AI Star, NO Typewriter!) */
    'so-new-undertaking': () => `
      <div class="lt-stage is-silk">
        <div class="lt-spotlight-wrap">
          <div class="lt-glass lt-spotlight-bar lt-reveal" style="--d:30ms">
            <span class="lt-badge-ico is-red" style="width:28px;height:28px">${ICO.plus}</span>
            <div style="min-width:0;flex:1">
              <div class="lt-kicker">Something You Want to Accomplish</div>
              <div style="font-size:clamp(13.5px,2.4cqi,16px);font-weight:500;color:#1D1D1F;margin-top:2px">
                “Buy a smaller competitor”
              </div>
            </div>
            <span class="lt-tag is-soft">3-step plan</span>
          </div>

          <div class="lt-glass lt-spotlight-sheet">
            <div class="lt-spot-tile" data-nu-tile="0">
              <div class="lt-kicker">Step 01</div>
              <div style="font-size:13px;font-weight:600;color:#1D1D1F">Shortlist 6 targets</div>
              <div style="font-size:10.5px;color:#6E6E73">Fit &amp; size</div>
            </div>
            <div class="lt-spot-tile" data-nu-tile="1">
              <div class="lt-kicker">Step 02</div>
              <div style="font-size:13px;font-weight:600;color:#1D1D1F">Model payback</div>
              <div style="font-size:10.5px;color:#D91B28;font-weight:500">Price &amp; cash</div>
            </div>
            <div class="lt-spot-tile" data-nu-tile="2">
              <div class="lt-kicker">Step 03</div>
              <div style="font-size:13px;font-weight:600;color:#1D1D1F">Draft outreach</div>
              <div style="font-size:10.5px;color:#6E6E73">Markets Eye</div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 13. CAPABILITY ATLAS — Interactive 2x2 Route Comparison */
    'so-capability-atlas': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal">
          <div class="lt-row-between">
            <div>
              <div class="lt-kicker">Capability Needed</div>
              <div class="lt-heading" style="margin-top:3px">In-House Delivery</div>
            </div>
            <span class="lt-tag is-soft" data-ca-status>4 Routes</span>
          </div>
          <div class="lt-route-grid">
            <div class="lt-route-tile" data-ca-tile="0">
              <div style="font-size:13px;font-weight:500;color:#515154">Build</div>
              <div class="lt-kicker">9 mo · $480K</div>
            </div>
            <div class="lt-route-tile" data-ca-tile="1">
              <div style="font-size:13px;font-weight:500;color:#515154">Buy</div>
              <div class="lt-kicker">5 mo · $1.1M</div>
            </div>
            <div class="lt-route-tile" data-ca-tile="2">
              <div class="lt-row-between">
                <span style="font-size:13px;font-weight:600;color:#1D1D1F">Partner</span>
                <span class="lt-badge-ico is-red" style="width:19px;height:19px">${ICO.check}</span>
              </div>
              <div style="font-size:11px;color:#D91B28;font-weight:500">4 wks · $35K · Best fit</div>
            </div>
            <div class="lt-route-tile" data-ca-tile="3">
              <div style="font-size:13px;font-weight:500;color:#515154">Contract</div>
              <div class="lt-kicker">2 wks · Higher cost</div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 14. CONTEXT — Corner-Cropped Pure White Sheet With Cascade Sync */
    'so-context': () => `
      <div class="lt-stage is-corner">
        <div class="lt-corner-sheet">
          <div class="lt-macwin-bar" style="height:36px">
            <div class="lt-lights"><i></i><i></i><i></i></div>
            <div class="lt-macwin-title">Shared Brief · Price Change Approved</div>
            <span class="lt-tag is-soft" data-ctx-count>3 Teams</span>
          </div>
          <div style="padding:14px 18px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;flex:1">
            <div class="lt-well" style="padding:10px 13px">
              <div class="lt-kicker" style="color:#D91B28">Why We Decided</div>
              <div style="font-size:12.5px;color:#1D1D1F;margin-top:3px;line-height:1.35">Protect margins after shipping costs rose 8%.</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px">
              <div class="lt-ctx-row" data-ctx-row="0">
                <span><strong style="font-weight:600">Sales</strong> <span style="color:#6E6E73;margin-left:6px">New rate card</span></span>
                <span class="lt-badge-ico is-soft" style="width:19px;height:19px" data-ctx-ico="0">${ICO.check}</span>
              </div>
              <div class="lt-ctx-row" data-ctx-row="1">
                <span><strong style="font-weight:600">Finance</strong> <span style="color:#6E6E73;margin-left:6px">+4% margin goal</span></span>
                <span class="lt-badge-ico is-soft" style="width:19px;height:19px" data-ctx-ico="1">${ICO.check}</span>
              </div>
              <div class="lt-ctx-row" data-ctx-row="2">
                <span><strong style="font-weight:600">Operations</strong> <span style="color:#6E6E73;margin-left:6px">Key customer list</span></span>
                <span class="lt-badge-ico is-soft" style="width:19px;height:19px" data-ctx-ico="2">${ICO.check}</span>
              </div>
            </div>
            <div class="lt-row-between" style="font-size:11px;color:#6E6E73">
              <span>Everyone sees the reasoning</span>
              <span style="color:#1D1D1F;font-weight:500" data-ctx-label>Syncing…</span>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 15. RESULTS — Goal vs Actual Dual Precision Ring Sweep (Settles Cleanly Once) */
    'so-results': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal">
          <div class="lt-rings-layout">
            <div class="lt-rings-box" data-res-rings>
              <svg viewBox="0 0 140 140" fill="none">
                <circle cx="70" cy="70" r="56" stroke="rgba(29,29,31,0.08)" stroke-width="10"/>
                <circle class="lt-ring-arc" cx="70" cy="70" r="56" stroke="#1D1D1F" stroke-width="10" stroke-linecap="round" style="--circ:352;--end:22"/>
                <circle cx="70" cy="70" r="39" stroke="rgba(217,27,40,0.12)" stroke-width="9"/>
                <circle class="lt-ring-arc" cx="70" cy="70" r="39" stroke="#D91B28" stroke-width="9" stroke-linecap="round" style="--circ:245;--end:0;transition-delay:200ms"/>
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
                  <span style="color:#515154">Goal</span>
                  <span style="font-weight:500">+$300K</span>
                </div>
                <div class="lt-row-between">
                  <span style="color:#515154">Actual result</span>
                  <span style="font-weight:600;color:#D91B28">+$40K ahead</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 16. CONTACT CONTEXT — Clean Apple Messages Arrival (NO Blur Swap, NO Loop Wipe) */
    'so-contact-context': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal" style="gap:11px">
          <div class="lt-row-between" style="padding-bottom:8px;border-bottom:1px solid var(--me-hairline)">
            <div style="display:flex;align-items:center;gap:7px;font-size:11.5px;color:#515154">
              ${ICO.paperclip}
              <span>Attached: <strong style="color:#1D1D1F;font-weight:500">Supplier Contract · Sec 4</strong></span>
            </div>
            <span class="lt-tag is-soft">Direct</span>
          </div>

          <div class="lt-bubble-client" data-msg-client>
            Is this renewal price fair?
          </div>

          <div class="lt-bubble-me" data-msg-me>
            <div style="font-size:10.5px;font-weight:600;color:#D91B28">Markets Eye</div>
            <div class="lt-swap" data-msg-body>
              <div class="lt-typing"><i></i><i></i><i></i></div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 17. MEETINGS — Classic Calendar + Sequential Preparation Check-Off */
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
              <div class="lt-cal-item" data-mtg-row="0">
                <div>
                  <div style="font-size:12.5px;font-weight:500;color:#1D1D1F">1 decision to make</div>
                  <div class="lt-kicker">Second location lease</div>
                </div>
                <span class="lt-badge-ico is-soft" style="width:20px;height:20px">${ICO.check}</span>
              </div>
              <div class="lt-cal-item" data-mtg-row="1">
                <div>
                  <div style="font-size:12.5px;font-weight:500;color:#1D1D1F">2 options side by side</div>
                  <div class="lt-kicker">Rent vs. buy compared</div>
                </div>
                <span class="lt-badge-ico is-soft" style="width:20px;height:20px">${ICO.check}</span>
              </div>
              <div class="lt-cal-item" data-mtg-row="2">
                <div>
                  <div style="font-size:12.5px;font-weight:500;color:#1D1D1F">Numbers verified</div>
                  <div class="lt-kicker">Cash &amp; payback loaded</div>
                </div>
                <span class="lt-badge-ico is-soft" style="width:20px;height:20px">${ICO.check}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 18. DEPARTMENTAL WORK — Pure GPU scaleX Progress Resolution */
    'so-departmental-work': () => `
      <div class="lt-stage">
        <div class="lt-card lt-widget lt-reveal" style="gap:9px">
          <div class="lt-row-between" style="margin-bottom:2px">
            <div class="lt-heading">Across Your Teams</div>
            <span class="lt-tag is-soft">4 Teams</span>
          </div>
          <div class="lt-dept-row">
            <div><div style="font-size:12.5px;font-weight:500">Finance</div><div class="lt-kicker">Budget &amp; cash model</div></div>
            <div class="lt-track"><span class="lt-bar-fill" style="--p:1;--d:80ms"></span></div>
            <span class="lt-badge-ico is-ink" style="width:19px;height:19px">${ICO.check}</span>
          </div>
          <div class="lt-dept-row">
            <div><div style="font-size:12.5px;font-weight:500">Sales</div><div class="lt-kicker">New pricing rollout</div></div>
            <div class="lt-track"><span class="lt-bar-fill" style="--p:0.82;--d:140ms"></span></div>
            <span class="lt-tag is-soft">On track</span>
          </div>
          <div class="lt-dept-row is-interactive" data-dept-ops>
            <div><div style="font-size:12.5px;font-weight:500">Operations</div><div class="lt-kicker">Site shortlist</div></div>
            <div class="lt-track"><span data-dept-bar style="--p:0.50;background:#D91B28"></span></div>
            <span class="lt-tag is-red" data-dept-tag>Needs help</span>
          </div>
          <div class="lt-dept-row">
            <div><div style="font-size:12.5px;font-weight:500">Legal</div><div class="lt-kicker">Supplier counter-offer</div></div>
            <div class="lt-track"><span class="lt-bar-fill" style="--p:0.94;--d:200ms;background:#515154"></span></div>
            <span class="lt-tag is-soft">Ready</span>
          </div>
        </div>
      </div>
    `,

    /* 19. DECISION CONTINUITY — Interactive Scrubbable Memory Trace */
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
            <div class="lt-mile-line"><span data-dc-line style="--prog:0"></span></div>
            <div class="lt-mile-node" data-dc-node="0">
              <span class="lt-mile-dot"></span>
              <div style="font-size:12px;font-weight:500">Mar 4</div>
              <div class="lt-kicker">Explored</div>
            </div>
            <div class="lt-mile-node" data-dc-node="1">
              <span class="lt-mile-dot"></span>
              <div style="font-size:12px;font-weight:500">Apr 2</div>
              <div class="lt-kicker">Paused</div>
            </div>
            <div class="lt-mile-node" data-dc-node="2">
              <span class="lt-mile-dot"></span>
              <div style="font-size:12px;font-weight:600;color:#D91B28">Oct 14</div>
              <div class="lt-kicker" style="color:#1D1D1F">Picked back up</div>
            </div>
          </div>
          <div class="lt-well lt-swap" data-dc-note style="padding:10px 13px;font-size:12px;color:#515154">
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
            <span class="lt-kicker">Orders vs Current Limit</span>
            <span style="font-size:11px;color:#D91B28;font-weight:600">Crosses limit in Q3</span>
          </div>
          <div class="lt-d1-bars">
            <div class="lt-d1-ceil"></div>
            ${heights.map((h, i) => `<span class="lt-d1-bar ${h > 56 ? 'is-over' : ''}" style="--h:${h}%;--d:${40 + i * 18}ms"></span>`).join('')}
          </div>
        </div>
      `);
    },

    /* 21. DEPTH 02 — 3 Routes Against August Target Cutoff */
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
          <div class="lt-d2-bar"><span style="width:38%;background:#1D1D1F;--d:80ms"></span></div>
        </div>
        <div class="lt-d2-row">
          <div class="lt-row-between" style="font-size:12.5px">
            <span style="font-weight:500;color:#515154">Hybrid setup</span>
            <span class="lt-kicker">8 mo · $2.4M</span>
          </div>
          <div class="lt-d2-bar"><span style="width:62%;background:#86868B;--d:180ms"></span></div>
        </div>
        <div class="lt-d2-row">
          <div class="lt-row-between" style="font-size:12.5px">
            <span style="font-weight:500;color:#515154">Build internally</span>
            <span class="lt-kicker">14 mo · $8.4M</span>
          </div>
          <div class="lt-d2-bar"><span style="width:92%;background:#C4C4CE;--d:280ms"></span></div>
        </div>
      </div>
    `),

    /* 22. DEPTH 03 — Interactive Split-Pane Evidence Inspector (NO Timer Overwrite!) */
    'so-depth-3': () => buildDepthShell(2, `
      <div class="lt-row-between">
        <div>
          <div class="lt-kicker">03 · Evidence</div>
          <div class="lt-heading" style="font-size:clamp(16px,2.4cqi,23px);margin-top:2px">Proof Behind the Recommendation</div>
        </div>
        <span class="lt-tag is-soft">3 Verified</span>
      </div>
      <div class="lt-depth-split">
        <div style="display:flex;flex-direction:column;gap:10px;min-height:0">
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
        <div class="lt-well lt-swap" data-d3-preview style="padding:18px;display:flex;flex-direction:column;justify-content:space-between;background:#FAFAFC">
          <div class="lt-row-between">
            <span class="lt-kicker">Demand Forecast</span>
            <span class="lt-tag is-red">+35% Confirmed</span>
          </div>
          <div class="lt-num lt-num-xl" style="margin:6px 0">+35<span class="lt-unit">% orders</span></div>
          <div class="lt-track" style="height:6px;margin:2px 0"><span style="--p:0.88;background:#D91B28"></span></div>
          <div style="font-size:12.5px;color:#515154;line-height:1.42">Top 18 customers confirmed Q3–Q4 volume well above current capacity.</div>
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
        <div class="lt-d4-row" data-d4-row="0">
          <div><div style="font-size:12.5px;font-weight:600">01 · Operations</div><div class="lt-kicker">Sign partner · May</div></div>
          <div class="lt-track"><span></span></div>
          <span class="lt-tag is-ink">May</span>
        </div>
        <div class="lt-d4-row" data-d4-row="1">
          <div><div style="font-size:12.5px;font-weight:600">02 · Finance</div><div class="lt-kicker">Release $600K · June</div></div>
          <div class="lt-track"><span></span></div>
          <span class="lt-tag is-soft">June</span>
        </div>
        <div class="lt-d4-row" data-d4-row="2">
          <div><div style="font-size:12.5px;font-weight:600">03 · Legal</div><div class="lt-kicker">Finalize terms · June</div></div>
          <div class="lt-track"><span></span></div>
          <span class="lt-tag is-soft">June</span>
        </div>
        <div class="lt-d4-row" data-d4-row="3">
          <div><div style="font-size:12.5px;font-weight:600">04 · Launch</div><div class="lt-kicker">+35% output · August</div></div>
          <div class="lt-track"><span style="background:#D91B28"></span></div>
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
          <div class="lt-rings-box" data-d5-ring style="width:104px;height:104px;flex-shrink:0">
            <svg viewBox="0 0 140 140" fill="none">
              <circle cx="70" cy="70" r="54" stroke="rgba(29,29,31,0.08)" stroke-width="11"/>
              <circle class="lt-ring-arc" cx="70" cy="70" r="54" stroke="#D91B28" stroke-width="11" stroke-linecap="round" style="--circ:339;--end:71"/>
            </svg>
            <div style="text-align:center"><div class="lt-num lt-num-md"><span data-d5-pct>79</span><span class="lt-unit">%</span></div><div class="lt-kicker" style="font-size:9px">ready</div></div>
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
            <div style="font-size:13px;font-weight:500;color:#1D1D1F;margin-top:3px">Unit costs rise more than 8%</div>
          </div>
          <div class="lt-well" style="flex:1;padding:14px 16px;display:flex;flex-direction:column;justify-content:center">
            <div style="font-size:10.5px;font-weight:600;color:#515154">Reconsider If</div>
            <div style="font-size:13px;font-weight:500;color:#1D1D1F;margin-top:3px">Orders dip below 70%</div>
          </div>
        </div>
      </div>
    `),

    /* 25. PERSPECTIVES — Interactive 3-Lens Focus */
    'so-perspectives': () => `
      <div class="lt-stage is-silk">
        <div class="lt-persp-wrap">
          <div class="lt-pill lt-reveal" style="--d:20ms">
            ${ICO.layers}
            <span>Same Decision <strong style="opacity:0.35;margin:0 4px">/</strong> Second Location</span>
          </div>

          <div class="lt-persp-grid">
            <div class="lt-card lt-persp-card is-focus lt-reveal" style="--d:60ms" data-persp-card="0">
              <div class="lt-row-between">
                <div class="lt-heading">Leadership</div>
                <span class="lt-tag is-ink">Approved</span>
              </div>
              <div class="lt-num lt-num-xl">+$1.8<span class="lt-unit">M/yr</span></div>
              <div class="lt-sys-row" style="font-size:12px">
                <span style="color:#515154">Payback</span>
                <span style="color:#1D1D1F;font-weight:600">2.1 years</span>
              </div>
            </div>

            <div class="lt-card lt-persp-card lt-reveal" style="--d:110ms" data-persp-card="1">
              <div class="lt-row-between">
                <div class="lt-heading">Your People</div>
                <span class="lt-tag is-soft">3 Next Steps</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px">
                <div class="lt-sys-row"><span style="color:#515154">Sign lease</span><span style="font-weight:600">Done</span></div>
                <div class="lt-sys-row"><span style="color:#515154">Hire 2 leads</span><span style="color:#D91B28;font-weight:500">In progress</span></div>
                <div class="lt-sys-row"><span style="color:#515154">Open doors</span><span style="color:#6E6E73">Aug 1</span></div>
              </div>
            </div>

            <div class="lt-card lt-persp-card lt-reveal" style="--d:160ms" data-persp-card="2">
              <div class="lt-row-between">
                <div class="lt-heading">Markets Eye</div>
                <span class="lt-tag is-red">Active</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px">
                <div class="lt-sys-row"><span style="color:#515154">3 quotes checked</span><span style="font-weight:600">Verified</span></div>
                <div class="lt-sys-row"><span style="color:#515154">Cash model</span><span>Live</span></div>
                <div class="lt-sys-row"><span style="color:#515154">Next check-in</span><span style="font-weight:600">Thu 2pm</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 26. CONTINUITY — Interactive 4-Chapter Engagement Memory + GPU Vernier Ruler */
    'so-continuity': () => {
      const ticks = Array.from({ length: 49 }, (_, i) => {
        const major = i % 16 === 0;
        return `<span class="lt-ruler-tick ${major ? 'is-major' : ''}" data-ct-tick="${i}"></span>`;
      }).join('');
      return `
        <div class="lt-stage is-horizon">
          <div class="lt-cont-wrap">
            <div class="lt-pill lt-reveal" style="--d:20ms">
              ${ICO.clock}
              <span>4 Connected Engagements <strong style="opacity:0.35;margin:0 4px">·</strong> One Memory</span>
            </div>
            <div class="lt-glass lt-cont-bar lt-reveal" style="--d:80ms">
              <div class="lt-cont-chapters">
                <div class="lt-cont-ch" data-ct-ch="0">
                  <div class="lt-kicker">01 · Audit</div>
                  <div style="font-size:13px;font-weight:600">Found Savings</div>
                  <div style="font-size:11px;color:#515154">Saved $240K</div>
                </div>
                <div class="lt-cont-ch" data-ct-ch="1">
                  <div class="lt-kicker">02 · Advisory</div>
                  <div style="font-size:13px;font-weight:600">Raised Margin</div>
                  <div style="font-size:11px;color:#515154">+$340K profit</div>
                </div>
                <div class="lt-cont-ch is-now" data-ct-ch="2">
                  <div class="lt-kicker" style="color:#D91B28">03 · Expansion</div>
                  <div style="font-size:13px;font-weight:600">Second Location</div>
                  <div style="font-size:11px;color:#515154">Built on prior work</div>
                </div>
                <div class="lt-cont-ch" data-ct-ch="3">
                  <div class="lt-kicker">04 · Next Move</div>
                  <div style="font-size:13px;font-weight:600">New Region</div>
                  <div style="font-size:11px;color:#6E6E73">Ready when you are</div>
                </div>
              </div>
              <div class="lt-ruler">${ticks}</div>
            </div>
          </div>
        </div>
      `;
    },

    /* 27. ENGAGEMENTS — Interactive Hub Synced With Page Engagement List */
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
              <div class="lt-eng-row ${idx === 1 ? 'is-focus' : ''}" data-eng-row="${idx}">
                <span style="font-size:13.5px;font-weight:500;color:#1D1D1F">${name}</span>
                <span class="lt-tag ${cls}">${status}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    },

    /* 28. SLATE TERMINAL — Crisp Scenario Fan (NO SMIL Conveyor Dots!) */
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
                  <stop offset="0%" stop-color="#D91B28" stop-opacity="0.14"/>
                  <stop offset="100%" stop-color="#D91B28" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <path class="lt-draw" style="--len:460;--d:80ms" d="M12 78 C 140 78, 280 94, 444 98" stroke="rgba(29,29,31,0.16)" stroke-width="1.6" stroke-linecap="round"/>
              <path class="lt-draw" style="--len:460;--d:140ms" d="M12 78 C 150 74, 290 66, 444 62" stroke="rgba(29,29,31,0.26)" stroke-width="1.7" stroke-linecap="round"/>
              <path class="lt-draw" style="--len:470;--d:200ms" d="M12 78 C 140 66, 290 46, 444 38" stroke="rgba(29,29,31,0.40)" stroke-width="1.8" stroke-linecap="round"/>
              <path d="M12 78 C 138 58, 278 26, 444 14 L 444 106 L 12 106 Z" fill="url(#ltTermGlow)"/>
              <path class="lt-draw" style="--len:490;--d:260ms" d="M12 78 C 138 58, 278 26, 444 14" stroke="#D91B28" stroke-width="2.5" stroke-linecap="round"/>
              <circle cx="12" cy="78" r="4" fill="#1D1D1F"/>
              <circle cx="444" cy="14" r="5" fill="#D91B28" stroke="#FFFFFF" stroke-width="2.2"/>
            </svg>
          </div>

          <div class="lt-term-knobs">
            <div class="lt-term-knob" data-term-knob="0">
              <div class="lt-row-between" style="font-size:11px"><span class="lt-kicker">Budget</span><span style="font-weight:500">$2.4M</span></div>
              <div class="lt-track"><span class="lt-bar-fill" style="--p:0.52;--d:180ms"></span></div>
            </div>
            <div class="lt-term-knob is-active" data-term-knob="1">
              <div class="lt-row-between" style="font-size:11px"><span class="lt-kicker">Timing</span><span style="font-weight:500">Q2 Start</span></div>
              <div class="lt-track"><span class="lt-bar-fill" style="--p:0.76;background:#D91B28;--d:250ms"></span></div>
            </div>
            <div class="lt-term-knob" data-term-knob="2">
              <div class="lt-row-between" style="font-size:11px"><span class="lt-kicker">Risk</span><span style="font-weight:500">Low</span></div>
              <div class="lt-track"><span class="lt-bar-fill" style="--p:0.88;background:#515154;--d:320ms"></span></div>
            </div>
          </div>
        </div>
      </div>
    `,

    /* 29. SPACE — Pure Sculptural Pearl-Silk Calm */
    'so-space': () => `
      <div class="lt-stage is-space-silk">
        <div class="lt-space-pill lt-reveal" style="--d:60ms">
          <span class="lt-space-emblem"></span>
          <span style="font-size:clamp(15px,2.4cqi,18px);font-weight:500;letter-spacing:-0.025em;color:#1D1D1F">Space</span>
          <span style="width:1px;height:16px;background:rgba(29,29,31,0.16)"></span>
          <span style="font-size:clamp(12px,1.8cqi,13.5px);color:#515154;letter-spacing:-0.01em">Forthcoming Frontier</span>
        </div>
      </div>
    `
  };

  /* ==========================================================================
     APPLE-PRECISION CHOREOGRAPHY & INTERACTION CONTROLLERS (ALL 29 SLOTS)
     ========================================================================== */
  function attachScene(id, stage) {
    // Wire clickable macOS sidebar inside #depth 01–05 to real page tabs
    if (id.startsWith('so-depth-')) {
      stage.querySelectorAll('[data-depth-nav]').forEach((item) => {
        item.addEventListener('click', () => {
          const targetIdx = Number(item.getAttribute('data-depth-nav'));
          const tab = document.getElementById(`so-tab-${targetIdx}`);
          if (tab && tab.getAttribute('aria-selected') !== 'true') {
            tab.click();
          }
        });
      });
    }

    switch (id) {
      /* 01. HERO */
      case 'so-hero': {
        const panels = [0, 1, 2].map(i => stage.querySelector(`[data-hero-panel="${i}"]`));
        const docks = [0, 1, 2].map(i => stage.querySelector(`[data-hero-dock="${i}"]`));
        const dockThumb = stage.querySelector('[data-hero-dock-thumb]');
        const opts = [0, 1].map(i => stage.querySelector(`[data-hero-opt="${i}"]`));
        const optIcos = [0, 1].map(i => stage.querySelector(`[data-hero-opt-ico="${i}"]`));
        const optTitles = [0, 1].map(i => stage.querySelector(`[data-hero-opt-title="${i}"]`));
        const optVals = [0, 1].map(i => stage.querySelector(`[data-hero-opt-val="${i}"]`));
        const prof = stage.querySelector('[data-hero-profit]');
        const pct = stage.querySelector('[data-hero-pct]');

        let activePanel = 1;
        const dockSpring = createSpring(1, { response: 0.36, dampingRatio: 0.94 }, (val) => {
          if (dockThumb) dockThumb.style.transform = `translate3d(${val * 100}%, 0, 0)`;
        });

        function selectPanel(idx, immediate = false) {
          const maxIdx = window.innerWidth <= 960 ? 1 : 2;
          activePanel = Math.max(0, Math.min(maxIdx, idx));
          panels.forEach((p, i) => p?.classList.toggle('is-guided', i === activePanel));
          docks.forEach((d, i) => d?.classList.toggle('is-active', i === activePanel));
          dockSpring.set(activePanel, immediate);
        }

        function selectOption(optIdx) {
          opts.forEach((o, i) => o?.classList.toggle('is-picked', i === optIdx));
          optIcos.forEach((ic, i) => {
            ic?.classList.toggle('is-ink', i === optIdx);
            ic?.classList.toggle('is-soft', i !== optIdx);
          });
          optTitles.forEach((t, i) => {
            if (!t) return;
            t.style.fontWeight = i === optIdx ? '600' : '500';
            t.style.color = i === optIdx ? '#1D1D1F' : '#515154';
          });
          optVals.forEach((v, i) => {
            if (v) v.style.color = i === optIdx ? '#1D1D1F' : '#6E6E73';
          });
        }

        const scene = createScene({
          onEnter() {
            selectPanel(1, true);
            animateValue(prof, 260, 340, 0, '+$', '', 840);
            animateValue(pct, 72, 94, 0, '', '', 840);
          },
          onSettleImmediate() {
            selectPanel(1, true);
            if (prof) prof.textContent = '+$340';
            if (pct) pct.textContent = '94';
          }
        });

        docks.forEach((d, i) => d?.addEventListener('click', (e) => {
          e.stopPropagation();
          scene.cancelDemo();
          selectPanel(i);
        }));

        panels.forEach((p, i) => p?.addEventListener('click', () => {
          scene.cancelDemo();
          selectPanel(i);
        }));

        opts.forEach((o, i) => o?.addEventListener('click', (e) => {
          e.stopPropagation();
          scene.cancelDemo();
          selectPanel(1);
          selectOption(i);
        }));

        window.addEventListener('resize', () => {
          if (window.innerWidth <= 960 && activePanel > 1) selectPanel(1, true);
        }, { passive: true });

        return scene;
      }

      /* 02. SYSTEM PANORAMA */
      case 'so-system': {
        const sides = [0, 1].map(i => stage.querySelector(`[data-sys-side="${i}"]`));
        const core = stage.querySelector('[data-sys-core]');
        const arc = stage.querySelector('[data-sys-arc]');
        const tabs = [0, 1, 2].map(i => stage.querySelector(`[data-sys-tab="${i}"]`));
        const thumb = stage.querySelector('[data-sys-thumb]');
        const lRows = [0, 1, 2].map(i => stage.querySelector(`[data-sys-row="${i}"]`));
        const rRows = [0, 1, 2].map(i => stage.querySelector(`[data-sys-mrow="${i}"]`));

        const segSpring = createSpring(0, { response: 0.36, dampingRatio: 0.96 }, (val) => {
          if (thumb) thumb.style.transform = `translate3d(${val * 100}%, 0, 0)`;
        });

        function selectPhase(idx, immediate = false) {
          tabs.forEach((t, i) => t?.classList.toggle('is-on', i === idx));
          segSpring.set(idx, immediate);
          sides.forEach(s => s?.classList.toggle('is-lit', idx === 0 || idx === 2));
          core?.classList.toggle('is-lit', idx === 1);
          lRows.forEach((r, i) => r?.classList.toggle('is-hi', i === idx));
          rRows.forEach((r, i) => r?.classList.toggle('is-hi', i === idx));
          if (arc) arc.style.transform = `rotate(${idx * 120}deg)`;
        }

        const scene = createScene({
          onEnter({ after }) {
            selectPhase(0, true);
            after(950, () => selectPhase(1));
          },
          onSettleImmediate() {
            selectPhase(1, true);
          }
        });

        tabs.forEach((t, i) => t?.addEventListener('click', () => {
          scene.cancelDemo();
          selectPhase(i);
        }));

        return scene;
      }

      /* 03. EXECUTIVE OVERVIEW — Pure GPU FLIP Fold (ZERO Layout Thrash!) */
      case 'so-executive': {
        const tabs = [0, 1].map(i => stage.querySelector(`[data-exec-tab="${i}"]`));
        const sideItems = [0, 1].map(i => stage.querySelector(`[data-exec-side="${i}"]`));
        const thumb = stage.querySelector('[data-exec-thumb]');
        const fold = stage.querySelector('[data-exec-fold]');
        const sigs = [0, 1].map(i => stage.querySelector(`[data-exec-sig="${i}"]`));

        const segSpring = createSpring(0, { response: 0.36, dampingRatio: 0.96 }, (val) => {
          if (thumb) thumb.style.transform = `translate3d(${val * 100}%, 0, 0)`;
        });

        function computeSignalOffsets() {
          if (!fold || !sigs[0] || !sigs[1]) return;
          const containerH = fold.clientHeight;
          const h0 = sigs[0].offsetHeight;
          const h1 = sigs[1].offsetHeight;
          const gap = 12;
          const totalH = h0 + h1 + gap;
          const topStart = Math.max(0, (containerH - totalH) / 2);
          const dy0 = Math.round(topStart - sigs[0].offsetTop);
          const dy1 = Math.round(topStart + h0 + gap - sigs[1].offsetTop);
          sigs[0].style.setProperty('--dy', `${dy0}px`);
          sigs[1].style.setProperty('--dy', `${dy1}px`);
        }

        function setFocused(focused, immediate = false) {
          computeSignalOffsets();
          const idx = focused ? 1 : 0;
          tabs.forEach((t, i) => t?.classList.toggle('is-on', i === idx));
          sideItems.forEach((s, i) => s?.classList.toggle('is-active', i === idx));
          segSpring.set(idx, immediate);
          fold?.classList.toggle('is-focused', focused);
        }

        const scene = createScene({
          onEnter({ after }) {
            setFocused(false, true);
            after(1050, () => setFocused(true));
          },
          onSettleImmediate() {
            setFocused(true, true);
          }
        });

        tabs.forEach((t, i) => t?.addEventListener('click', () => {
          scene.cancelDemo();
          setFocused(i === 1);
        }));
        sideItems.forEach((s, i) => s?.addEventListener('click', () => {
          scene.cancelDemo();
          setFocused(i === 1);
        }));

        if ('ResizeObserver' in window && fold) {
          new ResizeObserver(computeSignalOffsets).observe(fold);
        }

        return scene;
      }

      /* 04. PERFORMANCE — Live Apple iOS Switch */
      case 'so-performance': {
        const card = stage.querySelector('[data-perf-card]');
        const sw = stage.querySelector('[data-perf-sw]');
        const knob = stage.querySelector('[data-perf-knob]');
        const num = stage.querySelector('[data-perf-num]');
        let isSplit = false;

        const knobSpring = createSpring(0, { response: 0.30, dampingRatio: 0.88 }, (val) => {
          if (knob) knob.style.transform = `translate3d(${(val * 16).toFixed(2)}px, 0, 0)`;
        });

        function setSplit(on, immediate = false) {
          isSplit = on;
          card?.classList.toggle('is-split', on);
          sw?.classList.toggle('is-on', on);
          knobSpring.set(on ? 1 : 0, immediate);
        }

        const scene = createScene({
          onEnter({ after }) {
            setSplit(false, true);
            animateValue(num, 220, 340, 0, '+$', '', 800);
            after(950, () => setSplit(true));
          },
          onSettleImmediate() {
            setSplit(true, true);
            if (num) num.textContent = '+$340';
          }
        });

        sw?.addEventListener('click', () => {
          scene.cancelDemo();
          setSplit(!isSplit);
        });

        return scene;
      }

      /* 05. PORTFOLIO — Tactile Wallet Consolidation */
      case 'so-portfolio': {
        const wallet = stage.querySelector('[data-wallet]');
        const num = stage.querySelector('[data-wallet-num]');
        const toggle = stage.querySelector('[data-wallet-toggle]');
        let merged = false;

        function setMerged(next, animateNum = false) {
          merged = next;
          wallet?.classList.toggle('is-merged', next);
          if (toggle) {
            toggle.textContent = next ? 'Combined' : '2 Companies';
            toggle.classList.toggle('is-red', next);
          }
          if (animateNum && next) {
            animateValue(num, 120, 216, 0, 'Save $', '', 740);
          } else if (num) {
            num.textContent = next ? 'Save $216' : '$18K/mo + 42%';
            const unit = num.nextElementSibling;
            if (unit) unit.style.display = next ? '' : 'none';
          }
          if (next && num?.nextElementSibling) num.nextElementSibling.style.display = '';
        }

        const scene = createScene({
          onEnter({ after }) {
            merged = false;
            wallet?.classList.remove('is-merged');
            if (toggle) { toggle.textContent = '2 Companies'; toggle.classList.remove('is-red'); }
            if (num) num.textContent = 'Save $216';
            after(900, () => setMerged(true, true));
          },
          onSettleImmediate() {
            setMerged(true, false);
          }
        });

        wallet?.addEventListener('click', () => {
          scene.cancelDemo();
          setMerged(!merged, !merged);
        });

        return scene;
      }

      /* 06. MARKET — Porcelain Dial + Interactive Factor Rows */
      case 'so-market': {
        const rows = [0, 1, 2].map(i => stage.querySelector(`[data-mkt-row="${i}"]`));
        const score = stage.querySelector('[data-mkt-score]');

        function focusRow(idx) {
          rows.forEach((r, i) => r?.classList.toggle('is-spot', i === idx));
        }

        const scene = createScene({
          onEnter() {
            animateValue(score, 48, 82, 0, '', '', 840);
            focusRow(2);
          },
          onSettleImmediate() {
            if (score) score.textContent = '82';
            focusRow(2);
          }
        });

        rows.forEach((r, i) => r?.addEventListener('click', () => {
          scene.cancelDemo();
          focusRow(i);
        }));

        return scene;
      }

      /* 07. OPPORTUNITIES — Calm Unlock Cascade */
      case 'so-opportunities': {
        const top = stage.querySelector('[data-opp-top]');
        const hero = stage.querySelector('[data-opp-hero]');
        const val = stage.querySelector('[data-opp-val]');

        return createScene({
          onEnter({ after }) {
            top?.classList.add('is-spot');
            hero?.classList.remove('is-spot');
            after(720, () => {
              top?.classList.remove('is-spot');
              hero?.classList.add('is-spot');
              animateValue(val, 240, 600, 0, '+$', '', 780);
            });
          },
          onSettleImmediate() {
            top?.classList.remove('is-spot');
            hero?.classList.add('is-spot');
            if (val) val.textContent = '+$600';
          }
        });
      }

      /* 08. DECISION MATH — Interactive Spring Segmented Control */
      case 'so-decision-math': {
        const tabs = [0, 1, 2].map(i => stage.querySelector(`[data-dm-tab="${i}"]`));
        const thumb = stage.querySelector('[data-dm-thumb]');
        const opts = [0, 1, 2].map(i => stage.querySelector(`[data-dm-opt="${i}"]`));
        const icos = [0, 1, 2].map(i => stage.querySelector(`[data-dm-ico="${i}"]`));
        const tags = [0, 1, 2].map(i => stage.querySelector(`[data-dm-tag="${i}"]`));

        const segSpring = createSpring(0, { response: 0.36, dampingRatio: 0.96 }, (val) => {
          if (thumb) thumb.style.transform = `translate3d(${val * 100}%, 0, 0)`;
        });

        function selectPriority(idx, immediate = false) {
          tabs.forEach((t, i) => t?.classList.toggle('is-on', i === idx));
          segSpring.set(idx, immediate);
          opts.forEach((o, i) => o?.classList.toggle('is-win', i === idx));
          icos.forEach((ic, i) => {
            ic?.classList.toggle('is-red', i === idx);
            ic?.classList.toggle('is-soft', i !== idx);
          });
          tags.forEach((tg, i) => {
            tg?.classList.toggle('is-red', i === idx);
            tg?.classList.toggle('is-soft', i !== idx);
          });
        }

        const scene = createScene({
          onEnter({ after }) {
            selectPriority(1, true);
            after(880, () => selectPriority(0));
          },
          onSettleImmediate() {
            selectPriority(0, true);
          }
        });

        tabs.forEach((t, i) => t?.addEventListener('click', () => {
          scene.cancelDemo();
          selectPriority(i);
        }));
        opts.forEach((o, i) => o?.addEventListener('click', () => {
          scene.cancelDemo();
          selectPriority(i);
        }));

        return scene;
      }

      /* 09. SECOND OPINION — Clean Clause Inspection */
      case 'so-second-opinion': {
        const rows = [0, 1, 2].map(i => stage.querySelector(`[data-so-row="${i}"]`));
        const status = stage.querySelector('[data-so-status]');
        const ico0 = stage.querySelector('[data-so-ico="0"]');
        const ico2 = stage.querySelector('[data-so-ico="2"]');

        function settleDone() {
          rows[0]?.classList.add('is-checked');
          ico0?.classList.remove('is-soft'); ico0?.classList.add('is-ink');
          rows[1]?.classList.add('is-flagged');
          rows[2]?.classList.add('is-checked');
          ico2?.classList.remove('is-soft'); ico2?.classList.add('is-ink');
          if (status) { status.className = 'lt-tag is-red'; status.textContent = '1 term flagged'; }
        }

        return createScene({
          onEnter({ after }) {
            after(260, () => {
              rows[0]?.classList.add('is-checked');
              ico0?.classList.remove('is-soft'); ico0?.classList.add('is-ink');
            });
            after(660, () => {
              rows[1]?.classList.add('is-flagged');
              if (status) { status.className = 'lt-tag is-red'; status.textContent = '1 term flagged'; }
            });
            after(1060, () => {
              rows[2]?.classList.add('is-checked');
              ico2?.classList.remove('is-soft'); ico2?.classList.add('is-ink');
            });
          },
          onSettleImmediate: settleDone
        });
      }

      /* 10. ACTION SPACE — Domino Wave + Interactive Step Focus */
      case 'so-action-space': {
        const dots = [...stage.querySelectorAll('[data-as-dot]')];
        const steps = [1, 2, 3].map(n => stage.querySelector(`[data-as-step="${n}"]`));
        let isolated = 0;

        function lightAll() {
          isolated = 0;
          dots.forEach((d) => {
            const w = Number(d.dataset.asDot);
            d.classList.remove('is-dim');
            d.classList.add(`is-w${w}`);
          });
          steps.forEach(s => s?.classList.add('is-lit'));
        }

        function toggleWave(w) {
          if (isolated === w) {
            lightAll();
            return;
          }
          isolated = w;
          dots.forEach((d) => {
            const dw = Number(d.dataset.asDot);
            d.classList.add(`is-w${dw}`);
            d.classList.toggle('is-dim', dw !== w);
          });
          steps.forEach((s, i) => s?.classList.toggle('is-lit', i + 1 === w));
        }

        const scene = createScene({
          onEnter({ after }) {
            const lightWave = (w) => {
              dots.forEach(d => { if (Number(d.dataset.asDot) === w) d.classList.add(`is-w${w}`); });
              steps[w - 1]?.classList.add('is-lit');
            };
            after(200, () => lightWave(1));
            after(620, () => lightWave(2));
            after(1040, () => lightWave(3));
          },
          onSettleImmediate: lightAll
        });

        steps.forEach((s, i) => s?.addEventListener('click', () => {
          scene.cancelDemo();
          toggleWave(i + 1);
        }));

        return scene;
      }

      /* 11. DYNAMIC PLANNING — 100% GPU translate3d Rebalancing */
      case 'so-dynamic-planning': {
        const stack = stage.querySelector('[data-dyn-stack]');
        const cash = stage.querySelector('[data-dyn-cash]');
        const toggle = stage.querySelector('[data-dyn-toggle]');
        let shifted = false;

        function setShifted(next, animate = true) {
          shifted = next;
          stack?.classList.toggle('is-shifted', next);
          if (toggle) {
            toggle.textContent = next ? 'Plan updated' : 'Original plan';
            toggle.classList.toggle('is-red', next);
          }
          if (next) {
            animateValue(cash, 0, 240, 0, '+$', '', animate ? 760 : 0);
          } else if (cash) {
            cash.textContent = '+$0';
          }
        }

        const scene = createScene({
          onEnter({ after }) {
            setShifted(false, false);
            after(950, () => setShifted(true, true));
          },
          onSettleImmediate() {
            setShifted(true, false);
          }
        });

        toggle?.addEventListener('click', () => {
          scene.cancelDemo();
          setShifted(!shifted, true);
        });

        return scene;
      }

      /* 12. NEW UNDERTAKING — Clean 3-Step Cascade (NO Typewriter!) */
      case 'so-new-undertaking': {
        const tiles = [0, 1, 2].map(i => stage.querySelector(`[data-nu-tile="${i}"]`));

        const scene = createScene({
          onEnter({ after }) {
            after(280, () => tiles[0]?.classList.add('is-shown'));
            after(420, () => tiles[1]?.classList.add('is-shown'));
            after(560, () => tiles[2]?.classList.add('is-shown'));
          },
          onSettleImmediate() {
            tiles.forEach(t => t?.classList.add('is-shown'));
          }
        });

        tiles.forEach((t, i) => t?.addEventListener('click', () => {
          scene.cancelDemo();
          tiles.forEach((el, j) => {
            el?.classList.add('is-shown');
            el?.classList.toggle('is-active', j === i);
          });
        }));

        return scene;
      }

      /* 13. CAPABILITY ATLAS — Interactive 2x2 Route Selection */
      case 'so-capability-atlas': {
        const tiles = [0, 1, 2, 3].map(i => stage.querySelector(`[data-ca-tile="${i}"]`));
        const status = stage.querySelector('[data-ca-status]');

        function pickRoute(idx) {
          tiles.forEach((t, i) => {
            t?.classList.remove('is-scan');
            t?.classList.toggle('is-picked', i === idx);
          });
          if (status) {
            status.className = idx === 2 ? 'lt-tag is-red' : 'lt-tag is-soft';
            status.textContent = idx === 2 ? 'Best fit' : '4 Routes';
          }
        }

        const scene = createScene({
          onEnter({ after }) {
            after(200, () => tiles[0]?.classList.add('is-scan'));
            after(480, () => { tiles[0]?.classList.remove('is-scan'); tiles[1]?.classList.add('is-scan'); });
            after(760, () => { tiles[1]?.classList.remove('is-scan'); pickRoute(2); });
          },
          onSettleImmediate() {
            pickRoute(2);
          }
        });

        tiles.forEach((t, i) => t?.addEventListener('click', () => {
          scene.cancelDemo();
          pickRoute(i);
        }));

        return scene;
      }

      /* 14. CONTEXT — Shared Brief Cascade Sync */
      case 'so-context': {
        const rows = [0, 1, 2].map(i => stage.querySelector(`[data-ctx-row="${i}"]`));
        const icos = [0, 1, 2].map(i => stage.querySelector(`[data-ctx-ico="${i}"]`));
        const count = stage.querySelector('[data-ctx-count]');
        const label = stage.querySelector('[data-ctx-label]');

        function syncRow(i) {
          rows[i]?.classList.add('is-done');
          icos[i]?.classList.remove('is-soft');
          icos[i]?.classList.add('is-ink');
          if (count) {
            count.textContent = `${i + 1} / 3 Synced`;
            if (i === 2) count.className = 'lt-tag is-ink';
          }
          if (label && i === 2) label.textContent = 'All synced';
        }

        return createScene({
          onEnter({ after }) {
            [0, 1, 2].forEach((i) => after(340 + i * 280, () => syncRow(i)));
          },
          onSettleImmediate() {
            [0, 1, 2].forEach(syncRow);
          }
        });
      }

      /* 15. RESULTS — Dual Precision Rings (Draw Once, Rest Cleanly) */
      case 'so-results': {
        const box = stage.querySelector('[data-res-rings]');
        const pct = stage.querySelector('[data-res-pct]');
        const val = stage.querySelector('[data-res-val]');

        return createScene({
          onEnter({ after }) {
            after(100, () => {
              box?.classList.add('is-filled');
              animateValue(pct, 60, 113, 0, '', '', 920);
              animateValue(val, 180, 340, 0, '+$', '', 920);
            });
          },
          onSettleImmediate() {
            box?.classList.add('is-filled');
            if (pct) pct.textContent = '113';
            if (val) val.textContent = '+$340';
          }
        });
      }

      /* 16. CONTACT CONTEXT — Clean Message Arrival */
      case 'so-contact-context': {
        const client = stage.querySelector('[data-msg-client]');
        const me = stage.querySelector('[data-msg-me]');
        const body = stage.querySelector('[data-msg-body]');
        const replyHtml = `<div>$180K above market. Counter-offer attached.</div><div style="display:inline-flex;align-items:center;gap:6px;margin-top:7px;padding:4px 10px;border-radius:999px;background:#F3F3F7;font-size:11px;color:#1D1D1F;font-weight:500">${ICO.doc}<span>Counter-Offer.pdf</span></div>`;

        return createScene({
          onEnter({ after }) {
            after(180, () => client?.classList.add('is-shown'));
            after(580, () => me?.classList.add('is-shown'));
            after(1280, () => swapContent(body, replyHtml));
          },
          onSettleImmediate() {
            client?.classList.add('is-shown');
            me?.classList.add('is-shown');
            if (body) body.innerHTML = replyHtml;
          }
        });
      }

      /* 17. MEETINGS — Sequential Preparation Check-Off */
      case 'so-meetings': {
        const rows = [0, 1, 2].map(i => stage.querySelector(`[data-mtg-row="${i}"]`));
        return createScene({
          onEnter({ after }) {
            [0, 1, 2].forEach((i) => after(280 + i * 280, () => rows[i]?.classList.add('is-checked')));
          },
          onSettleImmediate() {
            rows.forEach(r => r?.classList.add('is-checked'));
          }
        });
      }

      /* 18. DEPARTMENTAL WORK — Pure GPU scaleX Resolution */
      case 'so-departmental-work': {
        const ops = stage.querySelector('[data-dept-ops]');
        const bar = stage.querySelector('[data-dept-bar]');
        const tag = stage.querySelector('[data-dept-tag]');
        let resolved = false;

        function setResolved(next) {
          resolved = next;
          ops?.classList.toggle('is-resolved', next);
          if (bar) {
            bar.style.setProperty('--p', next ? '0.86' : '0.50');
            bar.style.background = next ? '#1D1D1F' : '#D91B28';
          }
          if (tag) {
            tag.className = next ? 'lt-tag is-ink' : 'lt-tag is-red';
            tag.textContent = next ? 'Unblocked' : 'Needs help';
          }
        }

        const scene = createScene({
          onEnter({ after }) {
            setResolved(false);
            after(1050, () => setResolved(true));
          },
          onSettleImmediate() {
            setResolved(true);
          }
        });

        ops?.addEventListener('click', () => {
          scene.cancelDemo();
          setResolved(!resolved);
        });

        return scene;
      }

      /* 19. DECISION CONTINUITY — Interactive Milestone Scrubber */
      case 'so-decision-continuity': {
        const line = stage.querySelector('[data-dc-line]');
        const nodes = [0, 1, 2].map(i => stage.querySelector(`[data-dc-node="${i}"]`));
        const note = stage.querySelector('[data-dc-note]');
        const notes = [
          'Mar 4: Shortlisted 3 spaces — renting preserved $1.16M in cash.',
          'Apr 2: Paused cleanly during Q2 peak season — all models archived.',
          'Oct 14: March notes, numbers & options intact — zero rework.'
        ];
        const progs = ['0', '0.5', '1'];

        function selectMilestone(idx, animateSwap = true) {
          line?.style.setProperty('--prog', progs[idx]);
          nodes.forEach((n, i) => {
            n?.classList.toggle('is-passed', i < idx);
            n?.classList.toggle('is-now', i === idx);
          });
          if (note) {
            if (animateSwap) swapContent(note, notes[idx]);
            else note.textContent = notes[idx];
          }
        }

        const scene = createScene({
          onEnter({ after }) {
            after(180, () => selectMilestone(0, false));
            after(620, () => selectMilestone(1, true));
            after(1120, () => selectMilestone(2, true));
          },
          onSettleImmediate() {
            selectMilestone(2, false);
          }
        });

        nodes.forEach((n, i) => n?.addEventListener('click', () => {
          scene.cancelDemo();
          selectMilestone(i, true);
        }));

        return scene;
      }

      /* 20. DEPTH 01 — Demand Surge Wave (ZERO Flash!) */
      case 'so-depth-1': {
        const short = stage.querySelector('[data-d1-short]');
        return createScene({
          onEnter() {
            requestAnimationFrame(() => {
              stage.classList.add('is-animated');
              animateValue(short, 14, 35, 0, '+', '', 780);
            });
          },
          onResetHidden() {
            stage.classList.remove('is-animated');
          },
          onSettleImmediate() {
            stage.classList.add('is-animated');
            if (short) short.textContent = '+35';
          }
        });
      }

      /* 21. DEPTH 02 — Alternatives Cutoff */
      case 'so-depth-2': {
        return createScene({
          onEnter() {
            requestAnimationFrame(() => stage.classList.add('is-animated'));
          },
          onResetHidden() {
            stage.classList.remove('is-animated');
          },
          onSettleImmediate() {
            stage.classList.add('is-animated');
          }
        });
      }

      /* 22. DEPTH 03 — Pure Interactive Evidence Inspector (NO Timer Fight!) */
      case 'so-depth-3': {
        const items = [0, 1, 2].map(i => stage.querySelector(`[data-d3-item="${i}"]`));
        const preview = stage.querySelector('[data-d3-preview]');
        const panes = [
          `<div class="lt-row-between"><span class="lt-kicker">Demand Forecast</span><span class="lt-tag is-red">+35% Confirmed</span></div><div class="lt-num lt-num-xl" style="margin:6px 0">+35<span class="lt-unit">% orders</span></div><div class="lt-track" style="height:6px;margin:2px 0"><span style="--p:0.88;background:#D91B28"></span></div><div style="font-size:12.5px;color:#515154;line-height:1.42">Top 18 customers confirmed Q3–Q4 volume well above current capacity.</div>`,
          `<div class="lt-row-between"><span class="lt-kicker">Site Capacity Check</span><span class="lt-tag is-soft">96% Full</span></div><div class="lt-num lt-num-xl" style="margin:6px 0">96<span class="lt-unit">% ceiling</span></div><div class="lt-track" style="height:6px;margin:2px 0"><span style="--p:0.96;background:#1D1D1F"></span></div><div style="font-size:12.5px;color:#515154;line-height:1.42">Existing floor hits maximum safe output next quarter without outside help.</div>`,
          `<div class="lt-row-between"><span class="lt-kicker">Partner Quote</span><span class="lt-tag is-ink">Locked Rate</span></div><div class="lt-num lt-num-xl" style="margin:6px 0">$600<span class="lt-unit">K cap</span></div><div class="lt-track" style="height:6px;margin:2px 0"><span style="--p:0.72;background:#D91B28"></span></div><div style="font-size:12.5px;color:#515154;line-height:1.42">Vetted partner delivers +35% capacity in 4 months with zero new building.</div>`
        ];
        let current = 0;

        function selectEvidence(idx, animate = true) {
          if (idx === current && animate) return;
          current = idx;
          items.forEach((el, i) => {
            el?.classList.toggle('is-selected', i === idx);
            const ico = el?.querySelector('.lt-badge-ico');
            if (ico) {
              ico.classList.toggle('is-ink', i === idx);
              ico.classList.toggle('is-soft', i !== idx);
            }
          });
          if (preview) {
            if (animate) swapContent(preview, panes[idx]);
            else preview.innerHTML = panes[idx];
          }
        }

        items.forEach((el, i) => el?.addEventListener('click', () => selectEvidence(i, true)));

        return createScene({
          onEnter() {
            selectEvidence(current, false);
          },
          onSettleImmediate() {
            selectEvidence(0, false);
          }
        });
      }

      /* 23. DEPTH 04 — Sequential Action Chain */
      case 'so-depth-4': {
        const rows = [0, 1, 2, 3].map(i => stage.querySelector(`[data-d4-row="${i}"]`));
        return createScene({
          onEnter({ after }) {
            [0, 1, 2, 3].forEach((i) => after(120 + i * 240, () => rows[i]?.classList.add('is-done')));
          },
          onResetHidden() {
            rows.forEach(r => r?.classList.remove('is-done'));
          },
          onSettleImmediate() {
            rows.forEach(r => r?.classList.add('is-done'));
          }
        });
      }

      /* 24. DEPTH 05 — Readiness Ring */
      case 'so-depth-5': {
        const box = stage.querySelector('[data-d5-ring]');
        const pct = stage.querySelector('[data-d5-pct]');
        return createScene({
          onEnter() {
            requestAnimationFrame(() => {
              box?.classList.add('is-filled');
              animateValue(pct, 36, 79, 0, '', '', 840);
            });
          },
          onResetHidden() {
            box?.classList.remove('is-filled');
          },
          onSettleImmediate() {
            box?.classList.add('is-filled');
            if (pct) pct.textContent = '79';
          }
        });
      }

      /* 25. PERSPECTIVES — Interactive 3-Lens Focus */
      case 'so-perspectives': {
        const cards = [0, 1, 2].map(i => stage.querySelector(`[data-persp-card="${i}"]`));
        function focusCard(idx) {
          cards.forEach((c, i) => c?.classList.toggle('is-focus', i === idx));
        }

        cards.forEach((c, i) => {
          c?.addEventListener('click', () => focusCard(i));
          c?.addEventListener('pointerenter', () => {
            if (window.innerWidth > 720) focusCard(i);
          });
        });

        return createScene({
          onEnter() { focusCard(0); },
          onSettleImmediate() { focusCard(0); }
        });
      }

      /* 26. CONTINUITY — Interactive Vernier Ruler */
      case 'so-continuity': {
        const chs = [0, 1, 2, 3].map(i => stage.querySelector(`[data-ct-ch="${i}"]`));
        const ticks = [...stage.querySelectorAll('[data-ct-tick]')];
        const stops = [8, 22, 36, 46];

        function selectChapter(idx) {
          const stop = stops[idx];
          chs.forEach((c, i) => c?.classList.toggle('is-now', i === idx));
          ticks.forEach((t, i) => {
            t.classList.toggle('is-passed', i < stop);
            t.classList.toggle('is-now', i === stop);
          });
        }

        const scene = createScene({
          onEnter({ after }) {
            selectChapter(0);
            after(320, () => selectChapter(1));
            after(680, () => selectChapter(2));
          },
          onSettleImmediate() {
            selectChapter(2);
          }
        });

        chs.forEach((c, i) => c?.addEventListener('click', () => {
          scene.cancelDemo();
          selectChapter(i);
        }));

        return scene;
      }

      /* 27. ENGAGEMENTS — Synced Live With Page Engagement List */
      case 'so-engagements': {
        const rows = [...stage.querySelectorAll('[data-eng-row]')];
        function focusRow(idx) {
          rows.forEach((r, i) => r.classList.toggle('is-focus', i === idx));
        }

        rows.forEach((r, i) => {
          r.addEventListener('click', () => focusRow(i));
          r.addEventListener('pointerenter', () => focusRow(i));
        });

        // Live-sync with the real adjacent .so-engagement links
        const pageLinks = [...document.querySelectorAll('.so-engagement-list .so-engagement')];
        pageLinks.forEach((link, i) => {
          link.addEventListener('pointerenter', () => focusRow(i));
          link.addEventListener('focus', () => focusRow(i));
        });

        return createScene({
          onEnter() { focusRow(1); },
          onSettleImmediate() { focusRow(1); }
        });
      }

      /* 28. SLATE TERMINAL — Interactive Parameter Knobs */
      case 'so-slate-terminal': {
        const knobs = [...stage.querySelectorAll('[data-term-knob]')];
        function focusKnob(idx) {
          knobs.forEach((k, i) => k.classList.toggle('is-active', i === idx));
        }
        knobs.forEach((k, i) => k.addEventListener('click', () => focusKnob(i)));

        return createScene({
          onEnter() { focusKnob(1); },
          onSettleImmediate() { focusKnob(1); }
        });
      }

      default:
        return createScene({});
    }
  }

  /* ---------- Mount All 29 Instruments + Clean Viewport & Depth Lifecycle ---------- */
  function init() {
    const slots = document.querySelectorAll('.so-media[data-media-id]');
    if (!slots.length) return;

    const scenes = new Map();
    const depthScenes = new Map();
    const stages = [];

    slots.forEach((slot) => {
      const id = slot.getAttribute('data-media-id');
      const builder = BUILDERS[id];
      if (!builder) return;

      slot.innerHTML = builder();
      const stage = slot.firstElementChild;
      if (!stage) return;

      const scene = attachScene(id, stage);
      if (id.startsWith('so-depth-')) {
        stage.classList.add('is-live');
        const panel = slot.closest('.so-depth-panel');
        if (panel) depthScenes.set(panel, { stage, scene });
      } else {
        scenes.set(stage, scene);
      }

      stages.push({ id, slot, stage, scene });
    });

    if (reduced || !('IntersectionObserver' in window)) {
      stages.forEach(({ stage, scene }) => {
        stage.classList.add('is-live', 'is-animated');
        scene.settleImmediate();
      });
      return;
    }

    // One-shot calm entrance when each instrument enters view
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const stage = entry.target;
        stage.classList.add('is-live');
        scenes.get(stage)?.enter();
        io.unobserve(stage);
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -30px 0px' });

    stages.forEach(({ id, stage }) => {
      if (id.startsWith('so-depth-')) return;
      if (id === 'so-hero') {
        requestAnimationFrame(() => {
          stage.classList.add('is-live');
          scenes.get(stage)?.enter();
        });
        return;
      }
      io.observe(stage);
    });

    // Clean #depth section + tab synchronization (ZERO flash on tab switch!)
    const depthSection = document.getElementById('depth');
    if (depthSection && depthScenes.size) {
      let depthVisible = false;

      const syncDepth = () => {
        depthScenes.forEach(({ scene }, panel) => {
          if (!panel) return;
          const isOutgoing = panel.classList.contains('me-stage-outgoing');
          if (panel.hidden) {
            scene.resetHidden();
          } else if (depthVisible && !isOutgoing) {
            scene.enter();
          }
        });
      };

      new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          depthVisible = true;
          syncDepth();
        }
      }, { threshold: 0.16 }).observe(depthSection);

      depthScenes.forEach((_, panel) => {
        if (!panel) return;
        new MutationObserver(syncDepth).observe(panel, {
          attributes: true,
          attributeFilter: ['hidden', 'class']
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
