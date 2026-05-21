/**
 * Single tile in the Project Portfolio grid. Matches the .img-part /
 * .img-text-part markup from the original projects-gallery.php.
 */
export default function ProjectTile({ project }) {
  return (
    <div className="col-md-3">
      <div className="img-part">
        <div
          className="img"
          style={{ backgroundImage: `url('${project.image}')` }}
        />
        {project.name && (
          <div className="img-text-part">
            <div className="img-text">
              {project.name}
              {project.capacity && <span>{project.capacity}</span>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
