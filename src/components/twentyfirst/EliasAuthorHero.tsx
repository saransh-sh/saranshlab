'use client';

import * as React from 'react';
import {
  AnimatePresence,
  LazyMotion,
  animate,
  domAnimation,
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionStyle,
} from 'motion/react';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { useLenis } from '@/components/providers/LenisProvider';
import { profileData } from '@/data/profile';
import { projects as allProjects, type ProjectItem } from '@/data/projects';
import { cn } from '@/lib/utils';
import './elias-author-hero.css';

export interface EliasAuthorHeroProps {
  entranceReady?: boolean;
  onSelectProject?: (projectId: string) => void;
  reducedMotion?: boolean;
  className?: string;
}

type CoverTheme = 'grid' | 'radar' | 'prism' | 'pulse';

interface FeaturedProjectSlide {
  project: ProjectItem;
  label: string;
  coverLines: string[];
  topics: string[];
  theme: CoverTheme;
  colors: {
    cover: string;
    type: string;
    spine: string;
  };
  chapter: string;
}

const FEATURED_SLIDE_META: Record<
  string,
  Omit<FeaturedProjectSlide, 'project'>
> = {
  autoexpert: {
    label: '01 · AI Systems',
    coverLines: ['Auto', 'Expert', 'Engine'],
    topics: ['Python', 'FastAPI', '55 Rules'],
    theme: 'grid',
    colors: { cover: '#0A1020', type: '#F5F7FC', spine: '#1E3CC8' },
    chapter: 'Symbolic Diagnosis',
  },
  galiguide: {
    label: '02 · Geospatial',
    coverLines: ['Gali', 'Guide', 'Map'],
    topics: ['TypeScript', 'PostgreSQL', 'Leaflet'],
    theme: 'radar',
    colors: { cover: '#070E1F', type: '#F5F7FC', spine: '#1E3CC8' },
    chapter: 'Hyperlocal Discovery',
  },
  'aura-by-nandini': {
    label: '03 · Commerce',
    coverLines: ['Aura', 'By', 'Nandini'],
    topics: ['React', 'FastAPI', 'Celery'],
    theme: 'prism',
    colors: { cover: '#0C1226', type: '#F5F7FC', spine: '#1E3CC8' },
    chapter: 'Async E-Commerce',
  },
  'tech-tombola': {
    label: '04 · Real-Time',
    coverLines: ['Tech', 'Tombola', 'Live'],
    topics: ['Bun', 'Fastify', 'WebSockets'],
    theme: 'pulse',
    colors: { cover: '#091124', type: '#F5F7FC', spine: '#1E3CC8' },
    chapter: '400–500 Concurrent',
  },
};

const FEATURED_IDS = ['autoexpert', 'galiguide', 'aura-by-nandini', 'tech-tombola'];

const FEATURED_SLIDES: FeaturedProjectSlide[] = FEATURED_IDS.map((id) => {
  const found = allProjects.find((p) => p.id === id);
  if (!found) return null;
  const meta = FEATURED_SLIDE_META[id];
  return { project: found, ...meta };
}).filter((item): item is FeaturedProjectSlide => item !== null);

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const MOTION_CONFIG = {
  delays: {
    first: 0.08,
    last: 0.2,
    portrait: 0.32,
    book: 0.45,
    pad: 0.55,
    intro: 0.52,
    socials: 0.85,
  },
  letterStagger: 0.045,
  depth: { portrait: 12, first: 5, last: 8 },
  letter: {
    perCharacter: 0.048,
    pauseAfterPunctuation: 0.26,
    beforeSeal: 1.35,
    press: 0.75,
    sealHold: 4.2,
  },
  bookTilt: 14,
  bookOpen: 38,
  bookCycle: 3.6,
  spotlight: { radius: 155, readyAfter: 1.5 },
  cursor: { dot: 10, ring: 44, disc: 72, readLabel: 'Open' },
};

const SPLASH_CONFIG = {
  drawAt: 0.04,
  drawDuration: 0.45,
  floodAt: 0.34,
  floodDuration: 0.38,
  openAt: 0.72,
  openDuration: 0.65,
  fontTimeout: 0.8,
};

const MEDIA = {
  finePointer: '(hover: hover) and (pointer: fine)',
  composition: '(min-width: 1024px) and (min-aspect-ratio: 5/4)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
};

const INTRO_CLIP = {
  hidden: {
    opacity: 0,
    transform: 'translateY(0.45em)',
    clipPath: 'inset(0% 0% 100% 0%)',
  },
  shown: {
    opacity: 1,
    transform: 'translateY(0em)',
    clipPath: 'inset(-20% -5% -35% -5%)',
  },
};

const IntroStartedContext = React.createContext(true);
const HeroOnScreenContext = React.createContext(true);
const ReducedMotionContext = React.createContext<boolean | null>(null);

function useMediaQuery(query: string) {
  const subscribe = React.useCallback(
    (onStoreChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onStoreChange);
      return () => mql.removeEventListener('change', onStoreChange);
    },
    [query],
  );
  return React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

function reveal(reduced: boolean | null, delay: number, duration = 0.95) {
  return reduced ? { duration: 0 } : { delay, duration, ease: EASE };
}

function AuthorInkFilters() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute"
    >
      <filter id="ea-ink-duotone" colorInterpolationFilters="sRGB">
        <feColorMatrix
          type="matrix"
          values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
        />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.020 0.118 0.588 0.961" />
          <feFuncG type="table" tableValues="0.027 0.235 0.843 0.969" />
          <feFuncB type="table" tableValues="0.051 0.784 1.000 0.988" />
        </feComponentTransfer>
      </filter>
      <filter id="ea-ink-outline">
        <feMorphology in="SourceAlpha" operator="erode" radius="2" result="inside" />
        <feComposite in="SourceGraphic" in2="inside" operator="out" />
      </filter>
    </svg>
  );
}

function CoverVectorArt({ theme }: { theme: CoverTheme }) {
  if (theme === 'grid') {
    return (
      <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="ea-book-art">
        <rect width="100" height="139" fill="#070C1A" />
        <circle cx="72" cy="40" r="38" fill="rgba(30, 60, 200, 0.35)" />
        <path d="M0 40H100M0 70H100M0 100H100M25 0V139M55 0V139M85 0V139" stroke="rgba(150, 215, 255, 0.16)" strokeWidth="0.8" />
        <circle cx="55" cy="70" r="14" stroke="#96D7FF" strokeOpacity="0.45" strokeWidth="1.2" fill="none" />
      </svg>
    );
  }
  if (theme === 'radar') {
    return (
      <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="ea-book-art">
        <rect width="100" height="139" fill="#060B18" />
        <circle cx="56" cy="76" r="42" stroke="rgba(150, 215, 255, 0.18)" strokeWidth="1" fill="none" />
        <circle cx="56" cy="76" r="26" stroke="rgba(30, 60, 200, 0.5)" strokeWidth="1.2" fill="none" />
        <circle cx="56" cy="76" r="10" fill="rgba(150, 215, 255, 0.28)" />
        <path d="M56 76L88 42" stroke="#96D7FF" strokeWidth="1.2" strokeOpacity="0.6" />
      </svg>
    );
  }
  if (theme === 'prism') {
    return (
      <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="ea-book-art">
        <rect width="100" height="139" fill="#0A1024" />
        <polygon points="50,18 90,118 10,118" fill="rgba(30, 60, 200, 0.24)" stroke="rgba(150, 215, 255, 0.32)" strokeWidth="1" />
        <polygon points="50,40 78,108 22,108" fill="rgba(150, 215, 255, 0.12)" stroke="rgba(150, 215, 255, 0.25)" strokeWidth="0.8" />
        <circle cx="50" cy="82" r="9" fill="#96D7FF" fillOpacity="0.35" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="ea-book-art">
      <rect width="100" height="139" fill="#080E20" />
      <path d="M6 88 Q 28 52, 50 86 T 94 78" fill="none" stroke="#96D7FF" strokeOpacity="0.48" strokeWidth="2.4" />
      <path d="M6 104 Q 30 70, 54 100 T 94 94" fill="none" stroke="#1E3CC8" strokeOpacity="0.7" strokeWidth="3.2" />
      <circle cx="68" cy="48" r="16" fill="rgba(30, 60, 200, 0.34)" />
    </svg>
  );
}

function InkButton({
  label,
  icon = 'right',
  onClick,
  className,
}: {
  label: string;
  icon?: 'right' | 'up-right';
  onClick?: () => void;
  className?: string;
}) {
  const Icon = icon === 'up-right' ? ArrowUpRight : ArrowRight;
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn('ea-cta', icon === 'up-right' && 'ea-cta-diagonal', className)}
    >
      <span className="ea-cta-label">{label}</span>
      <span aria-hidden="true" className="ea-cta-mark">
        <Icon className="ea-cta-arrow ea-cta-arrow-out" strokeWidth={2.2} />
        <Icon className="ea-cta-arrow ea-cta-arrow-in" strokeWidth={2.2} />
      </span>
    </button>
  );
}

function measureKerning(el: HTMLElement, text: string): number[] {
  const ctx = document.createElement('canvas').getContext('2d');
  if (!ctx) return [];
  const style = getComputedStyle(el);
  const str = style.textTransform === 'uppercase' ? text.toUpperCase() : text;
  ctx.font = `${style.fontWeight} 100px ${style.fontFamily}`;
  const width = (s: string) => ctx.measureText(s).width;
  return [...str].map((ch, idx) => {
    const next = str[idx + 1];
    return next ? (width(ch + next) - width(ch) - width(next)) / 100 : 0;
  });
}

function MaskedWord({
  text,
  delay,
  from,
  reverse = false,
}: {
  text: string;
  delay: number;
  from: 'above' | 'below';
  reverse?: boolean;
}) {
  const [kerning, setKerning] = React.useState<number[]>([]);
  const ref = React.useRef<HTMLSpanElement>(null);
  const reduced = React.useContext(ReducedMotionContext);
  const started = React.useContext(IntroStartedContext);
  const chars = [...text];
  const offset = from === 'below' ? '105%' : '-105%';

  React.useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => {
      if (active && ref.current) setKerning(measureKerning(ref.current, text));
    });
    return () => {
      active = false;
    };
  }, [text]);

  return (
    <span ref={ref} aria-hidden="true" className="inline-block whitespace-nowrap">
      {chars.map((ch, idx) => {
        const order = reverse ? chars.length - 1 - idx : idx;
        return (
          <span
            key={`${ch}-${idx}`}
            className="ea-letter-mask inline-block"
            style={kerning[idx] ? { marginRight: `${kerning[idx]}em` } : undefined}
          >
            <m.span
              className="inline-block"
              initial={{ transform: `translateY(${offset})` }}
              animate={started ? { transform: 'translateY(0%)' } : undefined}
              transition={reveal(reduced, delay + order * MOTION_CONFIG.letterStagger, 1)}
            >
              {ch}
            </m.span>
          </span>
        );
      })}
    </span>
  );
}

const CURSOR_SPRING = { stiffness: 420, damping: 34, mass: 0.5 };

function modeFor(target: EventTarget | null): 'dot' | 'link' | 'read' {
  if (!(target instanceof Element)) return 'dot';
  if (target.closest('.ea-book-frame')) return 'read';
  if (target.closest('a, button')) return 'link';
  return 'dot';
}

function InkCursor() {
  const [mode, setMode] = React.useState<'dot' | 'link' | 'read'>('dot');
  const ref = React.useRef<HTMLDivElement>(null);
  const modeRef = React.useRef<'dot' | 'link' | 'read'>('dot');
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const opacity = useMotionValue(0);
  const sx = useSpring(x, CURSOR_SPRING);
  const sy = useSpring(y, CURSOR_SPRING);
  const { dot, ring, disc, readLabel } = MOTION_CONFIG.cursor;

  React.useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const handleMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      const nextMode = modeFor(e.target);
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
      opacity.set(1);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };
    const handleLeave = () => opacity.set(0);
    parent.addEventListener('pointermove', handleMove, { passive: true });
    parent.addEventListener('pointerleave', handleLeave);
    return () => {
      parent.removeEventListener('pointermove', handleMove);
      parent.removeEventListener('pointerleave', handleLeave);
    };
  }, [x, y, opacity]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[35] overflow-hidden"
    >
      <m.div className="absolute top-0 left-0" style={{ x: sx, y: sy, opacity }}>
        <m.div
          className="absolute rounded-full border-[1.5px] border-[#96D7FF]"
          style={{ width: ring, height: ring, left: -ring / 2, top: -ring / 2 }}
          initial={{ transform: 'scale(0.2)', opacity: 0 }}
          animate={
            mode === 'link'
              ? { transform: 'scale(1)', opacity: 1 }
              : { transform: 'scale(0.2)', opacity: 0 }
          }
          transition={{ duration: 0.35, ease: EASE }}
        />
        <m.div
          className="absolute grid place-items-center rounded-full bg-[#96D7FF] text-[10px] font-bold tracking-[0.18em] text-[#05070D] uppercase shadow-[0_0_24px_rgba(150,215,255,0.6)]"
          style={{ width: disc, height: disc, left: -disc / 2, top: -disc / 2 }}
          initial={{ transform: 'scale(0)', opacity: 0 }}
          animate={
            mode === 'read'
              ? { transform: 'scale(1)', opacity: 1 }
              : { transform: 'scale(0)', opacity: 0 }
          }
          transition={{ duration: 0.35, ease: EASE }}
        >
          {readLabel}
        </m.div>
      </m.div>
      <m.div className="absolute top-0 left-0" style={{ x, y, opacity }}>
        <m.div
          className="absolute rounded-full bg-[#96D7FF] ring-2 ring-[#05070D]"
          style={{ width: dot, height: dot, left: -dot / 2, top: -dot / 2 }}
          animate={{
            transform: mode === 'dot' ? 'scale(1)' : mode === 'link' ? 'scale(0.5)' : 'scale(0)',
          }}
          transition={{ duration: 0.25, ease: EASE }}
        />
      </m.div>
    </div>
  );
}

const SPLASH_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const FLOOD_RADII = { fromRadius: 70, toRadius: 760 };

function InkSplash({ onOpen }: { onOpen: () => void }) {
  const [fontsReady, setFontsReady] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const openedRef = React.useRef(false);
  const floodId = React.useId();
  const drawId = React.useId();
  const radius = useMotionValue(0);
  const feather = useTransform(radius, (r) => r - 1);
  const maskImage = useMotionTemplate`radial-gradient(circle ${radius}px at 50% 50%, transparent ${feather}px, #000 ${radius}px)`;

  const handleOpen = React.useCallback(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    onOpen();
    const target = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 28;
    animate(radius, target, {
      duration: SPLASH_CONFIG.openDuration,
      ease: SPLASH_EASE,
    }).then(() => setDone(true));
  }, [radius, onOpen]);

  React.useEffect(() => {
    let active = true;
    const timeout = new Promise<void>((res) =>
      window.setTimeout(res, SPLASH_CONFIG.fontTimeout * 1000),
    );
    Promise.race([document.fonts.ready, timeout]).then(() => {
      if (active) setFontsReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  React.useEffect(() => {
    if (!fontsReady) return;
    const timer = window.setTimeout(handleOpen, SPLASH_CONFIG.openAt * 1000);
    return () => window.clearTimeout(timer);
  }, [fontsReady, handleOpen]);

  // Dismiss immediately on user interaction without ever locking page scroll
  React.useEffect(() => {
    if (done) return;
    const dismiss = () => handleOpen();
    window.addEventListener('keydown', dismiss);
    window.addEventListener('wheel', dismiss, { passive: true });
    window.addEventListener('touchmove', dismiss, { passive: true });
    return () => {
      window.removeEventListener('keydown', dismiss);
      window.removeEventListener('wheel', dismiss);
      window.removeEventListener('touchmove', dismiss);
    };
  }, [done, handleOpen]);

  if (done) return null;

  return (
    <m.div
      aria-hidden="true"
      className="ea-splash"
      style={{ maskImage, WebkitMaskImage: maskImage }}
      onPointerDown={handleOpen}
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 23 1000 414" className="ea-splash-name">
          <defs>
            <clipPath id={drawId}>
              <m.rect
                x={0}
                y={0}
                width={1000}
                height={440}
                style={{ originX: 0 }}
                initial={{ scaleX: 0 }}
                animate={fontsReady ? { scaleX: 1 } : undefined}
                transition={{
                  delay: SPLASH_CONFIG.drawAt,
                  duration: SPLASH_CONFIG.drawDuration,
                  ease: EASE,
                }}
              />
            </clipPath>
            <clipPath id={floodId}>
              <m.circle
                cx={0}
                cy={230}
                r={FLOOD_RADII.fromRadius}
                initial={{ x: -260, scale: 1 }}
                animate={
                  fontsReady
                    ? { x: 500, scale: FLOOD_RADII.toRadius / FLOOD_RADII.fromRadius }
                    : undefined
                }
                transition={{
                  delay: SPLASH_CONFIG.floodAt,
                  duration: SPLASH_CONFIG.floodDuration,
                  ease: SPLASH_EASE,
                }}
              />
            </clipPath>
          </defs>
          <g clipPath={`url(#${drawId})`} filter="url(#ea-ink-outline)" textAnchor="middle">
            <text x={500} y={248} fontSize={210} letterSpacing="0.02em" fill="#96D7FF">
              SARANSH
            </text>
            <text x={500} y={405} fontSize={180} letterSpacing="0.02em" fill="#F5F7FC">
              SHARMA.
            </text>
          </g>
          <g clipPath={`url(#${floodId})`} textAnchor="middle">
            <text x={500} y={248} fontSize={210} letterSpacing="0.02em" fill="#96D7FF">
              SARANSH
            </text>
            <text x={500} y={405} fontSize={180} letterSpacing="0.02em" fill="#F5F7FC">
              SHARMA.
            </text>
          </g>
        </svg>
      </div>
    </m.div>
  );
}

function AuthorIntro() {
  const { scrollToSection } = useLenis();
  const reduced = React.useContext(ReducedMotionContext);
  const started = React.useContext(IntroStartedContext);
  const baseDelay = MOTION_CONFIG.delays.intro;

  const roles = ['Software Engineer', 'AI Builder'];
  const headlineLines = ['Building Intelligence.', 'Engineering Experiences.'];

  return (
    <div className="ea-intro">
      <m.p
        className="ea-intro-roles"
        initial={INTRO_CLIP.hidden}
        animate={started ? INTRO_CLIP.shown : undefined}
        transition={reveal(reduced, baseDelay, 0.85)}
      >
        {roles.map((role, idx) => (
          <React.Fragment key={role}>
            {idx > 0 && (
              <span aria-hidden="true" className="text-[#96D7FF]">
                /
              </span>
            )}
            <span>{role}</span>
          </React.Fragment>
        ))}
      </m.p>

      <p className="ea-intro-headline">
        {headlineLines.map((line, idx) => (
          <m.span
            key={line}
            className="block"
            initial={INTRO_CLIP.hidden}
            animate={started ? INTRO_CLIP.shown : undefined}
            transition={reveal(reduced, baseDelay + 0.08 + idx * 0.08, 0.9)}
          >
            {line}
          </m.span>
        ))}
      </p>

      <m.hr
        className="ea-intro-rule origin-left"
        initial={{ transform: 'scaleX(0)' }}
        animate={started ? { transform: 'scaleX(1)' } : undefined}
        transition={reveal(reduced, baseDelay + 0.35, 0.85)}
      />

      <m.p
        className="ea-intro-description"
        initial={{ opacity: 0, transform: 'translateY(10px)' }}
        animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
        transition={reveal(reduced, baseDelay + 0.45, 0.85)}
      >
        {profileData.heroIntro}
      </m.p>

      <m.div
        className="ea-cta-group"
        initial={{ opacity: 0, transform: 'translateY(12px)' }}
        animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
        transition={reveal(reduced, baseDelay + 0.56, 0.85)}
      >
        <InkButton
          label="Explore Projects"
          icon="right"
          onClick={() => scrollToSection('#projects')}
        />
        <a
          href={profileData.resumePath}
          download="Saransh_Sharma_CV.pdf"
          className="ea-cta-secondary"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Download Resume</span>
        </a>
      </m.div>
    </div>
  );
}

function SocialLinks() {
  const reduced = React.useContext(ReducedMotionContext);
  const started = React.useContext(IntroStartedContext);
  const enter = (idx: number) =>
    reveal(reduced, MOTION_CONFIG.delays.socials + idx * 0.06, 0.75);

  const secondaryLinks = [
    { label: 'GitHub', href: profileData.profiles.github.url, external: true },
    { label: 'LinkedIn', href: profileData.profiles.linkedin.url, external: true },
    { label: 'Email', href: `mailto:${profileData.email}`, external: false },
  ];

  return (
    <ul aria-label="Primary profile links" className="ea-socials">
      {secondaryLinks.map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx > 0 && (
            <m.li
              aria-hidden="true"
              className="text-[#96D7FF]"
              initial={{ opacity: 0 }}
              animate={started ? { opacity: 1 } : undefined}
              transition={enter(idx * 2 - 1)}
            >
              /
            </m.li>
          )}
          <m.li
            initial={{ opacity: 0, transform: 'translateY(8px)' }}
            animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
            transition={enter(idx * 2)}
          >
            <a
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              className="ea-link"
            >
              {item.label}
            </a>
          </m.li>
        </React.Fragment>
      ))}
    </ul>
  );
}

function tomorrowLabel() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function Envelope({ date }: { date: string }) {
  const reduced = React.useContext(ReducedMotionContext);
  const timing = (delay: number, duration: number) =>
    reduced ? { duration: 0 } : { delay, duration, ease: EASE };

  return (
    <span aria-hidden="true" className="ea-envelope">
      <m.span
        className="ea-envelope-letter"
        initial={{ transform: 'translateY(-78%)' }}
        animate={{ transform: 'translateY(6%)' }}
        transition={timing(0.2, 1.0)}
      />
      <span className="ea-envelope-side ea-envelope-left" />
      <span className="ea-envelope-side ea-envelope-right" />
      <span className="ea-envelope-bottom" />
      <m.span
        className="ea-envelope-flap"
        initial={{ transform: 'rotateX(180deg)', opacity: 0 }}
        animate={{ transform: 'rotateX(0deg)', opacity: 1 }}
        transition={timing(1.15, 0.9)}
      >
        <span className="ea-envelope-flap-shape" />
      </m.span>
      <m.span
        className="ea-wax-seal"
        initial={{ transform: 'scale(2.1)', opacity: 0 }}
        animate={{ transform: 'scale(1)', opacity: 1 }}
        transition={timing(2.1, 0.55)}
      >
        S
      </m.span>
      <m.span
        className="ea-postmark"
        initial={{ transform: 'scale(1.6) rotate(-32deg)', opacity: 0 }}
        animate={{ transform: 'scale(1) rotate(-12deg)', opacity: 1 }}
        transition={timing(2.55, 0.55)}
      >
        <span>Tomorrow</span>
        <span className="ea-postmark-date">{date}</span>
      </m.span>
    </span>
  );
}

const LETTER_BODY =
  'Keep building things that solve real problems. Keep experimenting with ideas that seem impossible. Keep learning, shipping, and improving.\n— Saransh';

function TomorrowLetter() {
  const [chars, setChars] = React.useState(0);
  const [phase, setPhase] = React.useState<'typing' | 'pressing' | 'sealing'>('typing');
  const [sealDate, setSealDate] = React.useState<string>('');
  const elapsedRef = React.useRef({ step: '', ms: 0 });
  const reduced = React.useContext(ReducedMotionContext);
  const started = React.useContext(IntroStartedContext);
  const onScreen = React.useContext(HeroOnScreenContext);
  const cfg = MOTION_CONFIG.letter;
  const visibleText = reduced ? LETTER_BODY : LETTER_BODY.slice(0, chars);
  const isComplete = visibleText.length === LETTER_BODY.length;
  const sheetTransition = reduced ? { duration: 0 } : { duration: 0.7, ease: EASE };

  React.useEffect(() => {
    if (!started || reduced || !onScreen) return;

    let waitSec: number;
    let step: () => void;

    if (phase === 'typing' && chars < LETTER_BODY.length) {
      const prevChar = LETTER_BODY[chars - 1] ?? '';
      waitSec =
        cfg.perCharacter + (/[,.]/.test(prevChar) ? cfg.pauseAfterPunctuation : 0);
      step = () => setChars((c) => c + 1);
    } else if (phase === 'typing') {
      waitSec = cfg.beforeSeal;
      step = () => setPhase('pressing');
    } else if (phase === 'pressing') {
      waitSec = cfg.press;
      step = () => {
        setSealDate(tomorrowLabel());
        setPhase('sealing');
      };
    } else {
      waitSec = cfg.sealHold;
      step = () => {
        setChars(0);
        setPhase('typing');
      };
    }

    const stepKey = `${phase}:${chars}`;
    const prevMs = elapsedRef.current.step === stepKey ? elapsedRef.current.ms : 0;
    const startTs = performance.now() - prevMs;
    const timer = window.setTimeout(step, Math.max(0, waitSec * 1000 - prevMs));
    return () => {
      elapsedRef.current = { step: stepKey, ms: performance.now() - startTs };
      window.clearTimeout(timer);
    };
  }, [started, reduced, onScreen, phase, chars, cfg]);

  return (
    <m.section
      aria-label="Note to tomorrow"
      className="ea-pad"
      initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
      animate={started ? { clipPath: 'inset(-10% -10% 0% -10%)' } : undefined}
      transition={reveal(reduced, MOTION_CONFIG.delays.pad, 1.05)}
    >
      <p className="sr-only">{profileData.letterCopy}</p>
      <div aria-hidden="true" className="ea-pad-inner">
        <AnimatePresence mode="wait" initial={false}>
          {phase !== 'sealing' ? (
            <m.div
              key="sheet"
              className="ea-letter-sheet"
              initial={{ opacity: 0, transform: 'translateY(22px) rotate(-0.8deg)' }}
              animate={{ opacity: 1, transform: 'translateY(0px) rotate(-0.8deg)' }}
              exit={{ opacity: 0, transform: 'translateY(32px) scale(0.95) rotate(-0.8deg)' }}
              transition={sheetTransition}
            >
              <p className="ea-letter-eyebrow">A letter to tomorrow</p>
              <span
                className={cn(
                  'ea-letter-stamp',
                  isComplete && 'is-ready',
                  phase === 'pressing' && 'is-pressed',
                )}
              >
                Seal &amp; send
              </span>
              <p className="ea-letter-greeting">Dear Tomorrow,</p>
              <p className="ea-letter-field ea-letter-read">
                {visibleText}
                {phase === 'typing' && !reduced && <span className="ea-letter-caret" />}
              </p>
              <p className="ea-letter-meta">Dispatch 01 / 01 · Indore, IN</p>
            </m.div>
          ) : (
            <m.div
              key="envelope"
              className="ea-letter-envelope-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: '60%', rotate: 6 }}
              transition={reduced ? { duration: 0 } : { duration: 0.85, ease: [0.6, 0, 0.35, 1] }}
            >
              <p className="ea-letter-eyebrow">Sealed for tomorrow · {sealDate}</p>
              <Envelope date={sealDate} />
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </m.section>
  );
}

const TILT_SPRING = { stiffness: 160, damping: 20, mass: 0.7 };
const OPEN_SPRING = { stiffness: 90, damping: 17, mass: 0.9 };
const REST_BOOK_ANGLES = { rotateY: -22, rotateX: 6 };

function FeaturedProjectCarousel({
  onSelectProject,
}: {
  onSelectProject?: (projectId: string) => void;
}) {
  const { scrollToSection } = useLenis();
  const [index, setIndex] = React.useState(0);
  const [hasCycled, setHasCycled] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const cycleElapsedRef = React.useRef<{ index: number; ms: number } | null>(null);
  const reduced = React.useContext(ReducedMotionContext);
  const started = React.useContext(IntroStartedContext);
  const onScreen = React.useContext(HeroOnScreenContext);
  const finePointer = useMediaQuery(MEDIA.finePointer);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const hoverProgress = useMotionValue(0);
  const openProgress = useMotionValue(0);

  const smx = useSpring(mx, TILT_SPRING);
  const smy = useSpring(my, TILT_SPRING);
  const sHover = useSpring(hoverProgress, TILT_SPRING);
  const sOpen = useSpring(openProgress, OPEN_SPRING);

  const rotateY = useTransform(
    [smx, sOpen],
    ([x, o]: number[]) => (REST_BOOK_ANGLES.rotateY + x * MOTION_CONFIG.bookTilt) * (1 - o) + x * 3 * o,
  );
  const rotateX = useTransform(
    [smy, sOpen],
    ([y, o]: number[]) =>
      (REST_BOOK_ANGLES.rotateX - y * MOTION_CONFIG.bookTilt * 0.5) * (1 - o) - y * 2 * o,
  );
  const shiftX = useTransform(sOpen, (o) => `${o * 45}%`);
  const bookScale = useTransform(sOpen, (o) => 1 + o * 0.14);
  const shadowScaleX = useTransform(sOpen, (o) => 1 + o * 0.9);
  const coverRotateY = useTransform(
    [sHover, sOpen],
    ([h, o]: number[]) => -Math.max(h * MOTION_CONFIG.bookOpen, o * 165),
  );

  const canTilt = finePointer && !reduced;
  const slide = FEATURED_SLIDES[index];

  const bookStyle: MotionStyle & Record<'--ea-cover' | '--ea-cover-type' | '--ea-spine', string> = {
    rotateY,
    rotateX,
    x: shiftX,
    scale: bookScale,
    '--ea-cover': slide.colors.cover,
    '--ea-cover-type': slide.colors.type,
    '--ea-spine': slide.colors.spine,
  };

  React.useEffect(() => {
    if (!started || isHovered || reduced || !onScreen || FEATURED_SLIDES.length <= 1) return;
    const prevMs = cycleElapsedRef.current?.index === index ? cycleElapsedRef.current.ms : 0;
    const startTs = performance.now() - prevMs;
    const timer = window.setTimeout(() => {
      setHasCycled(true);
      setIndex((i) => (i + 1) % FEATURED_SLIDES.length);
    }, Math.max(0, MOTION_CONFIG.bookCycle * 1000 - prevMs));
    return () => {
      cycleElapsedRef.current = { index, ms: performance.now() - startTs };
      window.clearTimeout(timer);
    };
  }, [started, isHovered, reduced, onScreen, index]);

  React.useEffect(() => {
    cycleElapsedRef.current = null;
  }, [isHovered]);

  const handleOpenProject = () => {
    if (onSelectProject) {
      onSelectProject(slide.project.id);
    } else {
      scrollToSection('#projects');
    }
  };

  const handlePointerEnter = () => {
    setIsHovered(true);
    if (canTilt) hoverProgress.set(1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!canTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    my.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mx.set(0);
    my.set(0);
    hoverProgress.set(0);
  };

  return (
    <figure className="ea-book">
      <m.button
        type="button"
        aria-label={`Inspect featured project ${slide.project.title}`}
        className="ea-book-frame"
        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={started ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={reveal(reduced, MOTION_CONFIG.delays.book, 1)}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleOpenProject}
      >
        <span aria-hidden="true" className="ea-book-stage">
          <m.span className="ea-book-shadow" style={{ scaleX: shadowScaleX }} />
          <AnimatePresence initial={false}>
            <m.span
              key={slide.project.id}
              className="ea-book-slot"
              initial={{ transform: 'translateX(100%)' }}
              animate={{ transform: 'translateX(0%)' }}
              exit={{ transform: 'translateX(-100%)' }}
              transition={reduced ? { duration: 0 } : { duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
            >
              <m.span
                className="ea-book-3d"
                style={bookStyle}
                initial={hasCycled ? false : { y: '18%', opacity: 0 }}
                animate={started ? { y: '0%', opacity: 1 } : undefined}
                transition={reveal(reduced, MOTION_CONFIG.delays.book + 0.3, 1)}
              >
                <span className="ea-book-back" />
                <span className="ea-book-edge" />
                <span className="ea-book-spine">
                  <span>{slide.project.title}</span>
                </span>
                <span className="ea-book-page">
                  <span className="ea-book-page-text">{slide.project.summary}</span>
                  <span className="ea-book-folio">Click to inspect</span>
                </span>
                <span className="ea-book-hinge">
                  <m.span className="ea-book-cover" style={{ rotateY: coverRotateY }}>
                    <span className="ea-book-cover-front">
                      <CoverVectorArt theme={slide.theme} />
                      {slide.project.image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={slide.project.image}
                          alt=""
                          loading="lazy"
                          className="ea-book-cover-img"
                        />
                      )}
                      <span className="ea-book-cover-scrim" />
                      <span className="ea-book-title">
                        {slide.coverLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </span>
                      <span className="ea-book-byline">
                        <span>{slide.project.badge ?? slide.chapter}</span>
                      </span>
                    </span>
                    <span className="ea-book-cover-inside">
                      <span className="ea-book-page-chapter">{slide.chapter}</span>
                      <span className="ea-book-inside-title">{slide.project.title}</span>
                    </span>
                  </m.span>
                </span>
              </m.span>
            </m.span>
          </AnimatePresence>
        </span>
      </m.button>

      <figcaption className="ea-book-caption">
        <div className="ea-book-controls" role="group" aria-label="Select featured project">
          {FEATURED_SLIDES.map((item, idx) => (
            <button
              key={item.project.id}
              type="button"
              data-active={idx === index ? 'true' : 'false'}
              aria-label={`Show ${item.project.title}`}
              aria-pressed={idx === index}
              onClick={() => {
                setHasCycled(true);
                setIndex(idx);
              }}
              className="ea-book-dot"
            />
          ))}
        </div>

        <m.span
          className="ea-book-label mr-auto text-[14px] font-medium whitespace-nowrap text-[#F5F7FC]"
          initial={{ opacity: 0, transform: 'translateX(-10px)' }}
          animate={started ? { opacity: 1, transform: 'translateX(0px)' } : undefined}
          transition={reveal(reduced, MOTION_CONFIG.delays.book + 0.4, 0.8)}
        >
          <m.span
            key={slide.project.id}
            className="block"
            initial={{ opacity: 0, transform: 'translateY(5px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
          >
            {slide.project.title}
          </m.span>
        </m.span>

        <m.span
          className="ea-book-topics hidden text-[12px] whitespace-nowrap text-[#9BA7BB] sm:inline"
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : undefined}
          transition={reveal(reduced, MOTION_CONFIG.delays.book + 0.5, 0.8)}
        >
          {slide.topics.slice(0, 2).join(' · ')}
        </m.span>

        <m.button
          type="button"
          onClick={handleOpenProject}
          aria-label={`Open ${slide.project.title} details`}
          className="ea-book-arrow"
          initial={{ transform: 'scale(0) rotate(-90deg)' }}
          animate={started ? { transform: 'scale(1) rotate(0deg)' } : undefined}
          transition={reveal(reduced, MOTION_CONFIG.delays.book + 0.58, 0.7)}
        >
          <span className="ea-cta-mark ea-cta-diagonal">
            <ArrowUpRight aria-hidden="true" className="ea-cta-arrow ea-cta-arrow-out" strokeWidth={2.2} />
            <ArrowUpRight aria-hidden="true" className="ea-cta-arrow ea-cta-arrow-in" strokeWidth={2.2} />
          </span>
        </m.button>
      </figcaption>
    </figure>
  );
}

const PARALLAX_SPRING = { stiffness: 50, damping: 18, mass: 0.9 };
const SPOT_SPRING = { stiffness: 380, damping: 36, mass: 0.6 };

export function EliasAuthorHero({
  entranceReady = true,
  onSelectProject,
  reducedMotion,
  className,
}: EliasAuthorHeroProps) {
  const [splashOpened, setSplashOpened] = React.useState(false);
  const [spotlightReady, setSpotlightReady] = React.useState(false);
  const [onScreen, setOnScreen] = React.useState(true);
  const heroRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLDivElement>(null);
  const spotEnteredRef = React.useRef(false);

  const systemMotionReduced = useReducedMotion();
  const finePointer = useMediaQuery(MEDIA.finePointer);
  const composition = useMediaQuery(MEDIA.composition);
  const systemReducedMedia = useMediaQuery(MEDIA.reducedMotion);
  const reduced = reducedMotion ?? systemMotionReduced ?? systemReducedMedia;
  const skipSplash = Boolean(reduced);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spx = useSpring(px, PARALLAX_SPRING);
  const spy = useSpring(py, PARALLAX_SPRING);

  const firstX = useTransform(spx, (v) => v * -MOTION_CONFIG.depth.first);
  const firstY = useTransform(spy, (v) => v * -MOTION_CONFIG.depth.first * 0.4);
  const lastX = useTransform(spx, (v) => v * -MOTION_CONFIG.depth.last);
  const lastY = useTransform(spy, (v) => v * -MOTION_CONFIG.depth.last * 0.3);
  const portraitX = useTransform(spx, (v) => v * MOTION_CONFIG.depth.portrait);

  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const spotR = useMotionValue(0);
  const sSpotX = useSpring(spotX, SPOT_SPRING);
  const sSpotY = useSpring(spotY, SPOT_SPRING);
  const spotXTpl = useMotionTemplate`${sSpotX}px`;
  const spotYTpl = useMotionTemplate`${sSpotY}px`;
  const spotRTpl = useMotionTemplate`${spotR}px`;

  const canParallax = finePointer && !reduced;
  const canSpotlight = canParallax && composition && spotlightReady;
  const introStarted = entranceReady && (splashOpened || skipSplash);
  const showCursor = entranceReady && finePointer && !skipSplash;

  const spotVars = {
    '--ea-spot-x': spotXTpl,
    '--ea-spot-y': spotYTpl,
    '--ea-spot-r': spotRTpl,
  } as React.CSSProperties;

  React.useEffect(() => {
    if (!entranceReady) return;
    return () => {
      setSplashOpened(false);
      setSpotlightReady(false);
    };
  }, [entranceReady]);

  React.useEffect(() => {
    if (!introStarted) return;
    const timer = window.setTimeout(
      () => setSpotlightReady(true),
      MOTION_CONFIG.spotlight.readyAfter * 1000,
    );
    return () => window.clearTimeout(timer);
  }, [introStarted]);

  React.useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    let visible = true;
    const update = () => setOnScreen(visible && !document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    io.observe(el);
    document.addEventListener('visibilitychange', update);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  const handleOpen = React.useCallback(() => setSplashOpened(true), []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canParallax) return;
    px.set((e.clientX / window.innerWidth) * 2 - 1);
    py.set((e.clientY / window.innerHeight) * 2 - 1);
    if (!canSpotlight || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (!spotEnteredRef.current) {
      spotEnteredRef.current = true;
      if (spotR.get() < 1) {
        sSpotX.jump(x);
        sSpotY.jump(y);
      }
      animate(spotR, MOTION_CONFIG.spotlight.radius, { duration: 0.6, ease: EASE });
    }
    spotX.set(x);
    spotY.set(y);
  };

  const handlePointerLeave = () => {
    px.set(0);
    py.set(0);
    spotEnteredRef.current = false;
    animate(spotR, 0, { duration: 0.45, ease: EASE });
  };

  return (
    <LazyMotion features={domAnimation}>
      <ReducedMotionContext.Provider value={reduced}>
        <div
          ref={heroRef}
          data-slot="elias"
          className={cn('ea-hero', showCursor && 'ea-has-cursor', className)}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <AuthorInkFilters />
          {showCursor && <InkCursor />}
          {entranceReady && !skipSplash && <InkSplash onOpen={handleOpen} />}

          <IntroStartedContext.Provider value={introStarted}>
            <div className="ea-wrap ea-stage">
              <m.div ref={canvasRef} className="ea-canvas" style={spotVars}>
                <div className="ea-figure">
                  <div className="ea-layer ea-layer-name ea-layer-base">
                    <h1 className="ea-name uppercase">
                      <span className="sr-only">{profileData.fullName}</span>
                      <m.span
                        className="ea-name-first"
                        style={{ x: firstX, y: firstY }}
                      >
                        <MaskedWord
                          text="SARANSH"
                          delay={MOTION_CONFIG.delays.first}
                          from="below"
                        />
                      </m.span>
                      <m.span
                        className="ea-name-last"
                        style={{ x: lastX, y: lastY }}
                      >
                        <MaskedWord
                          text="SHARMA."
                          delay={MOTION_CONFIG.delays.last}
                          from="above"
                          reverse
                        />
                      </m.span>
                    </h1>
                  </div>

                  {canSpotlight && (
                    <div aria-hidden="true" className="ea-layer ea-layer-name ea-layer-ink">
                      <div className="ea-name uppercase">
                        <m.span
                          className="ea-name-first ea-ink-first"
                          style={{ x: firstX, y: firstY }}
                        >
                          SARANSH
                        </m.span>
                        <m.span
                          className="ea-name-last ea-ink-last"
                          style={{ x: lastX, y: lastY }}
                        >
                          SHARMA.
                        </m.span>
                      </div>
                    </div>
                  )}

                  <div className="ea-layer ea-layer-portrait ea-layer-base">
                    <m.div
                      className="ea-portrait-frame"
                      style={{ x: portraitX }}
                      initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.04 }}
                      animate={
                        introStarted
                          ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
                          : undefined
                      }
                      transition={reveal(reduced, MOTION_CONFIG.delays.portrait, 1.15)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={profileData.portrait.src}
                        alt={profileData.portrait.alt}
                        width={profileData.portrait.width}
                        height={profileData.portrait.height}
                        fetchPriority="high"
                        loading="eager"
                        decoding="sync"
                        className="ea-portrait-img"
                      />
                      <div className="ea-portrait-badge" aria-hidden="true">
                        <span className="flex items-center gap-2">
                          <span className="ea-portrait-badge-dot" />
                          <span>INDORE, IN</span>
                        </span>
                        <span className="text-[#96D7FF]">CSE &apos;28</span>
                      </div>
                    </m.div>
                  </div>

                  {canSpotlight && (
                    <div aria-hidden="true" className="ea-layer ea-layer-portrait ea-layer-ink">
                      <m.div
                        className="ea-portrait-frame"
                        style={{ x: portraitX }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={profileData.portrait.src}
                          alt=""
                          width={profileData.portrait.width}
                          height={profileData.portrait.height}
                          loading="eager"
                          decoding="sync"
                          className="ea-portrait-img ea-ink-portrait"
                        />
                      </m.div>
                    </div>
                  )}
                </div>

                <AuthorIntro />

                <HeroOnScreenContext.Provider value={onScreen}>
                  <TomorrowLetter />
                  {FEATURED_SLIDES.length > 0 && (
                    <FeaturedProjectCarousel onSelectProject={onSelectProject} />
                  )}
                </HeroOnScreenContext.Provider>

                <SocialLinks />
              </m.div>
            </div>
          </IntroStartedContext.Provider>
        </div>
      </ReducedMotionContext.Provider>
    </LazyMotion>
  );
}

export default EliasAuthorHero;
