import { useEffect, useState } from 'react';
import { useMagnetic } from '../lib/scroll/useMagnetic.js';

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);
  const linkedinRef = useMagnetic({ strength: 0.4, radius: 80 });
  const topRef = useMagnetic({ strength: 0.4, radius: 80 });

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`floating-actions ${visible ? 'is-visible' : ''}`} aria-hidden={!visible}>
      <a
        href="https://www.linkedin.com/company/amergy-solar/"
        target="_blank"
        rel="noreferrer"
        aria-label="Amergy Solar on LinkedIn"
        ref={linkedinRef}
      >
        <img src="/images/icons/linkedin.svg" alt="" />
      </a>
      <button
        type="button"
        className={`to-top ${visible ? 'is-visible' : ''}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        ref={topRef}
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
      >
        ↑
      </button>
    </div>
  );
}
