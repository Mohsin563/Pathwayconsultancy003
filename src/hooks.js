import { useEffect, useRef, useState } from 'react';

export const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Fades elements in as they scroll into view. Re-runs on every route change. */
export function useRevealAll(routeKey) {
  useEffect(() => {
    window.scrollTo(0, 0);
    const els = document.querySelectorAll('.reveal');
    if (reduceMotion() || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [routeKey]);
}

export function useScrolled(px = 24) {
  const [s, setS] = useState(false);
  useEffect(() => {
    const f = () => setS(window.scrollY > px);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return s;
}

/* Per-page <title> and meta description, from the approved SEO copy */
export function useSeo(title, description) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) {
      let m = document.querySelector('meta[name="description"]');
      if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m); }
      m.content = description;
    }
  }, [title, description]);
}

export function useCountUp(end) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const run = () => {
      if (reduceMotion()) { setN(end); return; }
      const t0 = performance.now();
      const step = (t) => { const p = Math.min((t - t0) / 1200, 1); setN(Math.round(end * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { run(); io.disconnect(); } });
    io.observe(el); return () => io.disconnect();
  }, [end]);
  return [ref, n];
}
