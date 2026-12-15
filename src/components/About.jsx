import SectionHead from "./SectionHead.jsx";
import { about, now } from "../data.js";

export default function About() {
  return (
    <section className="section" id="about">
      <SectionHead number="01" title="About" aside="Who's behind this page" />

      <div className="about">
        <div className="about__text reveal">
          {about.map((paragraph, i) => (
            <p key={i} className={i === 0 ? "about__lead" : undefined}>
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="now reveal" aria-label="What I'm doing now">
          <p className="now__title">Right now</p>
          <dl>
            {now.map((item) => (
              <div className="now__row" key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
