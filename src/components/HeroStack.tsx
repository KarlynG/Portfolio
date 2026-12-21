import { useEffect, useRef, type CSSProperties } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { config, type Project } from '../config';

const spring = { stiffness: 140, damping: 16, mass: 0.7 };

// Each layer sits at its own depth and slides a little further than the one behind it.
const useParallax = (x: MotionValue<number>, y: MotionValue<number>, depth: number) => ({
  x: useTransform(x, (v) => v * depth),
  y: useTransform(y, (v) => v * depth),
});

const HeroStack = () => {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  const rotateY = useTransform(sx, (v) => -14 + v * 9);
  const rotateX = useTransform(sy, (v) => 7 - v * 7);
  const back = useParallax(sx, sy, -10);
  const front = useParallax(sx, sy, 12);
  const phone = useParallax(sx, sy, 30);

  useEffect(() => {
    // Only follow a real mouse. Touch screens and reduced motion keep the stack still.
    if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el || e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0) return;
      const clamp = (n: number) => Math.max(-1, Math.min(1, n));
      px.set(clamp((e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
      py.set(clamp((e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)));
    };
    const onLeave = () => {
      px.set(0);
      py.set(0);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [px, py, reduced]);

  const [first, second] = config.hero.stack
    .map((title) => config.projects.find((p) => p.title === title))
    .filter((p): p is Project => Boolean(p));
  if (!first || !second) return null;

  const enter = (i: number) => ({
    initial: { opacity: 0, scale: 0.96 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.3, delay: i * 0.05, ease: [0.2, 0.8, 0.2, 1] as const },
  });
  const ratio = (w: number, h: number): CSSProperties => ({ aspectRatio: `${w} / ${h}` });

  return (
    <a ref={ref} className="stack" href="#projects" aria-label={`See ${first.title} and ${second.title} in the projects below`}>
      <motion.div className="stack-scene" style={{ rotateX, rotateY }}>
        <motion.div className="stack-layer stack-back" style={{ ...back, z: -70 }}>
          <motion.figure className="shot" {...enter(0)}>
            <div className="shot-crop">
              <img
                src={second.media.poster.src}
                width={second.media.poster.width}
                height={second.media.poster.height}
                alt={`${second.title}: ${second.tagline ?? ''}`}
                fetchPriority="high"
              />
            </div>
            <figcaption>{second.title}</figcaption>
          </motion.figure>
        </motion.div>
        <motion.div className="stack-layer stack-front" style={{ ...front, z: 20 }}>
          <motion.figure className="shot" {...enter(1)}>
            <div className="shot-crop">
              <img
                src={first.media.poster.src}
                width={first.media.poster.width}
                height={first.media.poster.height}
                alt={`${first.title}: ${first.tagline ?? ''}`}
                fetchPriority="high"
              />
            </div>
            <figcaption>{first.title}</figcaption>
          </motion.figure>
        </motion.div>
        {first.media.phone && (
          <motion.div className="stack-layer stack-phone" style={{ ...phone, z: 90 }}>
            <motion.figure className="shot shot-phone" {...enter(2)}>
              <img
                src={first.media.phone.src}
                width={first.media.phone.width}
                height={first.media.phone.height}
                style={ratio(first.media.phone.width, first.media.phone.height)}
                alt={`${first.title} on a phone`}
              />
            </motion.figure>
          </motion.div>
        )}
      </motion.div>
    </a>
  );
};

export default HeroStack;
