import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about-us', label: 'About Us' },
  { to: '/meet-the-team', label: 'Meet The Team' },
  { to: '/projects-gallery', label: 'Project Portfolio' },
  { to: '/contact-us', label: 'Contact Us' },
  { to: '/news-list', label: 'News' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="site-header-left">
          <NavLink to="/" className="brand" aria-label="Amergy Solar">
            <img
              className="brand-logo"
              src="/images/misc/amergy-solar-150x58-1.png"
              alt="Amergy Solar"
            />
          </NavLink>
          <a className="brand-phone" href="tel:8668577875">
            (866) 857-7875
          </a>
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
          </ul>
        </nav>
      </div>
    </header>
  );
}
