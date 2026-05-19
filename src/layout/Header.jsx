import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/meet-the-team', label: 'Meet the Team' },
  { to: '/projects-gallery', label: 'Project Portfolio' },
  { to: '/contact-us', label: 'Contact us' },
  { to: '/news-list', label: 'News' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="site-header-left">
          <NavLink to="/" className="brand">
            <img
              src="/images/misc/amergy-solar-150x58-1.png"
              className="brand-logo"
              alt="Amergy Solar"
            />
          </NavLink>
          <a className="brand-phone" href="tel:866-857-7875">(866) 857-7875</a>
        </div>

        <button
          className={`nav-toggle ${menuOpen ? 'is-open' : ''}`}
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>

        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`}>
          <ul>
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} className="site-nav-link">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
