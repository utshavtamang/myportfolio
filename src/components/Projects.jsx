import SectionHead from "./SectionHead.jsx";
import { projects, profile } from "../data.js";

// Shows your projects. While the list in data.js is empty, it shows
// three "reserved" slots instead — they disappear once you add projects.
export default function Projects() {
  const hasProjects = projects.length > 0;

  return (
    <section className="section" id="work">
      <SectionHead
        number="03"
        title="Work"
        aside={hasProjects ? `${projects.length} projects` : "In progress"}
      />

      {hasProjects ? (
        <div className="projects">
          {projects.map((project, i) => (
            <a
              className="project reveal"
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              <span className="project__num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="project__title">{project.title}</h3>
              <p className="project__desc">{project.description}</p>
              <ul className="project__stack">
                {project.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </a>
          ))}
        </div>
      ) : (
        <div className="shelf">
          <p className="shelf__statement reveal">
            The shelf is empty <em>— for now.</em>
          </p>
          <p className="shelf__sub reveal">
            I'm still learning the basics, so my first projects are on the way. Follow
            along on{" "}
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>{" "}
            to see them as they land.
          </p>

          <div className="slots">
            {[1, 2, 3].map((n) => (
              <div className="slot reveal" key={n}>
                <span className="slot__num">Slot {String(n).padStart(2, "0")}</span>
                <span className="slot__label">Reserved for a future project</span>
                <span className="slot__corner" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
