import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/profile';
import { PROJECTS, type ProjectCaseStudy } from '../data/projects';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ProjectVisualPlate } from './ProjectVisualPlate';

interface IndexOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject?: (project: ProjectCaseStudy) => void;
}

const CHAPTER_LINKS = [
  { label: 'Overture', act: '01', target: '#act-overture' },
  { label: 'Story & Philosophy', act: '02', target: '#act-story' },
  { label: 'Capabilities', act: '03', target: '#act-capabilities' },
  { label: 'Projects', act: '04', target: '#act-projects' },
  { label: 'Approach', act: '05', target: '#act-approach' },
  { label: 'Exploration', act: '06', target: '#act-exploration' },
  { label: 'Contact', act: '07', target: '#act-contact' },
];

export function IndexOverlay({
  isOpen,
  onClose,
  onSelectProject,
}: IndexOverlayProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const { pauseScroll, resumeScroll, scrollToTarget } = useSmoothScroll();
  const prefersReduced = useReducedMotion();

  const [previewProject, setPreviewProject] = useState<ProjectCaseStudy>(PROJECTS[0]);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    pauseScroll();
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      resumeScroll();
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose, pauseScroll, resumeScroll]);

  useLayoutEffect(() => {
    if (!isOpen) return;
    const overlay = overlayRef.current;
    const content = contentRef.current;
    if (!overlay || !content) return;

    const ctx = gsap.context(() => {
      const slats = overlay.querySelectorAll('.index-slat');
      if (prefersReduced) {
        gsap.set(slats, { scaleY: 1 });
        gsap.set(content, { opacity: 1 });
        return;
      }

      gsap.fromTo(
        slats,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.52,
          stagger: 0.045,
          ease: 'power4.inOut',
        }
      );

      gsap.fromTo(
        content,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.45, delay: 0.25, ease: 'power3.out' }
      );
    }, overlayRef);

    return () => ctx.revert();
  }, [isOpen, prefersReduced]);

  if (!isOpen) return null;

  const handleJump = (selector: string) => {
    onClose();
    window.setTimeout(() => {
      scrollToTarget(selector);
    }, 60);
  };

  return (
    <div
      id="portfolio-index-overlay"
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Navigation Index"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-overlay)' as unknown as number,
        color: 'var(--ink-bone)',
        overflowY: 'auto',
      }}
    >
      {/* 5 Vertical Slatted Curtain Columns */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          pointerEvents: 'none',
        }}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="index-slat"
            style={{
              backgroundColor: 'var(--bg-void)',
              borderRight: i < 4 ? '1px solid rgba(234, 230, 220, 0.06)' : 'none',
              transformOrigin: 'top center',
            }}
          />
        ))}
      </div>

      {/* Overlay Interactive Content */}
      <div
        ref={contentRef}
        style={{
          position: 'relative',
          zIndex: 2,
          minHeight: '100dvh',
          padding: 'var(--hud-pad)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '2rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span className="pill-telemetry">
            <span className="dot-live" aria-hidden="true" />
            {PROFILE.fullName} // {PROFILE.brandPrimary}
          </span>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            data-cursor="CLOSE ×"
            className="font-mono-telemetry"
            style={{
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

        <div className="index-main-grid">
          <nav aria-label="Chapter Navigation" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)', marginBottom: '0.5rem' }}>
              CHAPTERS
            </span>
            {CHAPTER_LINKS.map((item) => (
              <button
                key={item.act}
                type="button"
                onClick={() => handleJump(item.target)}
                data-cursor="GO"
                className="index-chapter-btn"
              >
                <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
                  {item.act}
                </span>
                <span className="font-display index-chapter-title">{item.label}</span>
              </button>
            ))}
          </nav>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)', marginBottom: '0.4rem' }}>
              CONFIRMED BUILDS (01 — 03)
            </span>
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                onMouseEnter={() => setPreviewProject(project)}
                onClick={() => {
                  onClose();
                  if (onSelectProject) {
                    onSelectProject(project);
                  } else {
                    handleJump('#act-projects');
                  }
                }}
                data-cursor="OPEN ↗"
                className="index-reel-row"
              >
                <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
                  {project.reel}
                </span>
                <div>
                  <div className="font-serif-editorial index-reel-name">{project.name}</div>
                  <div className="font-mono-telemetry" style={{ color: 'var(--ink-ash)', fontSize: '10.5px', marginTop: '0.2rem' }}>
                    {project.subtitle}
                  </div>
                </div>
                <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)', marginLeft: 'auto' }}>
                  ↗
                </span>
              </button>
            ))}
          </div>

          <div className="index-preview-col">
            <div
              style={{
                width: '100%',
                aspectRatio: '4 / 3',
                overflow: 'hidden',
                borderRadius: '3px',
                border: '1px solid var(--hairline-dark)',
                backgroundColor: 'var(--bg-slate)',
              }}
            >
              <ProjectVisualPlate project={previewProject} variant="main" />
            </div>
            <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
              {previewProject.reel} // {previewProject.name} — {previewProject.category}
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '1rem',
            borderTop: '1px solid var(--hairline-dark)',
            paddingTop: '1rem',
          }}
        >
          <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
            {PROFILE.contact.email || `${PROFILE.brandPrimary} / ${PROFILE.brandSecondary}`}
          </span>
          <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
            {PROFILE.location.toUpperCase()} — {PROFILE.university.toUpperCase()}
          </span>
        </div>
      </div>

      <style>{`
        .index-main-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr 0.9fr;
          gap: clamp(2rem, 4vw, 4rem);
          align-items: center;
        }
        .index-chapter-btn {
          display: flex;
          align-items: baseline;
          gap: 1rem;
          padding: 0.2rem 0;
          text-align: left;
          transition: transform 0.35s var(--ease-editorial), color 0.25s ease;
        }
        .index-chapter-btn:hover {
          transform: translateX(12px);
          color: var(--signal-sulfur);
        }
        .index-chapter-title {
          font-size: clamp(1.6rem, 3.2vw, 3.2rem);
          line-height: 0.98;
          text-transform: uppercase;
        }
        .index-reel-row {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          padding: 0.75rem 0;
          border-bottom: 1px solid var(--hairline-dark);
          text-align: left;
          transition: border-color 0.25s ease;
        }
        .index-reel-row:hover {
          border-color: var(--signal-sulfur);
        }
        .index-reel-name {
          font-size: clamp(1.25rem, 1.8vw, 1.7rem);
          font-style: italic;
        }
        .index-preview-col {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        @media (max-width: 1023px) {
          .index-main-grid {
            grid-template-columns: 1fr;
            gap: 2.25rem;
          }
          .index-preview-col {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
