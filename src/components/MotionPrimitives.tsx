import {ReactNode} from 'react';
import {motion, useReducedMotion} from 'motion/react';

export const MODERN_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initial =
    direction === 'left'
      ? {opacity: 0, x: -12}
      : direction === 'right'
        ? {opacity: 0, x: 12}
        : direction === 'scale'
          ? {opacity: 0, scale: 0.98}
          : {opacity: 0, y: 10};

  const target =
    direction === 'left' || direction === 'right'
      ? {opacity: 1, x: 0}
      : direction === 'scale'
        ? {opacity: 1, scale: 1}
        : {opacity: 1, y: 0};

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={{once: true, amount: 'some', margin: '0px 0px 100px 0px'}}
      transition={{duration: 0.28, delay: Math.min(delay, 0.12), ease: MODERN_EASE}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  index: number;
  className?: string;
}

export function StaggerCard({children, index, className = ''}: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{opacity: 0, y: 10}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 'some', margin: '0px 0px 100px 0px'}}
      transition={{
        duration: 0.24,
        delay: Math.min(index * 0.025, 0.1),
        ease: MODERN_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
