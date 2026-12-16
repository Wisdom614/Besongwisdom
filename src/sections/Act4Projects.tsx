import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, type ProjectCaseStudy } from '../data/projects';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { ProjectVisualPlate } from '../components/ProjectVisualPlate';

export interface SelectedProjectPayload {
  project: ProjectCaseStudy;
  rect: DOMRect;
  borderRadius: string;
}

interface Act4ProjectsProps {
  onSelectProject: (payload: SelectedProjectPayload) => void;
}

export function Act4Projects({ onSelectProject }: Act4ProjectsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const axisLineRef = useRef<HTMLDivElement | null>(null);

  const { setActiveAct, velocityRef } = useSmoothScroll();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0);

  const hoveredProject = PROJECTS.find((p) => p.id === hoveredId) ?? null;
  const activeBgTint = hoveredProject ? hoveredProject.ambientTint : 'var(--bg-void)';

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    const track = trackRef.current;
    if (!section || !pinEl || !track) return;

    const mm = gsap.matchMedia();

    // DESKTOP: Pinned Horizontal Exhibition Gallery
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveAct(4),
        onEnterBack: () => setActiveAct(4),
      });

      if (axisLineRef.current) {
        gsap.fromTo(
          axisLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }

      const getTravel = () => Math.max(1, track.scrollWidth - window.innerWidth);

      const horizontalTween = gsap.to(track, {
        x: () => -getTravel(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: () => `+=${getTravel()}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const nextIdx = Math.min(
              PROJECTS.length - 1,
              Math.floor(self.progress * PROJECTS.length)
            );
            setActiveProjectIndex(nextIdx);
          },
        },
      });

      // Internal window parallax inside each project mask
      const innerMedia = track.querySelectorAll<HTMLElement>('.proj-parallax-media');
      innerMedia.forEach((media) => {
        gsap.fromTo(
          media,
          { xPercent: -7 },
          {
            xPercent: 7,
            ease: 'none',
            scrollTrigger: {
              trigger: media.closest('.proj-card') as HTMLElement,
              containerAnimation: horizontalTween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });

      // Ghost index numerals drifting behind each project
      const numerals = track.querySelectorAll<HTMLElement>('.proj-ghost-numeral');
      numerals.forEach((num) => {
        gsap.fromTo(
          num,
          { xPercent: 18 },
          {
            xPercent: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: num.closest('.proj-card') as HTMLElement,
              containerAnimation: horizontalTween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });

      // TaskFlow Layered Diptych secondary inset parallax
      const diptychInset = track.querySelector<HTMLElement>('.proj-diptych-inset');
      if (diptychInset) {
        gsap.fromTo(
          diptychInset,
          { xPercent: 16 },
          {
            xPercent: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: diptychInset.closest('.proj-card') as HTMLElement,
              containerAnimation: horizontalTween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      }

      // Damped Lenis velocity skew
      const skewTo = gsap.quickTo(track, 'skewX', { duration: 0.45, ease: 'power3.out' });
      const tickSkew = () => {
        const clamped = gsap.utils.clamp(-2.4, 2.4, (velocityRef.current || 0) * -0.05);
        skewTo(clamped);
      };
      gsap.ticker.add(tickSkew);

      return () => {
        gsap.ticker.remove(tickSkew);
        gsap.set(track, { skewX: 0, x: 0 });
      };
    });

    // MOBILE & REDUCED MOTION: Deliberate Vertical Filmstrip Deck
    mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveAct(4),
        onEnterBack: () => setActiveAct(4),
      });

      const cards = section.querySelectorAll<HTMLElement>('.proj-card');
      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveProjectIndex(index),
          onEnterBack: () => setActiveProjectIndex(index),
        });

        const media = card.querySelector<HTMLElement>('.proj-parallax-media');
        if (media && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          gsap.fromTo(
            media,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    });

    return () => mm.revert();
  }, [setActiveAct, velocityRef]);

  useEffect(() => {
    const progressEl = progressBarRef.current;
    if (!progressEl) return;
    if (window.innerWidth < 1024) {
      progressEl.style.transform = `scaleX(${(activeProjectIndex + 1) / PROJECTS.length})`;
    }
  }, [activeProjectIndex]);

  const handleOpen = (project: ProjectCaseStudy, targetEl: HTMLElement | null) => {
    const frameEl = targetEl?.querySelector<HTMLElement>('.proj-primary-frame') ?? targetEl;
    if (!frameEl) return;
    const rect = frameEl.getBoundingClientRect();
    const styles = window.getComputedStyle(frameEl);
    onSelectProject({
      project,
      rect,
      borderRadius: styles.borderRadius || '0px',
    });
  };

  const activeProject = PROJECTS[activeProjectIndex] ?? PROJECTS[0];

  return (
    <section
      id="act-projects"
      ref={sectionRef}
      aria-label="Act 04 — Selected Projects"
      style={{
        position: 'relative',
        width: '100%',
        backgroundColor: activeBgTint,
        color: 'var(--ink-bone)',
        transition: 'background-color 0.65s var(--ease-editorial)',
      }}
    >
      {/* Chapter Header */}
      <div
        style={{
          padding: 'clamp(4rem, 9vh, 6.5rem) var(--gutter) clamp(2rem, 4vh, 3rem)',
          borderBottom: '1px solid var(--hairline-dark)',
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          alignItems: 'end',
          gap: '1.5rem',
        }}
      >
        <div>
          <span className="pill-telemetry" style={{ marginBottom: '1.2rem' }}>
            <span className="dot-live" aria-hidden="true" />
            04 / SELECTED PROJECTS
          </span>
          <h2 className="font-display" style={{ fontSize: 'var(--text-chapter)', marginTop: '0.85rem' }}>
            SHIPPED{' '}
            <span
              className="font-serif-editorial"
              style={{ fontStyle: 'italic', fontWeight: 400 }}
            >
              Systems
            </span>
          </h2>
        </div>

        <div
          ref={axisLineRef}
          aria-hidden="true"
          className="proj-axis-rule"
          style={{
            width: '1px',
            height: 'clamp(44px, 7vh, 76px)',
            backgroundColor: 'var(--signal-sulfur)',
            transformOrigin: 'top center',
          }}
        />
      </div>

      {/* Pinned Gallery Stage */}
      <div ref={pinRef} className="proj-pin-stage">
        <div className="proj-rail">
          <div className="font-mono-telemetry" style={{ color: 'var(--ink-bone)' }}>
            <span style={{ color: 'var(--signal-sulfur)' }}>BUILD {activeProject.reel}</span>
            <span style={{ color: 'var(--ink-ash)' }}>
              {' '}
              / 0{PROJECTS.length} — {activeProject.name}
            </span>
          </div>
          <div
            style={{
              flex: 1,
              maxWidth: '280px',
              height: '2px',
              backgroundColor: 'rgba(234, 230, 220, 0.14)',
              overflow: 'hidden',
            }}
          >
            <div
              ref={progressBarRef}
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: 'var(--signal-sulfur)',
                transformOrigin: 'left center',
                transform: 'scaleX(0.33)',
              }}
            />
          </div>
        </div>

        <div ref={trackRef} className="proj-track">
          {PROJECTS.map((project) => {
            const isDimmed = hoveredId !== null && hoveredId !== project.id;

            return (
              <article
                key={project.id}
                className={`proj-card proj-card--${project.silhouette}`}
                style={{
                  opacity: isDimmed ? 0.32 : 1,
                  transition: 'opacity 0.4s ease',
                }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <span className="proj-ghost-numeral font-display" aria-hidden="true">
                  {project.reel}
                </span>

                <button
                  type="button"
                  className="proj-trigger"
                  data-cursor="CASE ↗"
                  aria-label={`Open case study ${project.reel}: ${project.name}`}
                  onClick={(e) => handleOpen(project, e.currentTarget)}
                >
                  <div className={`proj-primary-frame proj-frame--${project.silhouette}`}>
                    {project.silhouette === 'diptych' ? (
                      <>
                        <div className="proj-diptych-base">
                          <div className="proj-parallax-media" style={{ width: '116%', height: '100%' }}>
                            <ProjectVisualPlate project={project} variant="main" />
                          </div>
                        </div>
                        <div className="proj-diptych-inset" aria-hidden="true">
                          <ProjectVisualPlate project={project} variant="detail" />
                        </div>
                      </>
                    ) : (
                      <div className="proj-parallax-media" style={{ width: '116%', height: '100%' }}>
                        <ProjectVisualPlate project={project} variant="main" />
                      </div>
                    )}
                  </div>

                  <div className="proj-caption">
                    <div className="proj-caption-top">
                      <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
                        BUILD {project.reel} // {project.role}
                      </span>
                      <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
                        {project.context}
                      </span>
                    </div>

                    <h3 className="proj-title font-display">{project.name}</h3>
                    <p className="proj-tagline font-serif-editorial">{project.subtitle}</p>

                    <div className="proj-briefs">
                      <p className="proj-brief-line">
                        <span className="font-mono-telemetry proj-brief-label">PROBLEM:</span>{' '}
                        {project.problemBrief}
                      </p>
                      <p className="proj-brief-line">
                        <span className="font-mono-telemetry proj-brief-label">SOLUTION:</span>{' '}
                        {project.solutionBrief}
                      </p>
                    </div>

                    <div className="proj-stack">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span key={tech} className="font-mono-telemetry proj-chip">
                          {tech}
                        </span>
                      ))}
                      <span className="font-mono-telemetry proj-open-cue">CASE STUDY ↗</span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        .proj-pin-stage {
          position: relative;
          width: 100%;
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .proj-rail {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          padding: 3.8rem var(--gutter) 0.55rem;
          z-index: 5;
        }
        .proj-track {
          display: flex;
          align-items: center;
          gap: clamp(6rem, 11vw, 12rem);
          padding: 0.75rem var(--gutter) clamp(4.6rem, 8.5vh, 5.4rem);
          width: max-content;
          will-change: transform;
        }
        .proj-card {
          position: relative;
          flex-shrink: 0;
        }
        .proj-trigger {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          text-align: left;
          width: 100%;
          color: inherit;
        }
        .proj-ghost-numeral {
          position: absolute;
          top: -0.18em;
          left: -0.06em;
          font-size: clamp(7rem, 15vw, 15rem);
          line-height: 0.8;
          color: rgba(234, 230, 220, 0.045);
          pointer-events: none;
          user-select: none;
          z-index: 1;
        }
        .proj-primary-frame {
          position: relative;
          overflow: hidden;
          background-color: var(--bg-slate);
          border: 1px solid rgba(234, 230, 220, 0.16);
          transition: border-color 0.35s ease;
        }
        .proj-trigger:hover .proj-primary-frame {
          border-color: rgba(217, 255, 0, 0.5);
        }
        .proj-parallax-media {
          transform: translateX(-4%);
        }

        /* Bespoke Asymmetric Silhouettes for the 3 Projects */
        .proj-card--monolith {
          width: clamp(380px, 37vw, 520px);
          align-self: flex-start;
        }
        .proj-frame--monolith {
          width: 100%;
          height: clamp(205px, 32vh, 360px);
          border-radius: 4px;
        }

        .proj-card--anamorphic {
          width: clamp(510px, 50vw, 740px);
          align-self: flex-end;
          margin-top: 0.5vh;
        }
        .proj-frame--anamorphic {
          width: 100%;
          height: clamp(200px, 30vh, 340px);
          border-radius: 4px;
        }

        .proj-card--diptych {
          width: clamp(470px, 46vw, 680px);
          align-self: center;
          padding-right: 6vw;
        }
        .proj-frame--diptych {
          width: 100%;
          height: clamp(205px, 31vh, 350px);
          border-radius: 4px;
          overflow: visible;
          border: none;
          background: transparent;
        }
        .proj-diptych-base {
          width: 100%;
          height: 100%;
          overflow: hidden;
          border-radius: 3px;
          border: 1px solid rgba(234, 230, 220, 0.16);
          background-color: var(--bg-slate);
        }
        .proj-diptych-inset {
          position: absolute;
          right: -5%;
          bottom: -9%;
          width: 46%;
          height: 70%;
          overflow: hidden;
          border: 1px solid rgba(217, 255, 0, 0.32);
          border-radius: 3px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.78);
          background-color: var(--bg-void);
        }

        .proj-caption {
          margin-top: 1.05rem;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }
        .proj-caption-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.45rem 0.85rem;
        }
        .proj-title {
          font-size: clamp(1.85rem, 2.8vw, 2.75rem);
          line-height: 0.96;
          margin-top: 0.15rem;
        }
        .proj-tagline {
          font-size: clamp(1.14rem, 1.5vw, 1.45rem);
          font-style: italic;
          color: rgba(234, 230, 220, 0.92);
        }
        .proj-briefs {
          display: grid;
          gap: 0.35rem;
          margin-top: 0.3rem;
          padding-top: 0.5rem;
          border-top: 1px solid rgba(234, 230, 220, 0.14);
        }
        .proj-brief-line {
          font-size: 0.93rem;
          line-height: 1.48;
          color: rgba(234, 230, 220, 0.92);
        }
        .proj-brief-label {
          color: var(--ink-ash);
          font-size: 11px;
          letter-spacing: 0.12em;
        }
        .proj-stack {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem;
          margin-top: 0.4rem;
        }
        .proj-chip {
          padding: 0.3rem 0.68rem;
          border: 1px solid rgba(234, 230, 220, 0.22);
          border-radius: 999px;
          color: rgba(234, 230, 220, 0.92);
          font-size: 11px;
        }
        .proj-open-cue {
          margin-left: auto;
          color: var(--signal-sulfur);
          padding-left: 0.5rem;
        }

        @media (max-width: 1023px) {
          .proj-axis-rule {
            display: none;
          }
          .proj-pin-stage {
            min-height: auto;
          }
          .proj-rail {
            position: sticky;
            top: 0;
            background-color: rgba(6, 6, 7, 0.92);
            backdrop-filter: blur(10px);
            border-bottom: 1px solid var(--hairline-dark);
            padding: calc(3.9rem + env(safe-area-inset-top, 0px)) var(--gutter) 0.9rem;
            z-index: 15;
          }
          .proj-track {
            width: 100%;
            flex-direction: column;
            align-items: stretch;
            gap: 5.25rem;
            padding: 2.75rem var(--gutter) 5rem;
          }
          .proj-card {
            padding-top: 1.25rem;
            border-top: 1px solid rgba(234, 230, 220, 0.1);
          }
          .proj-card:first-child {
            padding-top: 0;
            border-top: none;
          }
          .proj-card,
          .proj-card--monolith,
          .proj-card--anamorphic,
          .proj-card--diptych {
            width: 100%;
            align-self: stretch;
            margin-top: 0;
            padding-right: 0;
          }
          .proj-frame--monolith {
            height: 92vw;
            max-height: 410px;
          }
          .proj-frame--anamorphic {
            height: 60vw;
            max-height: 280px;
          }
          .proj-frame--diptych {
            height: 72vw;
            max-height: 330px;
            margin-bottom: 3.1rem;
          }
          .proj-diptych-inset {
            right: 4%;
            bottom: -10%;
            width: 44%;
            height: 64%;
          }
          .proj-parallax-media {
            width: 100% !important;
            height: 112% !important;
            transform: none;
          }
          .proj-ghost-numeral {
            font-size: 5.8rem;
            top: -0.35em;
            left: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .proj-parallax-media {
            width: 100% !important;
            height: 100% !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
