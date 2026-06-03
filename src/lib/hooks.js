import { useState, useEffect } from 'react';

// Reveal-on-scroll: adds `.in` to any `.reveal` element once it enters view.
// Robust by construction: if IntersectionObserver is missing, everything is
// revealed immediately; a safety timeout reveals anything still hidden so
// no-scroll renderers / crawlers never end up with blank sections.
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const revealAll = () => els.forEach((el) => el.classList.add('in'));

    if (!('IntersectionObserver' in window)) {
      revealAll();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    const fallback = setTimeout(revealAll, 2500);
    return () => {
      io.disconnect();
      clearTimeout(fallback);
    };
  }, []);
}

// Count-up: eases a number from 0 → target while `run` is true.
export function useCountUp(target, run, dur = 1400) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    // Respect reduced-motion: snap to the final value, skip the animation.
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setV(target);
      return;
    }
    let raf, start;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(target * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, run, dur]);
  return v;
}
