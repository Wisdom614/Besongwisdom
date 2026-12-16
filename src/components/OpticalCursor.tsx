import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function OpticalCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [isLensActive, setIsLensActive] = useState(false);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined' || !window.matchMedia) {
      setEnabled(false);
      document.body.classList.remove('has-optical-cursor');
      return;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => {
      setEnabled(mq.matches);
      if (mq.matches) {
        document.body.classList.add('has-optical-cursor');
      } else {
        document.body.classList.remove('has-optical-cursor');
      }
    };

    sync();
    mq.addEventListener('change', sync);

    return () => {
      mq.removeEventListener('change', sync);
      document.body.classList.remove('has-optical-cursor');
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.34, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.34, ease: 'power3.out' });

    let visible = false;

    const handleMove = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
      }
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest<HTMLElement>('[data-cursor]');
      if (cursorHost) {
        const text = cursorHost.getAttribute('data-cursor') || '';
        setLabel(text);
        setIsLensActive(Boolean(text));
      } else {
        setLabel('');
        setIsLensActive(false);
      }
    };

    const handleLeave = () => {
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" style={{ pointerEvents: 'none' }}>
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isLensActive ? '0px' : '7px',
          height: isLensActive ? '0px' : '7px',
          borderRadius: '50%',
          backgroundColor: 'var(--signal-sulfur)',
          transform: 'translate(-50%, -50%)',
          zIndex: 'var(--z-cursor)' as unknown as number,
          pointerEvents: 'none',
          opacity: 0,
          transition: 'width 0.22s ease, height 0.22s ease',
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isLensActive ? '92px' : '34px',
          height: isLensActive ? '92px' : '34px',
          borderRadius: '50%',
          border: isLensActive
            ? '1px solid var(--signal-sulfur)'
            : '1px solid rgba(234, 230, 220, 0.45)',
          backgroundColor: isLensActive ? 'rgba(6, 6, 7, 0.86)' : 'transparent',
          backdropFilter: isLensActive ? 'blur(8px)' : 'none',
          transform: 'translate(-50%, -50%)',
          zIndex: 'var(--z-cursor)' as unknown as number,
          pointerEvents: 'none',
          opacity: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition:
            'width 0.35s var(--ease-editorial), height 0.35s var(--ease-editorial), background-color 0.25s ease, border-color 0.25s ease',
        }}
      >
        {isLensActive && (
          <span
            className="font-mono-telemetry"
            style={{
              color: 'var(--signal-sulfur)',
              fontSize: '10.5px',
              letterSpacing: '0.14em',
              textAlign: 'center',
              padding: '0 6px',
            }}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
