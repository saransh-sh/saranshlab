// ============================================================================
// RevealText.tsx — Text that reveals on scroll with GSAP
// ============================================================================

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface RevealTextProps {
  children: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  delay?: number;
  splitBy?: 'chars' | 'words' | 'lines';
}

export default function RevealText({
  children,
  className = '',
  as: Tag = 'div',
  delay = 0,
  splitBy = 'words',
}: RevealTextProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const items = el.querySelectorAll('.reveal-item');

    gsap.set(items, {
      y: 40,
      opacity: 0,
    });

    gsap.to(items, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: splitBy === 'chars' ? 0.02 : 0.06,
      ease: 'power3.out',
      delay,
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill();
      });
    };
  }, [children, delay, splitBy]);

  const items = splitBy === 'chars'
    ? children.split('').map((char, i) => (
        <span key={i} className="reveal-item inline-block" style={{ whiteSpace: char === ' ' ? 'pre' : undefined }}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))
    : children.split(' ').map((word, i) => (
        <span key={i} className="reveal-item inline-block mr-[0.3em]">
          {word}
        </span>
      ));

  return (
    <Tag ref={containerRef as React.RefObject<never>} className={`overflow-hidden ${className}`}>
      {items}
    </Tag>
  );
}
