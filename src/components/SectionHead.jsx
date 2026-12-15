// The numbered heading used at the top of each section: "01 — About"
export default function SectionHead({ number, title, aside }) {
  return (
    <header className="section-head reveal">
      <span className="section-head__num">{number}</span>
      <h2 className="section-head__title">{title}</h2>
      {aside && <span className="section-head__aside">{aside}</span>}
    </header>
  );
}
