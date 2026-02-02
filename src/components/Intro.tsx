'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TypingTextEffect from './ui/typing-text';

interface IntroProps {
  onComplete: () => void;
}

const Intro: React.FC<IntroProps> = ({ onComplete }) => {
  const [isExiting, setIsExiting] = useState(false);

  const handleTextComplete = () => {
    setIsExiting(true);
    setTimeout(() => {
      onComplete();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {!isExiting ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-black flex items-center justify-center"
        >
          <motion.div
            exit={{ 
              clipPath: ['circle(100% at 50% 50%)', 'circle(0% at 50% 50%)'],
              opacity: [1, 1, 1, 0]
            }}
            transition={{ 
              duration: 1.2, 
              ease: [0.76, 0, 0.24, 1],
              clipPath: {
                duration: 1,
                times: [1]
              }
            }}
            style={{ clipPath: 'circle(100% at 50% 50%)' }}
            className="w-full h-full flex items-center justify-center"
          >
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight text-white tracking-wider" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                <TypingTextEffect
                  text="Turning Ideas into Reality, One Line of Code at a Time"
                  highlightWords={['Ideas', 'Reality', 'Code']}
                  onComplete={handleTextComplete}
                  typingSpeed={50}
                />
              </h1>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default Intro;
