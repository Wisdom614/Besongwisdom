import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/profile';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PortraitFrame } from '../components/PortraitFrame';

interface Act1HeroProps {
  isReady: boolean;
}

export function Act1Hero({ isReady }: Act1HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tier1BackRef = useRef<HTMLDivElement | null>(null);
  const tier2BackRef = useRef<HTMLDivElement | null>(null);
  const tier1FrontRef = useRef<HTMLDivElement | null>(null);
  const tier2FrontRef = useRef<HTMLDivElement | null>(null);
  const frameShellRef = useRef<HTMLDivElement | null>(null);
  const frameTiltRef = useRef<HTMLDivElement | null>(null);
  const frameInnerRef = useRef<HTMLDivElement | null>(null);
  const metaRef = useRef<HTMLDivElement | null>(null);

  const { setActiveAct } = useSmoothScroll();
  const prefersReduced = useReducedMotion();

  // Entrance reveal synchronized with Act 0 curtain lift
  useLayoutEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      if (!isReady) {
        gsap.set('.hero-tier-inner', { yPercent: 105, opacity: 0 });
        gsap.set(frameShellRef.current, { scale: 0.9, opacity: 0 });
        gsap.set(metaRef.current, { opacity: 0, y: 14 });
        return;
      }

      gsap.fromTo(
        '.hero-tier-inner',
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.1,
          ease: 'power4.out',
          clearProps: 'transform',
        }
      );
      gsap.fromTo(
        frameShellRef.current,
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.15,
          ease: 'power3.out',
          delay: 0.08,
        }
      );
      gsap.fromTo(
        metaRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.9, delay: 0.25, ease: 'power3.out' }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isReady, prefersReduced]);

  // Desktop-only subtle damped cursor tilt on central portrait monolith
  useLayoutEffect(() => {
    if (prefersReduced) return;
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;

    const stage = stageRef.current;
    const tiltTarget = frameTiltRef.current;
    if (!stage || !tiltTarget) return;

    const xTo = gsap.quickTo(tiltTarget, 'x', { duration: 0.65, ease: 'power3.out' });
    const yTo = gsap.quickTo(tiltTarget, 'y', { duration: 0.65, ease: 'power3.out' });
    const rxTo = gsap.quickTo(tiltTarget, 'rotationX', { duration: 0.7, ease: 'power3.out' });
    const ryTo = gsap.quickTo(tiltTarget, 'rotationY', { duration: 0.7, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(nx * 22);
      yTo(ny * 16);
      ryTo(nx * 6);
      rxTo(-ny * 6);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
      rxTo(0);
      ryTo(0);
    };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);

    return () => {
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, [prefersReduced]);

  // Dominant Scroll Choreography: Lateral Name Split + Full-Bleed Portrait Expansion
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const frameShell = frameShellRef.current;
    const frameInner = frameInnerRef.current;
    if (!section || !frameShell || !frameInner) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveAct(1),
        onEnterBack: () => setActiveAct(1),
      });

      const isDesktop = window.innerWidth >= 1024;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: isDesktop ? '+=130%' : '+=95%',
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        [tier1BackRef.current, tier1FrontRef.current],
        {
          xPercent: isDesktop ? -24 : -15,
          opacity: 0.14,
          ease: 'none',
        },
        0
      )
        .to(
          [tier2BackRef.current, tier2FrontRef.current],
          {
            xPercent: isDesktop ? 24 : 15,
            opacity: 0.14,
            ease: 'none',
          },
          0
        )
        .to(
          metaRef.current,
          {
            opacity: 0,
            y: -18,
            ease: 'none',
          },
          0
        )
        .to(
          frameShell,
          {
            width: '100vw',
            height: '100dvh',
            borderRadius: '0px',
            ease: 'power2.inOut',
          },
          0.08
        )
        .fromTo(
          frameInner,
          { scale: 1.14 },
          {
            scale: 1,
            ease: 'power2.inOut',
          },
          0.08
        );
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveAct(1),
        onEnterBack: () => setActiveAct(1),
      });
    });

    return () => mm.revert();
  }, [setActiveAct]);

  return (
    <section
      id="act-overture"
      ref={sectionRef}
      aria-label="Act 01 — Besong Wisdom Hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100dvh',
        backgroundColor: 'var(--bg-void)',
        color: 'var(--ink-bone)',
        overflow: 'hidden',
      }}
    >
      <div
        ref={stageRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: '1100px',
        }}
      >
        {/* LAYER 1 (BACK): Solid Archival Bone Monumental Name */}
        <div className="hero-type-stack" style={{ zIndex: 1 }}>
          <div ref={tier1BackRef} className="hero-tier-mask">
            <h1 className="hero-tier-inner font-display hero-display-size">
              {PROFILE.firstName}
            </h1>
          </div>
          <div ref={tier2BackRef} className="hero-tier-mask">
            <div className="hero-tier-inner font-display hero-display-size">
              {PROFILE.lastName}
            </div>
          </div>
        </div>

        {/* LAYER 2 (MIDDLE): Sandwiched Editorial Portrait 01 */}
        <div
          ref={frameTiltRef}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
            pointerEvents: 'none',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            ref={frameShellRef}
            className="hero-frame-shell"
            style={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '4px',
              backgroundColor: 'var(--bg-slate)',
              boxShadow: '0 32px 90px rgba(0, 0, 0, 0.78)',
              border: '1px solid rgba(234, 230, 220, 0.16)',
            }}
          >
            <div
              ref={frameInnerRef}
              style={{ width: '100%', height: '100%' }}
            >
              <PortraitFrame
                src={PROFILE.portraits.hero.src}
                alt={PROFILE.portraits.hero.alt}
                slot={PROFILE.portraits.hero.slot}
                label={PROFILE.portraits.hero.label}
                dropHint={PROFILE.portraits.hero.dropHint}
                objectPosition={PROFILE.portraits.hero.objectPosition}
                style={{ width: '100%', height: '100%' }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(6,6,7,0.16) 0%, rgba(6,6,7,0.04) 42%, rgba(6,6,7,0.68) 100%)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </div>
        </div>

        {/* LAYER 3 (FRONT): Hollow Outline Duplicate Over Portrait */}
        <div
          aria-hidden="true"
          className="hero-type-stack hero-type-stack--outline"
          style={{ zIndex: 3, pointerEvents: 'none' }}
        >
          <div ref={tier1FrontRef} className="hero-tier-mask">
            <div className="hero-tier-inner font-display hero-display-size">
              {PROFILE.firstName}
            </div>
          </div>
          <div ref={tier2FrontRef} className="hero-tier-mask">
            <div className="hero-tier-inner font-display hero-display-size">
              {PROFILE.lastName}
            </div>
          </div>
        </div>

        {/* Bottom Identity Bar */}
        <div
          ref={metaRef}
          style={{
            position: 'absolute',
            bottom: 'clamp(4.1rem, 8.5vh, 5.6rem)',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.55rem',
            textAlign: 'center',
            width: 'min(92vw, 680px)',
            pointerEvents: 'none',
          }}
        >
          <span className="pill-telemetry">
            <span className="dot-live" aria-hidden="true" />
            {PROFILE.brandPrimary.toUpperCase()} / {PROFILE.brandSecondary.toUpperCase()} —{' '}
            {PROFILE.university.toUpperCase()}
          </span>
          <p
            style={{
              padding: '0.45rem 0.95rem',
              backgroundColor: 'rgba(6, 6, 7, 0.78)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(234, 230, 220, 0.14)',
              borderRadius: '999px',
              fontSize: 'clamp(0.9rem, 1.15vw, 1.05rem)',
              color: 'rgba(234, 230, 220, 0.96)',
              letterSpacing: '0.01em',
              lineHeight: 1.4,
            }}
          >
            {PROFILE.role}
          </p>
        </div>
      </div>

      <style>{`
        .hero-type-stack {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: clamp(0.4rem, 2vh, 1.4rem);
          padding: 0 var(--gutter);
          text-align: center;
          user-select: none;
        }
        .hero-tier-mask {
          overflow: hidden;
        }
        .hero-display-size {
          font-size: clamp(3.6rem, 15.2vw, 15.5rem);
          line-height: 0.84;
          white-space: nowrap;
        }
        .hero-type-stack--outline .hero-tier-inner {
          color: transparent;
          -webkit-text-stroke: 1.25px rgba(234, 230, 220, 0.72);
        }
        .hero-frame-shell {
          width: clamp(260px, 34vw, 470px);
          height: clamp(340px, 61vh, 650px);
        }
        @media (max-width: 1023px) {
          .hero-display-size {
            font-size: clamp(3rem, 16.2vw, 5.6rem);
          }
          .hero-frame-shell {
            width: clamp(235px, 70vw, 330px);
            height: clamp(305px, 47dvh, 430px);
          }
          .hero-type-stack--outline .hero-tier-inner {
            -webkit-text-stroke: 1px rgba(234, 230, 220, 0.78);
          }
        }
      `}</style>
    </section>
  );
}
