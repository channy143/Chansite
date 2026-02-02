'use client';
import React, { useRef } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';

interface TextAnimationProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  classname?: string;
  letterAnime?: boolean;
  lineAnime?: boolean;
  direction?: 'up' | 'down' | 'left' | 'right';
}

const getDirectionOffset = (direction?: string) => {
  switch (direction) {
    case 'up':
      return { x: 0, y: 40 };
    case 'down':
      return { x: 0, y: -40 };
    case 'left':
      return { x: 40, y: 0 };
    case 'right':
      return { x: -40, y: 0 };
    default:
      return { x: 0, y: 20 };
  }
};

const TextAnimation: React.FC<TextAnimationProps> = ({
  text,
  as: Component = 'h2',
  classname = '',
  letterAnime = false,
  lineAnime = false,
  direction = 'up',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  const offset = getDirectionOffset(direction);

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: letterAnime ? 0.03 : lineAnime ? 0.1 : 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      filter: 'blur(10px)',
      opacity: 0,
      ...offset,
    },
    visible: {
      filter: 'blur(0px)',
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'linear',
      },
    },
  };

  const renderContent = () => {
    if (letterAnime) {
      return text.split('').map((char, index) => (
        <motion.span
          key={index}
          variants={itemVariants}
          className="inline-block"
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ));
    }

    if (lineAnime) {
      return text.split(' ').map((word, index) => (
        <motion.span
          key={index}
          variants={itemVariants}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ));
    }

    return (
      <motion.span variants={itemVariants} className="inline-block">
        {text}
      </motion.span>
    );
  };

  return (
    <div ref={ref}>
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={containerVariants}
        className={classname}
      >
        <Component className="inline">{renderContent()}</Component>
      </motion.div>
    </div>
  );
};

export default TextAnimation;
