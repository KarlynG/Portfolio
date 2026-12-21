import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import Section from './Section';
import { config } from '../config';

const WorkExperience = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  // The line fills from the first role to the last as the list moves through the middle of the screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <Section id="experience" title="Experience">
      <div className="timeline" ref={ref}>
        <span className="timeline-rail" aria-hidden="true">
          <motion.span style={{ scaleY: reduced ? 1 : scaleY }} />
        </span>
        <ol>
        {config.workExperience.map((job) => (
          <li className="job" key={job.company + job.date}>
            <p className="job-date mono">{job.date}</p>
            <span className="job-dot" aria-hidden="true" />
            <div>
              <h3>{job.position}</h3>
              <p className="job-company">{job.company}</p>
              <ul className="job-points">
                {job.description.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <ul className="mono-list" aria-label="Stack">
                {job.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        </ol>
      </div>
    </Section>
  );
};

export default WorkExperience;
