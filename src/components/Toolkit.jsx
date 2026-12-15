import SectionHead from "./SectionHead.jsx";
import { toolkit } from "../data.js";

export default function Toolkit() {
  return (
    <section className="section" id="toolkit">
      <SectionHead
        number="02"
        title="Toolkit"
        aside={`${toolkit.length} languages, and counting`}
      />

      <ol className="toolkit">
        {toolkit.map((tool, i) => (
          <li className="toolkit__row reveal" key={tool.name}>
            <span className="toolkit__index">{String(i + 1).padStart(2, "0")}</span>
            <span className="toolkit__name">{tool.name}</span>
            <span className="toolkit__note">{tool.note}</span>
            <span className="toolkit__tag">{tool.tag}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
