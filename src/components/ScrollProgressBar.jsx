import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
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
  const { pathname } = useLocation();

  useEffect(() => {
    const fill = fillRef.current;
    const dot  = dotRef.current;
    // RouteScrollSync.killAllTriggers() runs on every navigation, so we must
    // also rebuild this scroll-bar trigger on each pathname change, otherwise
    // the fill freezes at the previous page's progress.
    if (fill) gsap.set(fill, { scaleX: 0, transformOrigin: '0% 50%' });
    if (dot) gsap.set(dot, { left: '0%' });
    // #region agent log
    const _dbgLog = (message, data) => {
      try {
        fetch('http://127.0.0.1:7777/ingest/a41b0ce4-5810-49fc-a7b1-b390173e27d2', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '814684' },
          body: JSON.stringify({ sessionId: '814684', location: `ScrollProgressBar.jsx:${message}`, message, data, timestamp: Date.now() }),
        }).catch(() => {});
      } catch (_) {}
    };
    _dbgLog('effect-entry', {
      hasFill: !!fill,
      hasDot: !!dot,
      reduced: prefersReducedMotion(),
      docHeight: document.documentElement.scrollHeight,
      winHeight: window.innerHeight,
      scrollY: window.scrollY,
      barRect: fill ? fill.getBoundingClientRect().toJSON() : null,
    });
    // #endregion
    if (!fill) return;
    if (prefersReducedMotion()) return;

    let ctx;
    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        ctx = gsap.context(() => {
      const obj = { p: 0 };
      const tween = gsap.to(obj, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.1,
        },
        onUpdate: () => {
          // #region agent log
          if (!window.__pbUpdates) window.__pbUpdates = 0;
          window.__pbUpdates += 1;
          if (window.__pbUpdates <= 5 || window.__pbUpdates % 20 === 0) {
            _dbgLog('onUpdate', { p: obj.p, count: window.__pbUpdates, scrollY: window.scrollY });
          }
          // #endregion
          gsap.set(fill, { scaleX: obj.p, transformOrigin: '0% 50%' });
          if (dot) gsap.set(dot, { left: `${(obj.p * 100).toFixed(2)}%` });
        },
      });
      // #region agent log
      requestAnimationFrame(() => {
        const st = tween.scrollTrigger;
        _dbgLog('trigger-created', {
          pathname,
          start: st ? st.start : null,
          end: st ? st.end : null,
          scrollerType: st && st.scroller === window ? 'window' : (st && st.scroller ? st.scroller.tagName : 'none'),
          totalTriggers: ScrollTrigger.getAll().length,
        });
      });
      // #endregion
        });
      });
    });

    // #region agent log
    const onScroll = () => {
      if (!window.__pbScrolls) window.__pbScrolls = 0;
      window.__pbScrolls += 1;
      if (window.__pbScrolls <= 3 || window.__pbScrolls % 30 === 0) {
        _dbgLog('window-scroll', { scrollY: window.scrollY, count: window.__pbScrolls, activeTriggers: ScrollTrigger.getAll().length });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    // #endregion

    return () => {
      // #region agent log
      window.removeEventListener('scroll', onScroll);
      _dbgLog('effect-cleanup', { pathname, totalTriggers: ScrollTrigger.getAll().length, runId: 'post-fix' });
      // #endregion
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      if (ctx) ctx.revert();
    };
  }, [pathname]);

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
