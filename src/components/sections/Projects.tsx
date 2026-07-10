// ============================================================================
// Projects.tsx — Floating project cards with detail modals
// ============================================================================

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { projects, type Project } from '../../config/content';
import TiltCard from '../ui/TiltCard';
import MagneticButton from '../ui/MagneticButton';
import { GithubIcon } from '../ui/Icons';
import { X, ExternalLink, Award, ChevronRight } from 'lucide-react';

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section ref={sectionRef} id="projects" className="section">
      <div className="section-inner">
        <motion.div
          className="mb-4 text-xs font-mono uppercase tracking-[0.3em]"
          style={{ color: '#555555' }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          // Featured Work
        </motion.div>

        <motion.h2
          className="section-title mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Selected <span className="gradient-text">Projects</span>
        </motion.h2>

        <motion.p
          className="section-subtitle mb-16 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          From hackathon winners to production platforms — each project represents a real engineering challenge solved.
        </motion.p>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i }}
            >
              <TiltCard
                className="glass-card p-6 md:p-8 h-full group"
                onClick={() => setSelectedProject(project)}
                maxTilt={6}
              >
                {/* Achievement badge */}
                {project.achievement && (
                  <div className="mb-4 flex items-center gap-2">
                    <Award size={14} style={{ color: project.achievement.includes('🏆') ? '#fbbf24' : '#4af2c8' }} />
                    <span className="text-xs font-medium" style={{ color: '#fbbf24' }}>
                      {project.achievement.replace(/[🏆✅]/g, '').trim()}
                    </span>
                  </div>
                )}

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-bold mb-2" style={{ color: '#f0f0f0' }}>
                  {project.title}
                </h3>

                {/* Tagline */}
                <p className="text-sm mb-4" style={{ color: '#888888' }}>
                  {project.tagline}
                </p>

                {/* Tech stack pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[10px] font-mono rounded-md"
                      style={{
                        background: 'rgba(255, 255, 255, 0.04)',
                        color: '#555555',
                        border: '1px solid rgba(255, 255, 255, 0.04)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="text-[10px] font-mono" style={{ color: '#555555' }}>
                      +{project.techStack.length - 5}
                    </span>
                  )}
                </div>

                {/* View more */}
                <div className="flex items-center gap-1 text-xs font-medium" style={{ color: '#4af2c8' }}>
                  <span>View Details</span>
                  <ChevronRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

// ── Project Detail Modal ───────────────────────────────────────────

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0"
        style={{ background: 'rgba(0, 0, 0, 0.8)', backdropFilter: 'blur(8px)' }}
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal */}
      <motion.div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl z-10"
        style={{
          background: 'rgba(10, 10, 10, 0.95)',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}
        initial={{ scale: 0.9, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 30, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            color: '#888888',
          }}
        >
          <X size={16} />
        </button>

        <div className="p-8 md:p-10">
          {/* Achievement badge */}
          {project.achievement && (
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
              style={{
                background: 'rgba(251, 191, 36, 0.08)',
                border: '1px solid rgba(251, 191, 36, 0.2)',
              }}
            >
              <Award size={14} style={{ color: '#fbbf24' }} />
              <span className="text-xs font-medium" style={{ color: '#fbbf24' }}>
                {project.achievement.replace(/[🏆✅]/g, '').trim()}
              </span>
            </div>
          )}

          {/* Title */}
          <h2 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: '#f0f0f0' }}>
            {project.title}
          </h2>

          {/* Role & tagline */}
          <p className="text-sm mb-1" style={{ color: '#4af2c8' }}>
            {project.role}
          </p>
          <p className="text-base mb-6" style={{ color: '#888888' }}>
            {project.tagline}
          </p>

          {/* Description */}
          <p className="text-sm leading-relaxed mb-8" style={{ color: '#aaaaaa' }}>
            {project.description}
          </p>

          {/* Features */}
          <div className="mb-8">
            <h4
              className="text-xs font-mono uppercase tracking-[0.15em] mb-4"
              style={{ color: '#555555' }}
            >
              Key Features
            </h4>
            <ul className="space-y-2">
              {project.features.map((feat, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-2 text-sm"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                >
                  <ChevronRight size={14} className="mt-0.5 flex-shrink-0" style={{ color: '#4af2c8' }} />
                  <span style={{ color: '#aaaaaa' }}>{feat}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="mb-8">
            <h4
              className="text-xs font-mono uppercase tracking-[0.15em] mb-4"
              style={{ color: '#555555' }}
            >
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Achievement detail */}
          {project.achievementDetail && (
            <div
              className="mb-8 px-4 py-3 rounded-lg"
              style={{
                background: 'rgba(251, 191, 36, 0.04)',
                borderLeft: '2px solid rgba(251, 191, 36, 0.4)',
              }}
            >
              <p className="text-sm" style={{ color: '#fbbf24' }}>
                {project.achievementDetail}
              </p>
            </div>
          )}

          {/* Links */}
          <div className="flex items-center gap-3">
            {project.github && (
              <MagneticButton
                href={project.github}
                className="px-5 py-2.5 rounded-full text-sm font-medium"
                strength={0.2}
              >
                <div
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full"
                  style={{
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#f0f0f0',
                  }}
                >
                  <GithubIcon size={16} />
                  <span>Source Code</span>
                </div>
              </MagneticButton>
            )}
            {project.live && (
              <MagneticButton
                href={project.live}
                className="px-5 py-2.5 rounded-full text-sm font-medium"
                strength={0.2}
              >
                <div
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full"
                  style={{
                    background: '#4af2c8',
                    color: '#050505',
                  }}
                >
                  <ExternalLink size={16} />
                  <span>Live Demo</span>
                </div>
              </MagneticButton>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
