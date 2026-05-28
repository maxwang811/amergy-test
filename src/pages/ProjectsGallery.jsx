import { useState, useMemo } from 'react';
import PageBanner from '../components/PageBanner.jsx';
import ProjectTile from '../components/ProjectTile.jsx';
import projects from '../data/projects.json';
import { useScrollReveal } from '../lib/scroll/useScrollReveal.js';
import { useSplitWords } from '../lib/scroll/useSplitWords.js';
import { useImageParallax } from '../lib/scroll/useImageParallax.js';
import { useCounter } from '../lib/scroll/useCounter.js';
import { mergeRefs } from '../lib/scroll/mergeRefs.js';

const TABS = [
  { id: 'all',     label: 'All' },
  { id: 'rooftop', label: 'Rooftop' },
  { id: 'ground',  label: 'Ground' },
  { id: 'canopy',  label: 'Canopy' },
];

const STATS = [
  { value: '15+', label: 'Years of operations' },
  { value: '9K+', label: 'Homeowners served' },
  { value: '300+', label: 'Clients across markets' },
  { value: 'Multi', label: 'State coverage' },
];

const INITIAL_LIMIT = 9;
const LOAD_STEP = 6;

function StatValue({ value }) {
  const ref = useCounter(value, { mode: 'odometer', duration: 1.8 });
  return <div className="stat-card__value" ref={ref}>{value}</div>;
}

export default function ProjectsGallery() {
  const [active, setActive] = useState('all');
  const [limit, setLimit] = useState(INITIAL_LIMIT);

  const tabsRef = useScrollReveal({ variant: 'fadeUp', stagger: 0.06 });
  const gridRef = useScrollReveal({ variant: 'fadeUp', distance: 0 });
  const featureRef = useScrollReveal({ variant: 'clipReveal' });
  const featureImgParallax = useImageParallax({ strength: 10, inner: true });
  const subFeaturesRef = useScrollReveal({ variant: 'scaleIn', stagger: 0.12 });
  const statsRef = useScrollReveal({ variant: 'fadeUp', stagger: 0.1 });
  const archTitleSplit = useSplitWords();
  const archTitleReveal = useScrollReveal({ variant: 'staggerWords' });

  const filtered = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [active]
  );

  const featured = projects.filter((p) => p.featured);
  const heroFeature = featured[0];
  const subFeatures = featured.slice(1, 3);

  const visible = filtered.slice(0, limit);
  const hasMore = filtered.length > limit;

  return (
    <main className="projects-gallery-page">
      <PageBanner
        image="/images/hero/projects_gallery.jpg"
        bgImage="/images/portfolio/Jersey Shore Ice Rink, NJ--1.3MW.jpg"
        title="Project Portfolio"
        eyebrow="Our Work"
        showImage={false}
        heroVariant="clipExit"
        accent="mosaic"
        mosaicImages={[
          '/images/portfolio/Jersey Shore Ice Rink, NJ--1.3MW.jpg',
          '/images/portfolio/Tinton Falls, NJ 1.8MW.jpg',
          '/images/portfolio/commercial_main.jpg',
        ]}
      >
        <p>
          A selection of large-scale commercial and industrial solar projects
          we&rsquo;ve developed, financed, and operated across the country.
        </p>
      </PageBanner>

      {heroFeature && (
        <section className="portfolio-feature page-section page-section--no-border">
          <div className="container">
            <article className="feature-card reveal" ref={featureRef}>
              <div className="feature-card__image-clip" ref={featureImgParallax}>
                <div
                  className="feature-card__image"
                  style={{ backgroundImage: `url('${heroFeature.image}')` }}
                  role="img"
                  aria-label={heroFeature.name}
                />
              </div>
              <div className="feature-card__meta">
                <h2 className="feature-card__title">{heroFeature.name}</h2>
                <p className="feature-card__copy">
                  Commercial rooftop installation engineered, financed, and
                  delivered by Amergy Solar.
                </p>
                <div className="feature-card__details">
                  <span>{heroFeature.capacity}</span>
                  <span className="feature-card__arrow" aria-hidden="true">→</span>
                </div>
              </div>
            </article>

            {subFeatures.length > 0 && (
              <div className="feature-sub-grid" ref={subFeaturesRef}>
                {subFeatures.map((p) => (
                  <article
                    key={p.id}
                    className="feature-sub-card fx-item"
                  >
                    <div
                      className="feature-sub-card__image"
                      style={{ backgroundImage: `url('${p.image}')` }}
                      role="img"
                      aria-label={p.name}
                    />
                    <div className="feature-sub-card__meta">
                      <h3 className="feature-sub-card__title">{p.name}</h3>
                      <span className="feature-sub-card__cap">{p.capacity}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <section className="portfolio-stats page-section page-section--inverse">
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

      <section className="gallery-gallery-part page-section">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <h2 className="section-head__title" ref={mergeRefs(archTitleSplit, archTitleReveal)}>
                Project Archive
              </h2>
            </div>
            <p className="section-head__lead">
              Filter the archive by category to explore individual installations
              across rooftop, ground mount, and canopy projects.
            </p>
          </div>

          <div className="gallery-nav-part reveal" ref={tabsRef}>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`gallery-nav-item ${
                  active === tab.id ? 'active-item' : ''
                }`}
                onClick={() => {
                  setActive(tab.id);
                  setLimit(INITIAL_LIMIT);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="project-grid reveal reveal-delay-1" ref={gridRef}>
            {visible.map((p, idx) => (
              <ProjectTile key={p.id} project={p} index={idx} />
            ))}
          </div>

          {hasMore && (
            <div className="load-more-row">
              <button
                type="button"
                className="btn btn-primary btn-bracket"
                onClick={() => setLimit((n) => n + LOAD_STEP)}
              >
                Load more
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
