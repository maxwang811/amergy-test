import { Link } from 'react-router-dom';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about-us', label: 'About Us' },
  { to: '/meet-the-team', label: 'Meet The Team' },
  { to: '/projects-gallery', label: 'Project Portfolio' },
  { to: '/contact-us', label: 'Contact Us' },
  { to: '/news-list', label: 'News' },
];

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-menu">
          <ul>
            {FOOTER_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-info">
          <div className="footer-info-left">
            <div className="footer-item">
              <img src="/images/icons/tel.svg" alt="" aria-hidden="true" />
              <a href="tel:8668577875">(866) 857-7875</a>
            </div>
            <div className="footer-item">
              <img src="/images/icons/email.svg" alt="" aria-hidden="true" />
              <a href="mailto:info@amergysolar.com">info@amergysolar.com</a>
            </div>

            <div className="footer-item footer-item-address">
              <img src="/images/icons/address.svg" alt="" aria-hidden="true" />
              <div className="address-info">
                <span>Headquarter: 1100 Cornwall Rd. Suite 202, Monmouth Junction NJ 08852</span>
                <span>NY Office: 295 Madison Ave, 12th FL, New York, NY 10017</span>
                <span>CA Office: 2030 Main Street, Suite 1300, Irvine, CA, 92614</span>
              </div>
            </div>
          </div>

          <div className="footer-info-right">
            <img src="/images/misc/amergy-solar-150x58-1.png" alt="Amergy Solar" />
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">
            © Copyright {new Date().getFullYear()} | Amergy Solar LLC | ALL RIGHTS RESERVED
          </div>
          <div className="footer-social">
            <a
              href="https://www.linkedin.com/company/amergy-solar/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <img src="/images/icons/linkedin.svg" alt="LinkedIn" />
            </a>
            <a
              href="https://www.facebook.com/AmergySolar"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <img src="/images/icons/facebook.svg" alt="Facebook" />
            </a>
            <a
              href="https://www.instagram.com/amergysolar/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <img src="/images/icons/instagram.svg" alt="Instagram" />
            </a>
            <a
              href="https://twitter.com/amergysolar"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
            >
              <img src="/images/icons/twitter.svg" alt="Twitter" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
