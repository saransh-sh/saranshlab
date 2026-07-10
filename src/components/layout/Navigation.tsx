// ============================================================================
// Navigation.tsx — Floating pill navigation with auto-hide
// ============================================================================

import { useState, useEffect, useRef } from 'react';
import { navItems } from '../../config/content';

interface NavigationProps {
  visible: boolean;
}

export default function Navigation({ visible }: NavigationProps) {
  const [activeSection, setActiveSection] = useState('hero');
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      // Auto-hide on scroll down, show on scroll up
      if (currentY > lastScrollY.current && currentY > 200) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      lastScrollY.current = currentY;

      // Detect active section
      const sections = navItems.map((item) => document.getElementById(item.id));
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 3) {
            setActiveSection(navItems[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500"
      style={{
        opacity: visible ? (isHidden ? 0 : 1) : 0,
        transform: `translateX(-50%) translateY(${visible ? (isHidden ? -80 : 0) : -80}px)`,
        pointerEvents: visible && !isHidden ? 'auto' : 'none',
      }}
    >
      <div
        className="flex items-center gap-1 px-2 py-2 rounded-full"
        style={{
          background: 'rgba(10, 10, 10, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
        }}
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className="relative px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300"
            style={{
              color: activeSection === item.id ? '#4af2c8' : '#888888',
              background: activeSection === item.id ? 'rgba(74, 242, 200, 0.1)' : 'transparent',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
