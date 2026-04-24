export default function TestimonialsSection({
  activeTestimonial,
  testimonials,
  activeIndex,
  onSelect,
}) {
  if (!activeTestimonial) {
    return null;
  }

  return (
    <section id="feedback" className="wrapper">
      <div className="container">
        <div className="row main_content">
          <div className="col-md-8 col-md-offset-2">
            <div id="client-speech" className="owl-carousel owl-theme">
              <div className="item wow animated bounceInUp animated">
                <p className="client-comment text-center">
                  {activeTestimonial.comment}
                </p>
                <div className="row text-center">
                  <p className="client-name text-center">
                    {activeTestimonial.name}
                  </p>
                </div>
              </div>
            </div>

            <div className="owl-controls clickable">
              <div className="owl-pagination testimonial-pagination">
                {testimonials.map((testimonial, index) => (
                  <button
                    key={testimonial.name}
                    type="button"
                    className={`owl-page ${activeIndex === index ? "active" : ""}`.trim()}
                    onClick={() => onSelect(index)}
                    aria-label={`Show testimonial from ${testimonial.name}`}
                  >
                    <span></span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
