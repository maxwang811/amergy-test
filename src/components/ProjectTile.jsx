const CATEGORY_LABEL = {
  rooftop: 'Rooftop',
  ground:  'Ground Mount',
  canopy:  'Canopy',
};

const FALLBACK_TITLE = {
  rooftop: 'Commercial Rooftop Project',
  ground:  'Ground Mount Project',
  canopy:  'Solar Canopy Project',
};

/**
 * Single project card: image, category, title, location, capacity.
 */
export default function ProjectTile({ project }) {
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

  return (
    <article className="project-card card">
      <div
        className="project-card-img"
        style={{ backgroundImage: `url('${project.image}')` }}
        role="img"
        aria-label={name}
      />
      <div className="project-card-body">
        <span className="project-card-category">
          {CATEGORY_LABEL[project.category] || project.category}
        </span>
        <h3 className="project-card-title">{name}</h3>
        {location && <div className="project-card-meta">{location}</div>}
        {capacity && (
          <div className="project-card-capacity">
            <span className="dot" />
            <span>{capacity}</span>
          </div>
        )}
      </div>
    </article>
  );
}
