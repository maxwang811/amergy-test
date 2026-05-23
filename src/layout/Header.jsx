import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about-us', label: 'About' },
  { to: '/projects-gallery', label: 'Portfolio' },
  { to: '/meet-the-team', label: 'Team' },
  { to: '/news-list', label: 'News' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={`site-header ${open ? 'is-menu-open' : ''}`}>
      <div className="site-header-inner">
        <NavLink to="/" className="brand" aria-label="Amergy Solar" onClick={closeMenu}>
          <span className="brand-wordmark">
            AMERGY<span className="brand-dot">.</span>SOLAR
          </span>
        </NavLink>

        <nav className="site-nav" aria-label="Primary">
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
        </nav>

        <div className="site-header-cta">
          <Link to="/contact-us" className="btn btn-yellow btn-sm btn-bracket">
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

      <div className={`mobile-sheet ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <ul>
          {NAV_LINKS.map(({ to, label, end }, idx) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `mobile-nav-link ${isActive ? 'active' : ''}`
                }
              >
                <span className="mobile-nav-index">
                  [{String(idx + 1).padStart(2, '0')}]
                </span>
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
