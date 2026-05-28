import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/scroll/gsap.js';

/**
 * Thin yellow progress bar fixed under the header, tracking document scroll.
 * Adds:
 *   - a leading dot that glides with the fill (a small reading "playhead")
 *   - segment markers spaced per `.page-section` so the bar reads as a
 *     chaptered timeline rather than a single ramp
 *   - subtle accent glow via box-shadow
 *
 * Recomputes segment positions on resize and route change via ScrollTrigger
 * refreshes (handled centrally by RouteScrollSync in App.jsx).
 */
export default function ScrollProgressBar() {
  const fillRef = useRef(null);
  const dotRef  = useRef(null);
  const segsRef = useRef(null);

  useEffect(() => {
    const fill = fillRef.current;
    const dot  = dotRef.current;
    if (!fill) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const obj = { p: 0 };
      gsap.to(obj, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.1,
        },
        onUpdate: () => {
          gsap.set(fill, { scaleX: obj.p, transformOrigin: '0% 50%' });
          if (dot) gsap.set(dot, { left: `${(obj.p * 100).toFixed(2)}%` });
        },
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const wrap = segsRef.current;
    if (!wrap) return;

    const place = () => {
      wrap.innerHTML = '';
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH <= 0) return;
      const sections = Array.from(document.querySelectorAll('main .page-section'));
      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const pct = Math.max(0, Math.min(1, top / docH));
        if (pct === 0 || pct === 1) return;
        const tick = document.createElement('span');
        tick.className = 'scroll-progress__tick';
        tick.style.left = `${(pct * 100).toFixed(2)}%`;
        wrap.appendChild(tick);
      });
    };

    place();
    const onResize = () => place();
    window.addEventListener('resize', onResize);
    const refreshHandler = () => place();
    ScrollTrigger.addEventListener('refresh', refreshHandler);
    const t = setTimeout(place, 250);

    return () => {
      window.removeEventListener('resize', onResize);
      ScrollTrigger.removeEventListener('refresh', refreshHandler);
      clearTimeout(t);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress__ticks" ref={segsRef} />
      <div className="scroll-progress__fill" ref={fillRef} />
      <div className="scroll-progress__dot" ref={dotRef} />
    </div>
  );
}
