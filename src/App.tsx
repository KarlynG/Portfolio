import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import Projects from './components/Projects';
import WorkExperience from './components/WorkExperience';
import Skills from './components/Skills';
import AboutMe from './components/AboutMe';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#projects">
        Skip to projects
      </a>
      <Navbar />
      <main>
        <HomePage />
        <Projects />
        <WorkExperience />
        <Skills />
        <AboutMe />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
