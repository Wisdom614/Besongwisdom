import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CAPABILITIES, type CapabilityItem } from '../data/capabilities';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Act3Capabilities() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const stageBodyRef = useRef<HTMLDivElement | null>(null);
  const prevXRef = useRef<number>(0);

  const { setActiveAct, refreshScrollTrigger } = useSmoothScroll();
  const prefersReduced = useReducedMotion();

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileOpenIdx, setMobileOpenIdx] = useState<number | null>(0);
  const [displayedCap, setDisplayedCap] = useState<CapabilityItem>(CAPABILITIES[0]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveAct(3),
        onEnterBack: () => setActiveAct(3),
      });

      const rules = section.querySelectorAll<HTMLElement>('.cap-hairline');
      gsap.fromTo(
        rules,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            once: true,
          },
        }
      );
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveAct(3),
        onEnterBack: () => setActiveAct(3),
      });
    });

    return () => mm.revert();
  }, [setActiveAct]);

  // Desktop cursor-tracked floating architectural schematic stage
  useEffect(() => {
    if (prefersReduced) return;
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const isDesktopFine = window
      .matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)')
      .matches;
    if (!isDesktopFine) return;

    const stage = stageRef.current;
    const section = sectionRef.current;
    if (!stage || !section) return;

    const xTo = gsap.quickTo(stage, 'x', { duration: 0.42, ease: 'power3.out' });
    const yTo = gsap.quickTo(stage, 'y', { duration: 0.42, ease: 'power3.out' });
    const rotTo = gsap.quickTo(stage, 'rotation', { duration: 0.5, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      const dx = e.clientX - prevXRef.current;
      prevXRef.current = e.clientX;
      const clampedX = Math.min(e.clientX + 34, window.innerWidth - 345);
      const clampedY = Math.max(24, Math.min(e.clientY - 170, window.innerHeight - 375));
      xTo(clampedX);
      yTo(clampedY);
      rotTo(gsap.utils.clamp(-5, 5, dx * 0.22));
    };

    section.addEventListener('pointermove', onMove, { passive: true });
    return () => section.removeEventListener('pointermove', onMove);
  }, [prefersReduced]);

  useEffect(() => {
    if (hoveredIdx === null) return;
    setDisplayedCap(CAPABILITIES[hoveredIdx]);

    const body = stageBodyRef.current;
    if (body && !prefersReduced) {
      gsap.fromTo(
        body,
        { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          duration: 0.42,
          ease: 'power3.out',
        }
      );
    }
  }, [hoveredIdx, prefersReduced]);

  const handleMobileToggle = (idx: number) => {
    setMobileOpenIdx((prev) => (prev === idx ? null : idx));
    window.setTimeout(() => refreshScrollTrigger(), 340);
  };

  return (
    <section
      id="act-capabilities"
      ref={sectionRef}
      aria-label="Act 03 — Technical Capabilities"
      style={{
        position: 'relative',
        width: '100%',
        backgroundColor: 'var(--bg-bone)',
        color: 'var(--ink-charcoal)',
        borderTop: '1px solid var(--hairline-light)',
        padding: 'clamp(5rem, 11vh, 8.5rem) var(--gutter)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '1.25rem',
          marginBottom: 'clamp(2.5rem, 6vh, 4.5rem)',
        }}
      >
        <div>
          <span className="pill-telemetry">
            <span className="dot-live" aria-hidden="true" />
            03 / TECHNICAL CAPABILITIES
          </span>
          <h2 className="font-display" style={{ fontSize: 'var(--text-chapter)', marginTop: '0.9rem' }}>
            WHAT I{' '}
            <span
              className="font-serif-editorial"
              style={{ fontStyle: 'italic', fontWeight: 400 }}
            >
              Build
            </span>
          </h2>
        </div>

        <p style={{ maxWidth: '44ch', fontSize: 'var(--text-body)', color: '#1A1917', lineHeight: 1.65 }}>
          Across web platforms, mobile interfaces, automation workflows, and creative motion, I
          focus on shipping reliable solutions tailored to real business needs.
        </p>
      </div>

      {/* Capabilities Ledger */}
      <div onMouseLeave={() => setHoveredIdx(null)} style={{ position: 'relative' }}>
        {CAPABILITIES.map((cap, idx) => {
          const isHovered = hoveredIdx === idx;
          const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
          const isMobileOpen = mobileOpenIdx === idx;

          return (
            <div
              key={cap.index}
              style={{
                opacity: isDimmed ? 0.44 : 1,
                transition: 'opacity 0.3s ease',
              }}
            >
              <div className="cap-hairline" aria-hidden="true" />

              <button
                type="button"
                className="cap-row-btn"
                data-cursor="INSPECT"
                aria-expanded={isMobileOpen}
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                onClick={() => handleMobileToggle(idx)}
              >
                <div className="cap-row-left">
                  <span
                    className={`font-mono-telemetry cap-index ${
                      isHovered || isMobileOpen ? 'cap-index--active' : ''
                    }`}
                  >
                    {cap.index}
                  </span>

                  <div className="cap-roll-mask">
                    <div
                      className={`cap-roll-track ${isHovered ? 'cap-roll-track--active' : ''}`}
                    >
                      <span className="font-display cap-label-primary">{cap.title}</span>
                      <span className="font-serif-editorial cap-label-italic" aria-hidden="true">
                        {cap.italicEcho}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="cap-row-right">
                  <span className="font-mono-telemetry cap-scope">{cap.scope}</span>
                  <span className="font-mono-telemetry cap-mobile-indicator">
                    {isMobileOpen ? '[ − ]' : '[ + ]'}
                  </span>
                </div>
              </button>

              {/* Mobile Accordion Details */}
              <div
                className={`cap-mobile-panel ${isMobileOpen ? 'cap-mobile-panel--open' : ''}`}
              >
                <div className="cap-mobile-inner">
                  <div className="cap-mobile-content">
                    <p style={{ fontSize: '1rem', color: '#1A1917', lineHeight: 1.66 }}>
                      {cap.description}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                      {cap.stack.map((tech) => (
                        <span key={tech} className="pill-telemetry">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <div className="cap-hairline" aria-hidden="true" />
      </div>

      {/* Desktop Floating Preview Card (Zero GSAP/React transform conflict) */}
      <div
        ref={stageRef}
        aria-hidden="true"
        className="cap-floating-stage"
        style={{
          opacity: hoveredIdx !== null ? 1 : 0,
        }}
      >
        <div
          className="cap-floating-scale"
          style={{
            transform: hoveredIdx !== null ? 'scale(1)' : 'scale(0.92)',
          }}
        >
          <div ref={stageBodyRef} className="cap-floating-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
                CAP // {displayedCap.index}
              </span>
              <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)', fontSize: '10.5px' }}>
                WISEDEV
              </span>
            </div>

            <div>
              <h3
                className="font-serif-editorial"
                style={{ fontStyle: 'italic', fontSize: '2rem', lineHeight: 1.05, marginBottom: '0.7rem' }}
              >
                {displayedCap.italicEcho}
              </h3>
              <p style={{ fontSize: '0.94rem', color: 'rgba(234, 230, 220, 0.88)', lineHeight: 1.56 }}>
                {displayedCap.description}
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.4rem',
                borderTop: '1px solid var(--hairline-dark)',
                paddingTop: '0.8rem',
              }}
            >
              {displayedCap.stack.map((item) => (
                <span
                  key={item}
                  className="font-mono-telemetry"
                  style={{
                    fontSize: '10px',
                    padding: '0.24rem 0.55rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(234, 230, 220, 0.24)',
                    color: 'var(--ink-bone)',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cap-hairline {
          width: 100%;
          height: 1px;
          background-color: var(--hairline-light);
          transform-origin: left center;
        }
        .cap-row-btn {
          width: 100%;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(220px, 28%);
          align-items: center;
          gap: 1.5rem 2.5rem;
          padding: clamp(1.85rem, 3.6vh, 2.85rem) 0;
          text-align: left;
          color: var(--ink-charcoal);
        }
        .cap-row-left {
          display: flex;
          align-items: center;
          gap: clamp(1rem, 2.4vw, 2.2rem);
          min-width: 0;
        }
        .cap-index {
          flex-shrink: 0;
          padding: 0.36rem 0.68rem;
          border-radius: 999px;
          border: 1px solid rgba(13, 13, 15, 0.26);
          transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
        }
        .cap-index--active {
          background-color: var(--bg-void);
          color: var(--signal-sulfur);
          border-color: var(--bg-void);
        }
        .cap-roll-mask {
          height: clamp(2.15rem, 4.3vw, 4.35rem);
          overflow: hidden;
          min-width: 0;
        }
        .cap-roll-track {
          display: flex;
          flex-direction: column;
          transition: transform 0.52s var(--ease-editorial);
        }
        .cap-roll-track--active {
          transform: translateY(-50%);
        }
        .cap-label-primary,
        .cap-label-italic {
          height: clamp(2.15rem, 4.3vw, 4.35rem);
          display: flex;
          align-items: center;
          font-size: clamp(1.5rem, 3.55vw, 3.8rem);
          line-height: 1;
          white-space: nowrap;
        }
        .cap-label-italic {
          font-style: italic;
          color: var(--bg-void);
        }
        .cap-row-right {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 1rem;
        }
        .cap-scope {
          color: #262522;
          font-size: 0.82rem;
          text-align: right;
          line-height: 1.52;
          white-space: normal;
        }
        .cap-mobile-indicator {
          display: none;
          color: var(--ink-charcoal);
        }

        .cap-floating-stage {
          position: fixed;
          top: 0;
          left: 0;
          width: 324px;
          height: 350px;
          pointer-events: none;
          z-index: var(--z-floating-stage);
          transition: opacity 0.28s ease;
        }
        .cap-floating-scale {
          width: 100%;
          height: 100%;
          transition: transform 0.4s var(--ease-editorial);
        }
        .cap-floating-card {
          width: 100%;
          height: 100%;
          background-color: var(--bg-void);
          color: var(--ink-bone);
          border: 1px solid rgba(217, 255, 0, 0.28);
          border-radius: 4px;
          padding: 1.45rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.38);
        }
        .cap-mobile-panel {
          display: none;
        }

        @media (max-width: 1199px) {
          .cap-row-btn {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
          .cap-row-right {
            justify-content: flex-start;
            padding-left: calc(2.4rem + 1vw);
          }
          .cap-scope {
            text-align: left;
          }
        }

        @media (max-width: 1023px) {
          .cap-floating-stage,
          .cap-scope {
            display: none;
          }
          .cap-row-btn {
            grid-template-columns: 1fr auto;
            align-items: center;
            min-height: 68px;
            padding: 1.35rem 0;
          }
          .cap-row-right {
            padding-left: 0;
            justify-content: flex-end;
          }
          .cap-roll-mask {
            height: auto;
            overflow: visible;
          }
          .cap-label-primary {
            height: auto;
            white-space: normal;
            font-size: clamp(1.42rem, 5.8vw, 2.25rem);
            line-height: 1.05;
          }
          .cap-label-italic {
            display: none;
          }
          .cap-mobile-indicator {
            display: inline-block;
            flex-shrink: 0;
          }
          .cap-roll-track--active {
            transform: none;
          }
          .cap-mobile-panel {
            display: grid;
            grid-template-rows: 0fr;
            transition: grid-template-rows 0.42s var(--ease-editorial);
          }
          .cap-mobile-panel--open {
            grid-template-rows: 1fr;
          }
          .cap-mobile-inner {
            overflow: hidden;
          }
          .cap-mobile-content {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            padding-bottom: 1.65rem;
          }
        }
      `}</style>
    </section>
  );
}
