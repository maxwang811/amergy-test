import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner.jsx';
import team from '../data/team.json';
import { useReveal } from '../lib/useReveal.js';

const EXPERTISE = [
  {
    label: 'Community Solar Solutions',
    body: 'We excel in community solar initiatives, providing accessible and cost-effective renewable energy options for communities and businesses alike.',
  },
  {
    label: 'Investment and Financing',
    body: 'Our team is adept at structuring investment opportunities and securing financing for diverse renewable energy projects, ensuring their successful implementation.',
  },
  {
    label: 'Proven Track Record',
    body: 'With years of experience, Amergy Solar has successfully developed and managed numerous large-scale solar projects across NJ and NY State.',
  },
];

const STATS = [
  { value: '15+',         label: 'Years of experience' },
  { value: '9,000+',      label: 'Homeowners served' },
  { value: '300+',        label: 'Commercial clients' },
  { value: 'Multi-state', label: 'NJ · NY · CA' },
];

const WHY = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 19V8m6 11V5m6 14v-7m6 7V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    label: 'Financial Stability',
    body: 'Investment structuring and PPA financing that delivers immediate cash flow and dependable savings with no capital expense.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.7 6.3a4 4 0 00-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 005.4-5.4l-2.2 2.2-2.4-.6-.6-2.4 2.2-2.2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    label: 'Engineering Expertise',
    body: 'End-to-end engineering, procurement, design, construction, and interconnection delivered by a dedicated team of solar specialists.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 11l3 3 7-7M5 18a4 4 0 014-4h6a4 4 0 014 4v2H5v-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: 'Long-Term Partnership',
    body: 'Ongoing asset operation, monitoring, and maintenance that protects performance for the lifetime of every installation.',
  },
];

export default function AboutUs() {
  const teamPreview = team.slice(0, 4);

  const expertiseTextRef = useReveal();
  const expertiseImgRef  = useReveal();
  const statsRef         = useReveal();
  const whyHeadRef       = useReveal();
  const whyGridRef       = useReveal();
  const teamHeadRef      = useReveal();
  const teamGridRef      = useReveal();
  const teamCtaRef       = useReveal();

  return (
    <main className="about-us-page">
      <PageBanner
        image="/images/hero/meet_main.png"
        title="About Amergy."
        eyebrow="Who we are"
      >
        <p>
          Your partner in harnessing clean, renewable energy for a sustainable
          future. We specialize in serving the commercial and industrial
          sectors with comprehensive solutions for community solar, investment
          opportunities, and financing.
        </p>
      </PageBanner>

      <section className="about-expertise">
        <div className="container">
          <div className="expertise-grid">
            <div className="expertise-text reveal" ref={expertiseTextRef}>
              <span className="section-eyebrow">Our expertise</span>
              <h2 className="section-title">
                A reliable partner for commercial &amp; industrial solar.
              </h2>
              <p className="section-lead">
                Built on years of experience delivering large-scale solar
                projects, we cover every step from financing through long-term
                operation.
              </p>

              <ul className="expertise-list">
                {EXPERTISE.map((item) => (
                  <li key={item.label}>
                    <span className="check" aria-hidden="true">
                      <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4 10.5l3.5 3.5L16 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div>
                      <strong>{item.label}.</strong> <span>{item.body}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="expertise-image reveal reveal-delay-1" ref={expertiseImgRef}>
              <div
                className="img"
                style={{ backgroundImage: "url('/images/portfolio/commercial_main.jpg')" }}
                role="img"
                aria-label="Commercial solar installation"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="about-stats">
        <div className="container">
          <div className="stats-grid reveal" ref={statsRef}>
            {STATS.map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-why">
        <div className="container">
          <div className="section-head reveal" ref={whyHeadRef}>
            <span className="section-eyebrow">Why choose Amergy</span>
            <h2 className="section-title">Built on stability, expertise, and trust.</h2>
            <p className="section-lead">
              From project development and financing to construction
              supervision and ongoing operation, we provide end-to-end support
              for industrial and commercial applications.
            </p>
          </div>

          <div className="why-grid reveal reveal-delay-1" ref={whyGridRef}>
            {WHY.map((w) => (
              <article className="why-card" key={w.label}>
                <span className="card-icon">{w.icon}</span>
                <h3>{w.label}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-team-preview">
        <div className="container">
          <div className="section-head reveal" ref={teamHeadRef}>
            <span className="section-eyebrow">Leadership</span>
            <h2 className="section-title">Meet the team.</h2>
            <p className="section-lead">
              The people guiding Amergy Solar&rsquo;s strategy, engineering,
              and operations.
            </p>
          </div>

          <div className="team-preview-grid reveal reveal-delay-1" ref={teamGridRef}>
            {teamPreview.map((m) => (
              <article className="team-preview-card" key={m.id}>
                <div
                  className="avatar"
                  style={{ backgroundImage: `url('${m.avatar}')` }}
                  aria-label={m.name}
                  role="img"
                />
                <h3>{m.name}</h3>
                <div className="role">{m.title}</div>
              </article>
            ))}
          </div>

          <div className="team-preview-cta reveal reveal-delay-2" ref={teamCtaRef}>
            <Link to="/meet-the-team" className="btn btn-primary">
              Meet the full team
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
