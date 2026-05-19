import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row">
          <div className="footer-menu">
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/meet-the-team">Meet The Team</Link></li>
              <li><Link to="/projects-gallery">Project Portfolio</Link></li>
              <li><Link to="/contact-us">Contact Us</Link></li>
              <li><Link to="/news-list">News</Link></li>
            </ul>
          </div>
          <div className="footer-info">
            <div className="footer-info-left">
              <div className="footer-item">
                <img src="/images/icons/tel.svg" alt="phone" />
                <span>(866) 857-7875</span>
              </div>
              <div className="footer-item">
                <img src="/images/icons/email.svg" alt="email" />
                <span>info@amergysolar.com</span>
              </div>
              <div className="footer-item footer-item-address">
                <img src="/images/icons/address.svg" alt="address" />
                <div className="address-info">
                  <span>Headquarter: 1100 Cornwall Rd. Suite 202, Monmouth Junction NJ 08852</span><br />
                  <span>NY Office: 295 Madison Ave, 12th FL, New York, NY 10017</span><br />
                  <span>CA Office: 2030 Main Street, Suite 1300, Irvine, CA, 92614</span>
                </div>
              </div>
            </div>
            <div className="footer-info-right">
              <img src="/images/misc/amergy-solar-150x58-1.png" alt="Amergy Solar" />
            </div>
          </div>
          <div className="footer-bottom">
            <div className="copyright">© Copyright 2024 | Amergy Solar LLC | ALL RIGHTS RESERVED</div>
            <div className="footer-social">
              <a href="https://www.linkedin.com/company/amergy-solar/" target="_blank" rel="noreferrer">
                <img src="/images/icons/linkedin.svg" alt="LinkedIn" />
              </a>
              <a href="https://www.facebook.com/AmergySolar" target="_blank" rel="noreferrer">
                <img src="/images/icons/facebook.svg" alt="Facebook" />
              </a>
              <a href="https://www.instagram.com/amergysolar/" target="_blank" rel="noreferrer">
                <img src="/images/icons/instagram.svg" alt="Instagram" />
              </a>
              <a href="https://twitter.com/amergysolar" target="_blank" rel="noreferrer">
                <img src="/images/icons/twitter.svg" alt="Twitter" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
