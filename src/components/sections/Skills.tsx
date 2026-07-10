// ============================================================================
// Skills.tsx — Interactive constellation skill visualization
// ============================================================================

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { skills, skillCategories, type SkillNode } from '../../config/content';
import { useIsMobile } from '../../hooks/useMediaQuery';

// ── Constellation Canvas (Desktop) ────────────────────────────────

function SkillConstellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredSkill, setHoveredSkill] = useState<SkillNode | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const nodesRef = useRef<{ skill: SkillNode; x: number; y: number; targetX: number; targetY: number; vx: number; vy: number }[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const animRef = useRef<number>(0);

  const initNodes = useCallback((width: number, height: number) => {
    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(width, height) * 0.38;

    nodesRef.current = skills.map((skill, i) => {
      const angle = (i / skills.length) * Math.PI * 2 - Math.PI / 2;
      // Group by category with offset rings
      const categoryOffset =
        skill.category === 'language' ? 0.7
        : skill.category === 'framework' ? 0.85
        : skill.category === 'tool' ? 1.0
        : 1.15;
      const r = radius * categoryOffset;
      const jitter = (Math.random() - 0.5) * 40;

      return {
        skill,
        x: cx + Math.cos(angle) * r + jitter,
        y: cy + Math.sin(angle) * r + jitter,
        targetX: cx + Math.cos(angle) * r + jitter,
        targetY: cy + Math.sin(angle) * r + jitter,
        vx: 0,
        vy: 0,
      };
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.scale(dpr, dpr);
      initNodes(rect.width, rect.height);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    // Find hovered node
    const handleHover = () => {
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      let found: SkillNode | null = null;
      let foundPos = { x: 0, y: 0 };

      for (const node of nodesRef.current) {
        const dist = Math.sqrt((mx - node.x) ** 2 + (my - node.y) ** 2);
        if (dist < 24) {
          found = node.skill;
          foundPos = { x: node.x, y: node.y };
          break;
        }
      }

      setHoveredSkill(found);
      if (found) {
        setTooltipPos(foundPos);
      }
    };

    canvas.addEventListener('mousemove', handleHover);

    // Animation loop
    const draw = () => {
      const rect = container.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const nodes = nodesRef.current;

      // Draw connections
      for (const node of nodes) {
        if (!node.skill.connections) continue;
        for (const connId of node.skill.connections) {
          const target = nodes.find((n) => n.skill.id === connId);
          if (!target) continue;

          const isHighlighted =
            hoveredSkill &&
            (hoveredSkill.id === node.skill.id || hoveredSkill.id === connId);

          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(target.x, target.y);
          ctx.strokeStyle = isHighlighted
            ? 'rgba(74, 242, 200, 0.25)'
            : 'rgba(255, 255, 255, 0.04)';
          ctx.lineWidth = isHighlighted ? 1.5 : 0.5;
          ctx.stroke();
        }
      }

      // Draw nodes
      for (const node of nodes) {
        const cat = skillCategories[node.skill.category];
        const isHovered = hoveredSkill?.id === node.skill.id;
        const isConnected =
          hoveredSkill?.connections?.includes(node.skill.id) ||
          node.skill.connections?.includes(hoveredSkill?.id || '');

        // Node glow
        if (isHovered || isConnected) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, 18, 0, Math.PI * 2);
          ctx.fillStyle = `${cat.color}15`;
          ctx.fill();
        }

        // Node circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, isHovered ? 6 : 4, 0, Math.PI * 2);
        ctx.fillStyle = isHovered || isConnected
          ? cat.color
          : `${cat.color}80`;
        ctx.fill();

        // Label
        ctx.font = `${isHovered ? '600' : '400'} ${isHovered ? '12' : '10'}px "Space Grotesk", sans-serif`;
        ctx.fillStyle = isHovered ? '#f0f0f0' : isConnected ? '#aaaaaa' : '#555555';
        ctx.textAlign = 'center';
        ctx.fillText(node.skill.name, node.x, node.y + (isHovered ? 22 : 18));

        // Gentle float
        node.x += Math.sin(Date.now() * 0.001 + nodes.indexOf(node)) * 0.05;
        node.y += Math.cos(Date.now() * 0.0012 + nodes.indexOf(node)) * 0.05;
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mousemove', handleHover);
      cancelAnimationFrame(animRef.current);
    };
  }, [hoveredSkill, initNodes]);

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: '500px' }}>
      <canvas ref={canvasRef} className="w-full h-full" />

      {/* Tooltip */}
      {hoveredSkill && (
        <div
          className="absolute pointer-events-none z-10 px-4 py-3 rounded-xl"
          style={{
            left: tooltipPos.x,
            top: tooltipPos.y - 70,
            transform: 'translateX(-50%)',
            background: 'rgba(10, 10, 10, 0.9)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <div className="text-sm font-semibold" style={{ color: '#f0f0f0' }}>
            {hoveredSkill.name}
          </div>
          <div
            className="text-xs mt-0.5"
            style={{ color: skillCategories[hoveredSkill.category].color }}
          >
            {skillCategories[hoveredSkill.category].label}
          </div>
        </div>
      )}

      {/* Category legend */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-6">
        {Object.entries(skillCategories).map(([key, cat]) => (
          <div key={key} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
            <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: '#555555' }}>
              {cat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Mobile Grid Fallback ───────────────────────────────────────────

function SkillGrid() {
  return (
    <div className="space-y-8">
      {Object.entries(skillCategories).map(([categoryKey, cat]) => (
        <div key={categoryKey}>
          <h3
            className="text-xs font-mono uppercase tracking-[0.2em] mb-4"
            style={{ color: cat.color }}
          >
            {cat.label}
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills
              .filter((s) => s.category === categoryKey)
              .map((skill) => (
                <motion.span
                  key={skill.id}
                  className="tag"
                  style={{
                    background: `${cat.color}08`,
                    borderColor: `${cat.color}20`,
                    color: cat.color,
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {skill.name}
                </motion.span>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Main Skills Section ────────────────────────────────────────────

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const isMobile = useIsMobile();

  return (
    <section ref={sectionRef} id="skills" className="section">
      <div className="section-inner">
        <motion.div
          className="mb-4 text-xs font-mono uppercase tracking-[0.3em]"
          style={{ color: '#555555' }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          // Tech Stack
        </motion.div>

        <motion.h2
          className="section-title mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Skill <span className="gradient-text">Constellation</span>
        </motion.h2>

        <motion.p
          className="section-subtitle mb-12 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Hover over nodes to explore connections between technologies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {isMobile ? <SkillGrid /> : <SkillConstellation />}
        </motion.div>
      </div>
    </section>
  );
}
