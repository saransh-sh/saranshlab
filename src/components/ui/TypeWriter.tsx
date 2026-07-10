// ============================================================================
// TypeWriter.tsx — Typewriter effect with blinking cursor
// ============================================================================

import { useState, useEffect, useCallback } from 'react';

interface TypeWriterProps {
  words: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
}

export default function TypeWriter({
  words,
  className = '',
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseTime = 2000,
}: TypeWriterProps) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const currentWord = words[wordIndex % words.length];

    if (isDeleting) {
      setText(currentWord.substring(0, text.length - 1));
    } else {
      setText(currentWord.substring(0, text.length + 1));
    }
  }, [text, wordIndex, isDeleting, words]);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];

    let timeout: number;

    if (!isDeleting && text === currentWord) {
      // Pause at end of word
      timeout = window.setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && text === '') {
      // Move to next word
      setIsDeleting(false);
      setWordIndex((prev) => prev + 1);
      timeout = window.setTimeout(tick, 300);
    } else {
      timeout = window.setTimeout(tick, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, tick, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={className}>
      {text}
      <span
        className="inline-block w-[2px] h-[1em] ml-1 align-text-bottom"
        style={{
          backgroundColor: '#4af2c8',
          animation: 'blink 1s step-end infinite',
        }}
      />
    </span>
  );
}
