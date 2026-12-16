import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { PROJECTS, type ProjectCaseStudy } from '../data/projects';
import { PROFILE } from '../data/profile';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ProjectVisualPlate } from '../components/ProjectVisualPlate';

interface CaseStudyPortalProps {
  project: ProjectCaseStudy;
  originRect: DOMRect | null;
  originRadius: string;
  onClose: () => void;
  onSwitchProject: (nextProject: ProjectCaseStudy) => void;
}

export function CaseStudyPortal({
  project,
  originRect,
  originRadius,
  onClose,
  onSwitchProject,
}: CaseStudyPortalProps) {
  const portalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const heroFrameRef = useRef<HTMLDivElement | null>(null);
  const heroTitleRef = useRef<HTMLDivElement | null>(null);
  const detailPlateRef = useRef<HTMLDivElement | null>(null);
  const { pauseScroll, resumeScroll, setActiveAct, scrollToTarget } = useSmoothScroll();
  const prefersReduced = useReducedMotion();

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    pauseScroll();
    setActiveAct(4);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      resumeScroll();
      previousFocus?.focus?.();
    };
  }, [pauseScroll, resumeScroll, setActiveAct]);

  useLayoutEffect(() => {
    const portal = portalRef.current;
    const heroFrame = heroFrameRef.current;
    const heroTitle = heroTitleRef.current;
    const detailPlate = detailPlateRef.current;
    if (!portal || !heroFrame) return;

    portal.scrollTo({ top: 0 });

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(heroFrame, { clipPath: 'inset(0px 0px 0px 0px round 0px)' });
        if (heroTitle) gsap.set(heroTitle, { opacity: 1, y: 0 });
        return;
      }

      if (originRect) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const top = Math.max(0, originRect.top);
        const left = Math.max(0, originRect.left);
        const right = Math.max(0, vw - originRect.right);
        const bottom = Math.max(0, vh - originRect.bottom);

        gsap.fromTo(
          heroFrame,
          {
            clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round ${originRadius})`,
          },
          {
            clipPath: 'inset(0px 0px 0px 0px round 0px)',
            duration: 0.78,
            ease: 'power4.inOut',
          }
        );
      } else {
        gsap.fromTo(
          heroFrame,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'power4.inOut' }
        );
      }

      if (heroTitle) {
        gsap.fromTo(
          heroTitle,
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 0.7, delay: 0.35, ease: 'power3.out' }
        );
      }

      if (detailPlate) {
        gsap.fromTo(
          detailPlate,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: detailPlate,
              scroller: portal,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, portalRef);

    return () => ctx.revert();
  }, [project.id, originRect, originRadius, prefersReduced]);

  const handleClose = () => {
    const portal = portalRef.current;
    if (!portal || prefersReduced) {
      onClose();
      return;
    }

    gsap.to(portal, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: 0.52,
      ease: 'power4.inOut',
      onComplete: onClose,
    });
  };

  return (
    <div
      ref={portalRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Case Study ${project.reel}: ${project.name}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-monograph)' as unknown as number,
        backgroundColor: project.ambientTint,
        color: 'var(--ink-bone)',
        overflowY: 'auto',
        overscrollBehavior: 'contain',
        clipPath: 'inset(0% 0% 0% 0%)',
      }}
    >
      {/* Floating Case Chrome */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          padding: 'var(--hud-pad)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        <div className="pill-telemetry" style={{ pointerEvents: 'auto' }}>
          <span className="dot-live" aria-hidden="true" />
          BUILD {project.reel} // {project.name}
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={handleClose}
          data-cursor="CLOSE ×"
          className="font-mono-telemetry"
          style={{
            pointerEvents: 'auto',
            padding: '0.52rem 1rem',
            backgroundColor: 'var(--bg-void)',
            color: 'var(--signal-sulfur)',
            border: '1px solid rgba(217, 255, 0, 0.45)',
            borderRadius: '999px',
          }}
        >
          CLOSE [ × ]
        </button>
      </div>

      {/* Hero Full-Bleed Showcase */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100dvh',
          overflow: 'hidden',
        }}
      >
        <div
          ref={heroFrameRef}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'var(--bg-void)',
          }}
        >
          <ProjectVisualPlate project={project} variant="main" />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(6,6,7,0.48) 0%, rgba(6,6,7,0.28) 42%, rgba(6,6,7,0.95) 100%)',
            }}
          />
        </div>

        <div
          ref={heroTitleRef}
          style={{
            position: 'absolute',
            left: 'var(--gutter)',
            right: 'var(--gutter)',
            bottom: 'clamp(2.5rem, 7vh, 5rem)',
            zIndex: 4,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
          }}
        >
          <div className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
            {project.category} — {project.context}
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.8rem, 9vw, 9rem)' }}>
            {project.name}
          </h2>
          <p
            className="font-serif-editorial"
            style={{
              fontSize: 'clamp(1.3rem, 2.6vw, 2.5rem)',
              fontStyle: 'italic',
              color: 'rgba(234, 230, 220, 0.88)',
              maxWidth: '38ch',
            }}
          >
            {project.tagline}
          </p>
        </div>
      </div>

      {/* Engineering Case Study Body */}
      <div
        style={{
          backgroundColor: 'var(--bg-void)',
          padding: 'clamp(3.5rem, 8vh, 6rem) var(--gutter)',
        }}
      >
        <div className="case-split-grid">
          <aside className="case-aside">
            <div className="case-meta-group">
              <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
                ROLE &amp; AUTHORSHIP
              </span>
              <span style={{ fontSize: '0.96rem' }}>
                {PROFILE.fullName} — {project.role}
              </span>
            </div>

            <div className="case-meta-group">
              <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
                CONTEXT
              </span>
              <span style={{ fontSize: '0.96rem', color: 'rgba(234,230,220,0.86)' }}>
                {project.context}
              </span>
            </div>

            <div className="case-meta-group">
              <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
                TECH STACK
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {project.techStack.map((tech) => (
                  <span key={tech} className="pill-telemetry">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="case-meta-group">
              <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
                RELEVANT LINKS
              </span>
              {project.repoUrl || project.liveUrl ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-telemetry"
                      style={{ color: 'var(--signal-sulfur)', textDecoration: 'underline' }}
                    >
                      LIVE BUILD ↗
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-telemetry"
                      style={{ color: 'var(--ink-bone)', textDecoration: 'underline' }}
                    >
                      SOURCE REPO ↗
                    </a>
                  )}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(234,230,220,0.82)', lineHeight: 1.55 }}>
                    {project.linksNote}
                  </p>
                  {PROFILE.contact.email ? (
                    <a
                      href={`mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
                        `${project.name} — Walkthrough / Repository Request`
                      )}`}
                      className="font-mono-telemetry"
                      style={{ color: 'var(--signal-sulfur)', textDecoration: 'underline' }}
                    >
                      REQUEST ACCESS ↗
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        handleClose();
                        window.setTimeout(() => scrollToTarget('#act-contact'), 560);
                      }}
                      className="font-mono-telemetry"
                      style={{
                        color: 'var(--signal-sulfur)',
                        textDecoration: 'underline',
                        textAlign: 'left',
                      }}
                    >
                      REQUEST VIA CONTACT FORM ↓
                    </button>
                  )}
                </div>
              )}
            </div>
          </aside>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(3rem, 6vh, 4.5rem)' }}>
            <div>
              <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
                01 // OVERVIEW
              </span>
              <p className="case-lead">{project.overview}</p>
            </div>

            <div className="case-two-col">
              <div>
                <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
                  02 // THE PROBLEM
                </span>
                <p className="case-copy">{project.problem}</p>
              </div>
              <div>
                <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
                  03 // THE SOLUTION &amp; ARCHITECTURE
                </span>
                <p className="case-copy">{project.architecture}</p>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--hairline-dark)', paddingTop: '2rem' }}>
              <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
                04 // MY CONTRIBUTIONS &amp; ROLE
              </span>
              <ul className="case-list">
                {project.roleResponsibilities.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            {/* System Topology / Detail Showcase Plate */}
            <div
              ref={detailPlateRef}
              style={{
                width: '100%',
                aspectRatio: '16 / 10',
                overflow: 'hidden',
                borderRadius: '4px',
                border: '1px solid var(--hairline-dark)',
              }}
            >
              <ProjectVisualPlate project={project} variant="detail" />
            </div>

            {/* Technologies & How They Are Used */}
            <div style={{ borderTop: '1px solid var(--hairline-dark)', paddingTop: '2rem' }}>
              <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
                05 // TECHNOLOGIES USED
              </span>
              <div className="case-tech-grid">
                {project.techBreakdown.map((item) => (
                  <div key={item.name} className="case-tech-card">
                    <div className="font-mono-telemetry" style={{ color: 'var(--ink-bone)' }}>
                      {item.name}
                    </div>
                    <p
                      style={{
                        marginTop: '0.45rem',
                        fontSize: '0.94rem',
                        color: 'rgba(234, 230, 220, 0.86)',
                        lineHeight: 1.55,
                      }}
                    >
                      {item.purpose}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Built Capabilities + Takeaways */}
            <div className="case-two-col">
              <div>
                <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
                  06 // KEY CAPABILITIES BUILT
                </span>
                <ul className="case-list">
                  {project.capabilitiesBuilt.map((cap, i) => (
                    <li key={i}>{cap}</li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
                  07 // ENGINEERING TAKEAWAYS
                </span>
                <ul className="case-list">
                  {project.engineeringTakeaways.map((note, i) => (
                    <li key={i}>{note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Next Project Curtain */}
      <button
        type="button"
        onClick={() => onSwitchProject(nextProject)}
        data-cursor="NEXT BUILD →"
        style={{
          width: '100%',
          position: 'relative',
          padding: 'clamp(4rem, 9vh, 7rem) var(--gutter)',
          backgroundColor: nextProject.ambientTint,
          borderTop: '1px solid var(--hairline-dark)',
          textAlign: 'left',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          color: 'var(--ink-bone)',
        }}
      >
        <div>
          <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
            NEXT BUILD // {nextProject.reel} OF 0{PROJECTS.length}
          </span>
          <div
            className="font-display"
            style={{ fontSize: 'clamp(2.2rem, 5.8vw, 5.8rem)', marginTop: '0.45rem' }}
          >
            {nextProject.name} ↗
          </div>
          <p className="font-serif-editorial" style={{ fontStyle: 'italic', color: 'rgba(234,230,220,0.75)', marginTop: '0.35rem', fontSize: '1.25rem' }}>
            {nextProject.subtitle}
          </p>
        </div>

        <div
          style={{
            width: 'clamp(150px, 22vw, 260px)',
            aspectRatio: '16 / 10',
            overflow: 'hidden',
            borderRadius: '3px',
            border: '1px solid rgba(234, 230, 220, 0.2)',
          }}
        >
          <ProjectVisualPlate project={nextProject} variant="main" />
        </div>
      </button>

      <style>{`
        .case-split-grid {
          display: grid;
          grid-template-columns: minmax(230px, 28%) 1fr;
          gap: clamp(2rem, 5vw, 5rem);
          align-items: start;
        }
        .case-aside {
          position: sticky;
          top: 5.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.85rem;
          border-top: 1px solid var(--hairline-dark);
          padding-top: 1.25rem;
        }
        .case-meta-group {
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
        }
        .case-lead {
          margin-top: 0.85rem;
          font-size: clamp(1.18rem, 1.75vw, 1.58rem);
          line-height: 1.44;
          color: var(--ink-bone);
        }
        .case-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          border-top: 1px solid var(--hairline-dark);
          padding-top: 1.75rem;
        }
        .case-copy {
          margin-top: 0.75rem;
          font-size: var(--text-body);
          color: rgba(234, 230, 220, 0.92);
          line-height: 1.72;
        }
        .case-list {
          margin-top: 0.85rem;
          padding-left: 1.2rem;
          display: grid;
          gap: 0.75rem;
          font-size: var(--text-body);
          color: rgba(234, 230, 220, 0.92);
          line-height: 1.68;
        }
        .case-tech-grid {
          margin-top: 1rem;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }
        .case-tech-card {
          background-color: rgba(17, 17, 20, 0.85);
          border: 1px solid rgba(234, 230, 220, 0.14);
          border-radius: 4px;
          padding: 1.1rem 1.2rem;
        }
        @media (max-width: 1023px) {
          .case-split-grid {
            grid-template-columns: 1fr;
          }
          .case-aside {
            position: static;
          }
          .case-two-col,
          .case-tech-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
