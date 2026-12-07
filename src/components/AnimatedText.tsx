import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

const Character: React.FC<{
  char: string;
  range: [number, number];
  progress: MotionValue<number>;
}> = ({ char, range, progress }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  );
};

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '' }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const total = text.length;
  let runningIndex = 0;

  return (
    <p ref={containerRef} className={`${className} flex flex-wrap justify-center gap-x-[0.28em] gap-y-0.5`}>
      {words.map((word, wordIdx) => {
        const wordStart = runningIndex;
        runningIndex += word.length + 1; // +1 for the space
        return (
          <span key={wordIdx} className="inline-flex whitespace-nowrap">
            {word.split('').map((char, charIdx) => {
              const globalIdx = wordStart + charIdx;
              const start = globalIdx / total;
              const end = Math.min(1, start + 1 / total);
              return (
                <Character
                  key={globalIdx}
                  char={char}
                  range={[start, end]}
                  progress={scrollYProgress}
                />
              );
            })}
          </span>
        );
      })}
    </p>
  );
};
