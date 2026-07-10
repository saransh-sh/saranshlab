// ============================================================================
// LoadingScreen.tsx — Boot sequence loading experience
// ============================================================================

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const bootLines = [
  { text: '[SYS] Initializing kernel...', delay: 0 },
  { text: '[OK] Core modules loaded', delay: 300 },
  { text: '[OK] Shader pipeline compiled', delay: 600 },
  { text: '[OK] 3D engine ready', delay: 900 },
  { text: '[OK] Animation runtime active', delay: 1150 },
  { text: '[SYS] Loading portfolio data...', delay: 1400 },
  { text: '[OK] Projects synced', delay: 1700 },
  { text: '[OK] Skills mapped', delay: 1900 },
  { text: '[OK] Experience loaded', delay: 2050 },
  { text: '[SYS] All systems operational', delay: 2300 },
  { text: '', delay: 2500 },
  { text: '> Welcome, Saransh Sharma', delay: 2600, accent: true },
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const handleComplete = useCallback(() => {
    setExiting(true);
    setTimeout(onComplete, 800);
  }, [onComplete]);

  useEffect(() => {
    // Show boot lines progressively
    bootLines.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines(i + 1);
        setProgress(Math.round(((i + 1) / bootLines.length) * 100));
      }, line.delay);
    });

    // Complete after all lines shown
    const timer = setTimeout(handleComplete, 3200);
    return () => clearTimeout(timer);
  }, [handleComplete]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="loading-overlay"
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
        >
          {/* Grid background */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(74, 242, 200, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(74, 242, 200, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
          />

          {/* Logo / monogram */}
          <motion.div
            className="mb-12 relative"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center font-bold text-2xl"
              style={{
                border: '2px solid rgba(74, 242, 200, 0.4)',
                color: '#4af2c8',
                fontFamily: 'var(--font-mono)',
                boxShadow: '0 0 30px rgba(74, 242, 200, 0.15)',
              }}
            >
              SS
            </div>
          </motion.div>

          {/* Boot sequence text */}
          <div className="w-full max-w-lg px-8 mb-8" style={{ fontFamily: 'var(--font-mono)' }}>
            {bootLines.slice(0, visibleLines).map((line, i) => (
              <motion.div
                key={i}
                className="text-xs mb-1"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                style={{
                  color: line.accent
                    ? '#4af2c8'
                    : line.text.includes('[OK]')
                    ? '#4af2c8'
                    : line.text.includes('[SYS]')
                    ? '#888888'
                    : '#555555',
                  fontWeight: line.accent ? 600 : 400,
                  fontSize: line.accent ? '0.875rem' : '0.7rem',
                }}
              >
                {line.text}
              </motion.div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="w-64 h-[2px] rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #4af2c8, #a78bfa)',
                boxShadow: '0 0 10px rgba(74, 242, 200, 0.5)',
              }}
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </div>

          {/* Percentage */}
          <div
            className="mt-3 text-xs font-mono"
            style={{ color: '#555555' }}
          >
            {progress}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
