import { useScrollReveal } from '../lib/scroll/useScrollReveal.js';

const CATEGORY_LABEL = {
  rooftop: 'Rooftop',
  ground:  'Ground',
  canopy:  'Canopy',
};

const FALLBACK_TITLE = {
  rooftop: 'Commercial Rooftop',
  ground:  'Ground Mount',
  canopy:  'Solar Canopy',
};

export default function ProjectTile({ project, index }) {
  const name = project.name || FALLBACK_TITLE[project.category] || 'Commercial Installation';
  const rawCapacity = project.capacity || '';

  let location = '';
  let capacity = rawCapacity;
  if (rawCapacity.includes('—')) {
    const [loc, cap] = rawCapacity.split('—');
    location = loc.trim();
    capacity = cap ? cap.trim() : '';
  } else if (rawCapacity) {
    const parts = rawCapacity.split(/\s+/);
    capacity = parts.pop();
    location = parts.join(' ');
  }

  const indexLabel =
    typeof index === 'number' ? `[${String(index + 1).padStart(3, '0')}]` : null;

  const ref = useScrollReveal({ variant: 'scaleIn', distance: 32 });

  return (
    <article className="project-card" ref={ref}>
      <div
        className="project-card-img"
        style={{ backgroundImage: `url('${project.image}')` }}
        role="img"
        aria-label={name}
      />
      <div className="project-card-body">
        <div className="project-card-meta-row">
          {indexLabel && <span className="project-card-index">{indexLabel}</span>}
          <span className="project-card-category">
            {CATEGORY_LABEL[project.category] || project.category}
          </span>
        </div>
        <h3 className="project-card-title">{name}</h3>
        {(location || capacity) && (
          <div className="project-card-details">
            {location && <span className="project-card-loc">{location}</span>}
            {capacity && <span className="project-card-cap">{capacity}</span>}
          </div>
        )}
      </div>
    </article>
  );
}
