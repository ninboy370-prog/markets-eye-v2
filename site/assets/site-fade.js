/* Markets Eye — velvety page transition veil, font/layout lock, and arrival handoff. */
(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('me-js');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let leaving = false;
  let leaveTimer = 0;
  let readyTimer = 0;
  let arrivalTimer = 0;
  let resolveReady;

  window.__meWasArriving = root.classList.contains('me-arriving');
  window.__mePageReady = false;
  window.MarketsEyePageReady = new Promise(r => { resolveReady = r; });

  function markReady() {
    if (window.__mePageReady) return;
    window.__mePageReady = true;
    root.classList.add('me-page-ready');
    resolveReady();
    window.dispatchEvent(new CustomEvent('me:page-ready'));
  }

  const veil = document.createElement('div');
  veil.className = 'site-global-veil';
  veil.setAttribute('aria-hidden', 'true');
  if (typeof veil.showPopover === 'function') veil.setAttribute('popover', 'manual');
  document.body.append(veil);

  function reset() {
    clearTimeout(leaveTimer);
    clearTimeout(readyTimer);
    clearTimeout(arrivalTimer);
    leaving = false;
    veil.classList.remove('is-leaving');
    if (veil.matches(':popover-open')) {
      try { veil.hidePopover(); } catch (e) {}
    }
    root.classList.remove('me-arriving', 'me-revealing');
    markReady();
  }

  function arrive() {
    const fontsReady = Promise.race([
      document.fonts?.ready || Promise.resolve(),
      new Promise(r => setTimeout(r, 650))
    ]);

    if (!root.classList.contains('me-arriving') || reduced.matches) {
      root.classList.remove('me-arriving', 'me-revealing');
      fontsReady.then(() => {
        window.dispatchEvent(new CustomEvent('me:pre-reveal'));
        requestAnimationFrame(markReady);
      });
      return;
    }

    fontsReady.then(() => {
      if (!root.classList.contains('me-arriving') || root.classList.contains('me-revealing')) return;
      // Lock all stage heights & typography metrics WHILE still hidden behind opaque black
      // so zero layout shift can ever occur once the veil begins dissolving.
      window.dispatchEvent(new CustomEvent('me:pre-reveal'));
      requestAnimationFrame(() => requestAnimationFrame(() => {
        root.classList.add('me-revealing');
        // Release hero line-by-line motion right as the obsidian veil opens (~22% cleared)
        readyTimer = setTimeout(markReady, 210);
        arrivalTimer = setTimeout(reset, 960);
      }));
    });
  }

  function navigate(href) {
    const url = new URL(href, location.href);
    if (leaving) return;
    if (reduced.matches) {
      location.assign(url.href);
      return;
    }
    leaving = true;
    try { sessionStorage.setItem('me-nav-pending', '1'); } catch (e) {}
    if (veil.hasAttribute('popover')) {
      try { veil.showPopover(); } catch (e) { veil.removeAttribute('popover'); }
    }
    veil.classList.add('is-leaving');
    window.MarketsEyeScroll?.stop();
    leaveTimer = setTimeout(() => location.assign(url.href), 620);
  }

  window.MarketsEyeNavigate = navigate;
  arrive();

  addEventListener('pageshow', e => {
    if (e.persisted) {
      try { sessionStorage.removeItem('me-nav-pending'); } catch (err) {}
      reset();
    } else {
      arrive();
    }
  });

  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
    const rawHref = a.getAttribute('href') || '';
    if (rawHref.startsWith('#')) return;
    let u;
    try { u = new URL(a.href, location.href); } catch (err) { return; }
    if (u.protocol !== 'file:' && u.origin !== location.origin) return;
    if (u.pathname === location.pathname && u.search === location.search) return;
    if (reduced.matches) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    navigate(u.href);
  }, true);
})();
