'use client';

import { Trophy } from 'lucide-react';
import { Awards, type AwardVariant } from '@/components/twentyfirst/Award';
import { achievements, type AchievementItem } from '@/data/achievements';
import { profileData } from '@/data/profile';

interface AchievementCardSpec {
  variant: AwardVariant;
  level: 'bronze' | 'silver' | 'gold' | 'platinum';
  title: string;
  subtitle?: string;
  recipient?: string;
  description?: string;
  date?: string;
}

const achievementCardSpecs: Record<string, AchievementCardSpec> = {
  codecanvas: {
    variant: 'award',
    level: 'gold',
    title: '1ST PLACE',
    subtitle: 'CodeCanvas National Hackathon',
    recipient: 'Project: Kaizen AI',
  },
  sih: {
    variant: 'stamp',
    level: 'platinum',
    title: 'SMART INDIA',
    subtitle: 'CLEARED ROUND 1',
    recipient: 'SIH',
  },
  yukti: {
    variant: 'certificate',
    level: 'platinum',
    title: 'Innovation',
    recipient: profileData.displayName,
    subtitle: 'Yukti Innovation Challenge · Cleared Round 2 (MFC with IoT Integration)',
  },
  'msme-5': {
    variant: 'badge',
    level: 'silver',
    title: 'MSME 5.0',
    subtitle: 'Idea Hackathon · Cleared Round 2',
    recipient: 'MFC with IoT Integration',
  },
  cmr: {
    variant: 'id-card',
    level: 'platinum',
    title: 'CMR',
    subtitle: 'University Hackathon',
    recipient: 'AICTE · ProAI',
    description: 'Offline Round',
    date: 'SELECTED',
  },
  hackindore: {
    variant: 'stamp',
    level: 'bronze',
    title: 'HACKINDORE',
    subtitle: 'PROTOTYPE SPRINT',
    recipient: 'Participant',
  },
};

function getSpec(item: AchievementItem): AchievementCardSpec {
  return (
    achievementCardSpecs[item.id] ?? {
      variant: 'badge',
      level: 'silver',
      title: item.result,
      subtitle: item.title,
      recipient: item.project ?? profileData.displayName,
    }
  );
}

export function AchievementsSection() {
  const featuredAchievement =
    achievements.find((item) => item.featured) ?? achievements[0];
  const secondaryAchievements = achievements.filter(
    (item) => item.id !== featuredAchievement?.id,
  );

  const featuredSpec = featuredAchievement
    ? getSpec(featuredAchievement)
    : null;

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative overflow-hidden bg-[#05070D] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/14 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 font-mono text-xs tracking-[0.22em] text-[#96D7FF] uppercase">
            06 — Achievements
          </p>

          <h2
            id="achievements-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#F5F7FC] sm:text-5xl"
          >
            Awards &amp; Recognition.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9BA7BB]">
            Hackathons and innovation competitions across software, AI, and IoT prototypes.
          </p>
        </div>

        {featuredAchievement && featuredSpec && (
          <div className="mt-12 grid grid-cols-1 items-center gap-8 rounded-2xl border border-amber-300/25 bg-[#0A1020]/75 p-6 shadow-[0_24px_80px_-28px_rgba(5,7,13,0.9)] sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Awards
                variant={featuredSpec.variant}
                level={featuredSpec.level}
                title={featuredSpec.title}
                subtitle={featuredSpec.subtitle}
                recipient={featuredSpec.recipient}
                className="w-full"
              />
            </div>

            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-amber-200 uppercase">
                <Trophy className="h-3.5 w-3.5" />
                Featured Award
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F5F7FC] sm:text-4xl">
                {featuredAchievement.title}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="rounded-lg border border-amber-300/35 bg-amber-300/12 px-3 py-1 font-mono text-xs font-semibold text-amber-200">
                  {featuredAchievement.result}
                </span>
                {featuredAchievement.project && (
                  <span className="rounded-lg border border-white/14 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#96D7FF]">
                    Built: {featuredAchievement.project}
                  </span>
                )}
              </div>

              {featuredAchievement.context && (
                <p className="mt-5 text-base leading-relaxed text-[#9BA7BB]">
                  {featuredAchievement.context}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {secondaryAchievements.map((item) => {
            const spec = getSpec(item);
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0A1020]/70 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-300 hover:border-[#96D7FF]/35"
              >
                <div className="flex min-h-[13.5rem] items-center justify-center">
                  <Awards
                    variant={spec.variant}
                    level={spec.level}
                    title={spec.title}
                    subtitle={spec.subtitle}
                    recipient={spec.recipient}
                    description={spec.description}
                    date={spec.date}
                    className="w-full"
                  />
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#96D7FF] uppercase">
                      {item.result}
                    </span>
                    {item.project && (
                      <span className="rounded-md border border-white/12 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#9BA7BB]">
                        {item.project}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-[#F5F7FC]">
                    {item.title}
                  </h3>

                  {item.context && (
                    <p className="mt-2 text-sm leading-relaxed text-[#9BA7BB]">
                      {item.context}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AchievementsSection;
