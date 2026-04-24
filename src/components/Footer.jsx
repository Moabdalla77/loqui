export default function Footer({ data }) {
  return (
    <section id="footer" className="wrapper">
      <div className="container text-center">
        <div className="footer-logo">
          <h1 className="text-center animation-box wow bounceIn animated">
            {data.brand}
          </h1>
        </div>
        <ul className="social-icons text-center">
          {data.socialLinks.map((link) => (
            <li
              key={link.iconClass}
              className={`wow animated ${link.animationClass} ${link.networkClass}`}
            >
              <a href={link.href} aria-label={link.label}>
                <i className={link.iconClass}></i>
              </a>
            </li>
          ))}
        </ul>

        <div className="copyright">
          <div className="credits">
            <i className="fa fa-heart"></i> by{" "}
            <a href={data.creditLink} target="_blank" rel="noreferrer">
              {data.creditLabel}
            </a>
          </div>
          <div>{data.copyright}</div>
        </div>
      </div>
    </section>
  );
}
