import { useState, useMemo } from 'react';
import PageBanner from '../components/PageBanner.jsx';
import ProjectTile from '../components/ProjectTile.jsx';
import projects from '../data/projects.json';
import { useReveal } from '../lib/useReveal.js';

const TABS = [
  { id: 'all',     label: 'All Projects' },
  { id: 'rooftop', label: 'Rooftop' },
  { id: 'ground',  label: 'Ground Mount' },
  { id: 'canopy',  label: 'Canopy' },
];

const INITIAL_LIMIT = 9;
const LOAD_STEP = 6;

export default function ProjectsGallery() {
  const [active, setActive] = useState('all');
  const [limit, setLimit] = useState(INITIAL_LIMIT);

  const tabsRef = useReveal();
  const gridRef = useReveal();

  const filtered = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [active]
  );

  const visible = filtered.slice(0, limit);
  const hasMore = filtered.length > limit;

  return (
    <main className="projects-gallery-page">
      <PageBanner
        image="/images/hero/projects_gallery.jpg"
        title="Our project portfolio."
        eyebrow="Our work"
      >
        <p>
          A selection of large-scale commercial and industrial solar projects
          we&rsquo;ve developed, financed, and operated.
        </p>
      </PageBanner>

      <section className="gallery-gallery-part">
        <div className="container">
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
            {visible.map((p) => (
              <ProjectTile key={p.id} project={p} />
            ))}
          </div>

          {hasMore && (
            <div className="load-more-row">
              <button
                type="button"
                className="btn btn-primary"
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
