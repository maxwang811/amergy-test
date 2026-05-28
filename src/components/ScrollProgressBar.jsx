import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/scroll/gsap.js';

/**
 * Thin yellow bar fixed under the header that tracks document scroll
 * progress. Mounted once in App.jsx. Driven by a single ScrollTrigger on
 * the documentElement, so it stays cheap and survives route changes (we
 * recreate the trigger inside a gsap.context which is torn down on unmount).
 */
export default function ScrollProgressBar() {
  const fillRef = useRef(null);

  useEffect(() => {
    const fill = fillRef.current;
    if (!fill || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.to(fill, {
        scaleX: 1,
        ease: 'none',
        transformOrigin: '0% 50%',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.1,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress__fill" ref={fillRef} />
    </div>
  );
}
