import { useState } from "react";
import Rally from "./Rally.jsx";
import { profile } from "../data.js";

export default function Hero() {
  const [hits, setHits] = useState(0);
  const [paused, setPaused] = useState(false);

  return (
    <section className="hero" id="top">
      <div className="hero__meta">
        <span>Portfolio / {new Date().getFullYear()}</span>
        <span>{profile.role}</span>
        <span className="hero__status">
          <span className="pulse" aria-hidden="true" /> Currently learning
        </span>
      </div>

      <h1 className="hero__name">
        <span className="hero__line">{profile.firstName}</span>
        <span className="hero__line hero__line--italic">{profile.lastName}</span>
      </h1>

      <Rally paused={paused} onToggle={() => setPaused((p) => !p)} onHit={setHits} />

      <div className="hero__foot">
        <p className="hero__intro">
          A {profile.level} student at {profile.school}, curious about technology and
          learning to build things for the web — one line of code at a time.
        </p>

        <div className="hero__actions">
          <a href="#toolkit" className="link-arrow">
            What I'm learning <span aria-hidden="true">↓</span>
          </a>
          <a href="#contact" className="link-arrow">
            Say hello <span aria-hidden="true">→</span>
          </a>
        </div>

        <p className="hero__rally">
          <span className="hero__rally-count">Rally · {String(hits).padStart(3, "0")}</span>
          <span>{paused ? "Paused — click the table" : "Click the table to pause"}</span>
        </p>
      </div>
    </section>
  );
}
