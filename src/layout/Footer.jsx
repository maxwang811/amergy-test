import { Link } from 'react-router-dom';
import ManifestoBlock from '../components/ManifestoBlock.jsx';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about-us', label: 'About Us' },
  { to: '/meet-the-team', label: 'Meet The Team' },
  { to: '/projects-gallery', label: 'Project Portfolio' },
  { to: '/news-list', label: 'News' },
  { to: '/contact-us', label: 'Contact Us' },
];

const OFFICES = [
  {
    label: 'Headquarters',
    lines: ['1100 Cornwall Rd. Suite 202', 'Monmouth Junction, NJ 08852'],
  },
  {
    label: 'New York Office',
    lines: ['295 Madison Ave, 12th FL', 'New York, NY 10017'],
  },
  {
    label: 'California Office',
    lines: ['2030 Main Street, Suite 1300', 'Irvine, CA 92614'],
  },
];

const SOCIAL = [
  { href: 'https://www.linkedin.com/company/amergy-solar/', icon: '/images/icons/linkedin.svg', label: 'LinkedIn' },
  { href: 'https://www.facebook.com/AmergySolar',           icon: '/images/icons/facebook.svg', label: 'Facebook' },
  { href: 'https://www.instagram.com/amergysolar/',         icon: '/images/icons/instagram.svg', label: 'Instagram' },
  { href: 'https://twitter.com/amergysolar',                icon: '/images/icons/twitter.svg', label: 'Twitter' },
];

export default function Footer() {
  return (
    <footer className="footer-section">
      <ManifestoBlock />

      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-col-brand">
            <span className="footer-mark">
              Amergy<span className="footer-mark-dot">.</span>Solar
            </span>
            <p className="footer-tagline">
              Reliable energy, turnkey solutions, and real savings for the
              commercial and industrial sectors.
            </p>
            <div className="footer-social">
              {SOCIAL.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                >
                  <img src={s.icon} alt={s.label} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">[01] Quick Links</h4>
            <ul className="footer-links">
              {QUICK_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">[02] Contact</h4>
            <ul className="footer-contact">
              <li>
                <a href="tel:8668577875">(866) 857-7875</a>
              </li>
              <li>
                <a href="mailto:info@amergysolar.com">info@amergysolar.com</a>
              </li>
            </ul>

            <h4 className="footer-heading footer-heading-spaced">[03] Offices</h4>
            <ul className="footer-offices">
              {OFFICES.map((office) => (
                <li key={office.label}>
                  <span className="office-label">{office.label}</span>
                  {office.lines.map((line) => (
                    <span key={line} className="office-line">{line}</span>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">
            © {new Date().getFullYear()} Amergy Solar LLC. All rights reserved.
          </div>
          <div className="footer-legal">
            <span>Brutalist energy systems</span>
            <span className="footer-legal-sep">//</span>
            <span>Engineered in NJ / NY / CA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
