export default function LightboxModal({
  screenshot,
  onClose,
  onPrevious,
  onNext,
}) {
  if (!screenshot) {
    return null;
  }

  return (
    <div
      className="react-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={screenshot.alt}
      onClick={onClose}
    >
      <div className="react-lightbox-content" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="react-lightbox-close"
          onClick={onClose}
          aria-label="Close screenshot preview"
        >
          <i className="fa fa-times"></i>
        </button>
        <button
          type="button"
          className="react-lightbox-nav react-lightbox-prev"
          onClick={onPrevious}
          aria-label="Previous screenshot"
        >
          <i className="fa fa-chevron-left"></i>
        </button>
        <img
          src={screenshot.full}
          alt={screenshot.alt}
          className="react-lightbox-image"
        />
        <button
          type="button"
          className="react-lightbox-nav react-lightbox-next"
          onClick={onNext}
          aria-label="Next screenshot"
        >
          <i className="fa fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
}
