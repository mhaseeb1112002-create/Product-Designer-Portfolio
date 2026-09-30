import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { canHover, reduced, useFitText, useParallax } from './hooks.js';
import { profile, projects } from './data.js';

export const NavCtx = createContext(() => {});
export const useGo = () => useContext(NavCtx);

/* ---------- Image with a labelled placeholder when the asset is missing ---------- */
export function Img({ src, alt, label, className = '', ...rest }) {
  const [ok, setOk] = useState(true);
  if (!ok) {
    return (
      <div className={`ph ${className}`} role="img" aria-label={alt}>
        <span>{label || alt}</span>
      </div>
    );
  }
  return <img className={className} src={src} alt={alt} loading="lazy" decoding="async" onError={() => setOk(false)} {...rest} />;
}

/* ---------- Link that triggers the page-transition curtain ---------- */
export function RLink({ to, children, ...rest }) {
  const go = useGo();
  return (
    <a
      href={'#' + to}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        go(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

/* ---------- Pill button with text roll + fill wipe ---------- */
export function Pill({ children, variant = 'ink', href, to, ...rest }) {
  const inner = (
    <span className="pill__roll" data-text={children}>
      <span>{children}</span>
    </span>
  );
  const cls = `pill pill--${variant}`;
  if (to) return <RLink to={to} className={cls} data-cursor="link" {...rest}>{inner}</RLink>;
  return <a className={cls} href={href} data-cursor="link" {...rest}>{inner}</a>;
}

/* ---------- Contextual cursor ---------- */
export function Cursor() {
  const ref = useRef(null);
  const label = useRef(null);
  useEffect(() => {
    if (!canHover()) return;
    document.documentElement.classList.add('has-cursor');
    const el = ref.current;
    const pos = { x: innerWidth / 2, y: innerHeight / 2, tx: innerWidth / 2, ty: innerHeight / 2 };
    let raf;
    const move = (e) => { pos.tx = e.clientX; pos.ty = e.clientY; el.classList.add('on'); };
    const leave = () => el.classList.remove('on');
    const over = (e) => {
      const t = e.target.closest?.('[data-cursor], a, button, input, textarea');
      const kind = t ? t.dataset.cursor || 'link' : '';
      el.dataset.kind = kind;
      label.current.textContent = t?.dataset.cursorLabel || ({ view: 'View', drag: 'Drag', zoom: 'Zoom', open: 'Open' }[kind] || '');
    };
    const down = () => el.classList.add('down');
    const up = () => el.classList.remove('down');
    const tick = () => {
      pos.x += (pos.tx - pos.x) * (reduced() ? 1 : 0.2);
      pos.y += (pos.ty - pos.y) * (reduced() ? 1 : 0.2);
      el.style.transform = `translate3d(${pos.x}px,${pos.y}px,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseleave', leave);
    addEventListener('mousedown', down);
    addEventListener('mouseup', up);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-cursor');
      removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.removeEventListener('mouseleave', leave);
      removeEventListener('mousedown', down);
      removeEventListener('mouseup', up);
    };
  }, []);
  return (
    <div className="cursor" ref={ref} aria-hidden="true" data-kind="">
      <div className="cursor__body"><span ref={label} /></div>
    </div>
  );
}

/* ---------- Nav ---------- */
const NAV_LINKS = [['Work', 'work'], ['About', 'about'], ['Experience', 'experience'], ['Contact', 'contact']];

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth' });
}

export function Nav({ theme, setTheme, onCase }) {
  const go = useGo();
  const [menu, setMenu] = useState(false);
  const jump = (id) => {
    setMenu(false);
    if (onCase) { window.__pendingScroll = id; go('/'); } else scrollToId(id);
  };
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menu);
    if (menu) window.__lenis?.stop(); else window.__lenis?.start();
    const k = (e) => e.key === 'Escape' && setMenu(false);
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [menu]);

  return (
    <>
      <header className="nav">
        <div className="nav__left">
          <RLink to="/" className="nav__mark" data-cursor="link" aria-label="Muhammad Haseeb — home">
            {profile.fullName}
          </RLink>
          {onCase && <RLink to="/" className="nav__back" data-cursor="link">← All work</RLink>}
        </div>
        <nav className="nav__links" aria-label="Sections">
          {NAV_LINKS.map(([label, id]) => (
            <a key={id} href={`#${id}`} data-cursor="link" onClick={(e) => { e.preventDefault(); jump(id); }}>
              <span data-text={label}>{label}</span>
            </a>
          ))}
        </nav>
        <div className="nav__right">
          <button
            className="nav__theme"
            data-cursor="link"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              {theme === 'dark' ? (
                <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" /></>
              ) : (
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
              )}
            </svg>
          </button>
          {profile.resume && <span className="nav__resume"><Pill href={profile.resume} variant="ink" target="_blank" rel="noreferrer">Résumé ↗</Pill></span>}
          <span className="nav__cta"><Pill href={`mailto:${profile.email}`} variant="cobalt">Get in touch</Pill></span>
          <button className="nav__menu" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="menu" data-cursor="link">
            <span>{menu ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </header>
      <div className={`menu ${menu ? 'on' : ''}`} id="menu" aria-hidden={!menu}>
        <ul>
          {NAV_LINKS.map(([label, id], i) => (
            <li key={id} style={{ '--i': i }}>
              <a href={`#${id}`} tabIndex={menu ? 0 : -1} onClick={(e) => { e.preventDefault(); jump(id); }}>
                <small>[0{i + 1}]</small>{label}
              </a>
            </li>
          ))}
        </ul>
        <div className="menu__foot">
          {profile.resume && <a href={profile.resume} target="_blank" rel="noreferrer" tabIndex={menu ? 0 : -1}>Résumé ↗</a>}
          <a href={`mailto:${profile.email}`} tabIndex={menu ? 0 : -1}>{profile.email}</a>
        </div>
      </div>
    </>
  );
}

/* ---------- Hero ---------- */
const trailSources = projects.flatMap((p) => [p.cover, ...(p.gallery || []).map((g) => g.src)]).filter(Boolean);

function useImageTrail(ref) {
  useEffect(() => {
    const wrap = ref.current;
    if (!wrap || !canHover() || reduced()) return;
    let acc = 0, lx = null, ly = 0, idx = 0;
    const threshold = () => innerWidth / 5;
    const spawn = (x, y, dx, dy) => {
      if (wrap.querySelectorAll('.trail__item').length > 5) return;
      const src = trailSources[idx++ % trailSources.length];
      const im = new Image();
      im.className = 'trail__item';
      im.alt = '';
      im.src = src;
      im.onerror = () => im.remove();
      const rot = (Math.random() - 0.5) * 20;
      im.style.left = x + 'px';
      im.style.top = y + 'px';
      wrap.appendChild(im);
      const a = im.animate(
        [
          { transform: `translate(-50%,-50%) rotate(${rot}deg) scale(0.4)`, opacity: 0 },
          { transform: `translate(-50%,-50%) rotate(${rot}deg) scale(1.08)`, opacity: 1, offset: 0.18 },
          { transform: `translate(calc(-50% + ${dx * 3}px),calc(-50% + ${dy * 3}px)) rotate(${rot * 0.4}deg) scale(1)`, opacity: 1, offset: 0.62 },
          { transform: `translate(calc(-50% + ${dx * 4}px),calc(-50% + ${dy * 4}px)) rotate(${rot * 0.3}deg) scale(0.4)`, opacity: 0 },
        ],
        { duration: 1500, easing: 'cubic-bezier(.2,.8,.2,1)' }
      );
      a.onfinish = () => im.remove();
    };
    const move = (e) => {
      const r = wrap.getBoundingClientRect();
      if (lx === null) { lx = e.clientX; ly = e.clientY; return; }
      const dx = e.clientX - lx, dy = e.clientY - ly;
      lx = e.clientX; ly = e.clientY;
      acc += Math.abs(dx) + Math.abs(dy);
      if (acc > threshold()) { acc = 0; spawn(e.clientX - r.left, e.clientY - r.top, dx, dy); }
    };
    wrap.addEventListener('mousemove', move);
    return () => wrap.removeEventListener('mousemove', move);
  }, [ref]);
}

export function Hero({ ready }) {
  const nameRef = useRef(null);
  const portraitRef = useRef(null);
  const wrapRef = useRef(null);
  useFitText(nameRef);
  useParallax(portraitRef, 0.12);
  useImageTrail(wrapRef);

  const letters = `${profile.name.toUpperCase()} [${profile.surname.toUpperCase()}]`.split('');
  return (
    <section className={`hero ${ready ? 'is-ready' : ''}`} ref={wrapRef} aria-label="Introduction">
      <div className="hero__namewrap">
        <h1 className="hero__name" ref={nameRef} aria-label={`${profile.fullName}`}>
          {letters.map((c, i) => (
            <span className="ch" aria-hidden="true" key={i}>
              <span style={{ '--i': i }}>{c === ' ' ? ' ' : c}</span>
            </span>
          ))}
        </h1>
      </div>

      <div className="hero__portrait" ref={portraitRef} data-cursor="zoom" data-cursor-label="Hi">
        <div className="hero__portrait-in">
          <Img src="/assets/portrait.jpg" alt="Portrait of Muhammad Haseeb" label="portrait.jpg" fetchpriority="high" loading="eager" />
        </div>
      </div>

      <div className="hero__copy">
        <p className="hero__statement">{profile.statement}</p>
        <p className="hero__sub">{profile.sub}</p>
      </div>

      <ul className="hero__tags" aria-label="Focus">
        {profile.tags.map((t, i) => (
          <li key={t}>{i > 0 && <i aria-hidden="true">●</i>}{t}</li>
        ))}
      </ul>
      <div className="hero__loc">
        <span>{profile.location}</span>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" data-cursor="link" aria-label="LinkedIn" className="hero__globe">↗</a>
      </div>
      <div className="hero__scroll" aria-hidden="true"><span /></div>
    </section>
  );
}

/* ---------- Section heading like [ About me ] ---------- */
export function BracketTitle({ children, id }) {
  return (
    <h2 className="bt" id={id} data-reveal>
      <span className="bt__b">[</span> <span>{children}</span> <span className="bt__b">]</span>
    </h2>
  );
}

/* ---------- Work rows ---------- */
export function Work() {
  const go = useGo();
  const preview = useRef(null);
  const rowsRef = useRef(null);
  const [active, setActive] = useState(null); // slug
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, vx: 0, has: false });
  const last = useRef(null);

  useEffect(() => {
    const p = pos.current;
    const fine = canHover();
    let raf, scrollRaf;

    const setFrom = (row) => {
      // the sweep enters from the side the pointer arrived at
      const r = row.getBoundingClientRect();
      row.dataset.from = p.ty < r.top + r.height / 2 ? 'top' : 'bottom';
    };
    const sync = () => {
      scrollRaf = 0;
      if (!p.has) return;
      const row = document.elementFromPoint(p.tx, p.ty)?.closest?.('.row');
      const slug = row ? row.dataset.slug : null;
      if (slug !== last.current) {
        if (row) setFrom(row);
        last.current = slug;
        setActive(slug);
      }
    };
    const queue = () => { if (!scrollRaf) scrollRaf = requestAnimationFrame(sync); };

    if (fine) {
      const move = (e) => { p.tx = e.clientX; p.ty = e.clientY; p.has = true; queue(); };
      const leave = () => { p.has = false; last.current = null; setActive(null); };
      addEventListener('mousemove', move);
      addEventListener('scroll', queue, { passive: true }); // hover follows the page while scrolling
      document.addEventListener('mouseleave', leave);
      if (!reduced()) {
        const tick = () => {
          const nx = p.x + (p.tx - p.x) * 0.14;
          p.vx = nx - p.x;
          p.x = nx;
          p.y += (p.ty - p.y) * 0.14;
          if (preview.current)
            preview.current.style.transform = `translate3d(${p.x}px,${p.y}px,0) translate(64px,-50%) rotate(${Math.max(-8, Math.min(8, p.vx * 0.5))}deg)`;
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      }
      return () => {
        cancelAnimationFrame(raf);
        removeEventListener('mousemove', move);
        removeEventListener('scroll', queue);
        document.removeEventListener('mouseleave', leave);
      };
    }
    // touch: the row crossing the middle of the screen becomes active
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.dataset.from = 'bottom'; setActive(en.target.dataset.slug); }
      }),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    rowsRef.current?.querySelectorAll('.row').forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section className="work" id="work" aria-labelledby="work-t">
      <div className="work__head">
        <p className="eyebrow" data-reveal>Selected work</p>
        <BracketTitle id="work-t">Portfolio</BracketTitle>
      </div>
      <ol className={`rows ${active ? 'has-active' : ''}`} ref={rowsRef}>
        {projects.map((p) => (
          <li key={p.slug}>
            <a
              href={`#/work/${p.slug}`}
              className="row"
              data-active={active === p.slug ? '' : undefined}
              data-slug={p.slug}
              data-from="bottom"
              data-cursor="view"
              data-reveal
              onFocus={(e) => { e.currentTarget.dataset.from = 'bottom'; setActive(p.slug); }}
              onBlur={() => setActive(null)}
              onClick={(e) => { e.preventDefault(); go(`/work/${p.slug}`); }}
            >
              <span className="row__n">[{p.n}]</span>
              <span className="row__title">{p.title}</span>
              <span className="row__desc">
                <b>{p.kind}</b>
                {p.blurb}
              </span>
              <span className="row__open" aria-hidden="true">Open case study</span>
              <span className="row__arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M5 19 19 5M8 5h11v11" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
              </span>
            </a>
          </li>
        ))}
      </ol>
      <div className={`preview ${active ? 'on' : ''}`} ref={preview} aria-hidden="true">
        {projects.map((p) => (
          <div key={p.slug} className={`preview__i ${active === p.slug ? 'on' : ''}`}>
            {p.cover ? <Img src={p.cover} alt="" label={p.title} /> : (
              <div className="preview__type"><span>{p.n}</span><b>{p.kind}</b></div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Gallery (draggable) with lightbox ---------- */
export function Gallery({ items }) {
  const track = useRef(null);
  const [open, setOpen] = useState(null);
  const drag = useRef({ down: false, x: 0, s: 0, moved: false });
  useEffect(() => {
    const t = track.current;
    const mv = (e) => {
      const d = drag.current;
      if (!d.down) return;
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 4) d.moved = true;
      t.scrollLeft = d.s - dx;
    };
    const up = () => { drag.current.down = false; t.classList.remove('drag'); };
    addEventListener('mousemove', mv);
    addEventListener('mouseup', up);
    return () => { removeEventListener('mousemove', mv); removeEventListener('mouseup', up); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && setOpen(null);
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [open]);
  return (
    <>
      <div
        className="gal"
        ref={track}
        data-cursor="drag"
        onMouseDown={(e) => { drag.current = { down: true, x: e.clientX, s: track.current.scrollLeft, moved: false }; track.current.classList.add('drag'); }}
      >
        {items.map((g) => (
          <button
            key={g.src}
            className="gal__i"
            data-cursor="zoom"
            onClick={() => { if (!drag.current.moved) setOpen(g); }}
            aria-label={`Enlarge: ${g.alt}`}
          >
            <Img src={g.src} alt={g.alt} label={g.label} draggable="false" />
          </button>
        ))}
      </div>
      {open && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={open.alt} onClick={() => setOpen(null)} data-cursor="zoom" data-cursor-label="Close">
          <img src={open.src} alt={open.alt} />
          <button className="lb__x" onClick={() => setOpen(null)} aria-label="Close">×</button>
        </div>
      )}
    </>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer className="foot" id="contact">
      <p className="foot__cta" data-reveal>
        Working on identity, fintech or compliance? I’m happy to talk about a role, a project, or how you’d approach a hard verification flow.
      </p>
      <a className="foot__mail" href={`mailto:${profile.email}`} data-cursor="open" data-cursor-label="Email">
        <span data-reveal>Let’s talk</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
      </a>
      <div className="foot__grid">
        <div><h3>Social</h3><ul>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer" data-cursor="link">LinkedIn ↗</a></li>
          <li><a href={profile.iecArticle} target="_blank" rel="noreferrer" data-cursor="link">IEC article ↗</a></li>
        </ul></div>
        <div><h3>Navigate</h3><ul>
          <li><RLink to="/" data-cursor="link">Home</RLink></li>
          <li><a href="#/work/product-tour" data-cursor="link">Product tour</a></li>
          <li><a href="#/work/journey-builder" data-cursor="link">Journey Builder</a></li>
        </ul></div>
        <div><h3>Contact</h3><ul>
          <li><a href={`mailto:${profile.email}`} data-cursor="link">{profile.email}</a></li>
          <li><a href={`tel:${profile.phone.replace(/\s/g, '')}`} data-cursor="link">{profile.phone}</a></li>
        </ul></div>
      </div>
      <p className="foot__copy">© {new Date().getFullYear()} Muhammad Haseeb — Product Designer</p>
    </footer>
  );
}
