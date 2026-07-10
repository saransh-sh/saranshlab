// ============================================================================
// Hackathons.tsx — Achievement cards with staggered cascade
// ============================================================================

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { hackathons } from '../../config/content';
import TiltCard from '../ui/TiltCard';

const levelStyles: Record<string, { color: string; bg: string; border: string }> = {
  winner: { color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.06)', border: 'rgba(251, 191, 36, 0.2)' },
  selected: { color: '#4af2c8', bg: 'rgba(74, 242, 200, 0.06)', border: 'rgba(74, 242, 200, 0.15)' },
  qualified: { color: '#a78bfa', bg: 'rgba(167, 139, 250, 0.06)', border: 'rgba(167, 139, 250, 0.15)' },
  participant: { color: '#888888', bg: 'rgba(255, 255, 255, 0.02)', border: 'rgba(255, 255, 255, 0.06)' },
};

export default function Hackathons() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section ref={sectionRef} id="hackathons" className="section">
      <div className="section-inner">
        <motion.div
          className="mb-4 text-xs font-mono uppercase tracking-[0.3em]"
          style={{ color: '#555555' }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          // Achievements
        </motion.div>

        <motion.h2
          className="section-title mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Hackathon <span className="gradient-text">Victories</span>
        </motion.h2>

        <motion.p
          className="section-subtitle mb-16 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Competing, building, and winning at national-level competitions.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {hackathons.map((hack, i) => {
            const style = levelStyles[hack.level];
            return (
              <motion.div
                key={hack.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i, ease: [0.25, 1, 0.5, 1] }}
              >
                <TiltCard
                  className="p-6 rounded-2xl h-full"
                  maxTilt={5}
                  style={{
                    background: style.bg,
                    border: `1px solid ${style.border}`,
                  }}
                >
                  {/* Icon */}
                  <div className="text-3xl mb-4">{hack.icon}</div>

                  {/* Level badge */}
                  <div
                    className="inline-block px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider mb-3"
                    style={{
                      color: style.color,
                      background: `${style.color}12`,
                      border: `1px solid ${style.color}30`,
                    }}
                  >
                    {hack.achievement}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#f0f0f0' }}>
                    {hack.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm" style={{ color: '#888888' }}>
                    {hack.description}
                  </p>

                  {/* Organizer */}
                  {hack.organizer && (
                    <div className="mt-3 text-xs font-mono" style={{ color: '#555555' }}>
                      Organized by {hack.organizer}
                    </div>
                  )}

                  {/* Winner glow effect */}
                  {hack.level === 'winner' && (
                    <div
                      className="absolute inset-0 rounded-2xl pointer-events-none"
                      style={{
                        boxShadow: '0 0 40px rgba(251, 191, 36, 0.06), inset 0 0 40px rgba(251, 191, 36, 0.02)',
                      }}
                    />
                  )}
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
