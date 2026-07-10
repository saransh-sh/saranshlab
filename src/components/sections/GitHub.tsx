// ============================================================================
// GitHub.tsx — Repository showcase with language stats
// ============================================================================

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { repositories } from '../../config/content';
import TiltCard from '../ui/TiltCard';
import MagneticButton from '../ui/MagneticButton';
import { Star, GitFork, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';

export default function GitHubSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section ref={sectionRef} id="github" className="section">
      <div className="section-inner">
        <motion.div
          className="mb-4 text-xs font-mono uppercase tracking-[0.3em]"
          style={{ color: '#555555' }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          // Open Source
        </motion.div>

        <motion.h2
          className="section-title mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          GitHub <span className="gradient-text">Repositories</span>
        </motion.h2>

        <motion.p
          className="section-subtitle mb-12 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Code that ships. Every repo represents a real project, not a tutorial.
        </motion.p>

        {/* Stats summary */}
        <motion.div
          className="flex items-center gap-8 mb-12 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <StatItem label="Repositories" value="6" />
          <StatItem label="Languages" value="4+" />
          <StatItem label="Stars" value={String(repositories.reduce((a, r) => a + r.stars, 0))} />
        </motion.div>

        {/* Repository Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {repositories.map((repo, i) => (
            <motion.div
              key={repo.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
            >
              <TiltCard
                className="glass-card p-6 h-full group"
                maxTilt={4}
                onClick={() => window.open(repo.url, '_blank')}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <GithubIcon size={16} style={{ color: '#888888' }} />
                    <h3 className="text-sm font-semibold" style={{ color: '#f0f0f0' }}>
                      {repo.name}
                    </h3>
                  </div>
                  <ExternalLink
                    size={14}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: '#4af2c8' }}
                  />
                </div>

                <p className="text-xs mb-4 leading-relaxed" style={{ color: '#888888' }}>
                  {repo.description}
                </p>

                <div className="flex items-center gap-4">
                  {/* Language */}
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: repo.languageColor }}
                    />
                    <span className="text-xs" style={{ color: '#888888' }}>
                      {repo.language}
                    </span>
                  </div>

                  {/* Stars */}
                  {repo.stars > 0 && (
                    <div className="flex items-center gap-1" style={{ color: '#555555' }}>
                      <Star size={12} />
                      <span className="text-xs">{repo.stars}</span>
                    </div>
                  )}

                  {/* Forks */}
                  {repo.forks > 0 && (
                    <div className="flex items-center gap-1" style={{ color: '#555555' }}>
                      <GitFork size={12} />
                      <span className="text-xs">{repo.forks}</span>
                    </div>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* View all link */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <MagneticButton
            href="https://github.com/saransh-sh"
            className="px-6 py-3 rounded-full text-sm font-medium"
            strength={0.2}
          >
            <div
              className="flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300"
              style={{
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#f0f0f0',
              }}
            >
              <GithubIcon size={16} />
              <span>View All on GitHub</span>
              <ExternalLink size={14} />
            </div>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

// ── Stat Item ──────────────────────────────────────────────────────

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-2xl font-bold" style={{ color: '#f0f0f0' }}>
        {value}
      </div>
      <div className="text-xs font-mono uppercase tracking-wider" style={{ color: '#555555' }}>
        {label}
      </div>
    </div>
  );
}
