import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about-us', label: 'About Us' },
  { to: '/projects-gallery', label: 'Project Portfolio' },
  { to: '/meet-the-team', label: 'Meet The Team' },
  { to: '/news-list', label: 'News' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <NavLink to="/" className="brand" aria-label="Amergy Solar" onClick={closeMenu}>
          <img
            className="brand-logo"
            src="/images/misc/amergy-solar-150x58-1.png"
            alt="Amergy Solar"
          />
        </NavLink>

        <button
          type="button"
          className={`nav-toggle ${open ? 'is-open' : ''}`}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Primary">
          <ul>
            {NAV_LINKS.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `site-nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
            <li className="site-nav-cta-mobile">
              <Link to="/contact-us" onClick={closeMenu} className="btn btn-primary btn-sm">
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>

        <div className="site-header-cta">
          <Link to="/contact-us" className="btn btn-primary btn-sm">
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
}
