import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsap.js';

/**
 * Scrubbed hero-exit timeline. Returns four refs:
 *   - heroRef:     outer hero section (the ScrollTrigger trigger)
 *   - bgRef:       background layer
 *   - contentRef:  hero text/CTA wrapper
 *   - headlineRef: the <h1>/<h2> whose `.fx-word__inner` spans lift away
 *                  individually (set up by useSplitWords).
 *
 * Accepts a `variant` to give each page hero its own personality:
 *   - parallax (default) — current recipe: bg lifts + scales + blurs, content
 *                          drifts up with blur, headline words lift away
 *   - unmask              — bg revealed via clip-path on entry; on exit, content
 *                            drifts up and the clip closes back
 *   - drift               — slow ambient drift loop on bg, gentler scrub exit,
 *                            headline floats up with rotation
 *   - breathe             — bg breathes (1.0 → 1.06 scale loop) while idle,
 *                            scrub exit fades + blurs the whole hero
 *   - clipExit            — editorial: bg + content peel away via horizontal
 *                            clip-path on scroll instead of blur/translate
 *
 * Headline entry words honour the variant too. Honours
 * `prefers-reduced-motion` by setting the final state without scrubbing.
 */
export function useScrubHero({ variant = 'parallax', scrub = true } = {}) {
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

      // ----- Entry: words come in differently per variant -----
      if (headlineWords.length) {
        switch (variant) {
          case 'unmask':
            gsap.fromTo(
              headlineWords,
              { yPercent: 60, opacity: 0, filter: 'blur(12px)' },
              { yPercent: 0, opacity: 1, filter: 'blur(0px)', stagger: 0.07, duration: 1.3, ease: 'expo.out' }
            );
            break;
          case 'drift':
            gsap.fromTo(
              headlineWords,
              { yPercent: 110, rotate: -6, opacity: 0 },
              { yPercent: 0, rotate: 0, opacity: 1, stagger: 0.08, duration: 1.2, ease: 'power3.out' }
            );
            break;
          case 'breathe':
            gsap.fromTo(
              headlineWords,
              { opacity: 0, filter: 'blur(14px)', scale: 1.08 },
              { opacity: 1, filter: 'blur(0px)', scale: 1, stagger: 0.05, duration: 1.4, ease: 'power3.out' }
            );
            break;
          case 'clipExit':
            gsap.fromTo(
              headlineWords,
              { clipPath: 'inset(0 100% 0 0)', yPercent: 20, opacity: 0 },
              { clipPath: 'inset(0 0% 0 0)', yPercent: 0, opacity: 1, stagger: 0.07, duration: 1.1, ease: 'power4.out' }
            );
            break;
          case 'parallax':
          default:
            gsap.fromTo(
              headlineWords,
              { yPercent: 110, rotate: 4, opacity: 0 },
              { yPercent: 0, rotate: 0, opacity: 1, stagger: 0.06, duration: 1.1, ease: 'power4.out' }
            );
        }
      }

      // ----- Idle loops (drift / breathe) -----
      if (variant === 'drift' && bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 2,
          xPercent: -1.5,
          duration: 14,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }
      if (variant === 'breathe' && bgRef.current) {
        gsap.to(bgRef.current, {
          scale: 1.06,
          duration: 9,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }

      // ----- Exit timeline driven by scroll -----
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          // `scrub: true` tracks scroll 1:1 (can feel jittery on wheel/trackpad).
          // A numeric value adds catch-up smoothing so the timeline eases toward
          // the scroll position over that many seconds.
          scrub,
          invalidateOnRefresh: true,
        },
      });

      switch (variant) {
        case 'unmask':
          if (bgRef.current) {
            tl.to(bgRef.current,
              { clipPath: 'inset(0 0 35% 0)', filter: 'blur(2px)', ease: 'none', immediateRender: false }, 0);
          }
          if (contentRef.current) {
            tl.to(contentRef.current,
              { yPercent: -22, opacity: 0, filter: 'blur(3px)', ease: 'none', immediateRender: false }, 0);
          }
          if (headlineWords.length) {
            tl.to(headlineWords,
              { yPercent: -90, opacity: 0, stagger: 0.012, ease: 'none', immediateRender: false }, 0);
          }
          break;

        case 'drift':
          if (bgRef.current) {
            tl.to(bgRef.current,
              { yPercent: 14, scale: 1.08, filter: 'blur(2px) saturate(0.85)', ease: 'none', immediateRender: false }, 0);
          }
          if (contentRef.current) {
            tl.to(contentRef.current,
              { yPercent: -28, opacity: 0, filter: 'blur(3px)', ease: 'none', immediateRender: false }, 0);
          }
          if (headlineWords.length) {
            tl.to(headlineWords,
              { yPercent: -160, rotate: 6, opacity: 0, stagger: 0.02, ease: 'none', immediateRender: false }, 0);
          }
          break;

        case 'breathe':
          if (bgRef.current) {
            tl.to(bgRef.current,
              { yPercent: 6, filter: 'blur(8px) brightness(0.7)', ease: 'none', immediateRender: false }, 0);
          }
          if (contentRef.current) {
            tl.to(contentRef.current,
              { yPercent: -10, opacity: 0, filter: 'blur(10px)', scale: 0.96, ease: 'none', immediateRender: false }, 0);
          }
          if (headlineWords.length) {
            tl.to(headlineWords,
              { yPercent: -40, opacity: 0, filter: 'blur(6px)', stagger: 0.01, ease: 'none', immediateRender: false }, 0);
          }
          break;

        case 'clipExit':
          if (bgRef.current) {
            tl.to(bgRef.current,
              { clipPath: 'inset(0 0 0 100%)', ease: 'none', immediateRender: false }, 0);
          }
          if (contentRef.current) {
            tl.to(contentRef.current,
              { clipPath: 'inset(0 0 0 100%)', yPercent: -8, ease: 'none', immediateRender: false }, 0);
          }
          if (headlineWords.length) {
            tl.to(headlineWords,
              { clipPath: 'inset(0 100% 0 0)', stagger: 0.02, ease: 'none', immediateRender: false }, 0);
          }
          break;

        case 'parallax':
        default:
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
      }
    }, hero);

    return () => ctx.revert();
  }, [variant, scrub]);

  return { heroRef, bgRef, contentRef, headlineRef };
}
