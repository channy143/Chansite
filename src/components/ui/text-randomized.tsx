'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface RandomizedTextEffectProps {
  text: string;
  className?: string;
  highlightWords?: string[];
  onComplete?: () => void;
  duration?: number;
}

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

const RandomizedTextEffect: React.FC<RandomizedTextEffectProps> = ({
  text,
  className = '',
  highlightWords = ['Ideas', 'Reality', 'Code'],
  onComplete,
  duration = 2000,
}) => {
  const [displayText, setDisplayText] = useState(text.split('').map(() => chars[Math.floor(Math.random() * chars.length)]).join(''));
  const [isVisible, setIsVisible] = useState(false);

  const words = text.split(' ');

  const isHighlightWord = (word: string) => {
    const cleanWord = word.replace(/[^a-zA-Z]/g, '');
    return highlightWords.some(hw => 
      cleanWord.toLowerCase() === hw.toLowerCase() ||
      word.toLowerCase().includes(hw.toLowerCase())
    );
  };

  // Fade in the container first
  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(fadeTimer);
  }, []);

  // Randomize all characters simultaneously
  useEffect(() => {
    if (!isVisible) return;

    const totalFrames = 20; // Number of randomization frames
    const frameDuration = duration / totalFrames;
    let frame = 0;

    const interval = setInterval(() => {
      frame++;
      const revealProgress = frame / totalFrames;

      setDisplayText(() => {
        return text.split('').map((char, i) => {
          // Keep spaces as spaces
          if (char === ' ') return ' ';
          
          // Calculate when this character should be revealed
          const charProgress = i / text.length;
          
          // If we've passed this character's reveal point, show the real character
          if (revealProgress > charProgress + 0.1) {
            return char;
          }
          
          // Otherwise show random character
          return chars[Math.floor(Math.random() * chars.length)];
        }).join('');
      });

      if (frame >= totalFrames) {
        clearInterval(interval);
        setDisplayText(text);
        setTimeout(() => {
          onComplete?.();
        }, 500);
      }
    }, frameDuration);

    return () => clearInterval(interval);
  }, [isVisible, text, duration, onComplete]);

  let charIndex = 0;

  return (
    <motion.span 
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{ color: '#ffffff', fontFamily: "'Bodoni Moda', 'Bodoni MT', 'Didot', serif" }}
    >
      {words.map((word, wordIndex) => {
        const isHighlighted = isHighlightWord(word);
        const wordStartIndex = charIndex;
        charIndex += word.length + 1; // +1 for space

        return (
          <React.Fragment key={wordIndex}>
            <motion.span
              className="inline-block"
              style={{
                textTransform: isHighlighted ? 'uppercase' : 'none',
                letterSpacing: isHighlighted ? '0.05em' : 'normal',
              }}
            >
              {displayText.slice(wordStartIndex, wordStartIndex + word.length)}
            </motion.span>
            {wordIndex < words.length - 1 && (
              <span className="inline-block">&nbsp;</span>
            )}
          </React.Fragment>
        );
      })}
    </motion.span>
  );
};

export default RandomizedTextEffect;
