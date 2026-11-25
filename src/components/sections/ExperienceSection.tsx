'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experiences } from '@/data/experience';

export function ExperienceSection() {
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
      gsap.fromTo(
        '[data-timeline-progress]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-timeline-list]',
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.4,
          },
        },
      );

      gsap.from('[data-experience-card]', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-timeline-list]',
          start: 'top 76%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden bg-[#05070D] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/14 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] tracking-[0.2em] text-[#96D7FF] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#96D7FF]" />
            04 / Experience
          </div>

          <h2
            id="experience-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#F5F7FC] sm:text-5xl"
          >
            Leadership, Shipping &amp; Execution.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9BA7BB]">
            From full-stack product engineering and workflow orchestration to leading university
            technical operations and live auditorium systems.
          </p>
        </div>

        <div data-timeline-list="" className="relative mt-14 pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-white/10 sm:left-4"
          />
          <div
            data-timeline-progress=""
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px origin-top bg-gradient-to-b from-[#96D7FF] via-[#1E3CC8] to-[#96D7FF]/40 sm:left-4"
          />

          <ol className="space-y-8 sm:space-y-10">
            {experiences.map((entry) => (
              <li
                key={entry.id}
                data-experience-card=""
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[1.65rem] flex h-4 w-4 items-center justify-center rounded-full border border-[#96D7FF]/70 bg-[#05070D] shadow-[0_0_16px_rgba(150,215,255,0.35)] sm:-left-[2.5rem]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#96D7FF]" />
                </span>

                <article className="rounded-2xl border border-white/12 bg-[#0A1020]/75 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-300 hover:border-[#96D7FF]/35 sm:p-8">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#96D7FF]">
                          {entry.index}
                        </span>
                        <span className="h-px w-6 bg-white/16" aria-hidden="true" />
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9BA7BB]">
                          <Briefcase className="h-3.5 w-3.5 text-[#96D7FF]/80" />
                          {entry.organization}
                        </span>
                      </div>

                      {entry.location && (
                        <p className="mt-2.5 flex items-center gap-1.5 text-xs text-[#9BA7BB]">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#96D7FF]/70" />
                          {entry.location}
                        </p>
                      )}

                      {entry.period ? (
                        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#96D7FF]/25 bg-[#1E3CC8]/15 px-3 py-1 font-mono text-xs text-[#96D7FF]">
                          <Calendar className="h-3 w-3 shrink-0" />
                          <span>{entry.period}</span>
                        </div>
                      ) : null}
                    </div>

                    <div className="lg:col-span-8">
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#F5F7FC] sm:text-2xl">
                        {entry.role}
                      </h3>

                      <ul className="mt-4 space-y-2.5">
                        {entry.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[#9BA7BB] sm:text-[15px]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#96D7FF]/75"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {entry.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#F5F7FC]/85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
