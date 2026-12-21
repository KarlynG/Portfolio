import Section from './Section';
import { config } from '../config';

const AboutMe = () => (
  <Section id="about" title="About">
    <div className="about">
      <div className="about-text">
        {config.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <dl className="facts">
        {config.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </Section>
);

export default AboutMe;
