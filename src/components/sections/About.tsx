// ============================================================================
// About.tsx — Interactive holographic identity card
// ============================================================================

import { useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { personalInfo, socialLinks } from '../../config/content';
import MagneticButton from '../ui/MagneticButton';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { Mail, MapPin, GraduationCap, Briefcase } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  github: <GithubIcon size={16} />,
  linkedin: <LinkedinIcon size={16} />,
  mail: <Mail size={16} />,
};

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (y - 0.5) * -10, y: (x - 0.5) * 10 });
    setGlarePos({ x: x * 100, y: y * 100 });
  }, []);

  return (
    <section ref={sectionRef} id="about" className="section noise-overlay">
      <div className="section-inner flex flex-col items-center">
        {/* Section label */}
        <motion.div
          className="mb-4 text-xs font-mono uppercase tracking-[0.3em]"
          style={{ color: '#555555' }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          // Identity
        </motion.div>

        <motion.h2
          className="section-title mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>

        {/* Identity Card */}
        <motion.div
          ref={cardRef}
          className="w-full max-w-2xl"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
          onMouseMove={handleMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setTilt({ x: 0, y: 0 });
          }}
          style={{
            transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
          }}
        >
          <div
            className="relative rounded-2xl overflow-hidden p-8 md:p-10"
            style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              backdropFilter: 'blur(12px)',
            }}
          >
            {/* Scan line animation */}
            <div
              className="absolute left-0 w-full h-[1px] pointer-events-none z-20 opacity-20"
              style={{
                background: 'linear-gradient(90deg, transparent, #4af2c8, transparent)',
                animation: 'scan-line 4s linear infinite',
              }}
            />

            {/* Holographic glare */}
            {isHovered && (
              <div
                className="absolute inset-0 pointer-events-none z-10"
                style={{
                  background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(74, 242, 200, 0.06) 0%, transparent 50%)`,
                }}
              />
            )}

            {/* Card header */}
            <div className="flex items-start justify-between mb-8">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.2em] mb-2" style={{ color: '#555555' }}>
                  Identity Card
                </div>
                <h3 className="text-2xl md:text-3xl font-bold" style={{ color: '#f0f0f0' }}>
                  {personalInfo.name}
                </h3>
              </div>
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center font-bold font-mono text-lg"
                style={{
                  border: '1.5px solid rgba(74, 242, 200, 0.3)',
                  color: '#4af2c8',
                }}
              >
                SS
              </div>
            </div>

            {/* Data fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <DataField
                icon={<GraduationCap size={14} />}
                label="Education"
                value={`${personalInfo.degree}`}
                sub={`${personalInfo.university} • CGPA: ${personalInfo.cgpa}`}
              />
              <DataField
                icon={<MapPin size={14} />}
                label="Location"
                value={personalInfo.location}
                sub={`Graduating ${personalInfo.expectedGraduation}`}
              />
              <DataField
                icon={<Briefcase size={14} />}
                label="Current Role"
                value="Tech Head — MUACM"
                sub="2026–2027 • Medicaps University"
              />
              <DataField
                icon={<Briefcase size={14} />}
                label="Co-Founder"
                value="illuminados"
                sub="Technical Architecture & Engineering"
              />
            </div>

            {/* Bio */}
            <p className="text-sm leading-relaxed mb-6" style={{ color: '#888888' }}>
              {personalInfo.bio}
            </p>

            {/* Philosophy quote */}
            <div
              className="mb-8 px-4 py-3 rounded-lg"
              style={{
                borderLeft: '2px solid rgba(74, 242, 200, 0.4)',
                background: 'rgba(74, 242, 200, 0.03)',
              }}
            >
              <p className="text-sm font-medium italic" style={{ color: '#4af2c8' }}>
                "{personalInfo.philosophy}"
              </p>
            </div>

            {/* Open to tags */}
            <div className="mb-8">
              <div className="text-xs font-mono uppercase tracking-[0.15em] mb-3" style={{ color: '#555555' }}>
                Open to
              </div>
              <div className="flex flex-wrap gap-2">
                {personalInfo.openTo.map((item, i) => (
                  <span key={i} className="tag">{item}</span>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <MagneticButton
                  key={link.name}
                  href={link.url}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                  strength={0.4}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
                    style={{
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      color: '#888888',
                    }}
                  >
                    {iconMap[link.icon]}
                  </div>
                </MagneticButton>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Data Field Sub-component ───────────────────────────────────────

function DataField({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div
      className="p-4 rounded-xl"
      style={{
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.04)',
      }}
    >
      <div className="flex items-center gap-2 mb-1">
        <span style={{ color: '#4af2c8' }}>{icon}</span>
        <span className="text-[10px] font-mono uppercase tracking-[0.15em]" style={{ color: '#555555' }}>
          {label}
        </span>
      </div>
      <div className="text-sm font-semibold" style={{ color: '#f0f0f0' }}>
        {value}
      </div>
      <div className="text-xs mt-0.5" style={{ color: '#555555' }}>
        {sub}
      </div>
    </div>
  );
}
