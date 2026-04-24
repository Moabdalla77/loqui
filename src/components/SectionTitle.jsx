export default function SectionTitle({ title, titleId }) {
  return (
    <>
      <h2
        id={titleId}
        className="animation-box wow bounceIn animated"
      >
        {title}
      </h2>
      <div className="virticle-line"></div>
      <div className="circle"></div>
    </>
  );
}
