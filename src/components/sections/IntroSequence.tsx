'use client';

import * as React from 'react';
import { DynamicLiquidGlassReveal } from '@/components/webgl/ClientWebGL';
import { profileData } from '@/data/profile';
import { cn } from '@/lib/utils';

const INTRO_SEEN_KEY = 'saransh_intro_seen';
const FADE_DURATION_MS = 550;
const FAILSAFE_TIMEOUT_MS = 4200;

export interface IntroSequenceProps {
  /** Incrementing this value replays the intro sequence on demand. */
  replayTrigger?: number;
  /** Notifies parent layout whether the intro overlay is actively playing (pauses background WebGL). */
  onIntroStateChange?: (active: boolean) => void;
  /** Optional callback fired when the intro finishes or is skipped. */
  onComplete?: () => void;
  className?: string;
}

type IntroPhase = 'playing' | 'fading' | 'dismissed';

const emptySubscribe = () => () => {};

function shouldBypassOnMount(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

let cachedInitialBypass: boolean | null = null;

function getInitialBypassSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  if (cachedInitialBypass === null) {
    cachedInitialBypass = shouldBypassOnMount();
  }
  return cachedInitialBypass;
}

function markIntroSeen(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
  } catch {
    // Ignore storage restrictions in private browsing modes.
  }
}

export function IntroSequence({
  replayTrigger = 0,
  onIntroStateChange,
  onComplete,
  className,
}: IntroSequenceProps) {
  const isClient = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const bypassInitial = React.useSyncExternalStore(
    emptySubscribe,
    getInitialBypassSnapshot,
    () => false,
  );

  const [manualReplayCount, setManualReplayCount] = React.useState(0);
  const [phase, setPhase] = React.useState<IntroPhase>('playing');

  const prevReplayTriggerRef = React.useRef(replayTrigger);
  const fadeTimerRef = React.useRef<number | null>(null);
  const failsafeTimerRef = React.useRef<number | null>(null);
  const onIntroStateChangeRef = React.useRef(onIntroStateChange);
  const onCompleteRef = React.useRef(onComplete);

  React.useEffect(() => {
    onIntroStateChangeRef.current = onIntroStateChange;
    onCompleteRef.current = onComplete;
  }, [onIntroStateChange, onComplete]);

  const clearTimers = React.useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    if (failsafeTimerRef.current !== null) {
      window.clearTimeout(failsafeTimerRef.current);
      failsafeTimerRef.current = null;
    }
  }, []);

  const effectivePhase: IntroPhase =
    isClient && bypassInitial && manualReplayCount === 0 ? 'dismissed' : phase;
  const isPlaying = effectivePhase === 'playing';
  const isVisible = effectivePhase !== 'dismissed';

  const dismissIntro = React.useCallback(() => {
    clearTimers();
    markIntroSeen();
    setPhase((prev) => {
      if (prev === 'dismissed') return prev;
      return 'fading';
    });
    fadeTimerRef.current = window.setTimeout(() => {
      setPhase('dismissed');
      onCompleteRef.current?.();
    }, FADE_DURATION_MS);
  }, [clearTimers]);

  // Synchronize parent WebGL governance flag so GlassFold never competes with the intro shader.
  React.useEffect(() => {
    if (!isClient) return;
    onIntroStateChangeRef.current?.(isPlaying);
  }, [isClient, isPlaying]);

  // Support programmatic replay trigger from header/navigation.
  React.useEffect(() => {
    if (replayTrigger > 0 && replayTrigger !== prevReplayTriggerRef.current) {
      prevReplayTriggerRef.current = replayTrigger;
      clearTimers();
      queueMicrotask(() => {
        setManualReplayCount((c) => c + 1);
        setPhase('playing');
      });
    }
  }, [replayTrigger, clearTimers]);

  // Keyboard shortcut (Escape) + failsafe ceiling so intro never stalls.
  React.useEffect(() => {
    if (!isClient || !isPlaying) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dismissIntro();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    failsafeTimerRef.current = window.setTimeout(() => {
      dismissIntro();
    }, FAILSAFE_TIMEOUT_MS);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (failsafeTimerRef.current !== null) {
        window.clearTimeout(failsafeTimerRef.current);
        failsafeTimerRef.current = null;
      }
    };
  }, [isClient, isPlaying, dismissIntro]);

  React.useEffect(() => clearTimers, [clearTimers]);

  return (
    <div
      id="intro"
      role="region"
      aria-label="Portfolio intro sequence"
      aria-hidden={!isVisible}
      className={cn(
        'fixed inset-0 z-50 overflow-hidden bg-[#05070D] transition-opacity duration-500 ease-out',
        effectivePhase === 'playing' && 'opacity-100 pointer-events-auto',
        effectivePhase === 'fading' && 'opacity-0 pointer-events-none',
        effectivePhase === 'dismissed' && 'opacity-0 pointer-events-none invisible',
        className,
      )}
    >
      {/* Subtle atmospheric cobalt depth glow behind the WebGL2 droplet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(56% 52% at 50% 48%, rgba(30, 60, 200, 0.22) 0%, rgba(150, 215, 255, 0.05) 38%, rgba(5, 7, 13, 0) 74%)',
        }}
      />

      {/* WebGL2 Liquid Glass Monogram Reveal (~2.9s at speed=1.2) */}
      {isClient && isVisible && (
        <DynamicLiquidGlassReveal
          look="dark"
          background="#05070D"
          plateColor="#0A1020"
          logoColor="#96D7FF"
          tileSize={232}
          logoScale={0.56}
          finalScale={0.78}
          loop={false}
          speed={1.2}
          replayKey={manualReplayCount}
          replayOnClick={false}
          label={`${profileData.brandMark} monogram reveal`}
          onComplete={dismissIntro}
          className="h-full w-full"
        />
      )}

      {/* Editorial Brand Identity & Telemetry Caption */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between px-6 py-7 sm:px-10 sm:py-9">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between text-[11px] font-mono tracking-[0.22em] text-[#9BA7BB]/80 uppercase">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#96D7FF] shadow-[0_0_10px_#96D7FF]" />
            <span>{profileData.brandMark}</span>
          </span>
          <span className="hidden sm:inline">{profileData.roleTag}</span>
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 flex flex-col items-center px-6 text-center"
          style={{ top: 'calc(50% + clamp(118px, 19vh, 156px))' }}
        >
          <p className="font-mono text-xs font-medium tracking-[0.34em] text-[#F5F7FC] uppercase sm:text-sm">
            {profileData.brandMark}
          </p>
          <p className="mt-1.5 font-mono text-[10px] tracking-[0.24em] text-[#9BA7BB] uppercase">
            {profileData.displayName}
          </p>
        </div>

        <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#9BA7BB]/70 uppercase">
            LIQUID GLASS // INIT
          </span>

          <button
            type="button"
            onClick={dismissIntro}
            disabled={!isPlaying}
            tabIndex={isPlaying ? 0 : -1}
            aria-label="Skip intro sequence"
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/8 px-4 py-2 font-mono text-xs tracking-[0.16em] text-[#F5F7FC] uppercase backdrop-blur-md transition-colors duration-200 hover:border-[#96D7FF]/60 hover:bg-[#1E3CC8]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96D7FF]"
          >
            <span>Skip Intro</span>
            <span className="hidden rounded border border-white/20 px-1.5 py-0.5 text-[10px] text-[#9BA7BB] sm:inline-block">
              ESC
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default IntroSequence;
