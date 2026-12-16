import { ACT_META, useSmoothScroll } from '../context/SmoothScrollContext';
import { PROFILE } from '../data/profile';
import { useBueaClock } from '../hooks/useBueaClock';

interface ViewfinderHUDProps {
  onOpenIndex: () => void;
  isIndexOpen: boolean;
  isOverlayActive: boolean;
}

export function ViewfinderHUD({
  onOpenIndex,
  isIndexOpen,
  isOverlayActive,
}: ViewfinderHUDProps) {
  const { scrollProgress, activeAct, scrollToTarget } = useSmoothScroll();
  const bueaTime = useBueaClock();

  const currentAct = ACT_META[activeAct] ?? ACT_META[1];
  const progressStr = String(scrollProgress).padStart(3, '0');

  if (isOverlayActive) return null;

  return (
    <header
      aria-label="Portfolio Navigation Viewfinder"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 'var(--z-hud)' as unknown as number,
        paddingTop: 'calc(var(--hud-pad) + env(safe-area-inset-top, 0px))',
        paddingRight: 'var(--hud-pad)',
        paddingBottom: 'calc(var(--hud-pad) + env(safe-area-inset-bottom, 0px))',
        paddingLeft: 'var(--hud-pad)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        {/* Top-Left: BESONG WISDOM + WiseDev + Live Buea Clock */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(0.55rem, 1.5vw, 1.25rem)',
            pointerEvents: 'auto',
          }}
        >
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            data-cursor="HOME"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.42rem 0.8rem',
              backgroundColor: 'rgba(6, 6, 7, 0.82)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(234, 230, 220, 0.14)',
              borderRadius: '999px',
              color: 'var(--ink-bone)',
            }}
            aria-label="Besong Wisdom — Scroll to top"
          >
            <span className="dot-live dot-live--pulse" aria-hidden="true" />
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '0.8rem',
                letterSpacing: '0.05em',
                whiteSpace: 'nowrap',
              }}
            >
              {PROFILE.fullName}
            </span>
          </button>

          <div
            className="font-mono-telemetry hud-buea-clock"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.42rem 0.82rem',
              backgroundColor: 'rgba(6, 6, 7, 0.72)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(234, 230, 220, 0.12)',
              borderRadius: '999px',
              color: 'var(--ink-bone)',
            }}
            aria-label="Live local time in Buea, Cameroon"
          >
            <span style={{ color: 'var(--signal-sulfur)' }}>{PROFILE.brandPrimary}</span>
            <span style={{ color: 'rgba(234, 230, 220, 0.25)' }} aria-hidden="true">
              /
            </span>
            <span>
              <span style={{ color: 'var(--ink-ash)' }}>BUEA </span>
              {bueaTime} {PROFILE.timeZoneLabel}
            </span>
          </div>
        </div>

        {/* Top-Right: Act Indicator + INDEX [+] */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            pointerEvents: 'auto',
          }}
        >
          <div
            className="font-mono-telemetry hud-act-badge"
            style={{
              padding: '0.42rem 0.85rem',
              backgroundColor: 'rgba(6, 6, 7, 0.72)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(234, 230, 220, 0.12)',
              borderRadius: '999px',
              color: 'var(--ink-bone)',
            }}
          >
            <span style={{ color: 'var(--signal-sulfur)' }}>ACT {currentAct.number}</span>
            <span style={{ color: 'var(--ink-ash)' }}> / 07 — {currentAct.label}</span>
          </div>

          <button
            type="button"
            onClick={onOpenIndex}
            aria-expanded={isIndexOpen}
            aria-controls="portfolio-index-overlay"
            data-cursor="MENU"
            className="font-mono-telemetry"
            style={{
              padding: '0.46rem 0.92rem',
              backgroundColor: 'var(--bg-void)',
              color: 'var(--signal-sulfur)',
              border: '1px solid rgba(217, 255, 0, 0.38)',
              borderRadius: '999px',
              whiteSpace: 'nowrap',
            }}
          >
            INDEX [ + ]
          </button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.38rem 0.78rem',
            backgroundColor: 'rgba(6, 6, 7, 0.74)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(234, 230, 220, 0.12)',
            borderRadius: '999px',
          }}
        >
          <span className="font-mono-telemetry" style={{ color: 'var(--ink-bone)' }}>
            DEPTH <span style={{ color: 'var(--signal-sulfur)' }}>{progressStr}%</span>
          </span>
          <div
            aria-hidden="true"
            style={{
              width: 'clamp(40px, 6vw, 76px)',
              height: '2px',
              backgroundColor: 'rgba(234, 230, 220, 0.16)',
              overflow: 'hidden',
              borderRadius: '2px',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: 'var(--signal-sulfur)',
                transformOrigin: 'left center',
                transform: `scaleX(${scrollProgress / 100})`,
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span className="font-mono-telemetry hud-mobile-clock">
            {PROFILE.brandPrimary} • BUEA {bueaTime.slice(0, 5)}
          </span>

          <div
            className="font-mono-telemetry hud-micro-prompt"
            style={{
              padding: '0.38rem 0.85rem',
              backgroundColor: 'rgba(6, 6, 7, 0.78)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(234, 230, 220, 0.14)',
              borderRadius: '999px',
              color: 'var(--ink-bone)',
            }}
          >
            {currentAct.prompt}
          </div>
        </div>
      </div>

      <style>{`
        .hud-mobile-clock {
          display: none;
          padding: 0.38rem 0.78rem;
          background-color: rgba(6, 6, 7, 0.78);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(234, 230, 220, 0.14);
          border-radius: 999px;
          color: var(--ink-bone);
        }
        @media (max-width: 860px) {
          .hud-buea-clock,
          .hud-act-badge,
          .hud-micro-prompt {
            display: none !important;
          }
          .hud-mobile-clock {
            display: inline-block;
          }
        }
      `}</style>
    </header>
  );
}
