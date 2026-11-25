'use client';

import { useCallback, useEffect, useState } from 'react';
import { useLenis } from '@/components/providers/LenisProvider';
import { SterlingGateNav } from '@/components/twentyfirst/SterlingGateNav';
import { DynamicGlassFold } from '@/components/webgl/ClientWebGL';
import { IntroSequence } from '@/components/sections/IntroSequence';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ArsenalSection } from '@/components/sections/ArsenalSection';
import { AchievementsSection } from '@/components/sections/AchievementsSection';
import { ContactFooterSection } from '@/components/sections/ContactFooterSection';

export function PortfolioExperience() {
  const { scrollToSection } = useLenis();
  const [introActive, setIntroActive] = useState(true);
  const [replayTrigger, setReplayTrigger] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    const heroEl = document.getElementById('hero');
    if (!heroEl || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setHeroInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  const handleReplayIntro = useCallback(() => {
    scrollToSection('#hero');
    setReplayTrigger((prev) => prev + 1);
  }, [scrollToSection]);

  const handleHeroSelectProject = useCallback((id: string) => {
    setSelectedProjectId(id);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#05070D] text-[#F5F7FC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-full focus:border focus:border-[#96D7FF] focus:bg-[#05070D] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#F5F7FC]"
      >
        Skip to main content
      </a>

      <IntroSequence
        replayTrigger={replayTrigger}
        onIntroStateChange={setIntroActive}
      />

      <SterlingGateNav onReplayIntro={handleReplayIntro} />

      <main id="main-content" className="relative">
        <HeroSection
          backdrop={
            <DynamicGlassFold
              color1="#1E3CC8"
              color2="#06081E"
              color3="#96D7FF"
              speed={0.5}
              scale={1}
              noise={0.12}
              paused={introActive}
            />
          }
          entranceReady={!introActive}
          onSelectProject={handleHeroSelectProject}
        />

        <AboutSection />

        <ProjectsSection
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />

        <ExperienceSection />

        <ArsenalSection />

        <AchievementsSection />

        <ContactFooterSection
          backdrop={
            <DynamicGlassFold
              color1="#1E3CC8"
              color2="#06081E"
              color3="#96D7FF"
              speed={0.35}
              scale={1}
              noise={0.12}
              paused={introActive || heroInView}
              className="opacity-35"
            />
          }
          onReplayIntro={handleReplayIntro}
        />
      </main>
    </div>
  );
}

export default PortfolioExperience;
