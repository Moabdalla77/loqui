export default function Header({
  brand,
  hero,
  isTopBarFixed,
  showBackToTop,
  onMenuOpen,
}) {
  const brandLead = brand.slice(0, 1);
  const brandRemainder = brand.slice(1);

  return (
    <>
      <a href="#header" id="back-to-top" className={`top ${showBackToTop ? "show-top" : ""}`.trim()}>
        <i className="fa fa-chevron-up"></i>
      </a>

      <section id="header" className="header">
        <div className={`top-bar ${isTopBarFixed ? "fixed" : ""}`.trim()}>
          <div className="container">
            <div className="navigation" id="navigation-scroll">
              <div className="row">
                <div className="col-md-11 col-xs-10">
                  <a href="#header">
                    <span
                      className="animation-box wow rotateInDownLeft animated"
                      id="logo"
                    >
                      <strong className="strong">{brandLead}</strong>
                      {brandRemainder}
                    </span>
                  </a>
                </div>
                <div className="col-md-1 col-xs-2">
                  <p className="nav-button">
                    <button
                      id="trigger-overlay"
                      type="button"
                      onClick={onMenuOpen}
                      aria-label="Open navigation menu"
                    >
                      <i className="fa fa-bars"></i>
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="starting">
            <div className="row">
              <div className="col-md-6">
                <img
                  src={hero.image}
                  alt={hero.imageAlt}
                  className="animation-box wow flipInX animated"
                />
              </div>
              <div className="col-md-6">
                <div className="banner-text">
                  <h2 className="animation-box wow fadeInDown animated">
                    <strong className="strong">{hero.headlineStrong}</strong>
                    <br />
                    {hero.headlineRest}
                  </h2>
                  <p>{hero.description}</p>
                  {hero.downloadButtons.map((button) => (
                    <a
                      key={button.label}
                      href={button.href}
                      className={`btn btn-download wow animated ${button.animationClass}`}
                    >
                      <i className={button.iconClass}></i>
                      <strong>{button.subLabel}</strong>
                      <br />
                      {button.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
