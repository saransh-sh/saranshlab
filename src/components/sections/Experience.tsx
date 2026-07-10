// ============================================================================
// Experience.tsx — Futuristic vertical timeline with scroll animation
// ============================================================================

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { experience } from '../../config/content';
import { Briefcase, ChevronRight } from 'lucide-react';

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section ref={sectionRef} id="experience" className="section">
      <div className="section-inner">
        <motion.div
          className="mb-4 text-xs font-mono uppercase tracking-[0.3em]"
          style={{ color: '#555555' }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          // Journey
        </motion.div>

        <motion.h2
          className="section-title mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Experience <span className="gradient-text">Timeline</span>
        </motion.h2>

        <motion.p
          className="section-subtitle mb-16 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Building, leading, and creating from day one.
        </motion.p>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Central spine */}
          <div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] md:-translate-x-1/2"
            style={{ background: 'rgba(255, 255, 255, 0.06)' }}
          >
            <motion.div
              className="w-full"
              style={{
                background: 'linear-gradient(180deg, #4af2c8, #a78bfa)',
                transformOrigin: 'top',
              }}
              initial={{ height: '0%' }}
              animate={isInView ? { height: '100%' } : {}}
              transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
            />
          </div>

          {/* Timeline entries */}
          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              className={`relative flex items-start gap-8 mb-12 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
            >
              {/* Timeline node */}
              <div
                className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full z-10 flex-shrink-0"
                style={{
                  backgroundColor: exp.current ? '#4af2c8' : '#2a2a2a',
                  border: `2px solid ${exp.current ? '#4af2c8' : '#1a1a1a'}`,
                  boxShadow: exp.current ? '0 0 12px rgba(74, 242, 200, 0.4)' : 'none',
                }}
              />

              {/* Content card */}
              <div
                className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] p-6 rounded-xl ${
                  i % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                }`}
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                }}
              >
                {/* Current badge */}
                {exp.current && (
                  <div className="flex items-center gap-1.5 mb-3">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor: '#4af2c8',
                        animation: 'pulse 2s infinite',
                      }}
                    />
                    <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: '#4af2c8' }}>
                      Current
                    </span>
                  </div>
                )}

                {/* Role & org */}
                <div className="flex items-start gap-3 mb-2">
                  <Briefcase size={16} className="mt-1 flex-shrink-0" style={{ color: '#4af2c8' }} />
                  <div>
                    <h3 className="text-base font-bold" style={{ color: '#f0f0f0' }}>
                      {exp.role}
                    </h3>
                    <p className="text-sm" style={{ color: '#888888' }}>
                      {exp.organization}
                    </p>
                  </div>
                </div>

                {/* Date & location */}
                <div className="ml-7 mb-3">
                  <p className="text-xs font-mono" style={{ color: '#555555' }}>
                    {exp.period} • {exp.location}
                  </p>
                </div>

                {/* Description */}
                <p className="ml-7 text-sm mb-3" style={{ color: '#888888' }}>
                  {exp.description}
                </p>

                {/* Responsibilities */}
                <ul className="ml-7 space-y-1.5">
                  {exp.responsibilities.map((resp, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs" style={{ color: '#666666' }}>
                      <ChevronRight size={12} className="mt-0.5 flex-shrink-0" style={{ color: '#4af2c8' }} />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
