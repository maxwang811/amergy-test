import { useState } from 'react';
import projects from '../data/projects.json';

const TABS = [
  { id: '', label: 'All' },
  { id: 'rooftop', label: 'Rooftop' },
  { id: 'ground', label: 'Ground Mount' },
  { id: 'canopy', label: 'Canopy' },
];

const SECTION_TITLES = {
  rooftop: 'Rooftop',
  ground: 'Ground Mount',
  canopy: 'Canopy',
};

function Tile({ p }) {
  return (
    <div className="col-md-3">
      <div className="img-part">
        <div className="img" style={{ backgroundImage: `url(${p.image})` }} />
        {p.name && (
          <div className="img-text-part" style={{ display: 'flex' }}>
            <div className="img-text">
              {p.name}
              {p.capacity && <span>{p.capacity}</span>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Section({ title, items }) {
  if (!items.length) return null;
  return (
    <>
      <div className="container">
        <div className="row">
          <h3>{title}</h3>
        </div>
      </div>
      <div className="gallery-item">
        <div className="container">
          <div className="row">
            {items.map((p) => <Tile p={p} key={p.id} />)}
          </div>
        </div>
      </div>
    </>
  );
}

export default function ProjectsGallery() {
  const [active, setActive] = useState('');

  const groups = {
    rooftop: projects.filter((p) => p.category === 'rooftop'),
    ground: projects.filter((p) => p.category === 'ground'),
    canopy: projects.filter((p) => p.category === 'canopy'),
  };

  return (
    <div className="projects-gallery-page">
      <div className="main-img-part">
        <div className="main-img" style={{ backgroundImage: "url('/images/hero/projects_gallery.jpg')" }}>
          <div className="over" />
          <div className="container">
            <div className="row">
              <div className="main-text-part">
                <h1>Project Portfolio</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="gallery-gallery-part">
        <div className="container">
          <div className="row">
            <div className="gallery-nav-part">
              {TABS.map((t) => (
                <div
                  key={t.id || 'all'}
                  className={`gallery-nav-item ${active === t.id ? 'active-item' : ''}`}
                  onClick={() => setActive(t.id)}
                >
                  {t.label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {(!active || active === 'rooftop') && (
          <Section title={SECTION_TITLES.rooftop} items={groups.rooftop} />
        )}
        {(!active || active === 'ground') && (
          <Section title={SECTION_TITLES.ground} items={groups.ground} />
        )}
        {(!active || active === 'canopy') && (
          <Section title={SECTION_TITLES.canopy} items={groups.canopy} />
        )}
      </div>
    </div>
  );
}
