import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsap.js';

/**
 * Animates the numeric prefix of a text value (e.g. "15+", "9K+", "60MW",
 * "300+") from 0 to its target when the element enters view. Pure-string
 * values like "NJ/NY/CA" or "Multi" are left as-is.
 *
 * Modes:
 *   - 'count'    (default) — single textContent that ticks up
 *   - 'odometer' — wraps each digit in a fixed-height window with a vertical
 *                   strip of 0–9 that rolls into place; gives a digit-roll
 *                   board feel. The element is rebuilt with span children.
 */
export function useCounter(value, {
  duration = 1.6,
  delay = 0,
  mode = 'count',
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const str = String(value ?? '');
    const match = str.match(/^([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) {
      el.textContent = str;
      return;
    }
    const target = parseFloat(match[1]);
    const suffix = match[2] || '';
    const decimals = (match[1].split('.')[1] || '').length;

    if (prefersReducedMotion()) {
      el.textContent = str;
      return;
    }

    if (mode === 'odometer' && decimals === 0) {
      const digits = match[1].split('');
      el.textContent = '';
      el.classList.add('odometer');

      const wheels = digits.map((d) => {
        const cell = document.createElement('span');
        cell.className = 'odometer__cell';
        const strip = document.createElement('span');
        strip.className = 'odometer__strip';
        for (let i = 0; i <= 9; i++) {
          const dg = document.createElement('span');
          dg.className = 'odometer__digit';
          dg.textContent = String(i);
          strip.appendChild(dg);
        }
        cell.appendChild(strip);
        el.appendChild(cell);
        return { cell, strip, finalDigit: parseInt(d, 10) };
      });

      if (suffix) {
        const suf = document.createElement('span');
        suf.className = 'odometer__suffix';
        suf.textContent = suffix;
        el.appendChild(suf);
      }

      const ctx = gsap.context(() => {
        wheels.forEach((w, i) => {
          gsap.fromTo(
            w.strip,
            { yPercent: 0 },
            {
              yPercent: -w.finalDigit * 10,
              duration,
              delay: delay + i * 0.08,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });
      }, el);

      return () => {
        ctx.revert();
        el.classList.remove('odometer');
        el.textContent = str;
      };
    }

    el.textContent = `0${suffix}`;
    const obj = { n: 0 };

    const ctx = gsap.context(() => {
      gsap.to(obj, {
        n: target,
        duration,
        delay,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${obj.n.toFixed(decimals)}${suffix}`;
        },
        onComplete: () => {
          el.textContent = str;
        },
      });
    }, el);

    return () => ctx.revert();
  }, [value, duration, delay, mode]);

  return ref;
}
