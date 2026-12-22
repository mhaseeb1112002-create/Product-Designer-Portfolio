/* ------------------------------------------------------------------
   CONTENT TO FILL IN
   Anything left empty stays hidden on the site, so it is safe to go live.
   ------------------------------------------------------------------ */
const SITE = {
  photo: 'assets/haseeb.jpg',            // e.g. 'assets/haseeb.jpg', square, at least 288 x 288 px
  resume: 'assets/Muhammad-Haseeb-Resume.pdf',           // e.g. 'assets/Muhammad-Haseeb-Resume.pdf'
  linkedin: 'https://www.linkedin.com/in/muhammad-haseeb-ux/', // full LinkedIn address
  iecArticle: 'https://iec.org.pk/how-a-finance-graduate-landed-a-product-design-role-at-shufti-pro/', // full address of the IEC article
  iecStart: 'Feb 2026',         // e.g. 'Mar 2025'
  projects: {           // address of each case study
    'product-tour': '',
    'journey-builder': '',
    'website-pages': '',
    'iris-tax': 'https://www.behance.net/gallery/239163543/Iris-Tax-Filing-UX-Redesign-for-Simpler-Filing',
    'apply-one': 'https://www.behance.net/gallery/237671921/Apply-One-Centralized-University-Application-Portal',
  },
};

(() => {
  const R = document.querySelector('[data-root]'), $ = (q) => R.querySelector(q);

  /* ---------- content ---------- */
  const picture = (box, src, alt) => { const i = new Image(); i.src = src; i.alt = alt; box.replaceChildren(i); box.hidden = false; };
  if (SITE.photo) picture($('[data-photo]'), SITE.photo, 'Muhammad Haseeb');
  for (const k of ['resume', 'linkedin', 'iecArticle']) if (SITE[k]) { const a = $(`[data-link="${k}"]`); a.href = SITE[k]; a.hidden = false; }
  if (SITE.iecStart) $('[data-iec-start]').textContent = SITE.iecStart + ' – now';
  for (const [k, url] of Object.entries(SITE.projects)) if (url) { const p = $(`[data-project="${k}"]`); p.href = url; p.querySelector('.go').hidden = false; }

  /* ---------- dark mode ---------- */
  const tb = $('[data-theme-toggle]'), dark = () => document.documentElement.dataset.theme === 'dark';
  const label = () => tb.setAttribute('aria-label', dark() ? 'Switch to light mode' : 'Switch to dark mode');
  tb.addEventListener('click', () => { document.documentElement.dataset.theme = dark() ? 'light' : 'dark'; try { localStorage.theme = document.documentElement.dataset.theme; } catch (e) {} label(); }); label();

  /* ---------- phone demo ---------- */
  const steps = [
    ['Scan your ID', 'Lay it flat. We’ll take the photo for you.', 'Take photo'],
    ['Now a quick selfie', 'Look straight ahead and hold still.', 'Take selfie'],
    ['You’re verified', 'That’s it. Nothing else to fill in.', 'Try it again'],
  ];
  let n = 0; const nb = $('[data-demo-next]');
  nb.addEventListener('click', () => {
    n = (n + 1) % 3; [$('[data-demo-title]').textContent, $('[data-demo-text]').textContent, nb.textContent] = steps[n];
    R.querySelectorAll('[data-step]').forEach((e) => { e.hidden = +e.dataset.step !== n; });
    R.querySelectorAll('[data-bar]').forEach((e) => { e.style.background = n >= +e.dataset.bar ? '#1F4FD1' : ''; });
  });

  /* ---------- film: plays silently, sound is the visitor's choice ---------- */
  const v = $('[data-film-video]'), pb = $('[data-film-play]'), sb = $('[data-film-sound]'), calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  v.muted = true;
  v.addEventListener('play', () => { pb.textContent = 'Pause'; }); v.addEventListener('pause', () => { pb.textContent = 'Play film'; });
  pb.addEventListener('click', () => { if (v.paused) go(); else v.pause(); });
  sb.addEventListener('click', () => { v.muted = !v.muted; if (!v.muted) { v.currentTime = 0; go(); } sb.textContent = v.muted ? 'Sound on' : 'Sound off'; });
  const auto = () => { if (calm.matches) v.pause(); else go(); }; calm.addEventListener('change', auto); auto();

  /* ---------- motion ---------- */
  const all = (q) => [...R.querySelectorAll(q)], cl = (n) => Math.max(0, Math.min(1, n));
  const on = (el, e, f, o) => el.addEventListener(e, f, o);
  const clips = all('[data-clip]'); clips.forEach((c) => { c.muted = true; c.playsInline = true; });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Scroll: film tilt, stacking projects, text that fills in, active menu link.
  const se = document.scrollingElement, live = se.scrollHeight >= window.innerHeight * 1.3, film = R.querySelector('[data-film]'), pn = all('[data-pn]'), fw = all('.fw'), nav = all('.nav a');
  if (live) R.setAttribute('data-live', '');
  let queued = 0;
  const draw = () => {
    queued = 0;
    const H = window.innerHeight; if (se.scrollHeight < H * 1.3) return;
    const ft = film.offsetTop - window.scrollY; film.style.setProperty('--k', cl((ft - H * .12) / (H * .6)).toFixed(3));
    const wide = window.innerWidth > 800;
    pn.forEach((p, i) => { const n = pn[i + 1]; if (!n) return; const h = p.offsetHeight; p.style.setProperty('--c', wide ? cl(1 - (n.getBoundingClientRect().top - 84) / h).toFixed(3) : 0); });
    const a = fw[0].getBoundingClientRect().top, p = cl((H * .82 - a) / (H * .5)) * (fw.length + 4);
    fw.forEach((w, i) => w.style.setProperty('--o', (.22 + .78 * cl((p - i) / 4)).toFixed(2)));
    let cur = null; nav.forEach((l) => { const s = R.querySelector(l.getAttribute('href')); if (s && s.getBoundingClientRect().top < H * .5) cur = l; });
    nav.forEach((l) => l.toggleAttribute('data-on', l === cur));
  };
  const ask = () => { if (!queued) queued = requestAnimationFrame(draw); };
  on(window, 'scroll', ask, { passive: true }); on(window, 'resize', ask); draw();

  // Each project builds itself once, as it comes into view.
  if (live) {
    const near = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !e.target.played.length) { e.target.currentTime = 0.001; near.unobserve(e.target); } }), { rootMargin: '60% 0px' });
    const play = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { play.unobserve(e.target); e.target.playbackRate = .85; const q = e.target.play(); if (q && q.catch) q.catch(() => { e.target.load(); }); } }), { threshold: .5 });
    clips.forEach((c) => { near.observe(c); play.observe(c); });
  }

  // Pointer: depth on the project scenes and the phone.
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  all('[data-pn],[data-tilt]').forEach((el) => {
    const set = (x, y) => { el.style.setProperty('--px', x.toFixed(3)); el.style.setProperty('--py', y.toFixed(3)); };
    on(el, 'pointermove', (e) => { const b = el.getBoundingClientRect(); set((e.clientX - b.left) / b.width * 2 - 1, (e.clientY - b.top) / b.height * 2 - 1); });
    on(el, 'pointerleave', () => set(0, 0));
  });

  // Brackets: trail the pointer, then lock onto anything clickable. The normal cursor stays.
  const B = R.querySelector('[data-brk]'), c = { x: 0, y: 0, w: 30, h: 30 }; let mx = 0, my = 0, tgt = null, raf = 0, shown = false;
  const step = () => {
    const b = R.getBoundingClientRect(), z = b.width / R.offsetWidth || 1; let g;
    if (tgt && tgt.isConnected) { const q = tgt.getBoundingClientRect(); g = { x: (q.left - b.left) / z - 7, y: (q.top - b.top) / z - 7, w: q.width / z + 14, h: q.height / z + 14 }; }
    else g = { x: (mx - b.left) / z - 17, y: (my - b.top) / z - 17, w: 34, h: 34 };
    let d = 0; for (const k in c) { const e = g[k] - c[k]; c[k] += e * (shown ? .24 : 1); d += Math.abs(e); }
    shown = true; B.style.transform = `translate(${c.x}px,${c.y}px)`; B.style.width = c.w + 'px'; B.style.height = c.h + 'px';
    raf = d > .3 ? requestAnimationFrame(step) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
  const aim = (el) => {
    if (!el || !R.contains(el)) return; const hit = el.closest('a[href],button'); tgt = hit && (hit.querySelector('[data-lock]:not([hidden])') || hit);
    const z = el.closest('[data-bk]'); B.style.color = z ? z.dataset.bk : ''; B.style.opacity = 1; kick();
  };
  on(R, 'pointermove', (e) => { if (e.pointerType !== 'mouse') return; mx = e.clientX; my = e.clientY; aim(e.target); });
  on(R, 'pointerleave', () => { B.style.opacity = 0; shown = false; tgt = null; });
  on(window, 'scroll', () => { if (shown) aim(document.elementFromPoint(mx, my)); }, { passive: true });
})();
