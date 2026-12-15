import { useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#toolkit", label: "Toolkit" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light"
  );

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    setTheme(next);
  }

  return (
    <header className="site-header">
      <a href="#top" className="monogram" aria-label="Utshav Tamang, back to top">
        UT<span className="monogram__dot" aria-hidden="true" />
      </a>

      <nav aria-label="Main">
        <ul className="nav">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      >
        <span className="theme-toggle__icon" aria-hidden="true" />
        <span className="theme-toggle__label">{theme === "dark" ? "Dark" : "Light"}</span>
      </button>
    </header>
  );
}
