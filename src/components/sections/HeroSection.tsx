'use client';

import type { ReactNode } from 'react';
import { EliasAuthorHero } from '@/components/twentyfirst/EliasAuthorHero';
import { profileData } from '@/data/profile';
import { cn } from '@/lib/utils';

export interface HeroSectionProps {
  backdrop?: ReactNode;
  entranceReady?: boolean;
  onSelectProject?: (projectId: string) => void;
  className?: string;
}

export function HeroSection({
  backdrop,
  entranceReady = true,
  onSelectProject,
  className,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-label={`${profileData.displayName} — Hero`}
      className={cn(
        'relative min-h-svh w-full overflow-x-clip bg-[#05070D]',
        className,
      )}
    >
      {backdrop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          {backdrop}
        </div>
      )}

      {/* Dark radial & vertical contrast vignettes for crisp WCAG text legibility over WebGL */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 88% 76% at 50% 44%, rgba(5, 7, 13, 0.24) 0%, rgba(5, 7, 13, 0.72) 66%, rgba(5, 7, 13, 0.94) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'linear-gradient(180deg, rgba(5, 7, 13, 0.56) 0%, rgba(5, 7, 13, 0.14) 32%, rgba(5, 7, 13, 0.42) 76%, #05070D 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="noise-overlay pointer-events-none absolute inset-0 z-[3]"
      />

      <EliasAuthorHero
        entranceReady={entranceReady}
        onSelectProject={onSelectProject}
        className="relative z-10"
      />
    </section>
  );
}

export default HeroSection;
