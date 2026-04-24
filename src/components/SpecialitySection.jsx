import SectionTitle from "./SectionTitle";

export default function SpecialitySection({ data }) {
  return (
    <div id="speciality" className="wrapper">
      <div className="container">
        <SectionTitle title={data.title} />
        <div className="row">
          {data.items.map((item) => (
            <div
              key={item.title}
              className={`col-sm-4 ${item.animationClass}`}
            >
              <div className="special-icon">
                <i className={item.iconClass}></i>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
