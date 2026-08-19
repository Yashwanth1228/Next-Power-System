"use client";

import React, { useState, useEffect } from "react";

interface TypewriterTextProps {
  text: string;
  className?: string;
  speed?: number; // ms per character
  delay?: number; // initial start delay
  showCursor?: boolean;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  className = "",
  speed = 40,
  delay = 100,
  showCursor = true,
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    let currentLength = 0;
    let intervalId: NodeJS.Timeout | null = null;

    const startTimeout = setTimeout(() => {
      setDisplayedText("");
      setIsTypingComplete(false);

      intervalId = setInterval(() => {
        currentLength++;
        setDisplayedText(text.slice(0, currentLength));
        if (currentLength >= text.length) {
          if (intervalId) clearInterval(intervalId);
          setIsTypingComplete(true);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(startTimeout);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speed, delay]);

  return (
    <span className={className}>
      {displayedText}
      {showCursor && !isTypingComplete && (
        <span className="inline-block w-[3px] h-[0.85em] ml-1 bg-orange-500 animate-pulse align-middle" />
      )}
    </span>
  );
};
