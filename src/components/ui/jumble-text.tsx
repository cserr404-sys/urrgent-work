'use client';

import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface JumbleTextProps {
  text: string;
  className?: string;
}

const JumbleText: React.FC<JumbleTextProps> = ({ text, className }) => {
  const [displayedText, setDisplayedText] = useState(text);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const scramble = () => {
    let iteration = 0;
    
    if (intervalRef.current) {
        clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      setDisplayedText(
        text
          .split("")
          .map((_letter, index) => {
            if(index < iteration) {
              return text[index];
            }
          
            return letters[Math.floor(Math.random() * 26)]
          })
          .join("")
      );
      
      if(iteration >= text.length){ 
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
      }
      
      iteration += 1 / 3;
    }, 40);
  };

  useEffect(() => {
    // Initial scramble on load after a short delay
    timeoutRef.current = setTimeout(scramble, 500);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [text]);

  return (
    <span className={cn(className)} onMouseOver={scramble}>
      {displayedText}
    </span>
  );
};

export { JumbleText };
