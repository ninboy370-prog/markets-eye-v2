/* Markets Eye — institutional navigation, keyboard/hover disclosure fixes, and mobile footer accordions. */
(() => {
  'use strict';
  const base = new URL('../', document.currentScript.src);
  const url = p => new URL(location.protocol === 'file:' ? (p ? `${p}/index.html` : 'index.html') : (p ? `${p}/` : './'), base).href;
  const item = (name, path, keywords = '') => ({ name, path, keywords });

  const commercial = {
    ...item('Commercial', 'services/commercial', 'business consulting'),
    children: [
      item('Growth', 'services/commercial/growth', 'revenue demand customers'),
      item('Profitability', 'services/commercial/profitability', 'profit margins economics'),
      item('Operations', 'services/commercial/operations', 'owner leverage systems'),
      item('Expansion', 'services/commercial/expansion', 'capital new markets')
    ]
  };
  const slate = {
    name: 'Slate',
    path: null,
    keywords: 'technology',
    children: [
      item('Slate One', 'technology/slate-one', 'slate one slate for businesses client environment dashboard'),
      item('Slate Terminal', 'technology/slate-terminal', 'commercial strategy engine intelligence terminal')
    ]
  };
  const contact = item('Contact', 'contact', 'email enquiries');
  const client = item('Client Login', 'client-login', 'sign in access');
  const home = item('Home', '');

  const groups = [
    {
      id: 'firm',
      name: 'Firm',
      label: 'Markets Eye',
      description: 'Markets Eye is an independent consulting and intelligence firm, working with business owners and organizations on matters requiring extensive diligence, informed judgment and considered action.',
      links: [item('About', 'firm/about', 'company institution'), item('Careers', 'firm/careers', 'jobs employment'), contact]
    },
    {
      id: 'engagements',
      name: 'Engagements',
      description: 'The arrangements through which Markets Eye undertakes independent examinations, provides continuing counsel, works on location and prepares important decisions.',
      links: [
        item('Audit', 'engagements/audit', 'business audit investigation diligence evidence'),
        item('Private Advisory', 'engagements/private-advisory', 'continuing counsel client relationship'),
        item('Extended Advisory', 'engagements/extended-advisory', 'broader mandate organizational involvement'),
        item('Executive Session', 'engagements/executive-session', 'decision briefing senior working session'),
        item('Flyout', 'engagements/flyout', 'on location field examination onsite travel'),
        item('Summit', 'engagements/summit', 'master eye summit collective working programme convening')
      ]
    },
    {
      id: 'services',
      name: 'Services',
      description: 'Work across operating businesses, portfolios and institutions, examining their individual circumstances and the relationships between commercial matters.',
      links: [
        item('Portfolios', 'services/portfolios', 'holdings operating companies'),
        item('Institutions', 'services/institutions', 'corporations family offices groups'),
        commercial
      ]
    },
    {
      id: 'publications',
      name: 'Publications',
      description: 'Research, observations and analysis of markets, businesses and the changing commercial environment.',
      links: [item('Observatory', 'publications/observatory', 'insights research intelligence articles')]
    },
    {
      id: 'technology',
      name: 'Technology & Infrastructure',
      description: 'The systems, working environments and standards underpinning Markets Eye’s approach to intelligence, analysis and professional work.',
      links: [
        slate,
        item('Space', 'technology/space', 'research development frontier keynote future'),
        item('Standards', 'technology/standards', 'evidence methodology')
      ]
    },
    {
      id: 'relationships',
      name: 'Relationships',
      description: 'Professional relationships with independent specialists, firms and people whose knowledge and capabilities can contribute to the work.',
      links: [
        item('Network', 'relationships/network', 'connections referrals'),
        item('Agencies', 'relationships/agencies', 'agency partnerships'),
        item('Professionals', 'relationships/professionals', 'experts specialists')
      ]
    }
  ];

  const searchIndex = [
    { ...home, category: 'Firm' },
    ...groups.flatMap(g => g.links.flatMap(l => [
      ...(l.path === null ? [] : [{ ...l, category: g.name }]),
      ...(l.children || []).map(c => ({ ...c, category: l.name }))
    ])),
    { ...client, category: 'Client access' },
    { ...item('Engagement Briefing', 'engagement-briefing'), category: 'Information' }
  ];

  const canonical = p => decodeURIComponent(p).replace(/\/index\.html$/, '/').replace(/\/$/, '');
  const current = p => p !== null && canonical(location.pathname) === canonical(new URL(url(p)).pathname);
  // Avoid double-underlining both "Firm" and top-right "Contact" when on /contact/.
  const currentGroup = current(contact.path)
    ? null
    : groups.find(g => g.links.some(l => current(l.path) || (l.children || []).some(c => current(c.path))));

  const E = (tag, attrs = {}, text = '') => {
    const n = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v != null && v !== false) n.setAttribute(k, v === true ? '' : v);
    });
    n.textContent = text;
    return n;
  };
  const btn = (text, cls, attrs = {}) => E('button', { type: 'button', class: cls, ...attrs }, text);
  const link = (l, cls = 'me-link') => E('a', { href: url(l.path), class: cls, 'aria-current': current(l.path) ? 'page' : null }, l.name);
  const label = s => E('p', { class: 'me-kicker' }, s);

  const svg = {
    menu: 'M2 8h28M2 16h28',
    close: 'M5 5l14 14M19 5L5 19',
    back: 'M15 5l-7 7 7 7',
    next: 'M9 5l7 7-7 7',
    search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0zm-2 5 6 6'
  };
  const icon = key => `<svg viewBox="0 0 ${key === 'menu' ? 32 : 24} 24" fill="none" aria-hidden="true"><path d="${svg[key]}"/></svg>`;
  const ib = (name, key, cls = 'me-icon') => {
    const b = btn('', cls, { 'aria-label': name });
    b.innerHTML = icon(key);
    return b;
  };

  const header = E('header', { class: 'me-header', 'aria-label': 'Site header' });
  const row = E('div', { class: 'me-header-row' });
  const brand = E('a', { class: 'me-brand', href: url(''), 'aria-label': 'Markets Eye — home' });
  brand.append(E('img', { src: new URL('assets/markets-eye-logo.svg', base).href, alt: 'Markets Eye', width: 324, height: 117 }));

  const nav = E('nav', { class: 'me-nav', 'aria-label': 'Primary navigation' });
  const triggers = new Map();
  groups.forEach(g => {
    const b = btn(g.name, 'me-trigger', {
      'aria-expanded': 'false',
      'aria-controls': 'me-panel',
      'data-current': currentGroup === g ? 'true' : null
    });
    triggers.set(g.id, b);
    nav.append(b);
  });

  const utilities = E('div', { class: 'me-utilities' });
  const search = btn('Search', 'me-trigger', { 'aria-expanded': 'false', 'aria-controls': 'me-panel' });
  triggers.set('search', search);
  const contactLink = link(contact, 'me-contact');
  utilities.append(search, contactLink);

  const hamburger = ib('Open navigation', 'menu', 'me-icon me-hamburger');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-controls', 'me-mobile');
  row.append(brand, nav, utilities, hamburger);
  header.append(row);

  const panel = E('div', { id: 'me-panel', class: 'me-panel', 'aria-label': 'Navigation directory', 'data-native-scroll': '', hidden: true, inert: true });
  header.append(panel);
  const backdrop = E('div', { class: 'me-backdrop', 'aria-hidden': 'true', hidden: true });
  document.body.prepend(backdrop, header);
  const main = document.querySelector('main');

  const desktop = matchMedia('(min-width:1120px)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  let active = null, leaveTimer, hideTimer, gen = 0, pointerInside = false, suppress = null;
  let lastY = window.scrollY, direction = 0, travel = 0;

  const mobile = E('dialog', { id: 'me-mobile', class: 'me-mobile', 'aria-label': 'Site navigation', 'data-native-scroll': '' });
  const mobileTop = E('div', { class: 'me-mobile-top' });
  const back = ib('Back to menu', 'back');
  const mobileSearch = btn('Search', 'me-mobile-search');
  const close = ib('Close navigation', 'close');
  const mobileBody = E('div', { class: 'me-mobile-body', 'data-native-scroll': '' });
  mobileTop.append(back, mobileSearch, close);
  mobile.append(mobileTop, mobileBody);
  document.body.append(mobile);

  const inert = v => { if (main) main.inert = v; };
  const show = () => header.classList.remove('is-hidden');

  function scroll() {
    const y = Math.max(0, window.scrollY);
    const d = Math.sign(y - lastY);
    if (d && d !== direction) { travel = 0; direction = d; }
    travel += Math.abs(y - lastY);
    header.classList.toggle('is-scrolled', y > 12);
    if (y < 20 || active || mobile.open || header.contains(document.activeElement)) show();
    else if (travel > 14) header.classList.toggle('is-hidden', direction > 0 && y > 90);
    lastY = y;
    updateTone();
  }

  function updateTone() {
    const y = Math.min(innerHeight - 1, row.offsetHeight / 2);
    const x = innerWidth / 2;
    const candidates = [...document.querySelectorAll('main [data-header-tone], footer[data-header-tone]')];
    const sec = candidates.findLast(e => {
      const r = e.getBoundingClientRect();
      return r.top <= y && r.bottom > y && r.left <= x && r.right > x;
    });
    header.dataset.tone = sec?.dataset.headerTone || document.body.dataset.headerTone || 'light';
  }

  addEventListener('scroll', scroll, { passive: true });
  addEventListener('resize', updateTone, { passive: true });
  document.fonts?.ready.then(updateTone);

  function directory(g) {
    const wrap = E('div', { class: 'me-directory me-enter' });
    const intro = E('div', { class: 'me-intro' });
    const column = E('div', { class: 'me-column' });
    const links = E('div', { class: 'me-links' });
    intro.append(label(g.label || g.name), E('p', { class: 'me-description' }, g.description));
    column.append(label(g.name), links);
    wrap.append(intro, column);

    for (const l of g.links) {
      if (!l.children) { links.append(link(l)); continue; }
      const branch = E('div', { class: 'me-branch' });
      const a = l.path === null
        ? btn(l.name, 'me-link', { 'aria-controls': 'me-' + l.name.toLowerCase(), 'aria-expanded': 'false' })
        : link(l);
      const toggle = btn('+', 'me-disclosure', {
        'aria-label': 'Explore ' + l.name,
        'aria-expanded': 'false',
        'aria-controls': 'me-' + l.name.toLowerCase()
      });
      const children = E('div', { class: 'me-children', id: 'me-' + l.name.toLowerCase(), hidden: true });
      const childLinks = E('div', { class: 'me-links' });
      branch.append(a, toggle);
      children.append(label(l.name), childLinks);
      l.children.forEach(c => childLinks.append(link(c)));
      links.append(branch, children);

      let hoverOpenedAt = 0;

      const syncPanelHeight = open => {
        if (open) {
          requestAnimationFrame(() => {
            const needed = Math.max(330, children.offsetTop + children.scrollHeight + 65);
            wrap.style.minHeight = needed + 'px';
            if (active && panel.style.height !== 'auto') {
              panel.style.height = Math.min(wrap.scrollHeight, Math.max(0, innerHeight - row.offsetHeight)) + 'px';
            }
          });
        } else {
          wrap.style.minHeight = '';
        }
      };

      const set = (open, viaHover = false) => {
        const wasHidden = children.hidden;
        children.hidden = !open;
        toggle.textContent = open ? '−' : '+';
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', (open ? 'Collapse ' : 'Explore ') + l.name);
        if (l.path === null) a.setAttribute('aria-expanded', String(open));
        if (open && viaHover && wasHidden) hoverOpenedAt = performance.now();
        if (!open) hoverOpenedAt = 0;
        syncPanelHeight(open);
      };

      branch.addEventListener('pointerenter', e => {
        if (fine.matches && e.pointerType === 'mouse' && children.hidden) {
          set(true, true);
        }
      });

      const handleClick = e => {
        // If pointerenter opened this branch moments before the user finished clicking '+',
        // keep it open instead of immediately collapsing it.
        const justHoverOpened = !children.hidden && hoverOpenedAt && (performance.now() - hoverOpenedAt) < 480;
        if (justHoverOpened) {
          hoverOpenedAt = 0;
          set(true, false);
          return;
        }
        set(children.hidden, false);
      };

      toggle.addEventListener('click', handleClick);
      if (l.path === null) {
        a.addEventListener('click', handleClick);
        a.addEventListener('keydown', e => {
          if (['ArrowRight', 'ArrowDown'].includes(e.key)) {
            e.preventDefault();
            set(true, false);
            childLinks.firstChild?.focus();
          }
        });
      }
      toggle.addEventListener('keydown', e => {
        if (['ArrowRight', 'ArrowDown'].includes(e.key)) {
          e.preventDefault();
          set(true, false);
          childLinks.firstChild?.focus();
        }
      });
      children.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          toggle.focus();
        }
      });
    }

    if (g.id === 'firm') {
      const third = E('div', { class: 'me-third' });
      third.append(label('Client access'), link(client));
      wrap.append(third);
    }
    return wrap;
  }

  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  function score(q, l) {
    const n = norm(l.name);
    const hay = norm(`${l.name} ${l.category} ${l.keywords}`);
    return n === q ? 100 : n.startsWith(q) ? 80 : n.includes(q) ? 60 : q.split(/\s+/).every(w => hay.includes(w)) ? 30 : 0;
  }

  function searchView() {
    const form = E('form', { class: 'me-search-view me-enter', role: 'search' });
    const line = E('div', { class: 'me-search-line' });
    const field = E('input', { type: 'search', 'aria-label': 'Search Markets Eye', placeholder: 'Search Markets Eye', autocomplete: 'off', spellcheck: 'false' });
    const clear = ib('Clear search', 'close', 'me-icon me-clear');
    const submit = ib('Search', 'search');
    const status = E('p', { class: 'me-search-status', 'aria-live': 'polite', 'aria-atomic': 'true' });
    const results = E('div', { class: 'me-results' });
    submit.type = 'submit';
    line.append(field, clear, submit);
    form.append(line, status, results);
    let matches = [];

    function refresh() {
      const q = norm(field.value);
      clear.hidden = !q;
      results.replaceChildren();
      matches = q ? searchIndex.map(l => ({ l, s: score(q, l) })).filter(r => r.s).sort((a, b) => b.s - a.s).map(r => r.l) : [];
      status.textContent = !q ? 'Search the firm, engagements and capabilities.' : matches.length ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'}` : 'No results found. Try a different search.';
      matches.forEach(l => {
        const a = link(l, 'me-result');
        a.append(E('span', { class: 'me-result-type' }, l.category));
        results.append(a);
      });
    }

    field.addEventListener('input', refresh);
    clear.addEventListener('click', () => { field.value = ''; refresh(); field.focus(); });
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (matches.length) (window.MarketsEyeNavigate || (href => location.assign(href)))(url(matches[0].path));
    });
    field.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' && matches.length) { e.preventDefault(); results.firstChild.focus(); }
    });
    results.addEventListener('keydown', e => {
      const a = [...results.children];
      const i = a.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); a[Math.min(i + 1, a.length - 1)]?.focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); (i === 0 ? field : a[i - 1])?.focus(); }
    });
    refresh();
    return { form, field };
  }

  function openDesktop(id, focus = false) {
    if (!desktop.matches || mobile.open) return;
    clearTimeout(leaveTimer);
    clearTimeout(hideTimer);
    if (active === id) {
      if (focus) (panel.querySelector('input') || panel.querySelector('a,button'))?.focus();
      return;
    }
    const previous = panel.getBoundingClientRect().height;
    active = id;
    const epoch = ++gen;
    show();
    window.MarketsEyeScroll?.stop();
    triggers.forEach((b, key) => b.setAttribute('aria-expanded', String(key === id)));
    panel.hidden = false;
    panel.inert = false;
    backdrop.hidden = false;
    backdrop.getBoundingClientRect();
    backdrop.classList.add('is-open');
    header.classList.remove('is-closing');
    header.classList.add('is-open');
    inert(true);

    let view, field;
    if (id === 'search') {
      const s = searchView();
      view = s.form;
      field = s.field;
    } else {
      view = directory(groups.find(g => g.id === id));
    }

    panel.style.height = `${previous}px`;
    panel.replaceChildren(view);
    const target = view.scrollHeight;
    panel.getBoundingClientRect();
    panel.style.height = `${Math.min(target, Math.max(0, innerHeight - row.offsetHeight))}px`;
    setTimeout(() => {
      if (gen === epoch && active === id) panel.style.height = 'auto';
    }, reduced.matches ? 0 : 470);
    if (focus) (field || panel.querySelector('a,button'))?.focus({ preventScroll: true });
  }

  function closeDesktop(restore = false, immediate = false) {
    if (!active) {
      if (immediate && header.classList.contains('is-closing')) {
        clearTimeout(hideTimer);
        ++gen;
        panel.hidden = true;
        backdrop.hidden = true;
        panel.replaceChildren();
        header.classList.remove('is-closing');
        inert(false);
      }
      return;
    }
    clearTimeout(leaveTimer);
    clearTimeout(hideTimer);
    const previous = active;
    active = null;
    const epoch = ++gen;
    triggers.forEach(b => b.setAttribute('aria-expanded', 'false'));
    if (restore) {
      suppress = previous;
      triggers.get(previous)?.focus({ preventScroll: true });
    }
    panel.inert = true;
    inert(false);
    panel.style.height = `${panel.getBoundingClientRect().height}px`;
    panel.getBoundingClientRect();
    panel.style.height = '0px';
    header.classList.add('is-closing');
    header.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    hideTimer = setTimeout(() => {
      if (!active && gen === epoch) {
        panel.hidden = true;
        backdrop.hidden = true;
        panel.replaceChildren();
        header.classList.remove('is-closing');
      }
    }, immediate || reduced.matches ? 0 : 470);
  }

  triggers.forEach((b, id) => {
    b.addEventListener('pointerenter', e => { if (suppress !== id && fine.matches && e.pointerType === 'mouse') openDesktop(id); });
    b.addEventListener('pointerleave', () => { if (suppress === id) suppress = null; });
    b.addEventListener('click', () => { if (active === id && !fine.matches && id !== 'search') closeDesktop(true); else openDesktop(id, true); });
    b.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); openDesktop(id, true); } });
  });
  [brand, contactLink].forEach(a => a.addEventListener('pointerenter', () => { if (active && fine.matches) closeDesktop(); }));
  header.addEventListener('pointerenter', () => { pointerInside = true; clearTimeout(leaveTimer); });
  header.addEventListener('pointerleave', () => {
    pointerInside = false;
    suppress = null;
    if (active && !panel.contains(document.activeElement)) leaveTimer = setTimeout(() => closeDesktop(), 160);
  });
  backdrop.addEventListener('pointerdown', () => closeDesktop(true));
  backdrop.addEventListener('wheel', e => { e.preventDefault(); }, { passive: false });
  header.addEventListener('focusin', show);
  header.addEventListener('focusout', () => setTimeout(() => { if (active && !header.contains(document.activeElement) && !pointerInside) closeDesktop(); }, 0));

  header.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || !active) return;
    const t = triggers.get(active);
    const f = document.activeElement;
    const a = [...panel.querySelectorAll('a[href],button,input')].filter(x => !x.closest('[hidden]') && !x.disabled);
    const top = [brand, ...triggers.values(), contactLink];
    if (f === t && !e.shiftKey && a.length) { e.preventDefault(); a[0].focus(); }
    else if (f === a[0] && e.shiftKey) { e.preventDefault(); t.focus(); }
    else if (f === a.at(-1) && !e.shiftKey) { e.preventDefault(); const n = top[top.indexOf(t) + 1]; closeDesktop(); (n || brand).focus(); }
    else if (f === t && e.shiftKey) closeDesktop();
  });

  // Mobile dialog navigation
  let level = 'root', savedY = 0, rootY = 0, closing = false;
  function rootView(restore = false) {
    level = 'root';
    back.hidden = true;
    mobileSearch.hidden = false;
    mobileBody.replaceChildren();
    const list = E('nav', { class: 'me-mobile-root', 'aria-label': 'Primary navigation' });
    list.append(link(home, 'me-mobile-row'));
    groups.forEach(g => {
      const b = btn(g.name, 'me-mobile-row me-mobile-group', { 'data-group': g.id });
      b.insertAdjacentHTML('beforeend', icon('next'));
      b.addEventListener('click', () => { rootY = mobileBody.scrollTop; groupView(g); });
      list.append(b);
    });
    list.append(link(contact, 'me-mobile-row'));
    const lower = E('div', { class: 'me-mobile-bottom' });
    lower.append(label('Client access'), link(client, 'me-mobile-client'));
    mobileBody.append(list, lower);
    mobileBody.scrollTop = restore ? rootY : 0;
  }

  function groupView(g) {
    level = g.id;
    back.hidden = false;
    mobileSearch.hidden = true;
    mobileBody.replaceChildren();
    const view = E('div', { class: 'me-mobile-child me-enter' });
    const list = E('div', { class: 'me-mobile-links' });
    view.append(label(g.name), list);
    g.links.forEach(l => {
      if (!l.children) { list.append(link(l, 'me-mobile-row')); return; }
      const b = btn(l.name, 'me-mobile-row me-mobile-expand', { 'aria-expanded': 'false', 'aria-controls': 'me-mobile-' + l.name.toLowerCase() });
      b.insertAdjacentHTML('afterbegin', '<span class="me-plus" aria-hidden="true">+</span>');
      const sub = E('div', { class: 'me-mobile-sub', id: 'me-mobile-' + l.name.toLowerCase(), hidden: true });
      if (l.path !== null) sub.append(label('Overview'), link(l, 'me-sub-link'));
      sub.append(label(l.name));
      l.children.forEach(c => sub.append(link(c, 'me-sub-link')));
      b.addEventListener('click', () => {
        const open = sub.hidden;
        sub.hidden = !open;
        b.setAttribute('aria-expanded', String(open));
        b.querySelector('.me-plus').textContent = open ? '−' : '+';
      });
      list.append(b, sub);
    });
    const intro = E('div', { class: 'me-mobile-intro' });
    intro.append(label(g.label || g.name), E('p', {}, g.description));
    if (g.id === 'firm') intro.append(label('Client access'), link(client, 'me-mobile-client'));
    view.append(intro);
    mobileBody.append(view);
    mobileBody.scrollTop = 0;
    back.focus({ preventScroll: true });
  }

  function openMobile() {
    if (desktop.matches || mobile.open || closing) return;
    closeDesktop(false, true);
    window.MarketsEyeScroll?.stop();
    savedY = window.scrollY;
    rootY = 0;
    rootView();
    show();
    mobile.classList.remove('is-closing');
    mobile.showModal();
    document.documentElement.classList.add('me-mobile-open');
    hamburger.setAttribute('aria-expanded', 'true');
    inert(true);
    close.focus({ preventScroll: true });
  }

  function closeMobile(immediate = false) {
    if (!mobile.open || closing) return;
    closing = true;
    mobile.classList.add('is-closing');
    setTimeout(() => {
      mobile.close();
      document.documentElement.classList.remove('me-mobile-open');
      hamburger.setAttribute('aria-expanded', 'false');
      inert(false);
      window.scrollTo({ top: savedY, behavior: 'instant' });
      show();
      closing = false;
      if (!desktop.matches) hamburger.focus({ preventScroll: true });
    }, immediate || reduced.matches ? 0 : 240);
  }

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (mobile.open) { e.preventDefault(); e.stopPropagation(); closeMobile(); }
    else if (active) { e.preventDefault(); closeDesktop(true); }
  }, true);

  hamburger.addEventListener('click', openMobile);
  close.addEventListener('click', () => closeMobile());
  mobile.addEventListener('cancel', e => { e.preventDefault(); closeMobile(); });
  mobile.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (a && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey) closeMobile(true);
  });
  back.addEventListener('click', () => {
    const prior = level;
    rootView(true);
    (prior === 'search' ? mobileSearch : mobileBody.querySelector(`[data-group="${prior}"]`))?.focus({ preventScroll: true });
  });
  mobileSearch.addEventListener('click', () => {
    level = 'search';
    back.hidden = false;
    mobileSearch.hidden = true;
    mobileBody.replaceChildren();
    const s = searchView();
    mobileBody.append(s.form);
    mobileBody.scrollTop = 0;
    s.field.focus();
  });
  desktop.addEventListener('change', () => {
    if (desktop.matches && mobile.open) closeMobile(true);
    if (!desktop.matches) closeDesktop(false, true);
    show();
  });

  // Unified mobile collapsible footer accordions (< 768px)
  const footer = document.querySelector('.me-footer');
  if (footer) {
    const compactFooter = matchMedia('(max-width: 767px)');
    const cols = [...footer.querySelectorAll('.me-footer-col')];
    const items = cols.map((col, idx) => {
      const heading = col.querySelector('.me-footer-heading');
      const list = col.querySelector('.me-footer-list');
      if (!heading || !list) return null;
      const listId = list.id || `me-footer-list-${idx}`;
      list.id = listId;
      let toggle = col.querySelector('.me-footer-toggle');
      if (!toggle) {
        toggle = E('button', { type: 'button', class: 'me-footer-toggle', 'aria-expanded': 'false', 'aria-controls': listId });
        toggle.append(E('span', {}, heading.textContent.trim()), E('span', { class: 'me-footer-toggle-icon', 'aria-hidden': 'true' }, '+'));
        heading.after(toggle);
      }
      const iconEl = toggle.querySelector('.me-footer-toggle-icon');
      const setOpen = open => {
        list.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
        if (iconEl) iconEl.textContent = open ? '−' : '+';
      };
      toggle.addEventListener('click', () => setOpen(list.hidden));
      return { list, setOpen };
    }).filter(Boolean);

    const syncFooterMode = () => {
      if (compactFooter.matches) {
        items.forEach(it => it.setOpen(false));
      } else {
        items.forEach(it => { it.list.hidden = false; });
      }
    };
    syncFooterMode();
    compactFooter.addEventListener('change', syncFooterMode);
  }

  addEventListener('pageshow', () => {
    if (mobile.open) {
      mobile.close();
      mobile.classList.remove('is-closing');
      closing = false;
      document.documentElement.classList.remove('me-mobile-open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
    closeDesktop(false, true);
    inert(false);
    scroll();
  });
  scroll();
})();
