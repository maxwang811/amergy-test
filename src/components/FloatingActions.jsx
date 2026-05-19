export default function FloatingActions() {
  return (
    <div className="floating-actions" aria-label="Quick contact">
      <a className="fa-btn" href="mailto:info@amergysolar.com" aria-label="Email us">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 6h18v12H3z" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
          <path d="M3 7l9 7 9-7" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </a>
      <a className="fa-btn" href="#home-contact" aria-label="Chat with us">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4" stroke="#fff" strokeWidth="2" />
          <path
            d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </a>
      <a className="fa-btn" href="tel:866-857-7875" aria-label="Call us">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 4h3l2 5-2 1a12 12 0 0 0 6 6l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"
            stroke="#fff"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </div>
  );
}
