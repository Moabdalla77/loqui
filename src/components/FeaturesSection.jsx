export default function FeaturesSection({ rows }) {
  return (
    <section id="features" className="wrapper features">
      <div className="container">
        {rows.map((row) => {
          const imageColumn = (
            <div
              className={`col-md-6 col-sm-6 ${row.imageAnimationClass}`}
              key={`${row.title}-image`}
            >
              <img
                src={row.image}
                alt={row.imageAlt}
                className={row.imageClassName}
              />
            </div>
          );

          const contentColumn = (
            <div
              className={`col-md-6 col-sm-6 ${row.contentAnimationClass}`}
              key={`${row.title}-content`}
            >
              <div className={row.contentClassName}>
                <h3>{row.title}</h3>
                <p>{row.description}</p>
                <ul className={row.listClassName}>
                  {row.items.map((item) => (
                    <li key={item.text} className="li">
                      {row.chevronSide === "right" && (
                        <i className="fa fa-chevron-right"></i>
                      )}
                      {item.text}
                      {row.chevronSide === "left" && (
                        <i className="fa fa-chevron-left"></i>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );

          return (
            <div className="row" key={row.title}>
              {row.imagePosition === "left"
                ? [imageColumn, contentColumn]
                : [contentColumn, imageColumn]}
            </div>
          );
        })}
      </div>
    </section>
  );
}
