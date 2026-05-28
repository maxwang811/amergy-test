import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner.jsx';
import team from '../data/team.json';
import { useScrollReveal } from '../lib/scroll/useScrollReveal.js';
import { useSplitWords } from '../lib/scroll/useSplitWords.js';
import { useImageParallax } from '../lib/scroll/useImageParallax.js';
import { useCounter } from '../lib/scroll/useCounter.js';
import { mergeRefs } from '../lib/scroll/mergeRefs.js';

const EXPERTISE = [
  {
    label: 'Community Solar',
    body: 'Accessible, cost-effective renewable energy options for communities and businesses alike.',
  },
  {
    label: 'Investment & Financing',
    body: 'Structuring investments and securing financing for diverse renewable energy projects.',
  },
  {
    label: 'Proven Track Record',
    body: 'Years of successfully developed and managed large-scale solar projects across NJ and NY.',
  },
];

const STATS = [
  { value: '15+',         label: 'Years of experience' },
  { value: '9K+',         label: 'Homeowners served' },
  { value: '300+',        label: 'Commercial clients' },
  { value: 'NJ/NY/CA',    label: 'State coverage' },
];

const WHY = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 19V8m6 11V5m6 14v-7m6 7V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    label: 'Financial Stability',
    body: 'Investment structuring and PPA financing that delivers immediate cash flow and dependable savings with no capital expense.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M14.7 6.3a4 4 0 00-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 005.4-5.4l-2.2 2.2-2.4-.6-.6-2.4 2.2-2.2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    label: 'Engineering Expertise',
    body: 'End-to-end engineering, procurement, design, construction, and interconnection by a dedicated team of solar specialists.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M7 11l3 3 7-7M5 18a4 4 0 014-4h6a4 4 0 014 4v2H5v-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: 'Long-Term Partnership',
    body: 'Ongoing asset operation, monitoring, and maintenance that protects performance for the lifetime of every installation.',
  },
];

function StatValue({ value }) {
  const ref = useCounter(value, { mode: 'odometer', duration: 1.8 });
  return <div className="stat-card__value" ref={ref}>{value}</div>;
}

export default function AboutUs() {
  const teamPreview = team.slice(0, 4);

  const expertiseTitleSplit = useSplitWords();
  const expertiseTitleReveal = useScrollReveal({ variant: 'staggerWords' });
  const expertiseTextRef = useScrollReveal({ variant: 'fadeUp', delay: 0.15 });
  const expertiseImgRef  = useScrollReveal({ variant: 'clipReveal', delay: 0.1 });
  const expertiseImgParallax = useImageParallax({ strength: 12, inner: true });

  const statsRef         = useScrollReveal({ variant: 'fadeUp', stagger: 0.1, distance: 24 });

  const whyTitleSplit    = useSplitWords();
  const whyTitleReveal   = useScrollReveal({ variant: 'staggerWords' });
  const whyGridRef       = useScrollReveal({ variant: 'scaleIn', stagger: 0.12 });

  const teamTitleSplit   = useSplitWords();
  const teamTitleReveal  = useScrollReveal({ variant: 'staggerWords' });
  const teamGridRef      = useScrollReveal({ variant: 'fadeUp', stagger: 0.08 });
  const teamCtaRef       = useScrollReveal({ variant: 'fadeUp', delay: 0.2 });

  return (
    <main className="about-us-page">
      <PageBanner
        image="/images/hero/meet_main.png"
        bgImage="/images/portfolio/ground_2.jpg"
        title="Engineering the future"
        eyebrow="Who We Are"
        showImage={false}
        heroVariant="unmask"
        accent="line"
      >
        <p>
          Your partner in harnessing clean, renewable energy for a sustainable
          future. We specialize in serving the commercial and industrial
          sectors with comprehensive solutions for community solar, investment
          opportunities, and financing.
        </p>
      </PageBanner>

      <section className="about-expertise page-section">
        <div className="container">
          <div className="expertise-grid">
            <div className="expertise-text reveal" ref={expertiseTextRef}>
              <h2 className="section-head__title" ref={mergeRefs(expertiseTitleSplit, expertiseTitleReveal)}>
                A reliable partner for C&amp;I solar.
              </h2>
              <p className="section-head__lead">
                Built on years of experience delivering large-scale solar
                projects, we cover every step from financing through long-term
                operation.
              </p>

              <ul className="expertise-list">
                {EXPERTISE.map((item) => (
                  <li key={item.label} className="fx-item">
                    <div>
                      <strong>{item.label}</strong>
                      <span>{item.body}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="expertise-image reveal reveal-delay-1" ref={expertiseImgRef}>
              <div className="expertise-image-clip" ref={expertiseImgParallax}>
                <div
                  className="img"
                  style={{ backgroundImage: "url('/images/portfolio/commercial_main.jpg')" }}
                  role="img"
                  aria-label="Commercial solar installation"
                />
              </div>
              <div className="expertise-image-meta">
                <span>NJ Commercial Rooftop</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-stats page-section page-section--inverse">
        <div className="container">
          <div className="stats-grid reveal" ref={statsRef}>
            {STATS.map((s) => (
              <div className="stat-card stat-card--inverse fx-item" key={s.label}>
                <StatValue value={s.value} />
                <div className="stat-card__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-why page-section">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <div>
              <h2 className="section-head__title" ref={mergeRefs(whyTitleSplit, whyTitleReveal)}>
                Stability. Expertise. Trust.
              </h2>
            </div>
            <p className="section-head__lead">
              From project development and financing to construction
              supervision and ongoing operation, we provide end-to-end support
              for industrial and commercial applications.
            </p>
          </div>

          <div className="why-grid reveal reveal-delay-1" ref={whyGridRef}>
            {WHY.map((w) => (
              <article className="why-card fx-item" key={w.label}>
                <span className="why-card__icon" aria-hidden="true">{w.icon}</span>
                <h3 className="why-card__title">{w.label}</h3>
                <p className="why-card__body">{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-team-preview page-section">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <div>
              <h2 className="section-head__title" ref={mergeRefs(teamTitleSplit, teamTitleReveal)}>
                The Architects
              </h2>
            </div>
            <p className="section-head__lead">
              The people guiding Amergy Solar&rsquo;s strategy, engineering,
              and operations.
            </p>
          </div>

          <div className="team-preview-grid reveal reveal-delay-1" ref={teamGridRef}>
            {teamPreview.map((m) => (
              <article className="architect-card fx-item" key={m.id}>
                <div
                  className="architect-card__avatar"
                  style={{ backgroundImage: `url('${m.avatar}')` }}
                  aria-label={m.name}
                  role="img"
                />
                <div className="architect-card__meta">
                  <h3 className="architect-card__name">{m.name}</h3>
                  <span className="architect-card__role">{m.title}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="team-preview-cta reveal reveal-delay-2" ref={teamCtaRef}>
            <Link to="/meet-the-team" className="btn btn-primary btn-bracket">
              Meet the full team
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
