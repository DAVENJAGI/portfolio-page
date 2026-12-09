import { useScrollSpy } from './hooks/useScrollSpy';
import GridBackground from './components/GridBackground';
import Sidebar from './components/Sidebar';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';
import Education from './sections/Education';
import ThemeToggle from './components/ThemeToggle';

export default function App() {
  const active = useScrollSpy();
  return (
    <div>
      <a className="skip" href="#about">Skip to content</a>
      <GridBackground />
      <div className="app">
        <Sidebar active={active} />
        <main className="main">
          <About />
          <Experience />
          <Projects />
          <Education/>
          <Skills />
          <Certifications />
          <Contact />
        </main>
      </div>
    </div>
  );
}
