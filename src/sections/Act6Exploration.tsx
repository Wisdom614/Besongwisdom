import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPLORATIONS } from '../data/capabilities';
import { PROFILE } from '../data/profile';
import { useSmoothScroll } from '../context/SmoothScrollContext';

export function Act6Exploration() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const marqueeTopRef = useRef<HTMLDivElement | null>(null);
  const marqueeBotRef = useRef<HTMLDivElement | null>(null);

  const { setActiveAct, velocityRef } = useSmoothScroll();
  const [focusedId, setFocusedId] = useState<string | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const topMarquee = marqueeTopRef.current;
    const botMarquee = marqueeBotRef.current;
    if (!section || !topMarquee || !botMarquee) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveAct(6),
        onEnterBack: () => setActiveAct(6),
      });

      // Opposing velocity-sensitive kinetic marquees
      let topOffset = 0;
      let botOffset = -50;
      let lastDirection = 1;

      const tickMarquee = (_time: number, deltaTime: number) => {
        const dt = Math.min(deltaTime, 50) / 1000;
        const vel = velocityRef.current || 0;
        if (Math.abs(vel) > 0.25) {
          lastDirection = vel > 0 ? 1 : -1;
        }
        const boost = Math.min(4.2, Math.abs(vel) * 0.13);
        const speed = (2.5 + boost) * lastDirection;

        topOffset -= speed * dt;
        botOffset += speed * dt;

        if (topOffset <= -50) topOffset += 50;
        if (topOffset >= 0) topOffset -= 50;
        if (botOffset >= 0) botOffset -= 50;
        if (botOffset <= -50) botOffset += 50;

        topMarquee.style.transform = `translate3d(${topOffset}%, 0, 0)`;
        botMarquee.style.transform = `translate3d(${botOffset}%, 0, 0)`;
      };

      gsap.ticker.add(tickMarquee);

      // Multi-plane parallax across exploration cards
      const cards = section.querySelectorAll<HTMLElement>('.exp-card');
      cards.forEach((card) => {
        const speed = Number(card.dataset.speed || '1');
        const shift = (1 - speed) * 125;
        gsap.fromTo(
          card,
          { y: -shift },
          {
            y: shift,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      return () => {
        gsap.ticker.remove(tickMarquee);
      };
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveAct(6),
        onEnterBack: () => setActiveAct(6),
      });
    });

    return () => mm.revert();
  }, [setActiveAct, velocityRef]);

  const phraseA = `${PROFILE.fullName} — TECHNOLOGY × CREATIVITY × BUSINESS — `;
  const phraseB = `${PROFILE.brandPrimary.toUpperCase()} / ${PROFILE.brandSecondary.toUpperCase()} — CREATE IMPACT • BUILD SOLUTIONS — `;

  return (
    <section
      id="act-exploration"
      ref={sectionRef}
      aria-label="Act 06 — Personal Interests and Creative Exploration"
      style={{
        position: 'relative',
        zIndex: 'var(--z-curtain-cover)' as unknown as number,
        width: '100%',
        backgroundColor: 'var(--bg-void)',
        color: 'var(--ink-bone)',
        overflow: 'hidden',
        padding: 'clamp(5rem, 11vh, 8.5rem) 0 clamp(6rem, 12vh, 9.5rem)',
        boxShadow: '0 40px 90px rgba(0, 0, 0, 0.92)',
        borderBottom: '1px solid rgba(234, 230, 220, 0.14)',
      }}
    >
      <div
        style={{
          padding: '0 var(--gutter)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: 'clamp(2.5rem, 6vh, 4rem)',
        }}
      >
        <span className="pill-telemetry">
          <span className="dot-live" aria-hidden="true" />
          06 / INTERESTS &amp; EXPLORATION
        </span>
        <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
          WHERE CODE, BUSINESS &amp; CREATIVITY INTERSECT
        </span>
      </div>

      {/* Opposing Kinetic Marquees */}
      <div
        aria-hidden="true"
        style={{
          position: 'relative',
          zIndex: 2,
          padding: 'clamp(4rem, 10vh, 7.5rem) 0',
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(1.25rem, 3.2vh, 2.25rem)',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        <div style={{ overflow: 'hidden', width: '100%' }}>
          <div
            ref={marqueeTopRef}
            className="font-display exp-marquee-line"
            style={{ color: 'rgba(234, 230, 220, 0.09)' }}
          >
            <span>{phraseA}</span>
            <span>{phraseA}</span>
          </div>
        </div>

        <div style={{ overflow: 'hidden', width: '100%' }}>
          <div
            ref={marqueeBotRef}
            className="font-serif-editorial exp-marquee-line exp-marquee-line--italic"
            style={{ color: 'rgba(234, 230, 220, 0.14)' }}
          >
            <span>{phraseB}</span>
            <span>{phraseB}</span>
          </div>
        </div>
      </div>

      {/* Multi-Plane Exploration Canvas */}
      <div className="exp-collage-canvas">
        {EXPLORATIONS.map((item) => {
          const isFocused = focusedId === item.id;
          const planeZ = item.plane === 'back' ? 1 : item.plane === 'mid' ? 2 : 3;

          return (
            <article
              key={item.id}
              data-speed={item.depthSpeed}
              data-cursor="EXPLORE"
              className="exp-card"
              onMouseEnter={() => setFocusedId(item.id)}
              onMouseLeave={() => setFocusedId(null)}
              onClick={() => setFocusedId((prev) => (prev === item.id ? null : item.id))}
              style={{
                ['--exp-top' as string]: item.desktopPos.top,
                ['--exp-left' as string]: item.desktopPos.left,
                ['--exp-width' as string]: item.desktopPos.width,
                zIndex: isFocused ? 5 : planeZ,
                borderColor: isFocused
                  ? 'var(--signal-sulfur)'
                  : 'rgba(234, 230, 220, 0.16)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  className="font-mono-telemetry"
                  style={{ color: isFocused ? 'var(--signal-sulfur)' : 'var(--ink-ash)', fontSize: '10.5px' }}
                >
                  {item.code}
                </span>
                <span className="dot-live" style={{ opacity: isFocused ? 1 : 0.3 }} aria-hidden="true" />
              </div>

              <h3
                className="font-serif-editorial"
                style={{
                  fontStyle: 'italic',
                  fontSize: 'clamp(1.25rem, 1.85vw, 1.75rem)',
                  lineHeight: 1.08,
                  marginTop: '0.75rem',
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  marginTop: '0.6rem',
                  fontSize: '0.98rem',
                  color: 'rgba(234, 230, 220, 0.92)',
                  lineHeight: 1.62,
                }}
              >
                {item.note}
              </p>
            </article>
          );
        })}
      </div>

      <style>{`
        .exp-marquee-line {
          display: flex;
          width: max-content;
          white-space: nowrap;
          font-size: clamp(2.6rem, 7.6vw, 7.8rem);
          line-height: 0.92;
          will-change: transform;
        }
        .exp-marquee-line--italic {
          font-style: italic;
          font-size: clamp(2.8rem, 8vw, 8.3rem);
        }
        .exp-collage-canvas {
          position: relative;
          width: 100%;
          height: clamp(640px, 92vh, 880px);
          margin-top: clamp(-12rem, -15vh, -8rem);
        }
        .exp-card {
          position: absolute;
          top: var(--exp-top);
          left: var(--exp-left);
          width: var(--exp-width);
          background-color: rgba(17, 17, 20, 0.9);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(234, 230, 220, 0.16);
          border-radius: 4px;
          padding: 1.25rem;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7);
          transition: border-color 0.3s ease;
        }

        @media (max-width: 1023px) {
          .exp-collage-canvas {
            height: auto;
            margin-top: 1.5rem;
            padding: 0 var(--gutter);
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            align-items: start;
          }
          .exp-card {
            position: static;
            width: 100%;
          }
          .exp-card:nth-child(even) {
            margin-top: 1.75rem;
          }
        }
        @media (max-width: 600px) {
          .exp-collage-canvas {
            grid-template-columns: 1fr;
          }
          .exp-card:nth-child(even) {
            margin-top: 0;
          }
        }
      `}</style>
    </section>
  );
}
