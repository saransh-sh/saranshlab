'use client';

import { useState } from 'react';
import { Cpu, Terminal } from 'lucide-react';
import { arsenalCategories, developerTools } from '@/data/arsenal';
import { cn } from '@/lib/utils';

type FilterId = 'all' | (typeof arsenalCategories)[number]['id'];

export function ArsenalSection() {
  const [activeCategory, setActiveCategory] = useState<FilterId>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? arsenalCategories
      : arsenalCategories.filter((category) => category.id === activeCategory);

  const getDesktopGridSpan = (index: number, isAll: boolean) => {
    if (!isAll) return 'lg:col-span-12';
    return index < 3 ? 'lg:col-span-4' : 'lg:col-span-6';
  };

  return (
    <section
      id="arsenal"
      aria-labelledby="arsenal-heading"
      className="relative overflow-hidden bg-[#05070D] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/14 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] tracking-[0.2em] text-[#96D7FF] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#96D7FF]" />
              05 / Technical Arsenal
            </div>

            <h2
              id="arsenal-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#F5F7FC] sm:text-5xl"
            >
              Systems, Protocols &amp; Stack.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9BA7BB]">
              Core languages, frameworks, data layers, distributed pipelines, AI workflows, and
              embedded hardware applied across shipped builds.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/12 bg-[#0A1020]/80 px-3.5 py-1.5 font-mono text-xs text-[#9BA7BB]">
            <Cpu className="h-3.5 w-3.5 text-[#96D7FF]" />
            <span>{arsenalCategories.length} Core Domains</span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter technical arsenal by domain"
          className="mt-10 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={cn(
              'cursor-pointer rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-all duration-200 active:scale-[0.98]',
              activeCategory === 'all'
                ? 'border-[#96D7FF]/70 bg-[#1E3CC8]/30 text-[#F5F7FC] shadow-[0_0_24px_-8px_rgba(150,215,255,0.55)]'
                : 'border-white/12 bg-white/[0.03] text-[#9BA7BB] hover:border-white/25 hover:text-[#F5F7FC]',
            )}
          >
            All ({arsenalCategories.length})
          </button>

          {arsenalCategories.map((category) => {
            const selected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  'cursor-pointer rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-all duration-200 active:scale-[0.98]',
                  selected
                    ? 'border-[#96D7FF]/70 bg-[#1E3CC8]/30 text-[#F5F7FC] shadow-[0_0_24px_-8px_rgba(150,215,255,0.55)]'
                    : 'border-white/12 bg-white/[0.03] text-[#9BA7BB] hover:border-white/25 hover:text-[#F5F7FC]',
                )}
              >
                <span className="mr-1.5 text-[#96D7FF]/80">{category.index}</span>
                {category.title}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12"
        >
          {visibleCategories.map((category, index) => (
            <article
              key={category.id}
              className={cn(
                'group rounded-2xl border border-white/12 bg-[#0A1020]/75 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-300 hover:border-[#96D7FF]/35',
                getDesktopGridSpan(index, activeCategory === 'all'),
              )}
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#96D7FF]">
                    {category.index}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#F5F7FC]">
                    {category.title}
                  </h3>
                </div>
                <span className="rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#9BA7BB]">
                  {category.items.length}
                </span>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-white/10 bg-[#05070D]/80 px-3 py-1.5 text-xs font-medium text-[#F5F7FC]/90 transition-colors duration-200 group-hover:border-white/16 hover:border-[#96D7FF]/45 hover:text-[#96D7FF]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-white/12 bg-[#0A1020]/60 px-6 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.07)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <Terminal className="h-4 w-4 shrink-0 text-[#96D7FF]" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#9BA7BB] uppercase">
                AI-Native Developer Tooling
              </span>
            </div>

            <ul className="flex flex-wrap gap-2">
              {developerTools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full border border-[#96D7FF]/25 bg-[#1E3CC8]/15 px-3.5 py-1 font-mono text-xs text-[#F5F7FC]/90"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ArsenalSection;
