/**
 * Shared hero band rendered at the top of interior pages.
 * Matches the .main-img-part block from the original WP theme.
 */
export default function PageBanner({ image, title, children, height }) {
  const style = {
    backgroundImage: `url('${image}')`,
    ...(height ? { height } : {}),
  };

  return (
    <div className="main-img-part">
      <div className="main-img" style={style}>
        <div className="over" />
        <div className="container">
          <div className="main-text-part">
            <h1>{title}</h1>
            {children && <div>{children}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
