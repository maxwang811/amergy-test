import { useState, useMemo } from 'react';
import PageBanner from '../components/PageBanner.jsx';
import ProjectTile from '../components/ProjectTile.jsx';
import projects from '../data/projects.json';

const TABS = [
  { id: 'all',     label: 'All' },
  { id: 'rooftop', label: 'Rooftop' },
  { id: 'ground',  label: 'Ground Mount' },
  { id: 'canopy',  label: 'Canopy' },
];

const SECTIONS = [
  { id: 'rooftop', title: 'Rooftop' },
  { id: 'ground',  title: 'Ground Mount' },
  { id: 'canopy',  title: 'Canopy' },
];

export default function ProjectsGallery() {
  const [active, setActive] = useState('all');

  const grouped = useMemo(
    () => ({
      rooftop: projects.filter((p) => p.category === 'rooftop'),
      ground:  projects.filter((p) => p.category === 'ground'),
      canopy:  projects.filter((p) => p.category === 'canopy'),
    }),
    []
  );

  return (
    <main className="projects-gallery-page">
      <PageBanner
        image="/images/hero/projects_gallery.jpg"
        title="Project Portfolio"
      />

      <section className="gallery-gallery-part">
        <div className="container">
          <div className="gallery-nav-part">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`gallery-nav-item ${
                  active === tab.id ? 'active-item' : ''
                }`}
                onClick={() => setActive(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {SECTIONS.filter((s) => active === 'all' || active === s.id).map((section) => {
          const items = grouped[section.id];
          if (!items.length) return null;
          return (
            <div key={section.id}>
              <div className="container">
                <h3>{section.title}</h3>
              </div>
              <div className="gallery-item">
                <div className="container">
                  <div className="row">
                    {items.map((p) => (
                      <ProjectTile key={p.id} project={p} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
