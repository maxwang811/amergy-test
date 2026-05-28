import { useEffect, useRef } from 'react';

/**
 * Split a heading's text into `<span class="word"><span class="word__inner">…</span></span>`
 * pairs so each word can be translated independently while the outer span
 * clips overflow (giving the "lifted from below the line" effect).
 *
 * Preserves explicit `<br />` line breaks. Runs once on mount; safe to call
 * even if the text node has not been laid out yet.
 */
export function useSplitWords({ enabled = true } = {}) {
  const ref = useRef(null);
  const didSplit = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || didSplit.current) return;

    const fragments = [];
    el.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent || '';
        const tokens = text.split(/(\s+)/);
        tokens.forEach((t) => {
          if (!t) return;
          if (/^\s+$/.test(t)) {
            fragments.push(document.createTextNode(' '));
          } else {
            const outer = document.createElement('span');
            outer.className = 'fx-word';
            const inner = document.createElement('span');
            inner.className = 'fx-word__inner';
            inner.textContent = t;
            outer.appendChild(inner);
            fragments.push(outer);
          }
        });
      } else if (node.nodeName === 'BR') {
        fragments.push(document.createElement('br'));
      } else {
        fragments.push(node.cloneNode(true));
      }
    });

    el.innerHTML = '';
    fragments.forEach((f) => el.appendChild(f));
    el.classList.add('fx-split');
    didSplit.current = true;
  }, [enabled]);

  return ref;
}
