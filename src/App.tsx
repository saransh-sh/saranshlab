// ============================================================================
// App.tsx — Root application with scroll orchestration
// ============================================================================

import { useState, useEffect, lazy, Suspense } from 'react';
import SmoothScroll from './components/layout/SmoothScroll';
import CustomCursor from './components/cursor/CustomCursor';
import Navigation from './components/layout/Navigation';
import ScrollProgress from './components/layout/ScrollProgress';
import LoadingScreen from './components/sections/LoadingScreen';
import Hero from './components/sections/Hero';

// Lazy load heavy sections for code splitting
const About = lazy(() => import('./components/sections/About'));
const Skills = lazy(() => import('./components/sections/Skills'));
const Projects = lazy(() => import('./components/sections/Projects'));
const Hackathons = lazy(() => import('./components/sections/Hackathons'));
const Experience = lazy(() => import('./components/sections/Experience'));
const GitHubSection = lazy(() => import('./components/sections/GitHub'));
const Contact = lazy(() => import('./components/sections/Contact'));

// Section loading fallback
function SectionFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div
        className="w-6 h-6 rounded-full border-2 border-t-transparent"
        style={{
          borderColor: 'rgba(74, 242, 200, 0.3)',
          borderTopColor: 'transparent',
          animation: 'spin-slow 1s linear infinite',
        }}
      />
    </div>
  );
}

// ── Konami Code Easter Egg ─────────────────────────────────────────

function useKonamiCode(callback: () => void) {
  useEffect(() => {
    const sequence = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
      'KeyB', 'KeyA',
    ];
    let index = 0;

    const handleKey = (e: KeyboardEvent) => {
      if (e.code === sequence[index]) {
        index++;
        if (index === sequence.length) {
          callback();
          index = 0;
        }
      } else {
        index = 0;
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [callback]);
}

// ── Confetti burst for Konami ──────────────────────────────────────

function createConfetti() {
  const colors = ['#4af2c8', '#a78bfa', '#f59e0b', '#f472b6', '#fbbf24'];
  for (let i = 0; i < 60; i++) {
    const el = document.createElement('div');
    el.style.cssText = `
      position: fixed;
      width: ${Math.random() * 8 + 4}px;
      height: ${Math.random() * 8 + 4}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}vw;
      top: -10px;
      z-index: 99999;
      pointer-events: none;
      border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
      animation: confetti-fall ${Math.random() * 2 + 2}s ease-in forwards;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }

  // Add confetti keyframes if not present
  if (!document.getElementById('confetti-style')) {
    const style = document.createElement('style');
    style.id = 'confetti-style';
    style.textContent = `
      @keyframes confetti-fall {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}

// ── Main App ───────────────────────────────────────────────────────

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  // Konami code easter egg
  useKonamiCode(createConfetti);

  // Show content after loading
  useEffect(() => {
    if (!isLoading) {
      setTimeout(() => setShowContent(true), 300);
    }
  }, [isLoading]);

  return (
    <SmoothScroll>
      <CustomCursor />

      {/* Loading Screen */}
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {/* Navigation & scroll progress */}
      <Navigation visible={showContent} />
      <ScrollProgress />

      {/* Main content */}
      <main
        style={{
          opacity: showContent ? 1 : 0,
          transition: 'opacity 0.8s ease',
        }}
      >
        <Hero />

        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Skills />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Projects />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Hackathons />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Experience />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <GitHubSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>
    </SmoothScroll>
  );
}
