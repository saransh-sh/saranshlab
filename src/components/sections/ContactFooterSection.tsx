'use client';

import type React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileDown,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { useLenis } from '@/components/providers/LenisProvider';
import { profileData } from '@/data/profile';
import { cn } from '@/lib/utils';

export interface ContactFooterSectionProps {
  backdrop?: React.ReactNode;
  onReplayIntro?: () => void;
  className?: string;
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

interface MagneticSurfaceProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

function MagneticSurface({
  children,
  className,
  strength = 0.24,
}: MagneticSurfaceProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-10, Math.min(10, relX * strength)),
      y: Math.max(-8, Math.min(8, relY * strength)),
    });
  };

  const resetOffset = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const hasOffset = offset.x !== 0 || offset.y !== 0;

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetOffset}
      onPointerCancel={resetOffset}
      className={cn(
        'inline-flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none',
        className,
      )}
      style={
        hasOffset
          ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
          : undefined
      }
    >
      {children}
    </div>
  );
}

export function ContactFooterSection({
  backdrop,
  onReplayIntro,
  className,
}: ContactFooterSectionProps) {
  const { scrollToSection } = useLenis();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profileData.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = profileData.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }, []);

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[#05070D] text-[#F5F7FC]',
        className,
      )}
    >
      {backdrop ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          {backdrop}
        </div>
      ) : null}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(5,7,13,0.45)_0%,rgba(5,7,13,0.88)_70%,#05070D_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-[#05070D] to-transparent"
      />

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative z-20 mx-auto max-w-6xl px-4 pt-24 pb-16 sm:px-6 sm:pt-32 sm:pb-20 lg:px-8"
      >
        <div className="rounded-3xl border border-white/14 bg-[#05070D]/72 p-7 shadow-[0_32px_90px_-30px_rgba(5,7,13,0.95),inset_0_1px_0_rgba(255,255,255,0.12)] sm:p-12 lg:p-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.05] px-3.5 py-1 font-mono text-[11px] tracking-[0.2em] text-[#96D7FF] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#96D7FF]" />
            07 / Contact
          </div>

          <h2
            id="contact-heading"
            className="mt-6 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#F5F7FC] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
          >
            Have an Interesting Problem to Solve?
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9BA7BB] sm:text-lg">
            I&apos;m always interested in building meaningful products, exploring new technologies,
            and collaborating on interesting engineering challenges.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <MagneticSurface>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${profileData.email}`}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#96D7FF]/45 bg-[#1E3CC8]/30 px-5 py-3 text-sm font-medium text-[#F5F7FC] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#96D7FF] hover:bg-[#1E3CC8]/45 active:scale-[0.98]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#96D7FF]/15 text-[#96D7FF] transition-transform duration-300 group-hover:scale-105">
                  {copied ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </span>
                <span className="font-mono text-xs sm:text-sm">
                  {copied ? 'Copied' : profileData.email}
                </span>
              </button>
            </MagneticSurface>

            <MagneticSurface>
              <a
                href={`mailto:${profileData.email}`}
                className="group inline-flex items-center gap-3 rounded-full border border-white/16 bg-white/[0.06] px-5 py-3 text-sm font-medium text-[#F5F7FC] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#96D7FF]/55 hover:bg-white/[0.11] active:scale-[0.98]"
              >
                <Mail className="h-4 w-4 text-[#96D7FF]" />
                <span>Send Email</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.08] text-[#96D7FF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </MagneticSurface>

            <MagneticSurface>
              <a
                href={profileData.profiles.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border border-white/16 bg-white/[0.06] px-5 py-3 text-sm font-medium text-[#F5F7FC] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#96D7FF]/55 hover:bg-white/[0.11] active:scale-[0.98]"
              >
                <GitHubIcon className="h-4 w-4 text-[#96D7FF]" />
                <span>GitHub</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.08] text-[#96D7FF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </MagneticSurface>

            <MagneticSurface>
              <a
                href={profileData.profiles.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border border-white/16 bg-white/[0.06] px-5 py-3 text-sm font-medium text-[#F5F7FC] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#96D7FF]/55 hover:bg-white/[0.11] active:scale-[0.98]"
              >
                <LinkedInIcon className="h-4 w-4 text-[#96D7FF]" />
                <span>LinkedIn</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.08] text-[#96D7FF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </MagneticSurface>

            <MagneticSurface>
              <a
                href={profileData.resumePath}
                download="Saransh_Sharma_CV.pdf"
                className="group inline-flex items-center gap-3 rounded-full border border-white/16 bg-[#F5F7FC] px-5 py-3 text-sm font-semibold text-[#05070D] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#96D7FF] active:scale-[0.98]"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </MagneticSurface>
          </div>

          <span className="sr-only" aria-live="polite">
            {copied ? `Copied ${profileData.email} to clipboard` : ''}
          </span>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6 font-mono text-xs text-[#9BA7BB]">
            <span className="tracking-[0.14em] uppercase text-[#9BA7BB]/80">
              Coding Profiles
            </span>
            <a
              href={profileData.profiles.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-[#F5F7FC]/85 transition-colors hover:border-[#96D7FF]/45 hover:text-[#96D7FF]"
            >
              <Code2 className="h-3.5 w-3.5 text-[#96D7FF]" />
              <span>LeetCode ({profileData.profiles.leetcode.handle})</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={profileData.profiles.geeksforgeeks.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-[#F5F7FC]/85 transition-colors hover:border-[#96D7FF]/45 hover:text-[#96D7FF]"
            >
              <Code2 className="h-3.5 w-3.5 text-[#96D7FF]" />
              <span>GeeksforGeeks ({profileData.profiles.geeksforgeeks.handle})</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>

      <footer className="relative z-20 border-t border-white/10 bg-[#05070D]/80">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#9BA7BB]">
            <span className="font-semibold tracking-[0.16em] text-[#F5F7FC]">
              {profileData.brandMark}
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={profileData.profiles.portfolio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#96D7FF]"
            >
              saranshlab.com
            </a>
            <span aria-hidden="true">·</span>
            <span>{profileData.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-[#9BA7BB] transition-colors hover:border-[#96D7FF]/45 hover:text-[#F5F7FC] active:scale-[0.98]"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#96D7FF]" />
                <span>Replay Intro</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => scrollToSection('#hero')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/14 bg-white/[0.05] px-4 py-1.5 font-mono text-xs text-[#F5F7FC] transition-colors hover:border-[#96D7FF]/55 hover:text-[#96D7FF] active:scale-[0.98]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#96D7FF]" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default ContactFooterSection;
