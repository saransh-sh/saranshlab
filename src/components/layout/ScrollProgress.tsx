// ============================================================================
// ScrollProgress.tsx — Thin accent-colored scroll progress bar
// ============================================================================

import { useState, useEffect } from 'react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      setProgress(scrollHeight > 0 ? scrolled / scrollHeight : 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[2px] z-[101]" style={{ background: 'transparent' }}>
      <div
        className="h-full transition-none"
        style={{
          width: `${progress * 100}%`,
          background: 'linear-gradient(90deg, #4af2c8, #a78bfa)',
          boxShadow: '0 0 10px rgba(74, 242, 200, 0.5)',
        }}
      />
    </div>
  );
}
