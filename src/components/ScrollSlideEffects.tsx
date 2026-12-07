import { useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export const SLIDE_EASE = [0.16, 1, 0.3, 1] as const;

interface SlideRevealProps {
  children: ReactNode;
  direction?: 'up' | 'left' | 'right';
  delay?: number;
  distance?: number;
  className?: string;
}

/**
 * Scroll-triggered editorial reveal using compositor-only transform and opacity.
 * Fires once as each section enters the viewport during continuous page scrolling.
 */
export function SlideReveal({
  children,
  direction = 'up',
  delay = 0,
  distance = 20,
  className = '',
}: SlideRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === 'left'
      ? { x: -Math.min(distance, 18), y: 0 }
      : direction === 'right'
        ? { x: Math.min(distance, 18), y: 0 }
        : { x: 0, y: distance };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: SLIDE_EASE }}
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
 * Smooth scroll-linked parallax backdrop image for section depth.
 */
export function ParallaxBackdrop({
  src,
  alt,
  opacityClass = 'opacity-45',
  scrimStyle,
}: ParallaxBackdropProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#040B14]"
    >
      {!imgFailed && (
        <motion.img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          style={shouldReduceMotion ? undefined : { y, scale: 1.12 }}
          className={`w-full h-full object-cover object-center ${opacityClass}`}
        />
      )}
      <div className="absolute inset-0" style={{ background: scrimStyle }} />
    </div>
  );
}
