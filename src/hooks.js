import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';

export const canHover = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Smooth scrolling (Lenis). Skipped for reduced motion. Exposes window.__lenis. */
export function useSmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
    window.__lenis = lenis;
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null; };
  }, []);
}

export function scrollToTop() {
  if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
}

/** Adds .in to [data-reveal] elements as they enter the viewport. */
export function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.in)');
    if (reduced() || !('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [dep]);
}

/** Scales an element's font-size so its text fills the parent width exactly. */
export function useFitText(ref, deps = []) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const parent = el.parentElement;
      el.style.fontSize = '100px';
      const w = el.scrollWidth;
      el.style.fontSize = (100 * parent.clientWidth) / w + 'px';
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(el.parentElement);
    return () => ro.disconnect();
    // eslint-disable-next-line
  }, deps);
}

/** Current scroll progress-based parallax: sets --p (px) on the ref'd element. */
export function useParallax(ref, factor = 0.1) {
  useEffect(() => {
    if (reduced()) return;
    let raf;
    const tick = () => {
      const el = ref.current;
      if (el) {
        const r = el.parentElement.getBoundingClientRect();
        const c = r.top + r.height / 2 - innerHeight / 2;
        el.style.setProperty('--p', (c * -factor).toFixed(1) + 'px');
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [factor, ref]);
}

export function useHashRoute() {
  const get = () => window.location.hash.replace(/^#/, '') || '/';
  const [route, setRoute] = useState(get);
  useEffect(() => {
    const on = () => setRoute(get());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}
