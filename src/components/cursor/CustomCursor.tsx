// ============================================================================
// CustomCursor.tsx — Premium dual-ring cursor with states
// ============================================================================

import { useEffect, useRef, useState, useCallback } from 'react';
import { useIsTouchDevice } from '../../hooks/useMediaQuery';

type CursorState = 'default' | 'hover' | 'click' | 'text' | 'hidden';

export default function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>('default');
  const [label, setLabel] = useState('');
  const mouse = useRef({ x: -100, y: -100 });
  const outerPos = useRef({ x: -100, y: -100 });
  const innerPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);

  const animate = useCallback(() => {
    // Outer ring — slower follow
    outerPos.current.x += (mouse.current.x - outerPos.current.x) * 0.12;
    outerPos.current.y += (mouse.current.y - outerPos.current.y) * 0.12;

    // Inner dot — faster follow
    innerPos.current.x += (mouse.current.x - innerPos.current.x) * 0.25;
    innerPos.current.y += (mouse.current.y - innerPos.current.y) * 0.25;

    if (outerRef.current) {
      outerRef.current.style.transform = `translate(${outerPos.current.x}px, ${outerPos.current.y}px) translate(-50%, -50%)`;
    }
    if (innerRef.current) {
      innerRef.current.style.transform = `translate(${innerPos.current.x}px, ${innerPos.current.y}px) translate(-50%, -50%)`;
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (isTouch) return;

    const handleMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const handleDown = () => setState('click');
    const handleUp = () => setState((s) => (s === 'click' ? 'default' : s));

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest('a, button, [data-cursor="pointer"], input, textarea, select');
      const textCursor = target.closest('[data-cursor="text"]');
      const cursorLabel = target.closest<HTMLElement>('[data-cursor-label]');

      if (cursorLabel) {
        setState('text');
        setLabel(cursorLabel.dataset.cursorLabel || '');
      } else if (interactive) {
        setState('hover');
        setLabel('');
      } else if (textCursor) {
        setState('text');
        setLabel('');
      } else {
        setState('default');
        setLabel('');
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseover', handleOver, { passive: true });

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseover', handleOver);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isTouch, animate]);

  if (isTouch) return null;

  const outerSize = state === 'hover' ? 48 : state === 'click' ? 28 : state === 'text' ? 56 : 36;
  const innerSize = state === 'click' ? 3 : 6;

  return (
    <>
      {/* Outer ring */}
      <div
        ref={outerRef}
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[10000]"
        style={{
          width: outerSize,
          height: outerSize,
          borderRadius: '50%',
          border: `1.5px solid ${state === 'hover' ? 'rgba(74, 242, 200, 0.8)' : 'rgba(240, 240, 240, 0.4)'}`,
          transition: 'width 0.3s cubic-bezier(0.25, 1, 0.5, 1), height 0.3s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.3s ease',
          mixBlendMode: 'difference',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {label && (
          <span
            className="text-[10px] font-medium uppercase tracking-widest whitespace-nowrap"
            style={{
              color: 'rgba(74, 242, 200, 0.9)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {label}
          </span>
        )}
      </div>

      {/* Inner dot */}
      <div
        ref={innerRef}
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[10001]"
        style={{
          width: innerSize,
          height: innerSize,
          borderRadius: '50%',
          backgroundColor: state === 'hover' ? '#4af2c8' : '#f0f0f0',
          transition: 'width 0.2s ease, height 0.2s ease, background-color 0.2s ease',
        }}
      />
    </>
  );
}
