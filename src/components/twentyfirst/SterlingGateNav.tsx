'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { RotateCcw } from 'lucide-react';
import { useLenis } from '@/components/providers/LenisProvider';
import { navigationItems, type NavItem } from '@/data/navigation';
import { profileData } from '@/data/profile';
import { cn } from '@/lib/utils';
import './sterling-gate-nav.css';

gsap.registerPlugin(CustomEase);

export interface SterlingGateNavProps {
  onReplayIntro?: () => void;
  className?: string;
}

function getFocusableElements(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  const candidates = container.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
  );
  return Array.from(candidates).filter(
    (el) => el.getAttribute('aria-hidden') !== 'true' && el.offsetParent !== null,
  );
}

export function SterlingGateNav({ onReplayIntro, className }: SterlingGateNavProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const bodyOverflowRef = useRef<string>('');
  const drawerId = useId();
  const pathname = usePathname();
  const { getLenis, scrollToSection } = useLenis();

  const [menuState, setMenuState] = useState<{ open: boolean; forPath: string }>({
    open: false,
    forPath: pathname,
  });
  const isMenuOpen = menuState.open && menuState.forPath === pathname;
  const setIsMenuOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setMenuState((prev) => {
        const current = prev.open && prev.forPath === pathname;
        const resolved = typeof next === 'function' ? next(current) : next;
        return { open: resolved, forPath: pathname };
      });
    },
    [pathname],
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(
    navigationItems[0]?.sectionId ?? 'hero',
  );

  // Track scroll depth for subtle header glass scrim
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sectionIds = navigationItems.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        }

        if (window.scrollY < 120) {
          setActiveSection('hero');
          return;
        }

        if (visibleRatios.size > 0) {
          let bestId = '';
          let bestRatio = -1;
          for (const id of sectionIds) {
            const ratio = visibleRatios.get(id);
            if (ratio !== undefined && ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }
          if (bestId) {
            setActiveSection(bestId);
          }
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Setup CustomEase & ambient SVG shape hover interactions
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    let mainEaseName = 'power2.out';
    try {
      if (!gsap.parseEase('sgMain')) {
        CustomEase.create('sgMain', '0.65, 0.01, 0.05, 0.99');
      }
      mainEaseName = 'sgMain';
    } catch {
      mainEaseName = 'power2.out';
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const menuItems = root.querySelectorAll<HTMLLIElement>('.sg-menu-list-item[data-shape]');
      const shapesContainer = root.querySelector('.sg-ambient-background-shapes');

      menuItems.forEach((item) => {
        const shapeIndex = item.getAttribute('data-shape');
        const shape = shapesContainer?.querySelector(`.sg-bg-shape-${shapeIndex}`);
        if (!shape) return;

        const shapeElements = shape.querySelectorAll('.sg-shape-element');

        const onEnter = () => {
          shapesContainer?.querySelectorAll('.sg-bg-shape').forEach((el) => {
            el.classList.remove('active');
          });
          shape.classList.add('active');

          if (reducedMotion) {
            gsap.set(shapeElements, { scale: 1, opacity: 1, rotation: 0 });
            return;
          }

          gsap.fromTo(
            shapeElements,
            { scale: 0.55, opacity: 0, rotation: -10 },
            {
              scale: 1,
              opacity: 1,
              rotation: 0,
              duration: 0.58,
              stagger: 0.07,
              ease: 'back.out(1.7)',
              overwrite: 'auto',
            },
          );
        };

        const onLeave = () => {
          if (reducedMotion) {
            shape.classList.remove('active');
            return;
          }

          gsap.to(shapeElements, {
            scale: 0.8,
            opacity: 0,
            duration: 0.28,
            ease: mainEaseName,
            onComplete: () => shape.classList.remove('active'),
            overwrite: 'auto',
          });
        };

        item.addEventListener('mouseenter', onEnter);
        item.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          item.removeEventListener('mouseenter', onEnter);
          item.removeEventListener('mouseleave', onLeave);
        });
      });
    }, containerRef);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  // Kinetic GSAP + CustomEase Open / Close timeline
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const easeName = gsap.parseEase('sgMain') ? 'sgMain' : 'power2.out';

    const ctx = gsap.context(() => {
      const navWrap = root.querySelector<HTMLElement>('.sg-nav-overlay-wrapper');
      const menu = root.querySelector<HTMLElement>('.sg-menu-content');
      const overlay = root.querySelector<HTMLElement>('.sg-overlay');
      const bgPanels = root.querySelectorAll<HTMLElement>('.sg-backdrop-layer');
      const menuLinks = root.querySelectorAll<HTMLElement>('.sg-nav-link');
      const fadeTargets = root.querySelectorAll<HTMLElement>('[data-menu-fade]');
      const menuButton = root.querySelector<HTMLElement>('.sg-nav-close-btn');
      const menuButtonTexts = menuButton?.querySelectorAll<HTMLElement>('.sg-p-large');
      const menuButtonIcon = menuButton?.querySelector<HTMLElement>('.sg-menu-button-icon');

      if (!navWrap || !menu || !overlay) return;

      if (isMenuOpen) {
        navWrap.style.display = 'block';
      }

      if (reducedMotion) {
        if (isMenuOpen) {
          navWrap.setAttribute('data-nav', 'open');
          gsap.set(navWrap, { display: 'block' });
          gsap.set(menu, { xPercent: 0 });
          gsap.set(overlay, { autoAlpha: 1 });
          gsap.set(bgPanels, { xPercent: 0 });
          gsap.set(menuLinks, { yPercent: 0, rotate: 0 });
          gsap.set(fadeTargets, { autoAlpha: 1, yPercent: 0 });
          if (menuButtonTexts) gsap.set(menuButtonTexts, { yPercent: -100 });
          if (menuButtonIcon) gsap.set(menuButtonIcon, { rotate: 315 });
        } else {
          navWrap.setAttribute('data-nav', 'closed');
          gsap.set(overlay, { autoAlpha: 0 });
          gsap.set(menu, { xPercent: 120 });
          if (menuButtonTexts) gsap.set(menuButtonTexts, { yPercent: 0 });
          if (menuButtonIcon) gsap.set(menuButtonIcon, { rotate: 0 });
          gsap.set(navWrap, { display: 'none' });
        }
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: easeName, duration: 0.7 },
      });

      if (isMenuOpen) {
        navWrap.setAttribute('data-nav', 'open');
        tl.set(navWrap, { display: 'block' })
          .set(menu, { xPercent: 0 }, '<')
          .fromTo(menuButtonTexts ?? [], { yPercent: 0 }, { yPercent: -100, stagger: 0.16 })
          .fromTo(menuButtonIcon ?? [], { rotate: 0 }, { rotate: 315 }, '<')
          .fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1 }, '<')
          .fromTo(bgPanels, { xPercent: 101 }, { xPercent: 0, stagger: 0.1, duration: 0.55 }, '<')
          .fromTo(
            menuLinks,
            { yPercent: 130, rotate: 8 },
            { yPercent: 0, rotate: 0, stagger: 0.045 },
            '<+=0.3',
          );

        if (fadeTargets.length) {
          tl.fromTo(
            fadeTargets,
            { autoAlpha: 0, yPercent: 40 },
            { autoAlpha: 1, yPercent: 0, stagger: 0.04, clearProps: 'transform,opacity' },
            '<+=0.18',
          );
        }
      } else {
        navWrap.setAttribute('data-nav', 'closed');
        tl.to(overlay, { autoAlpha: 0, duration: 0.45 })
          .to(menu, { xPercent: 120, duration: 0.55 }, '<')
          .to(menuButtonTexts ?? [], { yPercent: 0, duration: 0.45 }, '<')
          .to(menuButtonIcon ?? [], { rotate: 0, duration: 0.45 }, '<')
          .set(navWrap, { display: 'none' });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isMenuOpen]);

  const unlockScroll = useCallback(() => {
    document.body.style.overflow = bodyOverflowRef.current;
    getLenis()?.start();
  }, [getLenis]);

  // Body + Lenis scroll lock, Escape handling, focus trap, and focus restoration
  useEffect(() => {
    if (!isMenuOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        unlockScroll();
        triggerBtnRef.current?.focus({ preventScroll: true });
      }
      return;
    }

    wasOpenRef.current = true;
    bodyOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    getLenis()?.stop();

    const rafId = window.requestAnimationFrame(() => {
      const firstLink = drawerRef.current?.querySelector<HTMLElement>('.sg-nav-link');
      (firstLink ?? triggerBtnRef.current)?.focus({ preventScroll: true });
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsMenuOpen(false);
        return;
      }

      if (e.key !== 'Tab') return;

      const drawerFocusables = getFocusableElements(drawerRef.current);
      const focusRing: HTMLElement[] = triggerBtnRef.current
        ? [triggerBtnRef.current, ...drawerFocusables]
        : drawerFocusables;

      if (focusRing.length === 0) return;

      const first = focusRing[0];
      const last = focusRing[focusRing.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!active || !focusRing.includes(active)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
        return;
      }

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = bodyOverflowRef.current;
      getLenis()?.start();
    };
  }, [isMenuOpen, getLenis, unlockScroll, setIsMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    e.preventDefault();
    wasOpenRef.current = false;
    unlockScroll();
    setIsMenuOpen(false);
    setActiveSection(item.sectionId);
    window.requestAnimationFrame(() => {
      scrollToSection(item.href);
    });
  };

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (isMenuOpen) {
      wasOpenRef.current = false;
      unlockScroll();
      setIsMenuOpen(false);
    }
    scrollToSection('#hero');
  };

  const activeItem =
    navigationItems.find((item) => item.sectionId === activeSection) ?? navigationItems[0];

  return (
    <div
      ref={containerRef}
      className={cn('sg-nav-scope', className)}
      data-open={isMenuOpen ? 'true' : 'false'}
      data-scrolled={isScrolled ? 'true' : 'false'}
    >
      <div className="sg-site-header-wrapper">
        <header className="sg-header">
          <div className="sg-container">
            <nav aria-label="Site controls" className="sg-nav-row">
              <div className="sg-nav-left">
                <a
                  href="#hero"
                  onClick={handleBrandClick}
                  aria-label="Saransh Sharma — Scroll to top"
                  aria-hidden={isMenuOpen || undefined}
                  tabIndex={isMenuOpen ? -1 : undefined}
                  className="sg-nav-logo-row"
                >
                  <svg
                    viewBox="0 0 64 64"
                    fill="none"
                    aria-hidden="true"
                    className="sg-logo-mark"
                  >
                    <rect width="64" height="64" rx="14" fill="#05070D" />
                    <rect
                      x="2.5"
                      y="2.5"
                      width="59"
                      height="59"
                      rx="11.5"
                      stroke="#1E3CC8"
                      strokeOpacity="0.8"
                      strokeWidth="2"
                    />
                    <path
                      d="M31 19H21.5C18.4624 19 16 21.4624 16 24.5C16 27.5376 18.4624 30 21.5 30H26.5C29.5376 30 32 32.4624 32 35.5C32 38.5376 29.5376 41 26.5 41H16"
                      stroke="#96D7FF"
                      strokeWidth="3.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M48 23H38.5C35.4624 23 33 25.4624 33 28.5C33 31.5376 35.4624 34 38.5 34H43.5C46.5376 34 49 36.4624 49 39.5C49 42.5376 46.5376 45 43.5 45H33"
                      stroke="#F5F7FC"
                      strokeWidth="3.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="48" cy="17" r="2.4" fill="#1E3CC8" />
                  </svg>
                  <span className="sg-logo-text">
                    SARANSH<span className="sg-logo-suffix">.SYS</span>
                  </span>
                </a>

                <div
                  className="sg-active-pill"
                  aria-hidden="true"
                >
                  <span className="sg-active-dot" />
                  <span>
                    {activeItem.number} · {activeItem.label}
                  </span>
                </div>
              </div>

              <div className="sg-nav-row__right">
                {onReplayIntro && (
                  <button
                    type="button"
                    onClick={onReplayIntro}
                    aria-label="Replay intro animation"
                    aria-hidden={isMenuOpen || undefined}
                    tabIndex={isMenuOpen ? -1 : undefined}
                    className="sg-replay-btn"
                    title="Replay intro"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sg-replay-label">Replay Intro</span>
                  </button>
                )}

                <button
                  ref={triggerBtnRef}
                  type="button"
                  className="sg-nav-close-btn"
                  onClick={toggleMenu}
                  aria-expanded={isMenuOpen}
                  aria-controls={drawerId}
                  aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                >
                  <span className="sg-menu-button-text" aria-hidden="true">
                    <span className="sg-p-large">Menu</span>
                    <span className="sg-p-large">Close</span>
                  </span>
                  <span className="sg-icon-wrap" aria-hidden="true">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="sg-menu-button-icon"
                    >
                      <path
                        d="M7.33333 16L7.33333 -3.2055e-07L8.66667 -3.78832e-07L8.66667 16L7.33333 16Z"
                        fill="currentColor"
                      />
                      <path
                        d="M16 8.66667L-2.62269e-07 8.66667L-3.78832e-07 7.33333L16 7.33333L16 8.66667Z"
                        fill="currentColor"
                      />
                      <path
                        d="M6 7.33333L7.33333 7.33333L7.33333 6C7.33333 6.73637 6.73638 7.33333 6 7.33333Z"
                        fill="currentColor"
                      />
                      <path
                        d="M10 7.33333L8.66667 7.33333L8.66667 6C8.66667 6.73638 9.26362 7.33333 10 7.33333Z"
                        fill="currentColor"
                      />
                      <path
                        d="M6 8.66667L7.33333 8.66667L7.33333 10C7.33333 9.26362 6.73638 8.66667 6 8.66667Z"
                        fill="currentColor"
                      />
                      <path
                        d="M10 8.66667L8.66667 8.66667L8.66667 10C8.66667 9.26362 9.26362 8.66667 10 8.66667Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                </button>
              </div>
            </nav>
          </div>
        </header>
      </div>

      <div
        ref={drawerRef}
        id={drawerId}
        role="dialog"
        aria-modal="true"
        aria-label="Portfolio navigation"
        aria-hidden={!isMenuOpen}
        data-nav="closed"
        className="sg-nav-overlay-wrapper"
      >
        <div className="sg-overlay" onClick={closeMenu} />
        <nav aria-label="Main sections" className="sg-menu-content">
          <div className="sg-menu-bg" aria-hidden="true">
            <div className="sg-backdrop-layer first" />
            <div className="sg-backdrop-layer second" />
            <div className="sg-backdrop-layer third" />
            <div className="sg-ambient-background-shapes">
              <svg className="sg-bg-shape sg-bg-shape-1" viewBox="0 0 400 400" fill="none">
                <circle
                  className="sg-shape-element"
                  cx="80"
                  cy="120"
                  r="42"
                  fill="rgba(30, 60, 200, 0.22)"
                />
                <circle
                  className="sg-shape-element"
                  cx="300"
                  cy="80"
                  r="64"
                  fill="rgba(150, 215, 255, 0.14)"
                />
                <circle
                  className="sg-shape-element"
                  cx="210"
                  cy="300"
                  r="82"
                  fill="rgba(30, 60, 200, 0.14)"
                />
                <circle
                  className="sg-shape-element"
                  cx="345"
                  cy="275"
                  r="30"
                  fill="rgba(150, 215, 255, 0.18)"
                />
              </svg>
              <svg className="sg-bg-shape sg-bg-shape-2" viewBox="0 0 400 400" fill="none">
                <path
                  className="sg-shape-element"
                  d="M0 200 Q100 100, 200 200 T 400 200"
                  stroke="rgba(30, 60, 200, 0.25)"
                  strokeWidth="56"
                  fill="none"
                />
                <path
                  className="sg-shape-element"
                  d="M0 280 Q100 180, 200 280 T 400 280"
                  stroke="rgba(150, 215, 255, 0.16)"
                  strokeWidth="36"
                  fill="none"
                />
              </svg>
              <svg className="sg-bg-shape sg-bg-shape-3" viewBox="0 0 400 400" fill="none">
                <circle className="sg-shape-element" cx="50" cy="50" r="8" fill="rgba(150, 215, 255, 0.34)" />
                <circle className="sg-shape-element" cx="150" cy="50" r="8" fill="rgba(30, 60, 200, 0.36)" />
                <circle className="sg-shape-element" cx="250" cy="50" r="8" fill="rgba(150, 215, 255, 0.26)" />
                <circle className="sg-shape-element" cx="350" cy="50" r="8" fill="rgba(30, 60, 200, 0.36)" />
                <circle className="sg-shape-element" cx="100" cy="150" r="12" fill="rgba(150, 215, 255, 0.24)" />
                <circle className="sg-shape-element" cx="200" cy="150" r="12" fill="rgba(30, 60, 200, 0.3)" />
                <circle className="sg-shape-element" cx="300" cy="150" r="12" fill="rgba(150, 215, 255, 0.24)" />
                <circle className="sg-shape-element" cx="50" cy="250" r="10" fill="rgba(30, 60, 200, 0.34)" />
                <circle className="sg-shape-element" cx="150" cy="250" r="10" fill="rgba(150, 215, 255, 0.3)" />
                <circle className="sg-shape-element" cx="250" cy="250" r="10" fill="rgba(30, 60, 200, 0.34)" />
                <circle className="sg-shape-element" cx="350" cy="250" r="10" fill="rgba(150, 215, 255, 0.26)" />
                <circle className="sg-shape-element" cx="100" cy="350" r="6" fill="rgba(150, 215, 255, 0.3)" />
                <circle className="sg-shape-element" cx="200" cy="350" r="6" fill="rgba(30, 60, 200, 0.36)" />
                <circle className="sg-shape-element" cx="300" cy="350" r="6" fill="rgba(150, 215, 255, 0.3)" />
              </svg>
              <svg className="sg-bg-shape sg-bg-shape-4" viewBox="0 0 400 400" fill="none">
                <path
                  className="sg-shape-element"
                  d="M100 100 Q150 50, 200 100 Q250 150, 200 200 Q150 250, 100 200 Q50 150, 100 100"
                  fill="rgba(30, 60, 200, 0.2)"
                />
                <path
                  className="sg-shape-element"
                  d="M250 200 Q300 150, 350 200 Q400 250, 350 300 Q300 350, 250 300 Q200 250, 250 200"
                  fill="rgba(150, 215, 255, 0.14)"
                />
              </svg>
              <svg className="sg-bg-shape sg-bg-shape-5" viewBox="0 0 400 400" fill="none">
                <line
                  className="sg-shape-element"
                  x1="0"
                  y1="100"
                  x2="300"
                  y2="400"
                  stroke="rgba(30, 60, 200, 0.22)"
                  strokeWidth="28"
                />
                <line
                  className="sg-shape-element"
                  x1="100"
                  y1="0"
                  x2="400"
                  y2="300"
                  stroke="rgba(150, 215, 255, 0.16)"
                  strokeWidth="22"
                />
                <line
                  className="sg-shape-element"
                  x1="200"
                  y1="0"
                  x2="400"
                  y2="200"
                  stroke="rgba(30, 60, 200, 0.16)"
                  strokeWidth="16"
                />
              </svg>
            </div>
          </div>

          <div className="sg-menu-content-wrapper">
            <ul className="sg-menu-list">
              {navigationItems.map((item, idx) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <li
                    key={item.sectionId}
                    className="sg-menu-list-item"
                    data-shape={String((idx % 5) + 1)}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item)}
                      data-active={isActive ? 'true' : 'false'}
                      aria-current={isActive ? 'location' : undefined}
                      className="sg-nav-link"
                    >
                      <span className="sg-eyebrow">{item.number}</span>
                      <span className="sg-nav-link-text-wrap">
                        <span className="sg-nav-link-text">{item.label}</span>
                      </span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="sg-active-indicator"
                        />
                      )}
                      <span aria-hidden="true" className="sg-nav-link-hover-bg" />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="sg-menu-details" data-menu-fade="">
              <p className="sg-menu-meta">
                {profileData.location} · {profileData.education.graduationYear}
              </p>
              <div className="sg-socials-row">
                <a
                  href={`mailto:${profileData.email}`}
                  onClick={closeMenu}
                  className="sg-text-link"
                >
                  Email
                </a>
                <a
                  href={profileData.profiles.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="sg-text-link"
                >
                  GitHub
                </a>
                <a
                  href={profileData.profiles.linkedin.url}
                  target="_blank"
                  rel="noreferrer"
                  className="sg-text-link"
                >
                  LinkedIn
                </a>
                <a
                  href={profileData.resumePath}
                  download="Saransh_Sharma_CV.pdf"
                  className="sg-text-link"
                >
                  Resume PDF
                </a>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
