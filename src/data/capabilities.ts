export interface CapabilityItem {
  index: string;
  title: string;
  italicEcho: string;
  scope: string;
  description: string;
  stack: string[];
  schematicId: 'web' | 'mobile' | 'automation' | 'creative' | 'devops';
}

export interface ApproachStage {
  step: string;
  title: string;
  summary: string;
  principle: string;
}

export interface ExplorationTerritory {
  id: string;
  code: string;
  title: string;
  note: string;
  depthSpeed: number;
  plane: 'back' | 'mid' | 'front';
  desktopPos: {
    top: string;
    left: string;
    width: string;
  };
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'WEB DEVELOPMENT',
    italicEcho: 'Web Development',
    scope: 'Frontend Architecture • Full-Stack Web Apps • APIs',
    description:
      'Building fast, accessible, type-safe web applications and backend services engineered for real-world reliability and clean maintainability.',
    stack: ['TypeScript', 'React', 'Node.js', 'REST / GraphQL', 'PostgreSQL'],
    schematicId: 'web',
  },
  {
    index: '02',
    title: 'MOBILE DEVELOPMENT',
    italicEcho: 'Mobile Development',
    scope: 'Cross-Platform Apps • Utility Tools • Responsive Craft',
    description:
      'Crafting focused mobile experiences designed for real everyday environments—prioritizing speed, clarity on small screens, and practical utility.',
    stack: ['React Native', 'TypeScript', 'Mobile UI', 'Offline-Aware UX'],
    schematicId: 'mobile',
  },
  {
    index: '03',
    title: 'BUSINESS AUTOMATION',
    italicEcho: 'Business Automation',
    scope: 'WhatsApp Workflows • Webhooks • Operational Systems',
    description:
      'Turning repetitive manual communication and operational bottlenecks into structured automated pipelines that save teams time and help businesses earn.',
    stack: ['WhatsApp APIs', 'Webhook Pipelines', 'Node.js', 'Workflow Logic'],
    schematicId: 'automation',
  },
  {
    index: '04',
    title: 'CREATIVE TECHNOLOGY',
    italicEcho: 'Creative Technology',
    scope: 'Kinetic Typography • Scroll Storytelling • Interactive Web',
    description:
      'Merging software engineering with art direction and GPU-conscious motion design so digital products feel alive, intentional, and memorable.',
    stack: ['GSAP', 'ScrollTrigger', 'Lenis', 'CSS Clip-Paths', 'Canvas'],
    schematicId: 'creative',
  },
  {
    index: '05',
    title: 'SYSTEMS & DEVOPS',
    italicEcho: 'Systems & DevOps',
    scope: 'Containers • CI/CD Pipelines • Deployment Discipline',
    description:
      'Structuring repositories, automated checks, and containerized environments so software moves cleanly from local development to production.',
    stack: ['Docker', 'CI/CD', 'Git Workflows', 'Linux', 'System Architecture'],
    schematicId: 'devops',
  },
];

export const APPROACH_STAGES: ApproachStage[] = [
  {
    step: '01',
    title: 'OBSERVE THE REAL FRICTION',
    summary:
      'Every useful product starts outside the code editor—watching how people wait in queues, run chats, or lose time on manual workflows.',
    principle: 'Problem clarity precedes architecture.',
  },
  {
    step: '02',
    title: 'ARCHITECT FOR CLARITY',
    summary:
      'Define clean data models, explicit state transitions, and modular boundaries so the codebase stays calm as features and users grow.',
    principle: 'Simple systems scale further than clever hacks.',
  },
  {
    step: '03',
    title: 'ENGINEER WITH VISUAL CRAFT',
    summary:
      'Pair dependable logic with expressive typography, purposeful motion, and responsive layouts that respect the user on every screen.',
    principle: 'Technology feels better when shaped with taste.',
  },
  {
    step: '04',
    title: 'SHIP, MEASURE & CREATE VALUE',
    summary:
      'Move beyond prototypes into working solutions that solve concrete problems, deliver genuine impact, and build sustainable value.',
    principle: 'Create impact, build solutions, and earn from it.',
  },
];

export const EXPLORATIONS: ExplorationTerritory[] = [
  {
    id: 'exp-01',
    code: 'EXP // 01',
    title: 'Technology × Business',
    note: 'Designing software that directly solves revenue, workflow, and operational bottlenecks.',
    depthSpeed: 0.82,
    plane: 'back',
    desktopPos: { top: '10%', left: '8%', width: '21vw' },
  },
  {
    id: 'exp-02',
    code: 'EXP // 02',
    title: 'Kinetic Interface Craft',
    note: 'Exploring how scroll, typography, and masks communicate personality without clutter.',
    depthSpeed: 1.24,
    plane: 'front',
    desktopPos: { top: '14%', left: '66%', width: '22vw' },
  },
  {
    id: 'exp-03',
    code: 'EXP // 03',
    title: 'Messaging Automation',
    note: 'Structured conversational infrastructure where businesses already interact with customers.',
    depthSpeed: 0.94,
    plane: 'mid',
    desktopPos: { top: '38%', left: '34%', width: '20vw' },
  },
  {
    id: 'exp-04',
    code: 'EXP // 04',
    title: 'Campus & Local Utility',
    note: 'Spotting everyday inefficiencies in Buea and building practical digital alternatives.',
    depthSpeed: 1.18,
    plane: 'front',
    desktopPos: { top: '56%', left: '10%', width: '21vw' },
  },
  {
    id: 'exp-05',
    code: 'EXP // 05',
    title: 'DevOps & Clean Delivery',
    note: 'Learning production reliability through containerization, automated testing, and CI/CD.',
    depthSpeed: 0.78,
    plane: 'back',
    desktopPos: { top: '60%', left: '58%', width: '23vw' },
  },
  {
    id: 'exp-06',
    code: 'EXP // 06',
    title: 'Mobile-First Thinking',
    note: 'Building crisp experiences tailored for how people actually browse on handheld screens.',
    depthSpeed: 1.12,
    plane: 'mid',
    desktopPos: { top: '76%', left: '32%', width: '20vw' },
  },
];
