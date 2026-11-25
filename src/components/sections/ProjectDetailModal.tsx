'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle2, FolderGit2, Layers, X } from 'lucide-react';
import { projectFolders, type ProjectItem } from '@/data/projects';
import { useLenis } from '@/components/providers/LenisProvider';

export interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

const emptySubscribe = () => () => {};

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const { getLenis } = useLenis();
  const isClient = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const backdropRef = React.useRef<HTMLDivElement>(null);
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);
  const previousFocusRef = React.useRef<HTMLElement | null>(null);

  const titleId = React.useId();
  const descriptionId = React.useId();

  const folder = React.useMemo(
    () => (project ? projectFolders.find((item) => item.id === project.folderId) : undefined),
    [project],
  );

  // Lock Lenis + body scroll, trap focus, and handle Escape while modal is open
  React.useEffect(() => {
    if (!project) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const lenis = getLenis();
    lenis?.stop();

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const focusRaf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => !el.hasAttribute('disabled') && el.tabIndex !== -1);

      if (focusable.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !dialogRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !dialogRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);

    return () => {
      window.cancelAnimationFrame(focusRaf);
      document.removeEventListener('keydown', handleKeyDown, true);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      lenis?.start();

      const returnFocusTo = previousFocusRef.current;
      previousFocusRef.current = null;
      if (returnFocusTo && returnFocusTo.isConnected) {
        window.requestAnimationFrame(() => {
          returnFocusTo.focus();
        });
      }
    };
  }, [project, onClose, getLenis]);

  if (!isClient || !project) {
    return null;
  }

  return createPortal(
    <div
      ref={backdropRef}
      data-lenis-prevent
      role="presentation"
      onClick={(event) => {
        if (event.target === backdropRef.current) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[80] flex items-end justify-center bg-[#05070D]/80 p-3 backdrop-blur-md sm:items-center sm:p-6"
    >
      <div
        ref={dialogRef}
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl border border-white/16 bg-[#0A1020]/92 text-[#F5F7FC] shadow-[0_36px_110px_-24px_rgba(5,7,13,0.96),inset_0_1px_0_rgba(150,215,255,0.22)] backdrop-blur-2xl outline-none"
      >
        {/* Subtle top icy-cyan atmospheric sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(85%_100%_at_50%_0%,rgba(30,60,200,0.28)_0%,rgba(150,215,255,0.08)_45%,transparent_100%)]"
        />

        <div className="relative p-5 sm:p-8">
          {/* Header Meta & Close */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {folder ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#96D7FF]/28 bg-[#1E3CC8]/18 px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-[#96D7FF] uppercase">
                  <Layers className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>
                    {folder.index} · {folder.title}
                  </span>
                </span>
              ) : null}

              {project.badge ? (
                <span className="inline-flex items-center rounded-full border border-white/16 bg-white/8 px-3 py-1 font-mono text-[11px] tracking-[0.08em] text-[#F5F7FC]">
                  {project.badge}
                </span>
              ) : null}
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/16 bg-white/8 text-[#F5F7FC] transition-colors hover:border-[#96D7FF]/45 hover:bg-[#96D7FF]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96D7FF]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Title & Subtitle */}
          <div className="mt-5">
            <h2
              id={titleId}
              className="font-display text-2xl font-semibold tracking-tight text-[#F5F7FC] sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#96D7FF] sm:text-base">
              {project.subtitle}
            </p>
          </div>

          {/* Optional Verified Preview Image */}
          {project.image ? (
            <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/14 bg-[#05070D]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              <Image
                src={project.image}
                alt={`${project.title} — ${project.subtitle} interface preview`}
                fill
                sizes="(max-width: 768px) 92vw, 720px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070D]/55 via-transparent to-transparent"
              />
            </div>
          ) : null}

          {/* Summary */}
          <p
            id={descriptionId}
            className="mt-6 text-sm leading-relaxed text-[#D7DFEE] sm:text-base"
          >
            {project.summary}
          </p>

          {/* Engineering Highlights */}
          <div className="mt-6 rounded-2xl border border-white/12 bg-[#05070D]/55 p-4 sm:p-5">
            <h3 className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#9BA7BB] uppercase">
              Engineering Highlights
            </h3>
            <ul className="mt-3.5 space-y-2.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E3EAF7]"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-[#96D7FF]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="mt-6">
            <h3 className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#9BA7BB] uppercase">
              Stack & Architecture
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-full border border-white/14 bg-white/6 px-3 py-1 font-mono text-xs text-[#F5F7FC]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Verified External Links (rendered strictly when defined) */}
          {(project.repoUrl || project.liveUrl) ? (
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/12 pt-6">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#96D7FF] px-5 py-2.5 text-sm font-semibold text-[#05070D] transition-all hover:bg-[#B8E5FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96D7FF]"
                >
                  <span>Live Deployment</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/18 bg-white/8 px-5 py-2.5 text-sm font-medium text-[#F5F7FC] transition-colors hover:border-[#96D7FF]/45 hover:bg-[#1E3CC8]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96D7FF]"
                >
                  <FolderGit2 className="h-4 w-4 text-[#96D7FF]" aria-hidden="true" />
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#9BA7BB]" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default ProjectDetailModal;
