import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const SLIDE_EASE = [0.16, 1, 0.3, 1] as const;

export interface DeckSlideMeta {
  id: string;
  label: string;
  shortLabel: string;
}

export const DECK_SLIDES: DeckSlideMeta[] = [
  { id: 'top', label: 'Overview', shortLabel: 'Overview' },
  { id: 'locations', label: 'Regional Presence', shortLabel: 'Locations' },
  { id: 'command-center', label: 'Live ERP Command Center', shortLabel: 'Live Preview' },
  { id: 'core-erp', label: 'Core ERP Suite', shortLabel: 'Core ERP' },
  { id: 'solutions', label: 'Industry Solutions', shortLabel: 'Solutions' },
  { id: 'compare', label: 'Capabilities Matrix', shortLabel: 'Matrix' },
  { id: 'regional-office', label: 'Country Spotlight', shortLabel: 'Regional Hub' },
  { id: 'demo-form', label: 'Configure & Quote', shortLabel: 'Get Quote' },
];

export const PAGE_SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction >= 0 ? '100%' : '-100%',
    opacity: 0.88,
    scale: 0.99,
  }),
  center: {
    x: '0%',
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring' as const, stiffness: 250, damping: 29, mass: 0.9 },
      opacity: { duration: 0.28, ease: SLIDE_EASE },
      scale: { duration: 0.34, ease: SLIDE_EASE },
    },
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? '-100%' : '100%',
    opacity: 0.55,
    scale: 0.97,
    transition: {
      x: { type: 'spring' as const, stiffness: 250, damping: 29, mass: 0.9 },
      opacity: { duration: 0.25, ease: SLIDE_EASE },
      scale: { duration: 0.3, ease: SLIDE_EASE },
    },
  }),
};

interface SlideRevealProps {
  children: ReactNode;
  direction?: 'up' | 'left' | 'right';
  delay?: number;
  distance?: number;
  className?: string;
}

/**
 * Directional reveal triggered immediately as a slide enters the viewport.
 */
export function SlideReveal({
  children,
  direction = 'up',
  delay = 0,
  distance = 24,
  className = '',
}: SlideRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === 'left'
      ? { x: -distance, y: 0 }
      : direction === 'right'
        ? { x: distance, y: 0 }
        : { x: 0, y: distance };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.48, delay: 0.08 + delay, ease: SLIDE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxBackdropProps {
  src: string;
  alt: string;
  opacityClass?: string;
  scrimStyle: string;
}

/**
 * Ambient depth backdrop with subtle motion entry for full-screen slides.
 */
export function ParallaxBackdrop({
  src,
  alt,
  opacityClass = 'opacity-65',
  scrimStyle,
}: ParallaxBackdropProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-slate-950"
    >
      {!imgFailed && (
        <motion.img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          initial={shouldReduceMotion ? false : { scale: 1.07, x: 18 }}
          animate={{ scale: 1.02, x: 0 }}
          transition={{ duration: 0.85, ease: SLIDE_EASE }}
          className={`w-full h-full object-cover object-center ${opacityClass}`}
        />
      )}
      <div className="absolute inset-0" style={{ background: scrimStyle }} />
    </div>
  );
}
