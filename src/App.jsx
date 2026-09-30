import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Cursor, Footer, scrollToId, Gallery, Hero, Img, Nav, NavCtx, BracketTitle, RLink, Work } from './components.jsx';
import { scrollToTop, useHashRoute, useReveal, useSmoothScroll, reduced } from './hooks.js';
import { about, aiNote, education, experience, principles, profile, projects, skills } from './data.js';

/* ---------- Home sections ---------- */
function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-t">
      <BracketTitle id="about-t">About me</BracketTitle>
      <div className="about__grid">
        <div className="about__text">
          <p className="about__lead" data-reveal>{about.lead}</p>
          {about.body.map((b, i) => <p key={i} data-reveal style={{ '--d': `${(i + 1) * 90}ms` }}>{b}</p>)}
          <a className="link" href={profile.iecArticle} target="_blank" rel="noreferrer" data-cursor="link" data-reveal>
            {about.articleLabel} ↗
          </a>
        </div>
        <div className="about__photos">
          {about.photos.map((p, i) => (
            <figure key={p.src} className={`about__ph about__ph--${i}`} data-reveal data-cursor="zoom" data-cursor-label="">
              <Img src={p.src} alt={p.alt} label={p.label} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="exp" id="experience" aria-labelledby="exp-t">
      <BracketTitle id="exp-t">Experience</BracketTitle>
      <ol className="exp__list">
        {experience.map((e) => (
          <li className="exp__i" key={e.org + e.role} data-reveal>
            <div className="exp__dates">{e.dates}{e.place && <><br />{e.place}</>}</div>
            <div className="exp__main">
              <h3>{e.role}</h3>
              <p className="exp__org">{e.org}</p>
              <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
            <div className="exp__logos">
              {e.logos.map((l) => <Img key={l.src} src={l.src} alt={l.alt} label={l.label} className="logo" />)}
            </div>
          </li>
        ))}
      </ol>
      <div className="edu" data-reveal>
        <h3 className="eyebrow">Education</h3>
        <ul>
          {education.map((e) => (
            <li key={e.title}><b>{e.title}</b><span>{e.org}</span><em>{e.dates}</em></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="how" id="approach" aria-labelledby="how-t">
      <BracketTitle id="how-t">How I work</BracketTitle>
      <ol className="how__list">
        {principles.map(([t, d], i) => (
          <li key={t} data-reveal>
            <span className="how__n">[0{i + 1}]</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ol>
      <div className="how__ai" data-reveal>
        <p>{aiNote}</p>
      </div>
      <ul className="chips" aria-label="Skills and tools">
        {skills.map((s, i) => <li key={s} data-reveal style={{ '--d': `${i * 50}ms` }}>{s}</li>)}
      </ul>
    </section>
  );
}

function Reviews() {
  return (
    <section className="rev" aria-labelledby="rev-t">
      <BracketTitle id="rev-t">Reviews</BracketTitle>
      <p className="rev__empty" data-reveal>Reviews coming soon.</p>
    </section>
  );
}

function Home({ ready }) {
  return (
    <main>
      <Hero ready={ready} />
      <About />
      <Work />
      <Experience />
      <Approach />
      <Reviews />
    </main>
  );
}

/* ---------- Case study ---------- */
function Case({ slug }) {
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];
  if (!p) return <main className="case"><p className="case__nf">Project not found. <RLink to="/">Back to all work</RLink></p></main>;
  const next = projects[(i + 1) % projects.length];
  return (
    <main className="case">
      <header className="case__head">
        <p className="eyebrow" data-reveal>{p.label}</p>
        <h1 className="case__title">
          {p.title.split(' ').map((w, k) => (
            <span className="w" key={k}><span style={{ '--i': k }}>{w}&nbsp;</span></span>
          ))}
        </h1>
        <p className="case__lead" data-reveal>{p.blurb}</p>
        <dl className="meta" data-reveal>
          <div><dt>My role</dt><dd>{p.role}</dd></div>
          <div><dt>Company</dt><dd>{p.company}</dd></div>
          <div><dt>Status</dt><dd>{p.status}</dd></div>
        </dl>
        {p.link && <a className="link" href={p.link.href} target="_blank" rel="noreferrer" data-cursor="open" data-reveal>{p.link.text}</a>}
      </header>

      {p.cover && (
        p.coverHref ? (
          <a className="case__cover case__cover--live" href={p.coverHref} target="_blank" rel="noreferrer" data-reveal data-cursor="open" data-cursor-label="Live ↗" aria-label="Open the live Shufti product tours">
            <Img src={p.cover} alt="Shufti product tours page: Face, Document, Docless, AML, Business Verification and Transaction Monitoring" label="product-tours.webp" />
          </a>
        ) : (
          <div className="case__cover" data-reveal>
            <Img src={p.cover} alt={`${p.title} cover`} label={p.cover.split('/').pop()} />
          </div>
        )
      )}

      <div className="case__body">
        {p.sections.map(([t, paras], k) => (
          <section className="cs" key={t} data-reveal>
            <span className="cs__n">[{String(k + 1).padStart(2, '0')}]</span>
            <h2>{t}</h2>
            <div>{paras.map((x) => <p key={x}>{x}</p>)}</div>
          </section>
        ))}
      </div>

      {p.gallery && (
        <div className="case__gal" data-reveal>
          <p className="eyebrow">Screens — drag or click to enlarge</p>
          <Gallery items={p.gallery} />
        </div>
      )}

      {p.internal && (
        <aside className="note" data-reveal>
          {p.note ? <>{p.note}</> : <><b>Internal work.</b> Back-office and internal screens for this project aren’t published publicly. I’m happy to walk through them in person.</>}
        </aside>
      )}

      <nav className="case__nav" aria-label="Project navigation">
        <RLink to={`/work/${next.slug}`} className="case__next" data-cursor="view" data-cursor-label="Next">
          <small>Next project [{next.n}]</small>
          <span>{next.title}</span>
        </RLink>
        <RLink to="/" className="link" data-cursor="link">← All work</RLink>
      </nav>
    </main>
  );
}

/* ---------- App shell with page-transition curtain ---------- */
export default function App() {
  useSmoothScroll();
  const route = useHashRoute();
  const [shown, setShown] = useState(route);
  const [curtain, setCurtain] = useState('idle'); // idle | in | out
  const [ready, setReady] = useState(false);
  const [theme, setThemeState] = useState(() => document.documentElement.dataset.theme || 'light');
  const busy = useRef(false);

  const setTheme = (t) => {
    setThemeState(t);
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (e) { /* ignore */ }
  };

  // intro: brief load curtain then hero entrance
  useEffect(() => {
    const t = setTimeout(() => setReady(true), reduced() ? 0 : 250);
    return () => clearTimeout(t);
  }, []);

  const go = useCallback((to) => {
    if (busy.current || '#' + to === window.location.hash || (to === '/' && !window.location.hash)) return;
    busy.current = true;
    if (reduced()) { window.location.hash = to; busy.current = false; return; }
    setCurtain('in');
    setTimeout(() => { window.location.hash = to; }, 520);
  }, []);

  // route changed (from go() or browser back/forward)
  useEffect(() => {
    if (route === shown) return;
    setShown(route);
    scrollToTop();
    if (window.__pendingScroll && !route.startsWith('/work/')) {
      const id = window.__pendingScroll; window.__pendingScroll = null;
      setTimeout(() => scrollToId(id), 750);
    }
    if (busy.current) {
      setCurtain('out');
      setTimeout(() => { setCurtain('idle'); busy.current = false; }, 620);
    }
  }, [route, shown]);

  // in-page anchors (#work etc. unused) fall through; scroll to work when returning from a case
  useReveal(shown);

  const isCase = shown.startsWith('/work/');
  useEffect(() => {
    const h = document.documentElement;
    h.classList.toggle('is-home', !isCase);
    const on = () => h.classList.toggle('scrolled', window.scrollY > 300);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [isCase]);
  const slug = isCase ? shown.replace('/work/', '') : null;

  return (
    <NavCtx.Provider value={go}>
      <a className="skip" href="#main-content">Skip to content</a>
      <Cursor />
      <Nav theme={theme} setTheme={setTheme} onCase={isCase} />
      <div id="main-content" key={shown}>
        {isCase ? <Case slug={slug} /> : <Home ready={ready} />}
      </div>
      <Footer />
      <div className={`curtain curtain--${curtain}`} aria-hidden="true"><span>{profile.fullName}</span></div>
    </NavCtx.Provider>
  );
}
