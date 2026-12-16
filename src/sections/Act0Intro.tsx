import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PortraitFrame } from '../components/PortraitFrame';

interface Act0IntroProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

export function Act0Intro({ onRevealStart, onComplete }: Act0IntroProps) {
  const prefersReduced = useReducedMotion();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const viewfinderRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [counter, setCounter] = useState(0);
  const completedRef = useRef(false);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    timelineRef.current?.kill();
    onRevealStart();
    onComplete();
  };

  useEffect(() => {
    if (prefersReduced) {
      finish();
    }
  }, [prefersReduced]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        finish();
      }
    };
    const onWheel = () => finish();

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('wheel', onWheel, { passive: true, once: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('wheel', onWheel);
    };
  }, []);

  useLayoutEffect(() => {
    if (prefersReduced) return;

    const overlay = overlayRef.current;
    const line = lineRef.current;
    const viewfinder = viewfinderRef.current;
    if (!overlay || !line || !viewfinder) return;

    const ctx = gsap.context(() => {
      const progress = { value: 0 };

      const tl = gsap.timeline({
        onComplete: () => finish(),
      });
      timelineRef.current = tl;

      tl.fromTo(
        line,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.65, ease: 'power3.out' },
        0
      )
        .fromTo(
          viewfinder,
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' },
          0.05
        )
        .to(
          progress,
          {
            value: 100,
            duration: 0.9,
            ease: 'power2.inOut',
            onUpdate: () => setCounter(Math.round(progress.value)),
          },
          0.05
        )
        .to(
          viewfinder,
          {
            opacity: 0,
            scale: 1.03,
            duration: 0.2,
            ease: 'power2.in',
          },
          0.9
        )
        .to(
          overlay,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.52,
            ease: 'power4.inOut',
            onStart: () => onRevealStart(),
          },
          0.95
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-label="Personal Portfolio Introduction — Click or press Escape to skip"
      onClick={finish}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-aperture)' as unknown as number,
        backgroundColor: 'var(--bg-void)',
        color: 'var(--ink-bone)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        clipPath: 'inset(0% 0% 0% 0%)',
        padding: 'var(--gutter)',
        cursor: 'pointer',
      }}
    >
      <div
        className="font-mono-telemetry"
        style={{
          position: 'absolute',
          top: 'calc(var(--hud-pad) + env(safe-area-inset-top, 0px))',
          left: 'var(--hud-pad)',
          color: 'var(--ink-ash)',
        }}
      >
        {PROFILE.fullName} // {PROFILE.brandPrimary}
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
        className="font-mono-telemetry"
        style={{
          position: 'absolute',
          top: 'calc(var(--hud-pad) + env(safe-area-inset-top, 0px))',
          right: 'var(--hud-pad)',
          minHeight: '44px',
          display: 'inline-flex',
          alignItems: 'center',
          backgroundColor: 'rgba(17, 17, 20, 0.9)',
          color: 'var(--signal-sulfur)',
          padding: '0.55rem 1rem',
          border: '1px solid rgba(217, 255, 0, 0.45)',
          borderRadius: '999px',
        }}
      >
        SKIP INTRO →
      </button>

      {/* Darkroom Portrait Calibration Viewfinder */}
      <div
        ref={viewfinderRef}
        style={{
          width: 'clamp(165px, 22vw, 230px)',
          aspectRatio: '3 / 4',
          marginBottom: '1.5rem',
          border: '1px solid rgba(234, 230, 220, 0.2)',
          borderRadius: '3px',
          overflow: 'hidden',
        }}
      >
        <PortraitFrame
          src={PROFILE.portraits.hero.src}
          alt={PROFILE.portraits.hero.alt}
          slot="00"
          label={PROFILE.brandSecondary.toUpperCase()}
          dropHint={PROFILE.location}
          objectPosition={PROFILE.portraits.hero.objectPosition}
          compact
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      <div
        ref={lineRef}
        style={{
          width: 'clamp(200px, 34vw, 380px)',
          height: '1px',
          backgroundColor: 'var(--signal-sulfur)',
          transformOrigin: 'center center',
        }}
      />

      <div
        style={{
          width: 'clamp(200px, 34vw, 380px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '0.85rem',
        }}
      >
        <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
          TAP OR SCROLL TO SKIP
        </span>
        <span
          className="font-mono-telemetry"
          style={{ color: 'var(--signal-sulfur)', fontSize: '0.85rem' }}
        >
          {String(counter).padStart(3, '0')}%
        </span>
      </div>
    </div>
  );
}
