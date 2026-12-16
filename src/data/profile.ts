export interface SocialLinkItem {
  id: 'whatsapp' | 'linkedin' | 'github';
  label: string;
  handle: string;
  actionLabel: string;
  url: string;
  placeholderHint: string;
}

/**
 * Edit your real contact details & social URLs in this single block.
 * Leave LinkedIn or GitHub as '' until ready — the UI will never invent URLs.
 */
const CONTACT_CONFIG = {
  email: 'engineerbesong@gmail.com',
  whatsappNumber: '+237 671 657 357',
  whatsappUrl: 'https://wa.me/237671657357',
  /** Example: 'https://linkedin.com/in/your-profile' */
  linkedinUrl: '',
  /** Example: 'https://github.com/your-username' */
  githubUrl: '',
  /** Set VITE_WEB3FORMS_ACCESS_KEY in .env (or paste your key here) for direct inbox delivery */
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '',
  /** Or set VITE_FORMSPREE_ENDPOINT / VITE_CONTACT_ENDPOINT in .env (e.g. https://formspree.io/f/xxxx) */
  formEndpoint:
    import.meta.env.VITE_FORMSPREE_ENDPOINT ??
    import.meta.env.VITE_CONTACT_ENDPOINT ??
    '',
};

/**
 * BESONG WISDOM — Central Profile & Contact Configuration
 */
export const PROFILE = {
  fullName: 'BESONG WISDOM',
  firstName: 'BESONG',
  lastName: 'WISDOM',
  brandPrimary: 'WiseDev',
  brandSecondary: 'BeWise',
  role: 'Software Engineer, Creative Technologist & Digital Solutions Developer',
  university: 'University of Buea',
  degreeFocus: 'Software Engineering Student',
  location: 'Buea, Cameroon',
  coordinates: '4.1560° N / 9.2632° E',
  timeZone: 'Africa/Douala',
  timeZoneLabel: 'WAT',
  philosophy: 'Create impact, build solutions, and earn from it.',
  contactInvitation:
    'Got a product idea, a business workflow that needs automating, or an engineering project you want to build together? Reach out directly—I enjoy real conversations, practical problems worth solving, and work that creates genuine value.',
  storyHeadlineTokens: [
    { text: 'I', italic: false },
    { text: 'BUILD', italic: false },
    { text: 'practical', italic: true },
    { text: 'SOFTWARE', italic: false },
    { text: 'THAT', italic: false },
    { text: 'SOLVES', italic: false },
    { text: 'REAL', italic: false },
    { text: 'PROBLEMS,', italic: false },
    { text: 'CREATES', italic: false },
    { text: 'impact,', italic: true, highlight: true },
    { text: 'AND', italic: false },
    { text: 'SCALES', italic: false },
    { text: 'INTO', italic: false },
    { text: 'VALUE.', italic: false },
  ],
  storyParagraphs: [
    'My path into software started at the University of Buea with a simple habit: noticing everyday friction around me—from crowded campus queues to local business owners managing orders inside chat threads—and asking how clean code could simplify them.',
    'As a Software Engineering student building as WiseDev / BeWise, I work across web applications, mobile tools, and business automation. What excites me most is the meeting point of three disciplines: solid software engineering underneath, expressive creative interfaces on the surface, and clear business thinking that makes the solution genuinely useful.',
    'Everything I build follows one grounded principle: create impact, build solutions, and earn from it. I care about shipping practical products people rely on, refining every interaction until it feels effortless, and growing through real-world engineering challenges.',
  ],
  portraits: {
    hero: {
      src: '/assets/portraits/portrait-hero.jpg',
      slot: '01',
      aspect: '3 / 4',
      objectPosition: '42% 18%',
      label: 'PORTRAIT 01 // HERO MONOLITH',
      dropHint: 'public/assets/portraits/portrait-hero.jpg',
      alt: 'Besong Wisdom on the University of Buea campus',
    },
    story: {
      src: '/assets/portraits/portrait-story.jpg',
      slot: '02',
      aspect: '4 / 5',
      objectPosition: '46% 24%',
      label: 'PORTRAIT 02 // AUTHORSHIP',
      dropHint: 'public/assets/portraits/portrait-story.jpg',
      alt: 'Besong Wisdom working on a laptop',
    },
    closing: {
      src: '/assets/portraits/portrait-closing.jpg',
      slot: '03',
      aspect: '4 / 5',
      objectPosition: '36% 16%',
      label: 'PORTRAIT 03 // DIALOGUE',
      dropHint: 'public/assets/portraits/portrait-closing.jpg',
      alt: 'Portrait of Besong Wisdom',
    },
  },
  contact: {
    email: CONTACT_CONFIG.email,
    whatsappNumber: CONTACT_CONFIG.whatsappNumber,
    whatsappUrl: CONTACT_CONFIG.whatsappUrl,
    linkedinUrl: CONTACT_CONFIG.linkedinUrl,
    githubUrl: CONTACT_CONFIG.githubUrl,
    web3formsAccessKey: CONTACT_CONFIG.web3formsAccessKey,
    formEndpoint: CONTACT_CONFIG.formEndpoint,
    socials: [
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        handle: CONTACT_CONFIG.whatsappNumber,
        actionLabel: 'CHAT ON WHATSAPP ↗',
        url: CONTACT_CONFIG.whatsappUrl,
        placeholderHint: 'Set whatsappUrl in src/data/profile.ts',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'Besong Wisdom',
        actionLabel: 'VIEW LINKEDIN ↗',
        url: CONTACT_CONFIG.linkedinUrl,
        placeholderHint: 'Set linkedinUrl in src/data/profile.ts',
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: 'WiseDev',
        actionLabel: 'VIEW GITHUB ↗',
        url: CONTACT_CONFIG.githubUrl,
        placeholderHint: 'Set githubUrl in src/data/profile.ts',
      },
    ] as SocialLinkItem[],
  },
};
