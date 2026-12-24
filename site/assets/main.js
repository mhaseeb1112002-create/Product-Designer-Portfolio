/* ------------------------------------------------------------------
   CONTENT TO FILL IN
   Anything left empty stays hidden on the site, so it is safe to go live.
   ------------------------------------------------------------------ */
const SITE = {
  photo: 'assets/haseeb.jpg',            // e.g. 'assets/haseeb.jpg', square, at least 288 x 288 px
  resume: 'assets/Muhammad-Haseeb-Resume.pdf',           // e.g. 'assets/Muhammad-Haseeb-Resume.pdf'
  linkedin: 'https://www.linkedin.com/in/muhammad-haseeb-ux/',         // full LinkedIn address
  iecArticle: 'https://iec.org.pk/how-a-finance-graduate-landed-a-product-design-role-at-shufti-pro/',       // full address of the IEC article
  iecStart: 'Feb 2026',         // e.g. 'Mar 2025'
  projects: {           // address of each case study
    'product-tour': 'work/product-tour/',
    'journey-builder': 'work/journey-builder/',
    'website-pages': 'work/website-pages/',
    'homekite': 'https://www.behance.net/gallery/260441637/Homekite-Money-Transfer-App-%28Fintech-UX-Case-Study%29',
    'iris-tax': 'https://www.behance.net/gallery/239163543/Iris-Tax-Filing-UX-Redesign-for-Simpler-Filing',
    'apply-one': 'https://www.behance.net/gallery/237671921/Apply-One-Centralized-University-Application-Portal',
  },
};

(() => {
  const R = document.querySelector('[data-root]'), $ = (q) => R.querySelector(q);

  /* ---------- content ---------- */
  const picture = (box, src, alt) => { const i = new Image(); i.src = src; i.alt = alt; box.replaceChildren(i); box.hidden = false; };
  if (SITE.photo) picture($('[data-photo]'), SITE.photo, 'Muhammad Haseeb');
  for (const k of ['resume', 'linkedin', 'iecArticle']) if (SITE[k]) R.querySelectorAll(`[data-link="${k}"]`).forEach((a) => { a.href = SITE[k]; a.hidden = false; });
  if (SITE.iecStart) $('[data-iec-start]').textContent = SITE.iecStart + ' – now';
  for (const [k, url] of Object.entries(SITE.projects)) if (url) {
    const p = $(`[data-project="${k}"]`), go = p.querySelector('.go'); p.href = url; go.hidden = false;
    if (url.startsWith('http')) { p.target = '_blank'; p.rel = 'noopener'; if (url.includes('behance.net')) go.querySelector('[data-label]').textContent = 'View on Behance'; go.querySelector('svg').outerHTML = `<svg aria-hidden="true" class="header-icon-2" width="18" height="18" viewBox="0 -960 960 960" fill="currentColor"><path d="M182.15-114.02q-27.6 0-47.86-20.27-20.27-20.26-20.27-47.86v-595.7q0-27.7 20.27-48.03 20.26-20.34 47.86-20.34h242.78q14.43 0 24.25 10.01 9.82 10.02 9.82 24.49 0 14.48-9.82 24.18-9.82 9.69-24.25 9.69H182.15v595.7h595.7v-242.78q0-14.43 9.87-24.25t24.35-9.82q14.48 0 24.31 9.82 9.84 9.82 9.84 24.25v242.78q0 27.6-20.34 47.86-20.33 20.27-48.03 20.27h-595.7Zm595.7-615.33L411.37-362.63q-10.38 10.2-23.84 9.58-13.46-.62-23.66-10.82-10.2-10.2-10.2-23.75t10.2-23.75l366.48-366.48H553.07q-14.43 0-24.25-9.87T519-812.07q0-14.48 9.82-24.31 9.82-9.84 24.25-9.84h258.84q14.4 0 24.35 9.96 9.96 9.95 9.96 24.35v258.84q0 14.43-10.01 24.25-10.02 9.82-24.49 9.82-14.48 0-24.18-9.82-9.69-9.82-9.69-24.25v-176.28Z"/></svg>`; }
  }

  /* Links to the old site (/#/work/...) still lead somewhere. */
  const old = { 'product-tour': SITE.projects['product-tour'], 'journey-builder': SITE.projects['journey-builder'], 'website-audit': SITE.projects['website-pages'], 'iris-tax-filing': SITE.projects['iris-tax'], 'apply-one': SITE.projects['apply-one'] }[(location.hash.match(/^#\/work\/([\w-]+)/) || [])[1]];
  if (old) location.replace(old);

})();

/* ---------- behaviour ----------
   R is the page, T is where the light or dark theme is set. */
(function (R, T) {
  const all = (q) => [...R.querySelectorAll(q)], $ = (q) => R.querySelector(q), off = [], cl = (n) => Math.max(0, Math.min(1, n));
  const on = (el, e, f, o) => { el.addEventListener(e, f, o); off.push(() => el.removeEventListener(e, f, o)); };
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)'), se = document.scrollingElement, live = se.scrollHeight >= window.innerHeight * 1.3;
  const wait = (ms) => new Promise((r) => { const t = setTimeout(r, ms); off.push(() => clearTimeout(t)); });

  /* A button that briefly confirms what happened, right where you clicked. */
  const confirm = (b, text, icon) => {
    const l = b.querySelector('[data-label]'); if (!l || b.dataset.busy) return; const old = l.textContent, i = b.querySelector('[data-icon]'), d = b.querySelector('[data-icon-done]');
    b.dataset.busy = '1'; l.textContent = text; if (icon && i && d) { i.toggleAttribute('hidden', true); d.toggleAttribute('hidden', false); }
    wait(2000).then(() => { l.textContent = old; if (i && d) { i.toggleAttribute('hidden', false); d.toggleAttribute('hidden', true); } delete b.dataset.busy; });
  };

  /* Links without an address yet must not throw the visitor to the top of the page. */
  all('a[href="#"]').forEach((a) => on(a, 'click', (e) => { e.preventDefault(); confirm(a, 'Link not added yet'); }));

  /* Copy email */
  const cb = $('[data-copy]');
  on(cb, 'click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(cb.dataset.copy); } catch (x) { const t = document.createElement('textarea'); t.value = cb.dataset.copy; t.style.cssText = 'position:fixed;opacity:0'; R.append(t); t.select(); try { ok = document.execCommand('copy'); } catch (y) { ok = false; } t.remove(); cb.focus(); }
    confirm(cb, ok ? 'Copied' : 'Could not copy', ok);
  });

  /* Dark mode: icon and label say what the button will do */
  const tb = all('[data-theme-toggle]');
  const label = () => { const d = T.dataset.theme === 'dark'; tb.forEach((b) => { b.querySelector('[data-label]').textContent = d ? 'Light mode' : 'Dark mode'; b.setAttribute('aria-label', d ? 'Light mode' : 'Dark mode'); b.title = d ? 'Light mode' : 'Dark mode'; b.querySelector('[data-moon]').toggleAttribute('hidden', d); b.querySelector('[data-sun]').toggleAttribute('hidden', !d); }); };
  tb.forEach((b) => on(b, 'click', () => { T.dataset.theme = T.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.theme = T.dataset.theme; } catch (e) {} label(); })); label();

  /* Phone menu */
  const mb = $('[data-menu-button]'), mp = $('[data-menu]');
  const menu = (o, back) => { mp.toggleAttribute('hidden', !o); mb.setAttribute('aria-expanded', o); mb.querySelector('[data-label]').textContent = o ? 'Close' : 'Menu'; mb.querySelector('[data-icon]').toggleAttribute('hidden', o); mb.querySelector('[data-icon-done]').toggleAttribute('hidden', !o); if (back) mb.focus(); };
  on(mb, 'click', () => menu(mp.hidden)); mp.querySelectorAll('a').forEach((a) => on(a, 'click', () => menu(false)));
  on(window, 'keydown', (e) => { if (e.key === 'Escape' && !mp.hidden) menu(false, true); });
  on(window, 'pointerdown', (e) => { if (!mp.hidden && !e.composedPath().some((n) => n === mp || n === mb)) menu(false); });

  /* Phone demo: press, see it working, see the result, or go back */
  const steps = [
    ['Scan your ID', 'Lay it flat. We’ll take the photo for you.', 'Take photo', 'Scanning…'],
    ['Now a quick selfie', 'Look straight ahead and hold still.', 'Take selfie', 'Checking…'],
    ['You’re verified', 'That’s it. Nothing else to fill in.', 'Try it again', ''],
  ];
  let n = 0, busy = false; const nb = $('[data-demo-next]'), bb = $('[data-demo-back]'), stage = $('[data-demo]');
  const step = (k) => {
    n = k; $('[data-demo-title]').textContent = steps[k][0]; $('[data-demo-text]').textContent = steps[k][1]; $('[data-demo-count]').textContent = `Step ${k + 1} of 3`; nb.querySelector('[data-label]').textContent = steps[k][2];
    all('[data-step]').forEach((e) => { e.toggleAttribute('hidden', +e.dataset.step !== k); }); all('[data-bar]').forEach((e) => { e.style.background = k >= +e.dataset.bar ? '#1F4FD1' : '#E3E7EF'; }); bb.toggleAttribute('hidden', k !== 1);
  all('[data-note]').forEach((e) => { if (+e.dataset.note === k) e.setAttribute('aria-current', 'step'); else e.removeAttribute('aria-current'); });
  };
  on(nb, 'click', async () => {
    if (busy) return; if (n === 2) { step(0); return; }
    busy = true; nb.setAttribute('aria-disabled', 'true'); stage.dataset.state = 'busy'; nb.querySelector('[data-label]').textContent = steps[n][3]; nb.querySelector('[data-spin]').toggleAttribute('hidden', false);
    await wait(900); nb.querySelector('[data-spin]').toggleAttribute('hidden', true); nb.removeAttribute('aria-disabled'); delete stage.dataset.state; step(n + 1); busy = false;
  });
  on(bb, 'click', () => { if (busy) return; step(0); nb.focus(); });

  /* Film: plays once without sound, stops off screen, ends on Replay */
  const v = $('[data-film-video]'), pb = $('[data-film-play]'), sb = $('[data-film-sound]'); let held = calm.matches;
  const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  const show = (b, name, text) => { b.querySelectorAll('[data-i]').forEach((i) => i.toggleAttribute('hidden', i.dataset.i !== name)); b.querySelector('[data-label]').textContent = text; };
  const film = () => { if (v.ended) show(pb, 'replay', 'Replay'); else if (v.paused) show(pb, 'play', 'Play'); else show(pb, 'pause', 'Pause'); show(sb, v.muted ? 'on' : 'off', v.muted ? 'Turn sound on' : 'Turn sound off'); };
  v.muted = true; v.loop = false; v.playsInline = true; ['play', 'pause', 'ended', 'volumechange'].forEach((e) => on(v, e, film)); film();
  on(pb, 'click', () => { if (v.paused || v.ended) { held = false; go(); } else { held = true; v.pause(); } });
  on(sb, 'click', () => { v.muted = !v.muted; if (!v.muted && v.paused) { held = false; go(); } });
  const seen = new IntersectionObserver(([e]) => { if (!e.isIntersecting) { if (!v.paused) v.pause(); } else if (!held && !v.ended) go(); }, { threshold: .15 }); seen.observe(v); off.push(() => seen.disconnect());

  /* Scroll: menu background, current section, back to top */
  const head = $('header'), nav = all('.nav a'), top = $('[data-top]'); let last = window.scrollY, up = false;
  /* One pill slides to the link you point at, then back to the section you are in */
  const ink = document.createElement('span'); ink.className = 'ink'; ink.setAttribute('aria-hidden', 'true'); $('.nav').prepend(ink); let here = null, hovering = false;
  const slide = (l) => { if (!l) { ink.style.opacity = 0; return; } if (ink.style.opacity !== '1') { ink.style.transition = 'opacity .2s'; requestAnimationFrame(() => requestAnimationFrame(() => { ink.style.transition = ''; })); } ink.style.opacity = 1; ink.style.width = l.offsetWidth + 'px'; ink.style.transform = `translateX(${l.offsetLeft}px)`; };
  nav.forEach((l) => on(l, 'pointerenter', () => { hovering = true; slide(l); })); on($('.nav'), 'pointerleave', () => { hovering = false; slide(here); });
  const place = () => {
    const y = window.scrollY, H = window.innerHeight; if (!live) return; if (Math.abs(y - last) > 6) { up = y < last; last = y; }
    head.toggleAttribute('data-scrolled', y > 8); top.toggleAttribute('data-show', up && y > H * 2);
    let cur = null; nav.forEach((l) => { const s = R.querySelector(l.getAttribute('href')); if (s && s.getBoundingClientRect().top < H * .5) cur = l; });
    nav.forEach((l) => { if (l === cur) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); }); here = cur; if (!hovering) slide(cur);
  };
  on(top, 'click', () => { window.scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); $('[data-home]').focus({ preventScroll: true }); });
  on(window, 'scroll', place, { passive: true }); place();

  const clips = all('[data-clip]'); clips.forEach((c) => { c.muted = true; c.playsInline = true; });
  if (calm.matches) return off;

  /* Motion on scroll: film tilt, stacking projects, text that fills in */
  const fl = $('[data-film]'), pn = all('[data-pn]'), fw = all('.fw');
  if (live) R.setAttribute('data-live', '');
  /* Hero and film glide towards the pointer and the scroll position, then the loop stops */
  const hero = $('[data-hero]'), aimAt = { mx: 0, my: 0, sy: 0, k: 0 }, now = { mx: 0, my: 0, sy: 0, k: 1 }; let gliding = 0, before = 0;
  const glide = (t) => {
    const dt = Math.min(50, t - before || 16); before = t; let move = 0;
    for (const n in now) { const d = aimAt[n] - now[n]; now[n] += d * (1 - Math.exp(-dt / (n === 'k' || n === 'sy' ? 110 : 190))); move = Math.max(move, Math.abs(d)); (n === 'k' ? fl : hero).style.setProperty('--' + n, now[n].toFixed(4)); }
    gliding = move > .0006 ? requestAnimationFrame(glide) : 0;
  };
  const ease = () => { const H = window.innerHeight; aimAt.k = cl((fl.offsetTop - window.scrollY - H * .12) / (H * .6)); aimAt.sy = cl(window.scrollY / H); if (!gliding) { before = performance.now(); gliding = requestAnimationFrame(glide); } };
  off.push(() => cancelAnimationFrame(gliding));
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    on(hero, 'pointermove', (e) => { const b = hero.getBoundingClientRect(); aimAt.mx = (e.clientX - b.left) / b.width * 2 - 1; aimAt.my = (e.clientY - b.top) / b.height * 2 - 1; ease(); });
    on(hero, 'pointerleave', () => { aimAt.mx = aimAt.my = 0; ease(); });
  }
  let queued = 0;
  const draw = () => {
    queued = 0; if (!live) return; const H = window.innerHeight, wide = window.innerWidth > 800;
    ease();
    pn.forEach((p, i) => { const x = pn[i + 1]; if (x) p.style.setProperty('--c', wide ? cl(1 - (x.getBoundingClientRect().top - 84) / p.offsetHeight).toFixed(3) : 0); });
    const p = cl((H * .9 - fw[0].getBoundingClientRect().top) / (H * .35)) * (fw.length + 4);
    fw.forEach((w, i) => w.style.setProperty('--o', (.6 + .4 * cl((p - i) / 4)).toFixed(2)));
  };
  const ask = () => { if (!queued) queued = requestAnimationFrame(draw); };
  on(window, 'scroll', ask, { passive: true }); on(window, 'resize', ask); draw();

  /* Each project builds itself once, as it comes into view */
  if (live) {
    const near = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !e.target.played.length) { e.target.currentTime = 0.001; near.unobserve(e.target); } }), { rootMargin: '60% 0px' });
    const play = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { play.unobserve(e.target); const q = e.target.play(); if (q && q.catch) q.catch(() => { e.target.load(); }); } }), { threshold: .5 });
    clips.forEach((c) => { near.observe(c); play.observe(c); }); off.push(() => { near.disconnect(); play.disconnect(); });
  }

  /* Mouse: slight depth on the scenes, and brackets that appear only on things you can click */
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return off;
  all('[data-pn],[data-tilt]').forEach((el) => {
    const set = (x, y) => { el.style.setProperty('--px', x.toFixed(3)); el.style.setProperty('--py', y.toFixed(3)); };
    on(el, 'pointermove', (e) => { const b = el.getBoundingClientRect(); set((e.clientX - b.left) / b.width * 2 - 1, (e.clientY - b.top) / b.height * 2 - 1); });
    on(el, 'pointerleave', () => set(0, 0));
  });
  const B = $('[data-brk]'), c = { x: 0, y: 0, w: 0, h: 0 }; let mx = 0, my = 0, tgt = null, raf = 0, shown = false;
  const frame = () => {
    raf = 0; if (!tgt || !tgt.isConnected) return; const b = R.getBoundingClientRect(), z = b.width / R.offsetWidth || 1, q = tgt.getBoundingClientRect(), p = shown ? 7 : 15;
    const g = { x: (q.left - b.left) / z - p, y: (q.top - b.top) / z - p, w: q.width / z + p * 2, h: q.height / z + p * 2 };
    let d = 0; for (const k in c) { const e = g[k] - c[k]; c[k] += e * (shown ? .4 : 1); d += Math.abs(e); }
    B.style.transform = `translate(${c.x}px,${c.y}px)`; B.style.width = c.w + 'px'; B.style.height = c.h + 'px'; B.style.opacity = 1;
    if (d > .3 || !shown) raf = requestAnimationFrame(frame); shown = true;
  };
  const hide = () => { tgt = null; shown = false; B.style.opacity = 0; };
  const aim = (el) => {
    const hit = el && R.contains(el) && el.closest('a[href],button'); if (!hit) { hide(); return; }
    tgt = hit.querySelector('[data-lock]:not([hidden])') || hit; const z = hit.closest('[data-bk]'); B.style.color = z ? z.dataset.bk : ''; if (!raf) raf = requestAnimationFrame(frame);
  };
  on(R, 'pointermove', (e) => { if (e.pointerType !== 'mouse') return; mx = e.clientX; my = e.clientY; aim(e.target); });
  on(R, 'pointerleave', hide); on(window, 'scroll', () => { if (shown) aim(R.getRootNode().elementFromPoint(mx, my)); }, { passive: true });
  off.push(() => cancelAnimationFrame(raf));
  return off;
})(document.querySelector("[data-root]"), document.documentElement);
