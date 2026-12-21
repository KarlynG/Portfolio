import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { GitHubMark, LinkedInMark } from './icons';
import { config, mailto } from '../config';

const links = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

const initials = config.fullName
  .split(' ')
  .filter((_, i, all) => i === 0 || i === all.length - 2)
  .map((part) => part[0])
  .join('');

const Navbar = () => {
  const [active, setActive] = useState<string | null>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setCompact(window.scrollY > 24);
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const link of links) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= line) current = link.id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? links[links.length - 1].id : current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={`nav${compact ? ' is-compact' : ''}`}>
      <div className="col nav-row">
        <a className="nav-name" href="#top" aria-label={`${config.fullName}, back to top`}>
          <span className="nav-name-full">{config.fullName}</span>
          <span className="nav-name-short" aria-hidden="true">
            {initials}
          </span>
        </a>
        <nav aria-label="Sections">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} aria-current={active === link.id ? 'true' : undefined}>
                  {link.label}
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="nav-indicator"
                      transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-social">
          <a className="icon-btn" href={config.links.linkedIn} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedInMark size={16} />
          </a>
          <a className="icon-btn" href={config.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GitHubMark size={16} />
          </a>
          <a className="icon-btn" href={mailto} aria-label="Email">
            <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
