import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { GitHubMark, LinkedInMark } from './icons';
import { config, mailto } from '../config';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(config.links.email);
    } catch {
      // Older browsers and insecure pages: fall back to a hidden field.
      const field = document.createElement('textarea');
      field.value = config.links.email;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="col">
        <h2 id="contact-title">{config.contact.title}</h2>
        <p className="contact-text">{config.contact.text}</p>

        <div className="contact-email">
          <a href={mailto}>{config.links.email}</a>
          <button type="button" className={`btn copy${copied ? ' is-copied' : ''}`} onClick={copy} aria-label="Copy email address">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={copied ? 'done' : 'idle'}
                className="copy-inner"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
              >
                {copied ? <Check size={16} strokeWidth={1.5} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.5} aria-hidden="true" />}
                {copied ? 'Copied' : 'Copy'}
              </motion.span>
            </AnimatePresence>
          </button>
          <span className="sr-only" role="status">
            {copied ? 'Email address copied' : ''}
          </span>
        </div>

        <ul className="contact-links">
          <li>
            <a className="link link-quiet" href={config.links.linkedIn} target="_blank" rel="noopener noreferrer">
              <LinkedInMark size={16} />
              LinkedIn
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a className="link link-quiet" href={config.links.github} target="_blank" rel="noopener noreferrer">
              <GitHubMark size={16} />
              GitHub
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a className="link link-quiet" href={config.cvPath} target="_blank" rel="noopener noreferrer">
              <Download size={16} strokeWidth={1.5} aria-hidden="true" />
              Download CV
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Contact;
