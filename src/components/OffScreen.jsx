import SectionHead from "./SectionHead.jsx";

// The hobby section, drawn as a table tennis table seen from above.
export default function OffScreen() {
  return (
    <section className="section" id="off-screen">
      <SectionHead number="04" title="Off the screen" aside="Hobby" />

      <div className="table reveal">
        <div className="table__half">
          <p className="table__kicker">Table tennis</p>
          <p className="table__big">
            Fast hands,
            <br />
            <em>quick decisions.</em>
          </p>
        </div>
        <div className="table__net" aria-hidden="true" />
        <div className="table__half table__half--right">
          <p className="table__copy">
            When I step away from the keyboard, you'll usually find me at a table
            tennis table. Every point is a fresh start — which, it turns out, is a
            pretty good way to approach learning to code, too.
          </p>
        </div>
        <span className="table__centerline" aria-hidden="true" />
      </div>
    </section>
  );
}
