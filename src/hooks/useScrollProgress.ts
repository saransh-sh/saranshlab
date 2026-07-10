// ============================================================================
// hooks/useScrollProgress.ts — Track scroll progress for a section (0–1)
// ============================================================================

import { useState, useEffect, useRef, type RefObject } from 'react';

export function useScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const updateProgress = () => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const p = Math.max(0, Math.min(1,
              (windowHeight - rect.top) / (windowHeight + rect.height)
            ));
            setProgress(p);
            if (rect.top < windowHeight && rect.bottom > 0) {
              requestAnimationFrame(updateProgress);
            }
          };
          requestAnimationFrame(updateProgress);
        }
      },
      { threshold: 0 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [ref]);

  return progress;
}

/** Hook to detect if element is in viewport */
export function useInView(threshold = 0.1): [RefObject<HTMLElement | null>, boolean] {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}
