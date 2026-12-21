import { Download, Mail } from 'lucide-react';
import SplitLines from './SplitLines';
import HeroStack from './HeroStack';
import { config, mailto } from '../config';

const HomePage = () => (
  <section id="top" className="hero" aria-labelledby="hero-title">
    <div className="col hero-grid">
      <div className="hero-copy">
        <p className="status">
          <span className="status-dot" aria-hidden="true" />
          {config.hero.status}
        </p>
        <p className="hero-name">{config.fullName}</p>
        <h1 id="hero-title">
          <SplitLines text={config.hero.title} />
        </h1>
        <p className="hero-sub">{config.hero.subtitle}</p>
        <div className="actions">
          <a className="btn btn-primary" href={mailto}>
            <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
            Email me
          </a>
          <a className="btn" href={config.cvPath} target="_blank" rel="noopener noreferrer">
            <Download size={16} strokeWidth={1.5} aria-hidden="true" />
            Download CV
          </a>
        </div>
      </div>
      <HeroStack />
    </div>
  </section>
);

export default HomePage;
