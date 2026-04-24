export default function BigFeaturesSection({ data }) {
  return (
    <section id="bigfeatures" className="img-block-3col wrapper">
      <div className="container">
        <div className="row">
          <div className="col-sm-4">
            <ul className="item-list-right item-list-big">
              {data.leftItems.map((item) => (
                <li key={item.title} className="wow fadeInLeft animated">
                  <i className={item.iconClass}></i>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-sm-4 col-sm-push-4">
            <ul className="item-list-left item-list-big">
              {data.rightItems.map((item) => (
                <li key={item.title} className="wow fadeInRight animated">
                  <i className={item.iconClass}></i>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-sm-4 col-sm-pull-4 text-center">
            <div className="animation-box wow bounceIn animated">
              <img
                className="highlight-left wow animated"
                src={data.highlightImage}
                height="192"
                width="48"
                alt=""
              />
              <img
                className="highlight-right wow animated"
                src={data.highlightImage}
                height="192"
                width="48"
                alt=""
              />
              <img
                className="screen"
                src={data.centerImage}
                alt="Loqui app screen"
                height="581"
                width="300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
