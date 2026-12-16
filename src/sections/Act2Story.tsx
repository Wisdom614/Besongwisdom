import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/profile';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { PortraitFrame } from '../components/PortraitFrame';

export function Act2Story() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitMaskRef = useRef<HTMLDivElement | null>(null);
  const portraitScaleRef = useRef<HTMLDivElement | null>(null);
  const wordsWrapRef = useRef<HTMLDivElement | null>(null);
  const bioRef = useRef<HTMLDivElement | null>(null);
  const { setActiveAct } = useSmoothScroll();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const portraitMask = portraitMaskRef.current;
    const portraitScale = portraitScaleRef.current;
    const wordsWrap = wordsWrapRef.current;
    const bio = bioRef.current;
    if (!section || !portraitMask || !portraitScale || !wordsWrap || !bio) return;

    const mm = gsap.matchMedia();

    // DESKTOP: Pinned Story & Portrait Aperture Reveal
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveAct(2),
        onEnterBack: () => setActiveAct(2),
      });

      const words = wordsWrap.querySelectorAll<HTMLElement>('.story-word');
      const slash = wordsWrap.querySelector<HTMLElement>('.story-slash');

      gsap.set(words, { opacity: 0.15 });
      if (slash) gsap.set(slash, { scaleX: 0 });
      gsap.set(portraitMask, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(portraitScale, { scale: 1.12 });
      gsap.set(bio, { opacity: 0.25, y: 18 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=135%',
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        portraitMask,
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.out' },
        0
      ).to(
        portraitScale,
        { scale: 1, duration: 1.1, ease: 'power3.out' },
        0
      );

      words.forEach((word, idx) => {
        tl.to(
          word,
          { opacity: 1, duration: 0.3, ease: 'none' },
          idx * 0.12
        );
      });

      if (slash) {
        tl.to(slash, { scaleX: 1, duration: 0.4, ease: 'power2.out' }, 1.15);
      }

      tl.to(
        bio,
        { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' },
        1.1
      );
    });

    // MOBILE: Natural Unpinned Scroll Reveal (zero vertical clipping)
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveAct(2),
        onEnterBack: () => setActiveAct(2),
      });

      gsap.fromTo(
        portraitMask,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: portraitMask,
            start: 'top 82%',
            once: true,
          },
        }
      );

      const words = wordsWrap.querySelectorAll<HTMLElement>('.story-word');
      gsap.fromTo(
        words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            trigger: wordsWrap,
            start: 'top 82%',
            end: 'bottom 45%',
            scrub: 0.6,
          },
        }
      );
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveAct(2),
        onEnterBack: () => setActiveAct(2),
      });
    });

    return () => mm.revert();
  }, [setActiveAct]);

  return (
    <section
      id="act-story"
      ref={sectionRef}
      aria-label="Act 02 — My Story and Philosophy"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100dvh',
        backgroundColor: 'var(--bg-bone)',
        color: 'var(--ink-charcoal)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(4.8rem, 9.5vh, 6.8rem) var(--gutter) clamp(3.5rem, 7vh, 5rem)',
      }}
    >
      {/* Top Architectural Ledger Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          borderBottom: '1px solid var(--hairline-light)',
          paddingBottom: '0.95rem',
        }}
      >
        <span className="pill-telemetry">
          <span className="dot-live" aria-hidden="true" />
          02 / STORY &amp; PHILOSOPHY
        </span>
        <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash-light)' }}>
          {PROFILE.degreeFocus.toUpperCase()} — {PROFILE.university.toUpperCase()}
        </span>
      </div>

      {/* Main Split Editorial Grid */}
      <div className="story-grid">
        {/* Left: Scrubbed Statement + Authentic Bio */}
        <div className="story-text-col">
          <div ref={wordsWrapRef} className="story-headline">
            {PROFILE.storyHeadlineTokens.map((token, idx) => (
              <span
                key={`story-tok-${idx}`}
                className={`story-word ${
                  token.italic ? 'font-serif-editorial story-word--italic' : 'font-display'
                }`}
              >
                {token.text}
                {token.highlight && <span className="story-slash" aria-hidden="true" />}
              </span>
            ))}
          </div>

          <div ref={bioRef} className="story-bio-block">
            <div className="story-paragraphs">
              {PROFILE.storyParagraphs.map((para, i) => (
                <p key={i} className="story-paragraph">
                  {para}
                </p>
              ))}
            </div>

            <div className="story-philosophy-strip">
              <span className="pill-telemetry">PERSONAL PHILOSOPHY</span>
              <span
                className="font-serif-editorial"
                style={{
                  fontStyle: 'italic',
                  fontSize: 'clamp(1.15rem, 1.65vw, 1.48rem)',
                  color: 'var(--ink-charcoal)',
                }}
              >
                “{PROFILE.philosophy}”
              </span>
            </div>
          </div>
        </div>

        {/* Right: Masked Portrait 02 */}
        <div className="story-portrait-col">
          <div
            ref={portraitMaskRef}
            className="story-portrait-mask"
          >
            <div ref={portraitScaleRef} style={{ width: '100%', height: '100%' }}>
              <PortraitFrame
                src={PROFILE.portraits.story.src}
                alt={PROFILE.portraits.story.alt}
                slot={PROFILE.portraits.story.slot}
                label={PROFILE.portraits.story.label}
                dropHint={PROFILE.portraits.story.dropHint}
                objectPosition={PROFILE.portraits.story.objectPosition}
                style={{ width: '100%', height: '100%' }}
              />
            </div>
          </div>
          <div className="story-portrait-caption">
            <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash-light)' }}>
              {PROFILE.fullName} ({PROFILE.brandPrimary} / {PROFILE.brandSecondary})
            </span>
            <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash-light)' }}>
              {PROFILE.location.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      <style>{`
        .story-grid {
          display: grid;
          grid-template-columns: 1.18fr 0.92fr;
          gap: clamp(2rem, 5vw, 4.75rem);
          align-items: center;
          margin: auto 0;
          padding: clamp(1.5rem, 3.5vh, 2.5rem) 0;
        }
        .story-text-col {
          display: flex;
          flex-direction: column;
          gap: clamp(1.5rem, 3.2vh, 2.5rem);
        }
        .story-headline {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 0.25rem clamp(0.45rem, 1vw, 0.85rem);
          font-size: clamp(1.65rem, 3.35vw, 3.5rem);
          line-height: 1.06;
        }
        .story-word {
          position: relative;
          display: inline-block;
        }
        .story-word--italic {
          font-style: italic;
          font-size: 1.15em;
          padding: 0 0.06em;
        }
        .story-slash {
          position: absolute;
          left: 0;
          right: 0;
          bottom: -0.04em;
          height: 5px;
          background-color: var(--bg-void);
          border-bottom: 2px solid var(--signal-sulfur);
          transform-origin: left center;
        }
        .story-bio-block {
          display: flex;
          flex-direction: column;
          gap: 1.35rem;
          border-top: 1px solid var(--hairline-light);
          padding-top: 1.25rem;
        }
        .story-paragraphs {
          display: grid;
          gap: 1.05rem;
          max-width: 62ch;
        }
        .story-paragraph {
          font-size: var(--text-body);
          color: #1A1917;
          line-height: 1.72;
        }
        .story-philosophy-strip {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.85rem 1.15rem;
          padding-top: 0.4rem;
        }
        .story-portrait-col {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .story-portrait-mask {
          width: 100%;
          max-height: 68vh;
          aspect-ratio: 4 / 5;
          overflow: hidden;
          border-radius: 3px;
          border: 1px solid rgba(13, 13, 15, 0.25);
          background-color: var(--bg-void);
          box-shadow: 0 24px 60px rgba(13, 13, 15, 0.14);
        }
        .story-portrait-caption {
          display: flex;
          justify-content: space-between;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        @media (max-width: 1023px) {
          .story-grid {
            grid-template-columns: 1fr;
            gap: 2.25rem;
          }
          .story-portrait-col {
            order: -1;
          }
          .story-portrait-mask {
            max-height: 440px;
          }
          .story-headline {
            font-size: clamp(1.55rem, 6.6vw, 2.5rem);
          }
        }
      `}</style>
    </section>
  );
}
