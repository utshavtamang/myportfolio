import SectionHead from "./SectionHead.jsx";
import { profile } from "../data.js";

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <SectionHead number="05" title="Contact" aside="Say hello" />

      <p className="contact__big reveal">
        Have a question, an idea, or just want to <em>talk tech?</em>
      </p>

      <a className="contact__email reveal" href={`mailto:${profile.email}`}>
        {profile.email}
        <span aria-hidden="true">↗</span>
      </a>

      <ul className="contact__links reveal">
        <li>
          <span>GitHub</span>
          <a href={profile.github} target="_blank" rel="noreferrer">
            @{profile.githubHandle} ↗
          </a>
        </li>
      </ul>
    </section>
  );
}
