import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Info, X } from 'lucide-react';
import { DraftBadge } from './ProjectPreviewCard';
import { layoutSpring } from '../motion';
import { projectSlug, type Project } from '../config';

interface Props {
  project: Project;
  onClose: () => void;
}

// Text fades in once the window is most of the way open, and leaves before it shrinks back.
const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2, delay: 0.12 } },
  exit: { opacity: 0, transition: { duration: 0.08 } },
};

const focusable = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const ProjectDialog = ({ project, onClose }: Props) => {
  const slug = projectSlug(project.title);
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);

  const shots = project.gallery ?? [];
  const shot = shots[index];
  const step = (delta: number) => setIndex((i) => (i + delta + shots.length) % shots.length);

  // Lock the page behind the window and keep the layout from jumping when the scrollbar goes.
  useEffect(() => {
    const { body, documentElement: root } = document;
    const gap = window.innerWidth - root.clientWidth;
    const before = { overflow: body.style.overflow, padding: body.style.paddingRight };
    body.style.overflow = 'hidden';
    if (gap > 0) body.style.paddingRight = `${gap}px`;
    closeBtn.current?.focus({ preventScroll: true });
    return () => {
      body.style.overflow = before.overflow;
      body.style.paddingRight = before.padding;
    };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
      return;
    }
    if (shots.length > 1 && e.key === 'ArrowRight') step(1);
    if (shots.length > 1 && e.key === 'ArrowLeft') step(-1);
    if (e.key !== 'Tab' || !panel.current) return;
    const items = Array.from(panel.current.querySelectorAll<HTMLElement>(focusable));
    if (items.length === 0) return;
    const first = items[0];
    const lastItem = items[items.length - 1];
    const current = document.activeElement;
    if (e.shiftKey && (current === first || !panel.current.contains(current))) {
      e.preventDefault();
      lastItem.focus();
    } else if (!e.shiftKey && (current === lastItem || !panel.current.contains(current))) {
      e.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <div className="dialog-root" onKeyDown={onKeyDown}>
      <motion.div
        className="dialog-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        onClick={onClose}
      />
      <motion.div
        ref={panel}
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        layoutId={`project-${slug}`}
        transition={layoutSpring}
        style={{ borderRadius: 12 }}
      >
        <div className="dialog-scroll">
          <motion.div className="dialog-head" {...fade}>
            <div>
              <div className="card-title">
                <h2 id="project-dialog-title">{project.title}</h2>
                {project.draft && <DraftBadge />}
              </div>
              {project.tagline && <p className="card-tagline">{project.tagline}</p>}
            </div>
            <button ref={closeBtn} type="button" className="icon-btn" onClick={onClose} aria-label="Close">
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </motion.div>

          {shot && (
            <div className="gallery">
              <motion.div className={`gallery-stage${shot.device === 'mobile' ? ' is-tall' : ''}`} layoutId={`media-${slug}`} transition={layoutSpring} style={{ borderRadius: 8 }}>
                <AnimatePresence initial={false}>
                  <motion.img
                    key={shot.src}
                    src={shot.src}
                    width={shot.width}
                    height={shot.height}
                    alt={shot.caption}
                    className={shot.device === 'mobile' ? 'is-mobile' : undefined}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                  />
                </AnimatePresence>
              </motion.div>
              <motion.div
                className="dialog-fade"
                {...fade}
              >
                <div className="gallery-bar">
                  {shots.length > 1 && (
                    <div className="gallery-pager">
                      <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous screenshot">
                        <ChevronLeft size={20} strokeWidth={1.5} aria-hidden="true" />
                      </button>
                      <span className="mono">
                        {index + 1}/{shots.length}
                      </span>
                      <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next screenshot">
                        <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                  <p aria-live="polite">{shot.caption}</p>
                </div>
                {shots.length > 1 && (
                  <div className="gallery-thumbs">
                    {shots.map((s, i) => (
                      <button
                        key={s.src + i}
                        type="button"
                        className={s.device === 'mobile' ? 'is-mobile' : undefined}
                        onClick={() => setIndex(i)}
                        aria-label={`Show screenshot: ${s.caption}`}
                        aria-current={i === index ? 'true' : undefined}
                      >
                        <img src={s.src} alt="" width={s.width} height={s.height} loading="lazy" decoding="async" />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          )}

          <motion.div
            className="dialog-fade"
            {...fade}
          >
            {project.draft && project.draftNote && (
              <p className="note">
                <Info size={16} strokeWidth={1.5} aria-hidden="true" />
                {project.draftNote}
              </p>
            )}

            <div className="dialog-cols">
              <div>
                <p className="dialog-desc">{project.description}</p>

                {project.highlights && (
                  <>
                    <h3>What it does</h3>
                    <ul className="checks">
                      {project.highlights.map((h) => (
                        <li key={h}>
                          <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {project.architecture && (
                  <>
                    <h3>How it's built</h3>
                    <p className="dialog-text">{project.architecture}</p>
                  </>
                )}
              </div>

              <div>
                {project.specs?.map((group) => (
                  <div className="spec" key={group.label}>
                    <h3>{group.label}</h3>
                    <ul className="mono-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                {project.liveLinks && project.liveLinks.length > 0 && (
                  <div className="dialog-links">
                    {project.liveLinks.map((link) => (
                      <a key={link.href} className="btn btn-small" href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label}
                        <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
                {project.codeNote && <p className="card-note">{project.codeNote}</p>}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>,
    document.body,
  );
};

export default ProjectDialog;
