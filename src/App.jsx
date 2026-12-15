import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Toolkit from "./components/Toolkit.jsx";
import Projects from "./components/Projects.jsx";
import OffScreen from "./components/OffScreen.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import useReveal from "./hooks/useReveal.js";

export default function App() {
  useReveal();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Toolkit />
        <Projects />
        <OffScreen />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
