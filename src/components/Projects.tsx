import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Section from './Section';
import ProjectPreviewCard from './ProjectPreviewCard';
import ProjectDialog from './ProjectDialog';
import { config, type Project } from '../config';

const Projects = () => {
  const [selected, setSelected] = useState<Project | null>(null);
  const [covered, setCovered] = useState<string | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const uncover = useRef(0);

  useEffect(() => () => window.clearTimeout(uncover.current), []);

  const close = useCallback(() => {
    setSelected(null);
    trigger.current?.focus({ preventScroll: true });
    // Bring the card text back as the window lands on the card, not after the spring has fully come to rest.
    uncover.current = window.setTimeout(() => setCovered(null), 200);
  }, []);

  const last = config.projects.length - 1;
  const oddCount = config.projects.length % 2 === 1;

  return (
    <Section id="projects" title="Projects" lead="Two products I designed, built and run myself, and an earlier app.">
      <div className="cards">
        {config.projects.map((project, i) => (
          <ProjectPreviewCard
            key={project.title}
            project={project}
            wide={oddCount && i === last}
            open={covered === project.title}
            onOpen={(el) => {
              trigger.current = el;
              window.clearTimeout(uncover.current);
              setCovered(project.title);
              setSelected(project);
            }}
          />
        ))}
      </div>
      <AnimatePresence>{selected && <ProjectDialog key={selected.title} project={selected} onClose={close} />}</AnimatePresence>
    </Section>
  );
};

export default Projects;
