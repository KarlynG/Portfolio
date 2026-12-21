import { ArrowUpRight } from 'lucide-react';
import Section from './Section';
import { config, projectSlug } from '../config';

const Skills = () => (
  <Section id="skills" title="Skills" lead="What I work with, and where you can see it in use.">
    <dl className="skills">
      {config.skills.map((group) => (
        <div className="skill" key={group.label}>
          <dt>{group.label}</dt>
          <dd>
            <ul className="mono-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {group.proof && (
              <p className="skill-proof">
                {group.proof.text}{' '}
                <a className="link" href={`#project-${projectSlug(group.proof.project)}`}>
                  {group.proof.project}
                  <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </p>
            )}
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default Skills;
