export default function ContactSection({
  data,
  formValues,
  onInputChange,
  onSubmit,
}) {
  return (
    <section id="contact" className="wrapper">
      <div className="container">
        <div className="row">
          {data.items.map((item) => (
            <div
              key={item.title}
              className={`col-md-3 contact-item col-sm-6 col-xs-12 ${item.animationClass}`}
            >
              <i className={item.iconClass}></i>
              <h3>{item.title}</h3>
              <p className="contact">
                {item.lines.map((line, index) => (
                  <span key={`${item.title}-${index}`}>
                    {line.href ? (
                      <a href={line.href}>{line.text}</a>
                    ) : (
                      line.text
                    )}
                    {index < item.lines.length - 1 && <br />}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>

        <form className="row form wrapper" onSubmit={onSubmit}>
          <h3>{data.formTitle}</h3>
          <div className="col-sm-4 col-xs-12 form-group">
            <label className="sr-only" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              name="name"
              className="form-control"
              type="text"
              placeholder="First Name"
              value={formValues.name}
              onChange={onInputChange}
            />
          </div>
          <div className="col-sm-4 col-xs-12 form-group">
            <label className="sr-only" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              className="form-control"
              type="email"
              placeholder="Email address"
              value={formValues.email}
              onChange={onInputChange}
            />
          </div>
          <div className="col-sm-4 col-xs-12 form-group">
            <label className="sr-only" htmlFor="website">
              Website
            </label>
            <input
              id="website"
              name="website"
              className="form-control"
              type="text"
              placeholder="Your website"
              value={formValues.website}
              onChange={onInputChange}
            />
          </div>
          <div className="row">
            <div className="col-md-12 col-xs-12 form-group">
              <label className="sr-only" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                className="message form-control"
                placeholder="Write message"
                value={formValues.message}
                onChange={onInputChange}
              ></textarea>
            </div>
            <input className="btn btn-sub" type="submit" value="Send Message" />
          </div>
        </form>
      </div>
    </section>
  );
}
