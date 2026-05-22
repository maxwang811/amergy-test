/**
 * Shared dark-navy hero band rendered at the top of every interior page.
 */
export default function PageBanner({ image, title, eyebrow, children, height }) {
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
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h1>{title}</h1>
            {children && <div>{children}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
