import { useState, type CSSProperties } from 'react';
import type { ProjectCaseStudy } from '../data/projects';

interface ProjectVisualPlateProps {
  project: ProjectCaseStudy;
  variant?: 'main' | 'detail';
  className?: string;
  style?: CSSProperties;
}

/**
 * Displays the user's real screenshot from `public/assets/projects/` when provided,
 * or renders high-craft darkroom product & system sample mockups tailored to WiseWap, Krenox, and TaskFlow.
 */
export function ProjectVisualPlate({
  project,
  variant = 'main',
  className = '',
  style,
}: ProjectVisualPlateProps) {
  const [imgError, setImgError] = useState(false);
  const src = variant === 'detail' ? project.detailImageSrc : project.primaryImageSrc;

  if (!imgError) {
    return (
      <img
        src={src}
        alt={`${project.name} — ${project.subtitle}`}
        decoding="async"
        className={className}
        onError={() => setImgError(true)}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'contrast(1.05) brightness(0.92)',
          ...style,
        }}
      />
    );
  }

  return (
    <div
      className={`plate-shell ${className}`}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: `radial-gradient(circle at 20% 18%, rgba(217, 255, 0, 0.08) 0%, ${project.ambientTint} 48%, #050506 100%)`,
        color: 'var(--ink-bone)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(1rem, 2.2vw, 1.9rem)',
        containerType: 'inline-size',
        ...style,
      }}
    >
      {/* Top Specimen Label */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.6rem',
          flexShrink: 0,
        }}
      >
        <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)', fontSize: '10.5px' }}>
          {project.reel} // {project.name}
        </span>
        <span className="font-mono-telemetry plate-hide-narrow" style={{ color: 'var(--ink-ash)', fontSize: '10px' }}>
          {variant === 'detail' ? 'SAMPLE ARCHITECTURE' : 'PRODUCT SAMPLE'}
        </span>
      </div>

      {/* Interactive-Style Darkroom Mockup Canvas */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          flex: 1,
          minHeight: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'clamp(0.5rem, 1.5vw, 1.25rem) 0',
        }}
      >
        {project.id === 'wisewap' && <WiseWapMockup variant={variant} />}
        {project.id === 'krenox' && <KrenoxMockup variant={variant} />}
        {project.id === 'taskflow' && <TaskFlowMockup variant={variant} />}
      </div>

      {/* Bottom Stack Strip */}
      <div
        className="plate-hide-narrow"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.4rem',
          borderTop: '1px solid rgba(234, 230, 220, 0.12)',
          paddingTop: '0.7rem',
          flexShrink: 0,
        }}
      >
        {project.techStack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="font-mono-telemetry"
            style={{
              fontSize: '10px',
              padding: '0.22rem 0.54rem',
              borderRadius: '999px',
              border: '1px solid rgba(234, 230, 220, 0.2)',
              backgroundColor: 'rgba(6, 6, 7, 0.75)',
              color: 'rgba(234, 230, 220, 0.92)',
            }}
          >
            {tech}
          </span>
        ))}
      </div>

      <style>{`
        @container (max-width: 280px) {
          .plate-hide-narrow {
            display: none !important;
          }
          .mockup-two-col {
            grid-template-columns: 1fr !important;
          }
        }
        @container (max-width: 440px) {
          .mockup-two-col {
            grid-template-columns: 1fr !important;
          }
          .mockup-secondary-col {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

function WiseWapMockup({ variant }: { variant: 'main' | 'detail' }) {
  if (variant === 'detail') {
    return (
      <div
        style={{
          width: '100%',
          maxWidth: '720px',
          backgroundColor: 'rgba(10, 14, 12, 0.92)',
          border: '1px solid rgba(234, 230, 220, 0.18)',
          borderRadius: '6px',
          padding: 'clamp(0.85rem, 2vw, 1.4rem)',
          display: 'grid',
          gap: '0.85rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)', fontSize: '10px' }}>
            FLOW PIPELINE // WEBHOOK → DISPATCH
          </span>
          <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)', fontSize: '10px' }}>
            IDEMPOTENT GUARD
          </span>
        </div>

        <div
          className="mockup-two-col"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.65rem',
          }}
        >
          {[
            { step: '01 INGRESS', title: 'WhatsApp Event', body: 'Verify signature & deduplicate message_id' },
            { step: '02 ROUTER', title: 'Session & Intent', body: 'Match active flow state or keyword trigger' },
            { step: '03 OUTPUT', title: 'Structured Reply', body: 'Send catalog prompt or escalate to operator' },
          ].map((node, idx) => (
            <div
              key={node.step}
              style={{
                backgroundColor: '#070908',
                border: idx === 1 ? '1px solid rgba(217, 255, 0, 0.45)' : '1px solid rgba(234, 230, 220, 0.14)',
                borderRadius: '4px',
                padding: '0.7rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem',
              }}
            >
              <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)', fontSize: '9.5px' }}>
                {node.step}
              </span>
              <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{node.title}</span>
              <span style={{ fontSize: '0.76rem', color: 'rgba(234,230,220,0.75)', lineHeight: 1.4 }}>
                {node.body}
              </span>
            </div>
          ))}
        </div>

        <pre
          className="plate-hide-narrow"
          style={{
            margin: 0,
            padding: '0.65rem 0.8rem',
            backgroundColor: '#050606',
            border: '1px solid rgba(234, 230, 220, 0.1)',
            borderRadius: '4px',
            fontFamily: 'var(--font-mono)',
            fontSize: '10.5px',
            color: 'rgba(234, 230, 220, 0.82)',
            overflow: 'hidden',
          }}
        >
          {`{ "event": "message.received", "route": "catalog_prompt", "handoff": false }`}
        </pre>
      </div>
    );
  }

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '390px',
        backgroundColor: 'rgba(8, 12, 10, 0.94)',
        border: '1px solid rgba(234, 230, 220, 0.2)',
        borderRadius: '8px',
        padding: '0.9rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.7rem',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.65)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(234, 230, 220, 0.12)',
          paddingBottom: '0.55rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <span className="dot-live dot-live--pulse" aria-hidden="true" />
          <span className="font-mono-telemetry" style={{ fontSize: '10px' }}>
            WISEWAP FLOW
          </span>
        </div>
        <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)', fontSize: '9.5px' }}>
          AUTOMATED
        </span>
      </div>

      {/* Customer Bubble */}
      <div
        style={{
          alignSelf: 'flex-start',
          maxWidth: '88%',
          backgroundColor: '#151B18',
          border: '1px solid rgba(234, 230, 220, 0.16)',
          borderRadius: '6px 6px 6px 2px',
          padding: '0.62rem 0.78rem',
          fontSize: '0.86rem',
          color: 'rgba(234, 230, 220, 0.94)',
          lineHeight: 1.48,
        }}
      >
        Hello, are these items in stock for pickup today?
      </div>

      {/* Automated Structured Reply */}
      <div
        style={{
          alignSelf: 'flex-end',
          maxWidth: '92%',
          backgroundColor: '#0E1713',
          border: '1px solid rgba(217, 255, 0, 0.42)',
          borderRadius: '6px 6px 2px 6px',
          padding: '0.68rem 0.82rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
        }}
      >
        <span style={{ fontSize: '0.86rem', color: 'var(--ink-bone)', lineHeight: 1.48 }}>
          Yes — select an option below to check availability or reserve:
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          {['View Catalog', 'Confirm Order', 'Talk to Human'].map((btn, i) => (
            <span
              key={btn}
              className="font-mono-telemetry"
              style={{
                fontSize: '9.5px',
                padding: '0.24rem 0.5rem',
                borderRadius: '999px',
                backgroundColor: i === 0 ? 'var(--signal-sulfur)' : 'rgba(234, 230, 220, 0.08)',
                color: i === 0 ? '#060607' : 'var(--ink-bone)',
              }}
            >
              {btn}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function KrenoxMockup({ variant }: { variant: 'main' | 'detail' }) {
  if (variant === 'detail') {
    return (
      <div
        style={{
          width: '100%',
          maxWidth: '720px',
          backgroundColor: 'rgba(10, 13, 18, 0.94)',
          border: '1px solid rgba(234, 230, 220, 0.18)',
          borderRadius: '6px',
          padding: 'clamp(0.85rem, 2vw, 1.4rem)',
          display: 'grid',
          gap: '0.85rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)', fontSize: '10px' }}>
            OPERATOR DESK CONSOLE // UNIVERSITY OF BUEA
          </span>
          <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)', fontSize: '10px' }}>
            CLEARANCE &amp; RECORDS
          </span>
        </div>

        <div
          className="mockup-two-col"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '0.75rem',
          }}
        >
          <div
            style={{
              backgroundColor: '#07090D',
              border: '1px solid rgba(217, 255, 0, 0.36)',
              borderRadius: '4px',
              padding: '0.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.55rem',
            }}
          >
            <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)', fontSize: '9.5px' }}>
              ACTIVE TICKET — DESK 01
            </span>
            <span className="font-display" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)' }}>
              UB-041
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {['CALL NEXT', 'MARK SERVED', 'SKIP / HOLD'].map((action, idx) => (
                <span
                  key={action}
                  className="font-mono-telemetry"
                  style={{
                    fontSize: '9.5px',
                    padding: '0.26rem 0.55rem',
                    borderRadius: '999px',
                    backgroundColor: idx === 0 ? 'var(--signal-sulfur)' : 'rgba(234,230,220,0.08)',
                    color: idx === 0 ? '#060607' : 'var(--ink-bone)',
                  }}
                >
                  {action}
                </span>
              ))}
            </div>
          </div>

          <div
            className="mockup-secondary-col"
            style={{
              backgroundColor: '#07090D',
              border: '1px solid rgba(234, 230, 220, 0.14)',
              borderRadius: '4px',
              padding: '0.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.45rem',
            }}
          >
            <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)', fontSize: '9.5px' }}>
              NEXT IN QUEUE
            </span>
            {[
              { code: 'UB-042', status: 'CALLED' },
              { code: 'UB-043', status: 'WAITING #1' },
              { code: 'UB-044', status: 'WAITING #2' },
            ].map((row) => (
              <div
                key={row.code}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.78rem',
                  borderBottom: '1px solid rgba(234,230,220,0.08)',
                  paddingBottom: '0.25rem',
                }}
              >
                <span style={{ fontWeight: 600 }}>{row.code}</span>
                <span className="font-mono-telemetry" style={{ fontSize: '9.5px', color: 'var(--ink-ash)' }}>
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="mockup-two-col"
      style={{
        width: '100%',
        maxWidth: '640px',
        display: 'grid',
        gridTemplateColumns: '1.15fr 0.85fr',
        gap: '0.85rem',
        alignItems: 'stretch',
      }}
    >
      {/* Campus Counter Display */}
      <div
        style={{
          backgroundColor: 'rgba(9, 12, 17, 0.94)',
          border: '1px solid rgba(234, 230, 220, 0.18)',
          borderRadius: '6px',
          padding: '0.9rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '0.65rem',
        }}
      >
        <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)', fontSize: '9.5px' }}>
          LIVE DESK DISPLAY // CAMPUS QUEUE
        </span>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
          <div>
            <div className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)', fontSize: '9.5px' }}>
              NOW SERVING
            </div>
            <div className="font-display" style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.6rem)' }}>
              UB-041
            </div>
          </div>
          <span className="font-mono-telemetry" style={{ fontSize: '10px', color: 'var(--ink-bone)' }}>
            COUNTER 01
          </span>
        </div>
        <div
          style={{
            borderTop: '1px solid rgba(234, 230, 220, 0.12)',
            paddingTop: '0.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.78rem',
            color: 'rgba(234, 230, 220, 0.78)',
          }}
        >
          <span>Next called: UB-042</span>
          <span style={{ color: 'var(--signal-sulfur)' }}>Counter 02</span>
        </div>
      </div>

      {/* Student Mobile Queue Ticket */}
      <div
        className="mockup-secondary-col"
        style={{
          backgroundColor: '#0B0E14',
          border: '1px solid rgba(217, 255, 0, 0.35)',
          borderRadius: '6px',
          padding: '0.9rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '0.55rem',
        }}
      >
        <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)', fontSize: '9.5px' }}>
          STUDENT PASS
        </span>
        <div>
          <div className="font-display" style={{ fontSize: '1.65rem' }}>
            UB-043
          </div>
          <div style={{ fontSize: '0.78rem', color: 'rgba(234,230,220,0.8)', marginTop: '0.2rem' }}>
            Position: 2nd in queue
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.25rem' }}>
          <span style={{ flex: 1, height: '3px', backgroundColor: 'var(--signal-sulfur)' }} />
          <span style={{ flex: 1, height: '3px', backgroundColor: 'var(--signal-sulfur)' }} />
          <span style={{ flex: 1, height: '3px', backgroundColor: 'rgba(234,230,220,0.2)' }} />
        </div>
      </div>
    </div>
  );
}

function TaskFlowMockup({ variant }: { variant: 'main' | 'detail' }) {
  if (variant === 'detail') {
    return (
      <div
        style={{
          width: '100%',
          backgroundColor: 'rgba(11, 11, 15, 0.94)',
          border: '1px solid rgba(217, 255, 0, 0.32)',
          borderRadius: '6px',
          padding: 'clamp(0.7rem, 1.8vw, 1.25rem)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.65rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)', fontSize: '10px' }}>
            CI / DOCKER PIPELINE
          </span>
          <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)', fontSize: '9.5px' }}>
            MAIN BRANCH
          </span>
        </div>

        <div style={{ display: 'grid', gap: '0.4rem' }}>
          {[
            { stage: '01 Typecheck & Lint', status: 'PASS', active: false },
            { stage: '02 Vite / API Build', status: 'PASS', active: false },
            { stage: '03 Docker Image Build', status: 'READY', active: true },
          ].map((item) => (
            <div
              key={item.stage}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                padding: '0.42rem 0.6rem',
                backgroundColor: '#070709',
                border: item.active
                  ? '1px solid rgba(217, 255, 0, 0.45)'
                  : '1px solid rgba(234, 230, 220, 0.12)',
                borderRadius: '4px',
                fontSize: '0.76rem',
              }}
            >
              <span>{item.stage}</span>
              <span
                className="font-mono-telemetry"
                style={{
                  fontSize: '9.5px',
                  color: item.active ? 'var(--signal-sulfur)' : 'rgba(234,230,220,0.8)',
                }}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="mockup-two-col"
      style={{
        width: '100%',
        maxWidth: '640px',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '0.65rem',
      }}
    >
      {[
        {
          col: 'BACKLOG',
          accent: false,
          cards: ['Role permissions spec', 'Webhook retry log'],
        },
        {
          col: 'IN PROGRESS',
          accent: true,
          cards: ['API schema validation', 'Docker compose parity'],
        },
        {
          col: 'VERIFIED',
          accent: false,
          cards: ['CI typecheck pipeline', 'Task state transitions'],
        },
      ].map((column, idx) => (
        <div
          key={column.col}
          className={idx === 2 ? 'mockup-secondary-col' : ''}
          style={{
            backgroundColor: 'rgba(13, 13, 18, 0.94)',
            border: column.accent
              ? '1px solid rgba(217, 255, 0, 0.35)'
              : '1px solid rgba(234, 230, 220, 0.16)',
            borderRadius: '5px',
            padding: '0.7rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
          }}
        >
          <span
            className="font-mono-telemetry"
            style={{
              fontSize: '9.5px',
              color: column.accent ? 'var(--signal-sulfur)' : 'var(--ink-ash)',
            }}
          >
            {column.col}
          </span>
          {column.cards.map((title) => (
            <div
              key={title}
              style={{
                backgroundColor: '#07070A',
                border: '1px solid rgba(234, 230, 220, 0.12)',
                borderRadius: '4px',
                padding: '0.5rem',
                fontSize: '0.78rem',
                lineHeight: 1.35,
              }}
            >
              {title}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
