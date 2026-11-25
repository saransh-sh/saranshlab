'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface LenisContextValue {
  getLenis: () => Lenis | null;
  scrollToSection: (target: string, offset?: number) => void;
}

const LenisContext = createContext<LenisContextValue>({
  getLenis: () => null,
  scrollToSection: () => {},
});

export function useLenis(): LenisContextValue {
  return useContext(LenisContext);
}

interface LenisProviderProps {
  children: ReactNode;
}

export function LenisProvider({ children }: LenisProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      lenisRef.current = null;
      return;
    }

    const lenisInstance = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      respectReducedMotion: true,
      autoRaf: false,
    });

    lenisRef.current = lenisInstance;

    const unsubscribeScroll = lenisInstance.on('scroll', ScrollTrigger.update);

    const updateTicker = (timeInSeconds: number) => {
      lenisInstance.raf(timeInSeconds * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        unsubscribeScroll();
        gsap.ticker.remove(updateTicker);
        lenisInstance.destroy();
        lenisRef.current = null;
      }
    };

    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      unsubscribeScroll();
      gsap.ticker.remove(updateTicker);
      lenisInstance.destroy();
      lenisRef.current = null;
    };
  }, []);

  const getLenis = useCallback(() => lenisRef.current, []);

  const scrollToSection = useCallback((target: string, offset = 0) => {
    const normalized = target.startsWith('#') ? target.slice(1) : target;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const activeLenis = lenisRef.current;

    if (!normalized || normalized === 'top' || normalized === 'hero') {
      const heroElement = document.getElementById('hero');
      if (activeLenis && !prefersReducedMotion) {
        if (heroElement) {
          activeLenis.scrollTo(heroElement, { offset });
        } else {
          activeLenis.scrollTo(0);
        }
        return;
      }
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      return;
    }

    const element =
      document.getElementById(normalized) ??
      document.querySelector<HTMLElement>(target);

    if (!element) {
      return;
    }

    if (activeLenis && !prefersReducedMotion) {
      activeLenis.scrollTo(element, { offset });
      return;
    }

    const targetTop =
      element.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({
      top: targetTop,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  const value = useMemo(
    () => ({
      getLenis,
      scrollToSection,
    }),
    [getLenis, scrollToSection],
  );

  return (
    <LenisContext.Provider value={value}>{children}</LenisContext.Provider>
  );
}
