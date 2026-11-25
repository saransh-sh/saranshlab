'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { profileData } from '@/data/profile';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('[data-about-reveal]', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: root,
          start: 'top 78%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const specRows = [
    { label: 'Institution', value: profileData.education.institution },
    { label: 'Program', value: profileData.education.shortDegree },
    { label: 'Standing', value: profileData.education.status },
    { label: 'Graduation', value: profileData.education.graduationYear + ' (Expected)' },
    { label: 'CGPA', value: profileData.education.cgpa },
    { label: 'Base', value: profileData.location },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#05070D] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/14 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div
              data-about-reveal=""
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] tracking-[0.2em] text-[#96D7FF] uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#96D7FF]" />
              02 / About
            </div>

            <h2
              id="about-heading"
              data-about-reveal=""
              className="font-display text-3xl font-bold tracking-tight text-[#F5F7FC] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
            >
              Beyond Writing Code.
            </h2>

            <p
              data-about-reveal=""
              className="mt-6 text-lg leading-relaxed font-normal text-[#F5F7FC]/92 sm:text-xl"
            >
              {profileData.supportingBio}
            </p>

            <p
              data-about-reveal=""
              className="mt-5 text-base leading-relaxed text-[#9BA7BB]"
            >
              {profileData.profileSummary}
            </p>

            <div data-about-reveal="" className="mt-9">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#9BA7BB] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#96D7FF]" />
                Engineering Focus &amp; Career Interests
              </div>
              <ul className="flex flex-wrap gap-2">
                {profileData.careerInterests.map((interest) => (
                  <li
                    key={interest}
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#F5F7FC]/90 transition-colors duration-200 hover:border-[#96D7FF]/40 hover:text-[#96D7FF]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#1E3CC8]" />
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              data-about-reveal=""
              className="rounded-2xl border border-white/12 bg-[#0A1020]/80 p-1.5 shadow-[0_24px_60px_-24px_rgba(5,7,13,0.9)]"
            >
              <div className="rounded-[calc(1rem-0.25rem)] border border-white/10 bg-[#05070D]/90 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-7">
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <div className="font-mono text-[11px] tracking-[0.2em] text-[#96D7FF] uppercase">
                      Academic Ledger
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F5F7FC]">
                      {profileData.education.institution}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#9BA7BB]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#96D7FF]/80" />
                      {profileData.education.location}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#96D7FF]/25 bg-[#1E3CC8]/20 text-[#96D7FF]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                </div>

                <dl className="mt-5 divide-y divide-white/[0.07]">
                  {specRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-4"
                    >
                      <dt className="font-mono text-[11px] tracking-[0.14em] text-[#9BA7BB] uppercase">
                        {row.label}
                      </dt>
                      <dd className="text-sm font-medium text-[#F5F7FC] sm:text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 rounded-xl border border-[#1E3CC8]/35 bg-[#1E3CC8]/12 px-4 py-3">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-[#96D7FF] uppercase">
                    Degree Track
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#F5F7FC]/85">
                    {profileData.education.degree} ·{' '}
                    {profileData.education.expectedGraduation}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
