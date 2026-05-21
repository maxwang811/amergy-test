import { Link } from 'react-router-dom';
import projects from '../data/projects.json';

/**
 * 16 thumbnail Project Portfolio preview that lives on the home page,
 * deep-linking to /projects-gallery.
 */
export default function HomePortfolioPreview() {
  const featured = projects.filter((p) => p.featured).slice(0, 16);

  return (
    <section className="gallery-part">
      <div className="container">
        <div className="gallery-title">Project Portfolio</div>

        <div className="row">
          {featured.map((p) => (
            <div className="col-md-3" key={p.id}>
              <Link to="/projects-gallery" className="img-part">
                <div
                  className="img"
                  style={{ backgroundImage: `url('${p.image}')` }}
                />
                {p.name && (
                  <div className="img-text-part">
                    <div className="img-text">
                      {p.name}
                      {p.capacity && <span>{p.capacity}</span>}
                    </div>
                  </div>
                )}
              </Link>
            </div>
          ))}
        </div>

        <div className="loading-more-part">
          <Link to="/projects-gallery" className="loading-more">
            Read More
          </Link>
        </div>
      </div>
    </section>
  );
}
