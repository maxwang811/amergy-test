import { useEffect, useState } from 'react';

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="floating-actions" aria-hidden={!visible}>
      <a
        href="https://www.linkedin.com/company/amergy-solar/"
        target="_blank"
        rel="noreferrer"
        aria-label="Amergy Solar on LinkedIn"
      >
        <img src="/images/icons/linkedin.svg" alt="" />
      </a>
      {visible && (
        <button
          type="button"
          className="to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑
        </button>
      )}
    </div>
  );
}
