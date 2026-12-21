import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Maximize2, PencilLine } from 'lucide-react';
import { GitHubMark } from './icons';
import { layoutSpring } from '../motion';
import { projectSlug, type Project } from '../config';

interface Props {
  project: Project;
  wide?: boolean;
  // True while this project's window is open or closing, so the card text does not show through it.
  open?: boolean;
  onOpen: (trigger: HTMLElement) => void;
}

export const DraftBadge = () => (
  <span className="badge">
    <PencilLine size={12} strokeWidth={1.5} aria-hidden="true" />
    Draft
  </span>
);

const ProjectPreviewCard = ({ project, wide, open, onOpen }: Props) => {
  const slug = projectSlug(project.title);
  const video = useRef<HTMLVideoElement>(null);
  const details = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const { poster, clip } = project.media;
  const hasDetails = Boolean(project.gallery?.length);

  const play = () => {
    // The clip is for a mouse or keyboard. Touch screens and reduced motion keep the poster.
    if (!clip || reduced || !video.current || !window.matchMedia('(hover: hover)').matches) return;
    video.current.play().then(() => setPlaying(true), () => undefined);
  };
  const stop = () => {
    if (!video.current) return;
    video.current.pause();
    video.current.currentTime = 0;
    setPlaying(false);
  };

  const media = (
    <>
      <img
        src={poster.src}
        width={poster.width}
        height={poster.height}
        alt={`Screenshot of ${project.title}`}
        loading="lazy"
        decoding="async"
      />
      {clip && (
        <video
          ref={video}
          className={playing ? 'is-playing' : undefined}
          src={clip}
          poster={poster.src}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
    </>
  );

  return (
    <motion.article
      id={`project-${slug}`}
      className={`card${wide ? ' card-wide' : ''}${open ? ' is-open' : ''}`}
      layoutId={`project-${slug}`}
      transition={layoutSpring}
      style={{ borderRadius: 12 }}
      onPointerEnter={play}
      onPointerLeave={stop}
      onFocus={play}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) stop();
      }}
    >
      <motion.div className="card-media" layoutId={`media-${slug}`} transition={layoutSpring} style={{ borderRadius: 8 }}>
        {hasDetails ? (
          // The "Details" button below is the keyboard path, so this one stays out of the tab order.
          <button
            type="button"
            className="card-media-btn"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => onOpen(details.current!)}
          >
            {media}
            <span className="card-media-hint">
              <Maximize2 size={14} strokeWidth={1.5} />
              Details
            </span>
          </button>
        ) : (
          media
        )}
      </motion.div>

      <div className="card-body">
        <div className="card-title">
          <h3>{project.title}</h3>
          {project.draft && <DraftBadge />}
        </div>
        {project.tagline && <p className="card-tagline">{project.tagline}</p>}
        {!hasDetails && <p className="card-desc">{project.description}</p>}
        <ul className="mono-list" aria-label="Stack">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="card-actions">
          {project.demoLink && (
            <a className="link" href={project.demoLink} target="_blank" rel="noopener noreferrer">
              Open live demo
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          )}
          {project.sourceLink && (
            <a className="link" href={project.sourceLink} target="_blank" rel="noopener noreferrer">
              <GitHubMark size={16} />
              Source code
            </a>
          )}
          {!project.demoLink && !project.sourceLink && project.codeNote && <span className="card-note">{project.codeNote}</span>}
          {hasDetails && (
            <button
              ref={details}
              type="button"
              className="btn btn-small"
              aria-haspopup="dialog"
              aria-label={`Details about ${project.title}`}
              onClick={(e) => onOpen(e.currentTarget)}
            >
              Details
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectPreviewCard;
