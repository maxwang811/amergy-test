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
export function useScrubHero({ variant = 'parallax' } = {}) {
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

      // #region agent log
      let _dbgLast = 0;
      const _dbgLog = (message, hypothesisId, data) => {
        try {
          fetch('http://127.0.0.1:7777/ingest/a41b0ce4-5810-49fc-a7b1-b390173e27d2', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '05ab9a' },
            body: JSON.stringify({ sessionId: '05ab9a', runId: 'post-fix', hypothesisId, location: `useScrubHero.js:${message}`, message, data, timestamp: Date.now() }),
          }).catch(() => {});
        } catch (_) {}
      };
      // #endregion

      // ----- Exit timeline driven by scroll -----
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
          // #region agent log
          onRefresh: (self) => {
            const rw = headlineRef.current
              ? headlineRef.current.querySelectorAll('.fx-word__inner')
              : [];
            _dbgLog('onRefresh', 'H4/H6/H7', {
              variant,
              start: Math.round(self.start),
              end: Math.round(self.end),
              scroll: Math.round(self.scroll()),
              winY: Math.round(window.scrollY),
              heroOffsetH: hero.offsetHeight,
              heroRectTop: Math.round(hero.getBoundingClientRect().top),
              contentClip: contentRef.current ? getComputedStyle(contentRef.current).clipPath : null,
              firstWordClip: rw[0] ? getComputedStyle(rw[0]).clipPath : null,
              lastWordClip: rw.length ? getComputedStyle(rw[rw.length - 1]).clipPath : null,
              firstWordOpacity: rw[0] ? getComputedStyle(rw[0]).opacity : null,
              lastWordOpacity: rw.length ? getComputedStyle(rw[rw.length - 1]).opacity : null,
            });
          },
          onUpdate: (self) => {
            const now = Date.now();
            const vel = self.getVelocity();
            // Sample on fast scroll, otherwise throttle to ~140ms.
            if (now - _dbgLast < 140 && Math.abs(vel) < 2500) return;
            _dbgLast = now;
            const cs = contentRef.current ? getComputedStyle(contentRef.current) : null;
            const bs = bgRef.current ? getComputedStyle(bgRef.current) : null;
            const words = headlineRef.current
              ? headlineRef.current.querySelectorAll('.fx-word__inner')
              : [];
            const contentRect = contentRef.current ? contentRef.current.getBoundingClientRect() : null;
            _dbgLog('onUpdate', 'H1/H3/H5/H7', {
              variant,
              progress: +self.progress.toFixed(3),
              velocity: Math.round(vel),
              scrollY: Math.round(window.scrollY),
              contentOpacity: cs && cs.opacity,
              contentFilter: cs && cs.filter,
              contentTransform: cs && cs.transform,
              contentClip: cs && cs.clipPath,
              firstWordClip: words[0] ? getComputedStyle(words[0]).clipPath : null,
              lastWordClip: words.length ? getComputedStyle(words[words.length - 1]).clipPath : null,
              firstWordOpacity: words[0] ? getComputedStyle(words[0]).opacity : null,
              lastWordOpacity: words.length ? getComputedStyle(words[words.length - 1]).opacity : null,
              contentTop: contentRect ? Math.round(contentRect.top) : null,
              contentHeight: contentRect ? Math.round(contentRect.height) : null,
            });
          },
          // #endregion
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

      // #region agent log
      // Sample the headline AT REST after mount to see if the entry wipe
      // completes and stays unclipped (tests H6/H7 on clipExit pages).
      [0.1, 0.7, 1.4, 2.5].forEach((t) => {
        gsap.delayedCall(t, () => {
          const rw = headlineRef.current
            ? headlineRef.current.querySelectorAll('.fx-word__inner')
            : [];
          _dbgLog('rest-sample', 'H6/H7', {
            variant,
            tSec: t,
            scrollY: Math.round(window.scrollY),
            stProgress: tl.scrollTrigger ? +tl.scrollTrigger.progress.toFixed(3) : null,
            contentClip: contentRef.current ? getComputedStyle(contentRef.current).clipPath : null,
            contentTransform: contentRef.current ? getComputedStyle(contentRef.current).transform : null,
            firstWordClip: rw[0] ? getComputedStyle(rw[0]).clipPath : null,
            lastWordClip: rw.length ? getComputedStyle(rw[rw.length - 1]).clipPath : null,
            firstWordOpacity: rw[0] ? getComputedStyle(rw[0]).opacity : null,
            lastWordOpacity: rw.length ? getComputedStyle(rw[rw.length - 1]).opacity : null,
            headlineRectRight: headlineRef.current ? Math.round(headlineRef.current.getBoundingClientRect().right) : null,
            heroRectRight: hero ? Math.round(hero.getBoundingClientRect().right) : null,
          });
        });
      });
      // #endregion
    }, hero);

    return () => ctx.revert();
  }, [variant]);

  return { heroRef, bgRef, contentRef, headlineRef };
}
