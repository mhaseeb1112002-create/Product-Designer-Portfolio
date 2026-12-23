/* Behaviour for the case study pages: theme, phone menu, copy email, clip. */
(() => {
  const R = document.querySelector('[data-root]'), T = document.documentElement, all = (q) => [...R.querySelectorAll(q)], $ = (q) => R.querySelector(q);
  const swap = (b, done) => { b.querySelector('[data-icon]').hidden = done; b.querySelector('[data-icon-done]').hidden = !done; };

  const tb = all('[data-theme-toggle]');
  const label = () => { const d = T.dataset.theme === 'dark'; tb.forEach((b) => { b.querySelector('[data-label]').textContent = b.title = d ? 'Light mode' : 'Dark mode'; b.querySelector('[data-moon]').hidden = d; b.querySelector('[data-sun]').hidden = !d; }); };
  tb.forEach((b) => b.addEventListener('click', () => { T.dataset.theme = T.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.theme = T.dataset.theme; } catch (e) {} label(); })); label();

  const mb = $('[data-menu-button]'), mp = $('[data-menu]');
  const menu = (o) => { mp.hidden = !o; mb.setAttribute('aria-expanded', o); mb.querySelector('[data-label]').textContent = o ? 'Close' : 'Menu'; swap(mb, o); };
  mb.addEventListener('click', () => menu(mp.hidden)); mp.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => menu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mp.hidden) { menu(false); mb.focus(); } });
  addEventListener('pointerdown', (e) => { if (!mp.hidden && !mp.contains(e.target) && !mb.contains(e.target)) menu(false); });

  const cb = $('[data-copy]'), cl = cb.querySelector('[data-label]');
  cb.addEventListener('click', async () => { let ok = true; try { await navigator.clipboard.writeText(cb.dataset.copy); } catch (e) { ok = false; } cl.textContent = ok ? 'Copied' : 'Could not copy'; swap(cb, ok); setTimeout(() => { cl.textContent = 'Copy email'; swap(cb, false); }, 2000); });

  const head = $('header'), top = () => head.toggleAttribute('data-scrolled', scrollY > 8); addEventListener('scroll', top, { passive: true }); top();

  const v = $('[data-clip]'); v.muted = true;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { const p = v.play(); if (p) p.catch(() => v.load()); }
})();
