import SectionTitle from "./SectionTitle";

export default function GallerySection({
  title,
  screenshots,
  onPrevious,
  onNext,
  onOpenLightbox,
}) {
  return (
    <section id="gallery" className="wrapper">
      <div className="container">
        <SectionTitle title={title} titleId="gorn" />
        <div className="row">
          <div className="col-xs-12">
            <div id="screenshots" className="owl-carousel owl-theme react-gallery-carousel">
              {screenshots.map((screenshot) => (
                <button
                  key={`${screenshot.full}-${screenshot.index}`}
                  type="button"
                  className="item wow flipInY animated animated react-gallery-button"
                  onClick={() => onOpenLightbox(screenshot.index)}
                  aria-label={`Open ${screenshot.alt}`}
                >
                  <img
                    src={screenshot.full}
                    className="img_res wow animated zoomIn"
                    alt={screenshot.alt}
                  />
                </button>
              ))}
            </div>
            <div className="customNavigation row">
              <button
                type="button"
                className="btn prev gallery-nav wow animated bounceInLeft react-nav-button"
                onClick={onPrevious}
                aria-label="Previous screenshots"
              >
                <i className="fa fa-chevron-left"></i>
              </button>
              <button
                type="button"
                className="btn next gallery-nav wow animated bounceInRight react-nav-button"
                onClick={onNext}
                aria-label="Next screenshots"
              >
                <i className="fa fa-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
