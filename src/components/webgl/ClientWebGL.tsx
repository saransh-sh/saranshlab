'use client';

import dynamic from 'next/dynamic';
import type { GlassFoldProps } from '@/components/twentyfirst/GlassFold';
import type {
  GlassRevealLook,
  GlassRevealSettings,
  LiquidGlassLogoRevealProps,
} from '@/components/twentyfirst/LiquidGlassLogoReveal';

export type {
  GlassFoldProps,
  GlassRevealLook,
  GlassRevealSettings,
  LiquidGlassLogoRevealProps,
};

export const DynamicGlassFold = dynamic<GlassFoldProps>(
  () => import('@/components/twentyfirst/GlassFold').then((mod) => mod.GlassFold),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#06081E]"
        style={{
          backgroundImage:
            'radial-gradient(110% 80% at 75% 30%, rgba(30, 60, 200, 0.28) 0%, transparent 65%)',
        }}
      />
    ),
  },
);

export const DynamicLiquidGlassReveal = dynamic<LiquidGlassLogoRevealProps>(
  () =>
    import('@/components/twentyfirst/LiquidGlassLogoReveal').then(
      (mod) => mod.LiquidGlassLogoReveal,
    ),
  {
    ssr: false,
    loading: () => (
      <div aria-hidden="true" className="h-full w-full bg-[#05070D]" />
    ),
  },
);
