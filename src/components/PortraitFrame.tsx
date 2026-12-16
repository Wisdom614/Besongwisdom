import { useState, type CSSProperties } from 'react';

interface PortraitFrameProps {
  src: string;
  alt: string;
  slot: string;
  label: string;
  dropHint: string;
  objectPosition?: string;
  style?: CSSProperties;
  className?: string;
  imgStyle?: CSSProperties;
  imgClassName?: string;
  compact?: boolean;
}

/**
 * Editorial portrait container.
 * Renders Besong Wisdom's actual photograph seamlessly once placed at `src`,
 * or displays an art-directed darkroom viewfinder placeholder with zero synthetic faces.
 */
export function PortraitFrame({
  src,
  alt,
  slot,
  label,
  dropHint,
  objectPosition = 'center 20%',
  style,
  className = '',
  imgStyle,
  imgClassName = '',
  compact = false,
}: PortraitFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#0B0B0D',
        ...style,
      }}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          decoding="async"
          className={imgClassName}
          onError={() => setHasError(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition,
            ...imgStyle,
          }}
        />
      ) : (
        <div
          aria-label={`${alt} — portrait frame ${slot} awaiting photograph`}
          className={imgClassName}
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: compact ? '0.9rem' : 'clamp(1rem, 2.2vw, 1.65rem)',
            background:
              'radial-gradient(circle at 50% 34%, rgba(234, 230, 220, 0.08) 0%, rgba(17, 17, 20, 0.92) 52%, #060607 100%)',
            color: 'var(--ink-bone)',
            ...imgStyle,
          }}
        >
          {/* Subtle Portrait Silhouette & Architectural Grid */}
          <svg
            aria-hidden="true"
            viewBox="0 0 300 400"
            preserveAspectRatio="xMidYMid slice"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: 0.22,
              pointerEvents: 'none',
            }}
          >
            <line x1="150" y1="0" x2="150" y2="400" stroke="#EAE6DC" strokeWidth="0.6" strokeDasharray="3 5" />
            <line x1="0" y1="168" x2="300" y2="168" stroke="#EAE6DC" strokeWidth="0.6" strokeDasharray="3 5" />
            <circle cx="150" cy="148" r="54" fill="none" stroke="#EAE6DC" strokeWidth="0.8" />
            <path
              d="M72 396 C72 288 106 244 150 244 C194 244 228 288 228 396"
              fill="none"
              stroke="#EAE6DC"
              strokeWidth="0.85"
            />
          </svg>

          {/* Optical Crop Marks */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              width: '12px',
              height: '12px',
              borderTop: '1px solid rgba(217, 255, 0, 0.65)',
              borderLeft: '1px solid rgba(217, 255, 0, 0.65)',
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              width: '12px',
              height: '12px',
              borderTop: '1px solid rgba(217, 255, 0, 0.65)',
              borderRight: '1px solid rgba(217, 255, 0, 0.65)',
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '12px',
              left: '12px',
              width: '12px',
              height: '12px',
              borderBottom: '1px solid rgba(217, 255, 0, 0.65)',
              borderLeft: '1px solid rgba(217, 255, 0, 0.65)',
            }}
          />
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '12px',
              right: '12px',
              width: '12px',
              height: '12px',
              borderBottom: '1px solid rgba(217, 255, 0, 0.65)',
              borderRight: '1px solid rgba(217, 255, 0, 0.65)',
            }}
          />

          {/* Top Frame Metadata */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)', fontSize: '11px' }}>
              {label}
            </span>
            <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)', fontSize: '10.5px' }}>
              SLOT {slot}
            </span>
          </div>

          {/* Center Crosshair */}
          {!compact && (
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                margin: 'auto 0',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <span
                className="font-mono-telemetry"
                style={{
                  color: 'var(--signal-sulfur)',
                  fontSize: '12px',
                  letterSpacing: '0.2em',
                }}
              >
                [ + ]
              </span>
              <span
                className="font-serif-editorial"
                style={{
                  fontStyle: 'italic',
                  fontSize: 'clamp(1.2rem, 1.8vw, 1.55rem)',
                  color: 'rgba(234, 230, 220, 0.92)',
                }}
              >
                Besong Wisdom — Editorial Portrait
              </span>
            </div>
          )}

          {/* Bottom File Drop-In Guide */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              borderTop: '1px solid rgba(234, 230, 220, 0.16)',
              paddingTop: '0.6rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.22rem',
            }}
          >
            <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)', fontSize: '10px' }}>
              REPLACE PHOTOGRAPH AT
            </span>
            <span
              className="font-mono-telemetry"
              style={{
                color: 'rgba(234, 230, 220, 0.9)',
                fontSize: '10.5px',
                letterSpacing: '0.04em',
                textTransform: 'none',
                wordBreak: 'break-all',
              }}
            >
              {dropHint}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
