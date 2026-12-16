import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { APPROACH_STAGES } from '../data/capabilities';
import { useSmoothScroll } from '../context/SmoothScrollContext';

export function Act5Approach() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spineFillRef = useRef<HTMLDivElement | null>(null);
  const { setActiveAct } = useSmoothScroll();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const spineFill = spineFillRef.current;
    if (!section || !spineFill) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveAct(5),
        onEnterBack: () => setActiveAct(5),
      });

      gsap.fromTo(
        spineFill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.approach-list',
            start: 'top 72%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        }
      );

      const stages = section.querySelectorAll<HTMLElement>('.approach-stage');
      stages.forEach((stage) => {
        gsap.fromTo(
          stage,
          { opacity: 0.25, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stage,
              start: 'top 78%',
              once: true,
            },
          }
        );
      });
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveAct(5),
        onEnterBack: () => setActiveAct(5),
      });
    });

    return () => mm.revert();
  }, [setActiveAct]);

  return (
    <section
      id="act-approach"
      ref={sectionRef}
      aria-label="Act 05 — How I Approach Building Solutions"
      style={{
        position: 'relative',
        width: '100%',
        backgroundColor: 'var(--bg-bone)',
        color: 'var(--ink-charcoal)',
        padding: 'clamp(5rem, 11vh, 8.5rem) var(--gutter)',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '1.25rem',
          borderBottom: '1px solid var(--hairline-light)',
          paddingBottom: '1.5rem',
          marginBottom: 'clamp(2.5rem, 6vh, 4.5rem)',
        }}
      >
        <div>
          <span className="pill-telemetry">
            <span className="dot-live" aria-hidden="true" />
            05 / ENGINEERING APPROACH
          </span>
          <h2 className="font-display" style={{ fontSize: 'var(--text-chapter)', marginTop: '0.9rem' }}>
            HOW I{' '}
            <span
              className="font-serif-editorial"
              style={{ fontStyle: 'italic', fontWeight: 400 }}
            >
              Solve
            </span>
          </h2>
        </div>

        <p style={{ maxWidth: '42ch', fontSize: 'var(--text-body)', color: '#1A1917', lineHeight: 1.65 }}>
          A disciplined four-stage process connecting real-world observation to resilient code
          and clean digital execution.
        </p>
      </div>

      {/* Scrubbed Architectural Progression Spine + 4 Stages */}
      <div className="approach-blueprint">
        <div className="approach-spine-track" aria-hidden="true">
          <div ref={spineFillRef} className="approach-spine-fill" />
        </div>

        <div className="approach-list">
          {APPROACH_STAGES.map((item) => (
            <article key={item.step} className="approach-stage">
              <div className="approach-stage-meta">
                <span className="pill-telemetry">PHASE {item.step}</span>
                <span
                  className="font-serif-editorial"
                  style={{ fontStyle: 'italic', fontSize: '1.25rem', color: '#2A2925' }}
                >
                  {item.principle}
                </span>
              </div>

              <h3 className="font-display approach-stage-title">{item.title}</h3>
              <p className="approach-stage-summary">{item.summary}</p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .approach-blueprint {
          position: relative;
          display: grid;
          grid-template-columns: 18px 1fr;
          gap: clamp(1.25rem, 3.5vw, 3rem);
          align-items: stretch;
        }
        .approach-spine-track {
          position: relative;
          width: 3px;
          justify-self: center;
          background-color: rgba(13, 13, 15, 0.12);
          border-radius: 3px;
          overflow: hidden;
        }
        .approach-spine-fill {
          width: 100%;
          height: 100%;
          background: linear-gradient(180deg, #060607 0%, #060607 78%, #d9ff00 100%);
          transform-origin: top center;
        }
        .approach-list {
          display: grid;
          gap: clamp(2.5rem, 5vh, 4rem);
        }
        .approach-stage {
          border-bottom: 1px solid var(--hairline-light);
          padding-bottom: clamp(1.75rem, 3.5vh, 2.75rem);
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .approach-stage:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .approach-stage-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.75rem 1.25rem;
        }
        .approach-stage-title {
          font-size: clamp(1.55rem, 3.2vw, 3.1rem);
          line-height: 0.98;
          margin-top: 0.25rem;
        }
        .approach-stage-summary {
          max-width: 58ch;
          font-size: var(--text-body);
          color: #1A1917;
          line-height: 1.72;
        }
      `}</style>
    </section>
  );
}
