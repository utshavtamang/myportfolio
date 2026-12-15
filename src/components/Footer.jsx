import { profile } from "../data.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <span>
        © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
      </span>
      <span>Designed & built with React</span>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
