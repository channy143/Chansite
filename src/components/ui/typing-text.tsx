'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TypingTextEffectProps {
  text: string;
  className?: string;
  highlightWords?: string[];
  onComplete?: () => void;
  typingSpeed?: number;
  delay?: number;
}

const TypingTextEffect: React.FC<TypingTextEffectProps> = ({
  text,
  className = '',
  highlightWords = ['Ideas', 'Reality', 'Code'],
  onComplete,
  typingSpeed = 60,
  delay = 500,
}) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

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
    }, delay);
    return () => clearTimeout(fadeTimer);
  }, [delay]);

  // Typing effect
  useEffect(() => {
    if (!isVisible) return;

    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(text.slice(0, currentIndex + 1));
        setCurrentIndex(prev => prev + 1);
      }, typingSpeed);
      return () => clearTimeout(timeout);
    } else {
      setIsComplete(true);
      const completeTimeout = setTimeout(() => {
        onComplete?.();
      }, 500);
      return () => clearTimeout(completeTimeout);
    }
  }, [isVisible, currentIndex, text, typingSpeed, onComplete]);

  let charIndex = 0;

  return (
    <motion.span 
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{ color: '#ffffff', fontFamily: "'Bebas Neue', sans-serif" }}
    >
      {words.map((word, wordIndex) => {
        const isHighlighted = isHighlightWord(word);
        const wordStartIndex = charIndex;
        charIndex += word.length + 1;

        const wordEndIndex = wordStartIndex + word.length;
        const wordText = displayText.slice(wordStartIndex, Math.min(wordEndIndex, displayText.length));
        const isCurrentWord = currentIndex >= wordStartIndex && currentIndex <= wordEndIndex;

        return (
          <React.Fragment key={wordIndex}>
            <motion.span
              className="inline-block"
              style={{
                textTransform: isHighlighted ? 'uppercase' : 'none',
                letterSpacing: isHighlighted ? '0.05em' : 'normal',
              }}
            >
              {wordText}
              {isCurrentWord && !isComplete && (
                <motion.span
                  className="inline-block w-[2px] h-[1em] bg-white ml-[1px]"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  style={{ verticalAlign: 'text-bottom' }}
                />
              )}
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

export default TypingTextEffect;
