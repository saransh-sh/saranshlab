// ============================================================================
// Hero.tsx — Full viewport hero section with 3D scene + typography
// ============================================================================

import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../config/content';
import TypeWriter from '../ui/TypeWriter';
import MagneticButton from '../ui/MagneticButton';
import { ChevronDown } from 'lucide-react';

const HeroScene = lazy(() => import('../three/HeroScene'));

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>

      {/* Gradient overlays for text readability */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 20%, #050505 75%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Status indicator */}
        <motion.div
          className="flex items-center justify-center gap-2 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{
              backgroundColor: '#4af2c8',
              boxShadow: '0 0 8px rgba(74, 242, 200, 0.6)',
              animation: 'pulse 2s infinite',
            }}
          />
          <span className="text-xs font-mono uppercase tracking-[0.2em]" style={{ color: '#888888' }}>
            Open to opportunities
          </span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          className="hero-title mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.25, 1, 0.5, 1] }}
        >
          <span className="block" style={{ color: '#f0f0f0' }}>
            {personalInfo.firstName.toUpperCase()}
          </span>
          <span className="block gradient-text">
            {personalInfo.lastName.toUpperCase()}
          </span>
        </motion.h1>

        {/* Rotating roles */}
        <motion.div
          className="mb-10 text-lg md:text-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          style={{ color: '#888888' }}
        >
          <TypeWriter words={personalInfo.roles} typingSpeed={60} />
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <MagneticButton
            className="px-8 py-3.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300"
            onClick={() =>
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }
            strength={0.2}
          >
            <span
              className="relative z-10"
              style={{ color: '#050505' }}
            >
              Explore My Work
            </span>
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'linear-gradient(135deg, #4af2c8, #a78bfa)',
                boxShadow: '0 4px 20px rgba(74, 242, 200, 0.3)',
              }}
            />
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.3em]" style={{ color: '#555555' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} style={{ color: '#555555' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
