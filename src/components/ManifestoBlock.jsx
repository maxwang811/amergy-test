import { Link } from 'react-router-dom';

const MANIFESTO_LINKS = [
  { to: '/about-us', label: 'Services' },
  { to: '/projects-gallery', label: 'Projects' },
  { to: '/news-list', label: 'Insights' },
  { to: '/contact-us', label: 'Contact' },
];

export default function ManifestoBlock() {
  return (
    <section className="manifesto-block" aria-label="Sitewide navigation">
      <div className="manifesto-block__inner">
        <Link to="/" className="manifesto-block__brand">
          Amergy<span className="manifesto-block__dot">.</span>Solar
        </Link>
        <ul className="manifesto-block__links">
          {MANIFESTO_LINKS.map(({ to, label }) => (
            <li key={to}>
              <Link to={to}>{label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
