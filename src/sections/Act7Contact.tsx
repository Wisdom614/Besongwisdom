import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/profile';
import { useBueaClock } from '../hooks/useBueaClock';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PortraitFrame } from '../components/PortraitFrame';
import {
  checkSpamGuards,
  deliverContactMessage,
  validateContactForm,
  type ContactFormErrors,
} from '../lib/contactSubmit';

const HEADLINE_WORDS_1 = ["LET'S", 'BUILD'];
const HEADLINE_WORDS_2 = ['SOMETHING', 'REAL'];

const FOOTER_NAV = [
  { label: 'Overture', target: '#act-overture' },
  { label: 'Story', target: '#act-story' },
  { label: 'Capabilities', target: '#act-capabilities' },
  { label: 'Projects', target: '#act-projects' },
  { label: 'Approach', target: '#act-approach' },
  { label: 'Exploration', target: '#act-exploration' },
  { label: 'Contact', target: '#act-contact' },
];

type SubmitPhase = 'idle' | 'sending' | 'delivered' | 'not_configured' | 'error';

export function Act7Contact() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const topRuleRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);
  const portraitMaskRef = useRef<HTMLDivElement | null>(null);
  const channelsRef = useRef<HTMLDivElement | null>(null);
  const formPanelRef = useRef<HTMLDivElement | null>(null);
  const submitBloomRef = useRef<HTMLSpanElement | null>(null);
  const mountedAtRef = useRef<number>(Date.now());
  const lastSentAtRef = useRef<number | null>(null);

  const bueaTime = useBueaClock();
  const { setActiveAct, scrollToTarget } = useSmoothScroll();
  const prefersReduced = useReducedMotion();

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState<ContactFormErrors>({});
  const [submitPhase, setSubmitPhase] = useState<SubmitPhase>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [deliveredSnapshot, setDeliveredSnapshot] = useState<{
    name: string;
    subject: string;
  } | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 58%',
        end: 'bottom bottom',
        onEnter: () => setActiveAct(7),
        onEnterBack: () => setActiveAct(7),
      });

      if (topRuleRef.current) {
        gsap.fromTo(
          topRuleRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      if (portraitMaskRef.current) {
        gsap.fromTo(
          portraitMaskRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.95,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: portraitMaskRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      const staggerTargets = [channelsRef.current, formPanelRef.current].filter(Boolean);
      if (staggerTargets.length > 0) {
        gsap.fromTo(
          staggerTargets,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: channelsRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 58%',
        end: 'bottom bottom',
        onEnter: () => setActiveAct(7),
        onEnterBack: () => setActiveAct(7),
      });
    });

    return () => mm.revert();
  }, [setActiveAct]);

  // Desktop cursor-proximity kinetic wave across headline characters
  useEffect(() => {
    if (prefersReduced) return;
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;

    const container = headlineRef.current;
    if (!container) return;

    const chars = Array.from(container.querySelectorAll<HTMLElement>('.contact-char'));

    const onMove = (e: PointerEvent) => {
      chars.forEach((char) => {
        const rect = char.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
        const radius = 185;

        if (dist < radius) {
          const strength = 1 - dist / radius;
          gsap.to(char, {
            y: -11 * strength,
            color: strength > 0.45 ? '#D9FF00' : '#EAE6DC',
            duration: 0.28,
            ease: 'power2.out',
          });
        } else {
          gsap.to(char, {
            y: 0,
            color: '#EAE6DC',
            duration: 0.45,
            ease: 'power3.out',
          });
        }
      });
    };

    const onLeave = () => {
      gsap.to(chars, {
        y: 0,
        color: '#EAE6DC',
        duration: 0.45,
        ease: 'power3.out',
      });
    };

    container.addEventListener('pointermove', onMove, { passive: true });
    container.addEventListener('pointerleave', onLeave);

    return () => {
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
    };
  }, [prefersReduced]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  const handleButtonEnter = (e: MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || !submitBloomRef.current || submitPhase === 'sending') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    gsap.fromTo(
      submitBloomRef.current,
      { clipPath: `circle(0% at ${x}% ${y}%)` },
      { clipPath: `circle(150% at ${x}% ${y}%)`, duration: 0.48, ease: 'power3.out' }
    );
  };

  const handleButtonLeave = (e: MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || !submitBloomRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    gsap.to(submitBloomRef.current, {
      clipPath: `circle(0% at ${x}% ${y}%)`,
      duration: 0.4,
      ease: 'power3.inOut',
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitPhase === 'sending') return;

    const values = { name, email, subject, message };
    const errors = validateContactForm(values);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setSubmitPhase('error');
      setStatusMessage('Please fix the highlighted fields before sending.');
      return;
    }

    const now = Date.now();
    const spamIssue = checkSpamGuards({
      honeypot,
      elapsedMs: now - mountedAtRef.current,
      msSinceLastSend: lastSentAtRef.current !== null ? now - lastSentAtRef.current : null,
    });
    if (spamIssue) {
      setSubmitPhase('error');
      setStatusMessage(spamIssue);
      return;
    }

    setSubmitPhase('sending');
    setStatusMessage('');

    const result = await deliverContactMessage(values, {
      web3formsAccessKey: PROFILE.contact.web3formsAccessKey,
      formEndpoint: PROFILE.contact.formEndpoint,
    });

    if (result.status === 'delivered') {
      lastSentAtRef.current = Date.now();
      setDeliveredSnapshot({ name: values.name.trim(), subject: values.subject.trim() });
      setSubmitPhase('delivered');
      setStatusMessage(result.detail);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setFieldErrors({});
      return;
    }

    if (result.status === 'not_configured') {
      setSubmitPhase('not_configured');
      setStatusMessage(result.detail);
      return;
    }

    setSubmitPhase('error');
    setStatusMessage(result.detail);
  };

  const handleResetForm = () => {
    setSubmitPhase('idle');
    setStatusMessage('');
    setDeliveredSnapshot(null);
    setFieldErrors({});
  };

  const directMailtoHref = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    subject.trim() || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    message.trim()
      ? `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
      : ''
  )}`;

  return (
    <section
      id="act-contact"
      ref={sectionRef}
      aria-label="Act 07 — Contact and Collaboration"
      className="contact-section"
    >
      {/* Top Acid Sulfur Horizon Rule */}
      <div
        ref={topRuleRef}
        aria-hidden="true"
        style={{
          width: '100%',
          height: '1px',
          backgroundColor: 'var(--signal-sulfur)',
          transformOrigin: 'left center',
          marginBottom: 'clamp(1.75rem, 3.5vh, 2.75rem)',
        }}
      />

      {/* Location & Live Telemetry Header */}
      <div className="contact-top-bar">
        <span className="pill-telemetry">
          <span className="dot-live dot-live--pulse" aria-hidden="true" />
          07 / CONTACT
        </span>

        <div className="contact-location-meta">
          <span className="font-mono-telemetry" style={{ color: 'var(--ink-bone)' }}>
            {PROFILE.location.toUpperCase()} — {PROFILE.coordinates}
          </span>
          <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
            LOCAL {bueaTime} {PROFILE.timeZoneLabel}
          </span>
        </div>
      </div>

      {/* Opening Headline + Personal Invitation + Portrait 03 */}
      <div className="contact-hero-split">
        <div className="contact-hero-copy">
          <div ref={headlineRef} className="contact-cta-headline" aria-label="Let's build something real">
            <h2 className="font-display contact-line-1">
              {HEADLINE_WORDS_1.map((word, wIdx) => (
                <span key={`w1-${wIdx}`} className="contact-word">
                  {word.split('').map((ch, cIdx) => (
                    <span key={`c1-${wIdx}-${cIdx}`} className="contact-char" style={{ display: 'inline-block' }}>
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
            </h2>
            <div className="font-serif-editorial contact-line-2">
              {HEADLINE_WORDS_2.map((word, wIdx) => (
                <span key={`w2-${wIdx}`} className="contact-word">
                  {word.split('').map((ch, cIdx) => (
                    <span
                      key={`c2-${wIdx}-${cIdx}`}
                      className="contact-char"
                      style={{ display: 'inline-block', fontStyle: 'italic' }}
                    >
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
              <span style={{ color: 'var(--signal-sulfur)' }} aria-hidden="true">
                ↗
              </span>
            </div>
          </div>

          <p className="contact-invitation">{PROFILE.contactInvitation}</p>

          {/* Prominent Clickable Email Address */}
          <div className="contact-email-spotlight">
            <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
              EMAIL DIRECTLY
            </span>
            <div className="contact-email-actions">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                data-cursor="EMAIL ↗"
                className="contact-email-link font-serif-editorial"
              >
                {PROFILE.contact.email} ↗
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="COPY"
                aria-live="polite"
                className="contact-copy-pill font-mono-telemetry"
              >
                {copiedEmail ? 'COPIED ✓' : 'COPY ADDRESS'}
              </button>
            </div>
          </div>
        </div>

        {/* Portrait 03 */}
        <div className="contact-portrait-col">
          <div ref={portraitMaskRef} className="contact-portrait-mask">
            <PortraitFrame
              src={PROFILE.portraits.closing.src}
              alt={PROFILE.portraits.closing.alt}
              slot={PROFILE.portraits.closing.slot}
              label={PROFILE.portraits.closing.label}
              dropHint={PROFILE.portraits.closing.dropHint}
              objectPosition={PROFILE.portraits.closing.objectPosition}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </div>
      </div>

      {/* Main Contact Workspace: Direct Channels Ledger + Contact Form */}
      <div className="contact-workspace">
        {/* Left: Direct Channels & Location */}
        <div ref={channelsRef} className="contact-channels-col">
          <div className="contact-panel-header">
            <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
              01 // DIRECT CHANNELS
            </span>
            <p className="contact-panel-sub">
              Reach out by email, start a direct WhatsApp chat, or connect across my active profiles.
            </p>
          </div>

          <div className="contact-channel-list">
            {/* Location Row */}
            <div className="contact-channel-row">
              <div>
                <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
                  BASE LOCATION
                </span>
                <div className="contact-channel-value">
                  {PROFILE.location} ({PROFILE.university})
                </div>
              </div>
              <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
                {bueaTime.slice(0, 5)} {PROFILE.timeZoneLabel}
              </span>
            </div>

            {/* Email Row */}
            <a
              href={`mailto:${PROFILE.contact.email}`}
              data-cursor="EMAIL ↗"
              className="contact-channel-row contact-channel-link"
            >
              <div>
                <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
                  EMAIL
                </span>
                <div className="contact-channel-value">{PROFILE.contact.email}</div>
              </div>
              <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
                SEND EMAIL ↗
              </span>
            </a>

            {/* WhatsApp, LinkedIn, GitHub Rows */}
            {PROFILE.contact.socials.map((item) =>
              item.url ? (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN ↗"
                  className="contact-channel-row contact-channel-link"
                >
                  <div>
                    <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
                      {item.label.toUpperCase()}
                    </span>
                    <div className="contact-channel-value">{item.handle}</div>
                  </div>
                  <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
                    {item.actionLabel}
                  </span>
                </a>
              ) : (
                <div key={item.id} className="contact-channel-row">
                  <div>
                    <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
                      {item.label.toUpperCase()}
                    </span>
                    <div className="contact-channel-value">{item.handle}</div>
                  </div>
                  <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)', fontSize: '10.5px' }}>
                    {item.placeholderHint}
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        {/* Right: Dedicated Live Contact Form */}
        <div ref={formPanelRef} className="contact-form-panel">
          <div className="contact-panel-header">
            <span className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)' }}>
              02 // SEND A MESSAGE
            </span>
            <p className="contact-panel-sub">
              Submissions route securely through our WiseWap backend to notify Besong directly on
              WhatsApp.
            </p>
          </div>

          {submitPhase === 'delivered' && deliveredSnapshot ? (
            <div className="contact-confirmation" role="status" aria-live="polite">
              <span className="pill-telemetry">SENT TO WHATSAPP VIA WISEWAP ✓</span>
              <h3
                className="font-serif-editorial"
                style={{ fontStyle: 'italic', fontSize: 'clamp(1.6rem, 2.8vw, 2.3rem)', lineHeight: 1.1 }}
              >
                Thank you, {deliveredSnapshot.name}.
              </h3>
              <p style={{ fontSize: 'var(--text-body)', color: 'rgba(234,230,220,0.92)', lineHeight: 1.68 }}>
                Your message regarding <strong style={{ color: 'var(--ink-bone)' }}>“{deliveredSnapshot.subject}”</strong>{' '}
                has been delivered directly to my WhatsApp via WiseWap. I will reply soon via{' '}
                {PROFILE.contact.email}.
              </p>

              <div className="contact-confirm-actions">
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="font-mono-telemetry contact-confirm-secondary"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              {/* Hidden Honeypot Anti-Spam Field */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-9999px',
                  width: '1px',
                  height: '1px',
                  overflow: 'hidden',
                }}
              >
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {(submitPhase === 'error' || submitPhase === 'not_configured') && statusMessage && (
                <div role="alert" className="contact-alert-banner">
                  <div className="font-mono-telemetry" style={{ color: 'var(--signal-sulfur)', marginBottom: '0.35rem' }}>
                    {submitPhase === 'not_configured' ? 'BACKEND CONFIGURATION REQUIRED' : 'DELIVERY NOTICE'}
                  </div>
                  <p style={{ fontSize: '0.94rem', color: 'var(--ink-bone)', lineHeight: 1.55 }}>
                    {statusMessage}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '0.65rem' }}>
                    <a
                      href={directMailtoHref}
                      className="font-mono-telemetry"
                      style={{ color: 'var(--signal-sulfur)', textDecoration: 'underline' }}
                    >
                      OPEN PREPARED EMAIL ({PROFILE.contact.email.toUpperCase()}) ↗
                    </a>
                    <a
                      href={PROFILE.contact.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-telemetry"
                      style={{ color: 'var(--ink-bone)', textDecoration: 'underline' }}
                    >
                      CHAT ON WHATSAPP ↗
                    </a>
                  </div>
                </div>
              )}

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name" className="font-mono-telemetry contact-label">
                    NAME *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact-name-err' : undefined}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Your full name"
                    className={`contact-input ${fieldErrors.name ? 'contact-input--error' : ''}`}
                  />
                  {fieldErrors.name && (
                    <span id="contact-name-err" className="contact-field-error">
                      {fieldErrors.name}
                    </span>
                  )}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email" className="font-mono-telemetry contact-label">
                    EMAIL *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'contact-email-err' : undefined}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="you@domain.com"
                    className={`contact-input ${fieldErrors.email ? 'contact-input--error' : ''}`}
                  />
                  {fieldErrors.email && (
                    <span id="contact-email-err" className="contact-field-error">
                      {fieldErrors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject" className="font-mono-telemetry contact-label">
                  SUBJECT *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? 'contact-subject-err' : undefined}
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (fieldErrors.subject) setFieldErrors((p) => ({ ...p, subject: undefined }));
                  }}
                  placeholder="Project build, software engineering role, or collaboration"
                  className={`contact-input ${fieldErrors.subject ? 'contact-input--error' : ''}`}
                />
                {fieldErrors.subject && (
                  <span id="contact-subject-err" className="contact-field-error">
                    {fieldErrors.subject}
                  </span>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message" className="font-mono-telemetry contact-label">
                  MESSAGE *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'contact-message-err' : undefined}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder="Tell me about the problem you are solving or what you would like to build..."
                  className={`contact-input contact-textarea ${
                    fieldErrors.message ? 'contact-input--error' : ''
                  }`}
                />
                {fieldErrors.message && (
                  <span id="contact-message-err" className="contact-field-error">
                    {fieldErrors.message}
                  </span>
                )}
              </div>

              <div style={{ marginTop: '0.4rem' }}>
                <button
                  type="submit"
                  disabled={submitPhase === 'sending'}
                  aria-busy={submitPhase === 'sending'}
                  onMouseEnter={handleButtonEnter}
                  onMouseLeave={handleButtonLeave}
                  data-cursor="SEND ↗"
                  className="contact-submit-btn font-mono-telemetry"
                >
                  <span style={{ position: 'relative', zIndex: 2 }}>
                    {submitPhase === 'sending' ? 'SENDING MESSAGE...' : 'SEND MESSAGE ↗'}
                  </span>
                  <span ref={submitBloomRef} className="contact-submit-bloom" aria-hidden="true">
                    {submitPhase === 'sending' ? 'SENDING MESSAGE...' : 'SEND MESSAGE ↗'}
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Clean Editorial Footer */}
      <footer className="site-footer" aria-label="Site Footer">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <span
              className="font-display"
              style={{ fontSize: '1.15rem', letterSpacing: '0.04em' }}
            >
              {PROFILE.fullName}
            </span>
            <p style={{ fontSize: '0.94rem', color: 'var(--ink-ash)', lineHeight: 1.58, maxWidth: '34ch' }}>
              {PROFILE.brandPrimary} / {PROFILE.brandSecondary} — {PROFILE.philosophy}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="footer-nav-col">
            <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
              NAVIGATION
            </span>
            <ul className="footer-link-list">
              {FOOTER_NAV.map((item) => (
                <li key={item.target}>
                  <button
                    type="button"
                    onClick={() => scrollToTarget(item.target)}
                    className="footer-link font-mono-telemetry"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-social-col">
            <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
              CHANNELS
            </span>
            <ul className="footer-link-list">
              <li>
                <a href={`mailto:${PROFILE.contact.email}`} className="footer-link font-mono-telemetry">
                  Email ↗
                </a>
              </li>
              {PROFILE.contact.socials.map((s) => (
                <li key={s.id}>
                  {s.url ? (
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="footer-link font-mono-telemetry"
                    >
                      {s.id === 'whatsapp' ? 'Chat on WhatsApp ↗' : `${s.label} ↗`}
                    </a>
                  ) : (
                    <span className="font-mono-telemetry" style={{ color: 'rgba(168, 164, 155, 0.55)' }}>
                      {s.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom-row">
          <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
            © {new Date().getFullYear()} {PROFILE.fullName} ({PROFILE.brandPrimary} / {PROFILE.brandSecondary})
          </span>
          <span className="font-mono-telemetry" style={{ color: 'var(--ink-ash)' }}>
            {PROFILE.location.toUpperCase()} • {PROFILE.university.toUpperCase()}
          </span>
        </div>
      </footer>

      <style>{`
        .contact-section {
          position: relative;
          z-index: var(--z-base);
          width: 100%;
          background-color: var(--bg-void);
          color: var(--ink-bone);
          padding: clamp(4.5rem, 9vh, 7rem) var(--gutter) clamp(4.8rem, 8vh, 6rem);
          display: flex;
          flex-direction: column;
          gap: clamp(2.5rem, 5vh, 4rem);
        }
        .contact-top-bar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          border-bottom: 1px solid var(--hairline-dark);
          padding-bottom: 1.15rem;
        }
        .contact-location-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem 1.5rem;
        }
        .contact-hero-split {
          display: grid;
          grid-template-columns: 1.45fr 0.65fr;
          gap: clamp(2rem, 5vw, 4.5rem);
          align-items: center;
        }
        .contact-hero-copy {
          display: flex;
          flex-direction: column;
          gap: 1.35rem;
        }
        .contact-cta-headline {
          display: flex;
          flex-direction: column;
          gap: 0.16em;
        }
        .contact-line-1,
        .contact-line-2 {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 0.08em 0.28em;
        }
        .contact-word {
          display: inline-flex;
          white-space: nowrap;
        }
        .contact-line-1 {
          font-size: clamp(2.2rem, 5.6vw, 5.9rem);
          line-height: 0.92;
        }
        .contact-line-2 {
          font-size: clamp(2.35rem, 6.1vw, 6.5rem);
          line-height: 0.92;
        }
        .contact-invitation {
          max-width: 56ch;
          font-size: var(--text-body);
          color: rgba(234, 230, 220, 0.92);
          line-height: 1.72;
        }
        .contact-email-spotlight {
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
          padding: 1.15rem 1.35rem;
          border: 1px solid rgba(217, 255, 0, 0.28);
          border-radius: 4px;
          background-color: rgba(17, 17, 20, 0.85);
          max-width: 640px;
        }
        .contact-email-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.85rem 1.25rem;
        }
        .contact-email-link {
          font-style: italic;
          font-size: clamp(1.3rem, 2.15vw, 1.95rem);
          color: var(--ink-bone);
          word-break: break-word;
          text-decoration: underline;
          text-decoration-color: rgba(217, 255, 0, 0.45);
          text-underline-offset: 5px;
        }
        .contact-email-link:hover {
          color: var(--signal-sulfur);
        }
        .contact-copy-pill {
          padding: 0.45rem 0.9rem;
          border: 1px solid rgba(234, 230, 220, 0.28);
          border-radius: 999px;
          color: var(--ink-bone);
          min-height: 40px;
        }
        .contact-portrait-col {
          max-width: 300px;
          width: 100%;
          justify-self: end;
        }
        .contact-portrait-mask {
          width: 100%;
          aspect-ratio: 4 / 5;
          border-radius: 4px;
          overflow: hidden;
          border: 1px solid rgba(234, 230, 220, 0.18);
        }
        .contact-workspace {
          display: grid;
          grid-template-columns: 0.92fr 1.18fr;
          gap: clamp(2rem, 5vw, 4.5rem);
          align-items: start;
          border-top: 1px solid var(--hairline-dark);
          padding-top: clamp(2.25rem, 5vh, 3.5rem);
        }
        .contact-panel-header {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1.35rem;
        }
        .contact-panel-sub {
          font-size: 0.98rem;
          color: rgba(234, 230, 220, 0.88);
          line-height: 1.62;
        }
        .contact-channel-list {
          display: flex;
          flex-direction: column;
        }
        .contact-channel-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.6rem 1rem;
          padding: 1.05rem 0;
          border-bottom: 1px solid var(--hairline-dark);
        }
        .contact-channel-link {
          transition: border-color 0.25s ease;
        }
        .contact-channel-link:hover {
          border-color: var(--signal-sulfur);
        }
        .contact-channel-value {
          font-size: 1.04rem;
          color: var(--ink-bone);
          margin-top: 0.2rem;
        }
        .contact-form-panel {
          position: relative;
          background-color: rgba(17, 17, 20, 0.65);
          border: 1px solid var(--hairline-dark);
          border-radius: 4px;
          padding: clamp(1.35rem, 3vw, 2.25rem);
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.35rem;
        }
        .contact-alert-banner {
          padding: 0.95rem 1.05rem;
          background-color: rgba(6, 6, 7, 0.9);
          border: 1px solid rgba(217, 255, 0, 0.45);
          border-radius: 4px;
        }
        .contact-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }
        .contact-field {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }
        .contact-label {
          color: var(--ink-ash);
        }
        .contact-input {
          width: 100%;
          min-height: 48px;
          padding: 0.72rem 0.88rem;
          background-color: rgba(6, 6, 7, 0.88);
          border: 1px solid rgba(234, 230, 220, 0.22);
          border-radius: 3px;
          color: var(--ink-bone);
          font-size: 1rem;
          transition: border-color 0.25s ease;
        }
        .contact-input--error {
          border-color: var(--signal-sulfur);
        }
        .contact-field-error {
          font-size: 0.84rem;
          color: var(--signal-sulfur);
          line-height: 1.4;
        }
        .contact-input::placeholder {
          color: rgba(168, 164, 155, 0.68);
        }
        .contact-input:focus {
          border-color: var(--signal-sulfur);
        }
        .contact-input:-webkit-autofill,
        .contact-input:-webkit-autofill:hover,
        .contact-input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px #060607 inset;
          -webkit-text-fill-color: #eae6dc;
          caret-color: #eae6dc;
          transition: background-color 5000s ease-in-out 0s;
        }
        .contact-textarea {
          min-height: 124px;
          resize: vertical;
        }
        .contact-submit-btn {
          position: relative;
          overflow: hidden;
          min-height: 48px;
          padding: 0.95rem 1.85rem;
          border: 1px solid var(--signal-sulfur);
          border-radius: 999px;
          color: var(--signal-sulfur);
          background-color: transparent;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .contact-submit-btn:disabled {
          opacity: 0.65;
          cursor: wait;
        }
        .contact-submit-bloom {
          position: absolute;
          inset: 0;
          background-color: var(--signal-sulfur);
          color: var(--bg-void);
          display: flex;
          align-items: center;
          justify-content: center;
          clip-path: circle(0% at 50% 50%);
          z-index: 3;
          pointer-events: none;
        }
        .contact-confirmation {
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
          padding: 0.75rem 0;
        }
        .contact-confirm-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
          margin-top: 0.4rem;
        }
        .contact-confirm-secondary {
          padding: 0.85rem 1.35rem;
          border: 1px solid rgba(234, 230, 220, 0.28);
          color: var(--ink-bone);
          border-radius: 999px;
          min-height: 44px;
        }

        /* Editorial Footer */
        .site-footer {
          border-top: 1px solid var(--hairline-dark);
          padding-top: clamp(2rem, 4vh, 3rem);
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 0.8fr;
          gap: 2rem;
          align-items: start;
        }
        .footer-brand-col,
        .footer-nav-col,
        .footer-social-col {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .footer-link-list {
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: 0.55rem 1.25rem;
        }
        .footer-link {
          color: var(--ink-bone);
          transition: color 0.2s ease;
          padding: 0.25rem 0;
        }
        .footer-link:hover {
          color: var(--signal-sulfur);
        }
        .footer-bottom-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 0.75rem 1.5rem;
          border-top: 1px solid var(--hairline-dark);
          padding-top: 1.1rem;
        }

        @media (max-width: 1023px) {
          .contact-section {
            padding-bottom: calc(5.5rem + env(safe-area-inset-bottom, 0px));
          }
          .contact-hero-split,
          .contact-workspace,
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .contact-portrait-col {
            justify-self: start;
            max-width: 260px;
          }
        }
        @media (max-width: 640px) {
          .contact-form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
