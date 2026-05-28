import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsap.js';

/**
 * Scrubbed hero-exit timeline. Returns four refs:
 *   - heroRef:     outer hero section (the ScrollTrigger trigger)
 *   - bgRef:       background layer (scales + translates down + blurs)
 *   - contentRef:  hero text/CTA wrapper (lifts up + fades + blurs)
 *   - headlineRef: the <h1>/<h2> whose `.fx-word__inner` spans lift away
 *                  individually (set up by useSplitWords).
 *
 * Replaces the previous CSS-variable based parallax. Honours
 * `prefers-reduced-motion` by setting the final state without scrubbing.
 */
export function useScrubHero() {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);
  const headlineRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const headlineWords = headlineRef.current
        ? headlineRef.current.querySelectorAll('.fx-word__inner')
        : [];

      if (reduced) {
        if (headlineWords.length) {
          gsap.set(headlineWords, { yPercent: 0, opacity: 1 });
        }
        return;
      }

      if (headlineWords.length) {
        gsap.fromTo(
          headlineWords,
          { yPercent: 110, rotate: 4, opacity: 0 },
          { yPercent: 0, rotate: 0, opacity: 1, stagger: 0.06, duration: 1.1, ease: 'power4.out' }
        );
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      if (bgRef.current) {
        tl.to(bgRef.current,
          { yPercent: 22, scale: 1.12, filter: 'blur(3px)', ease: 'none', immediateRender: false }, 0);
      }
      if (contentRef.current) {
        tl.to(contentRef.current,
          { yPercent: -18, opacity: 0, filter: 'blur(4px)', ease: 'none', immediateRender: false }, 0);
      }
      if (headlineWords.length) {
        tl.to(headlineWords,
          { yPercent: -120, rotate: -3, opacity: 0, stagger: 0.015, ease: 'none', immediateRender: false }, 0);
      }
    }, hero);

    return () => ctx.revert();
  }, []);

  return { heroRef, bgRef, contentRef, headlineRef };
}
