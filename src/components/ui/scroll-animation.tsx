'use client';
import React from 'react';
import { motion, useInView, type UseInViewOptions } from 'framer-motion';

interface ScrollElementProps {
  children: React.ReactNode;
  className?: string;
  viewport?: {
    once?: boolean;
    amount?: number;
    margin?: string;
  };
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
}

const ScrollElement: React.FC<ScrollElementProps> = ({
  children,
  className = '',
  viewport = { once: true, amount: 0.5, margin: '0px 0px 0px 0px' },
  direction = 'up',
  delay = 0,
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, viewport as UseInViewOptions);

  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { y: 60, x: 0 };
      case 'down':
        return { y: -60, x: 0 };
      case 'left':
        return { x: 60, y: 0 };
      case 'right':
        return { x: -60, y: 0 };
      default:
        return { y: 60, x: 0 };
    }
  };

  const initial = getInitialPosition();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...initial }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...initial }
      }
      transition={{
        duration: 0.6,
        delay: delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ScrollElement;
