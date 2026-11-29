import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { navLinks } from './data/portfolio';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';
import './styles/global.css';
import './styles/components.css';

const spySections = ['hero', ...navLinks.map((l) => l.id)];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeId = useScrollSpy(spySections);

  return (
  <>
      <a href="#hero" className="skip-link">
        Skip to main content
      </a>
      <div className="page">
        <Navbar
          activeId={activeId}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <main id="main">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Achievements />
          <Certifications />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}