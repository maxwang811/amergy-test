import { useEffect, useState, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { gsap, prefersReducedMotion } from '../lib/scroll/gsap.js';
import { useMagnetic } from '../lib/scroll/useMagnetic.js';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about-us', label: 'About' },
  { to: '/projects-gallery', label: 'Portfolio' },
  { to: '/investment', label: 'Investment' },
  { to: '/meet-the-team', label: 'Team' },
  { to: '/news-list', label: 'News' },
];

/**
 * Sliding yellow underline that GSAP-tweens between the active <a> on route
 * changes. Falls back to the per-link ::after under reduced motion (which
 * we keep around for non-JS scenarios too).
 */
function SlidingUnderline({ navRef }) {
  const barRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const nav = navRef.current;
    const bar = barRef.current;
    if (!nav || !bar) return;

    const active = nav.querySelector('.site-nav-link.active');
    if (!active) {
      bar.style.opacity = '0';
      return;
    }

    const navRect = nav.getBoundingClientRect();
    const aRect   = active.getBoundingClientRect();
    const x = aRect.left - navRect.left;
    const w = aRect.width;

    if (prefersReducedMotion()) {
      gsap.set(bar, { x, width: w, opacity: 1 });
      return;
    }

    gsap.to(bar, {
      x,
      width: w,
      opacity: 1,
      duration: 0.55,
      ease: 'power3.inOut',
    });
  }, [pathname, navRef]);

  return <span className="site-nav-underline" aria-hidden="true" ref={barRef} />;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const sheetRef = useRef(null);
  const ctaRef = useMagnetic({ strength: 0.3, radius: 100 });

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Staggered mobile sheet entrance — runs whenever the sheet opens.
  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet || !open) return;
    if (prefersReducedMotion()) return;

    const items = sheet.querySelectorAll('li');
    const ctx = gsap.context(() => {
      gsap.from(items, {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        delay: 0.05,
      });
    }, sheet);

    return () => ctx.revert();
  }, [open]);

  return (
    <header className={`site-header ${open ? 'is-menu-open' : ''}`}>
      <div className="site-header-inner">
        <NavLink to="/" className="brand" aria-label="Amergy Solar" onClick={closeMenu}>
          <span className="brand-wordmark">
            AMERGY<span className="brand-dot">.</span>SOLAR
          </span>
        </NavLink>

        <nav className="site-nav" aria-label="Primary" ref={navRef}>
          <ul>
            {NAV_LINKS.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `site-nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <SlidingUnderline navRef={navRef} />
        </nav>

        <div className="site-header-cta">
          <Link to="/contact-us" className="btn btn-yellow btn-sm btn-bracket btn-aura" ref={ctaRef}>
            Contact
          </Link>
        </div>

        <button
          type="button"
          className={`nav-toggle ${open ? 'is-open' : ''}`}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div
        className={`mobile-sheet ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        ref={sheetRef}
      >
        <ul>
          {NAV_LINKS.map(({ to, label, end }, i) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `mobile-nav-link ${isActive ? 'active' : ''}`
                }
              >
                <span className="mobile-nav-index">{`[${String(i + 1).padStart(2, '0')}]`}</span>
                <span className="mobile-nav-label">{label}</span>
              </NavLink>
            </li>
          ))}
          <li className="mobile-cta">
            <Link to="/contact-us" onClick={closeMenu} className="btn btn-yellow btn-bracket">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
