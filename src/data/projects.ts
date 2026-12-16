export type ProjectSilhouette = 'monolith' | 'anamorphic' | 'diptych';

export interface ProjectCaseStudy {
  id: string;
  reel: string;
  name: string;
  subtitle: string;
  category: string;
  role: string;
  context: string;
  ambientTint: string;
  silhouette: ProjectSilhouette;
  tagline: string;
  problemBrief: string;
  solutionBrief: string;
  overview: string;
  problem: string;
  architecture: string;
  roleResponsibilities: string[];
  capabilitiesBuilt: string[];
  techStack: string[];
  techBreakdown: { name: string; purpose: string }[];
  engineeringTakeaways: string[];
  primaryImageSrc: string;
  detailImageSrc: string;
  /** Add your public repository or live deployment URLs here when ready */
  repoUrl: string;
  liveUrl: string;
  linksNote: string;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'wisewap',
    reel: '01',
    name: 'WISEWAP',
    subtitle: 'WhatsApp Business Automation Platform',
    category: 'Automation & Business Systems',
    role: 'Creator & Lead Software Developer',
    context: 'Independent Product Build',
    ambientTint: '#0A110E',
    silhouette: 'monolith',
    tagline: 'Turning everyday WhatsApp conversations into structured business workflows.',
    problemBrief:
      'Businesses lose time and orders repeating replies inside unstructured WhatsApp chat threads.',
    solutionBrief:
      'Event-driven webhook router and workflow engine automating inquiries, catalog prompts, and handoffs.',
    overview:
      'WiseWap is a business automation platform built around WhatsApp — the primary communication channel for commerce and customer inquiries across many local and growing businesses. Instead of leaving teams to manually repeat answers, track orders in chat threads, or miss off-hour inquiries, WiseWap structures incoming messages into predictable, automated flows.',
    problem:
      'Small and mid-sized businesses run daily operations inside WhatsApp, yet standard chat threads break down once message volume grows: inquiries get buried, customer context is lost between replies, and repetitive tasks consume hours that owners should spend fulfilling work.',
    architecture:
      'Engineered around event-driven webhook ingestion, state-aware conversation routing, and modular workflow templates. Incoming messages pass through rule evaluation and structured session state before triggering automated replies, catalog prompts, or human handoff queues.',
    roleResponsibilities: [
      'Architected the end-to-end webhook ingestion pipeline and conversation session state model.',
      'Designed the rule evaluation engine and structured business reply templates.',
      'Built the web configuration interface for defining automated flows and escalation triggers.',
    ],
    capabilitiesBuilt: [
      'Webhook-driven automated message intake and intent routing',
      'Structured multi-step customer interaction flows without breaking conversation naturalness',
      'Business-ready configuration for custom auto-responses, product/service prompts, and escalations',
      'Clean separation between messaging transport, business logic rules, and session persistence',
    ],
    techStack: [
      'TypeScript',
      'React',
      'Node.js',
      'WhatsApp Cloud API',
      'REST & Webhooks',
      'PostgreSQL',
    ],
    techBreakdown: [
      { name: 'TypeScript & Node.js', purpose: 'Type-safe webhook ingestion, flow routing engine, and idempotency guards.' },
      { name: 'WhatsApp Cloud API', purpose: 'Structured message transport, template replies, and interactive button prompts.' },
      { name: 'React', purpose: 'Configuration interface for defining business rules and escalation triggers.' },
      { name: 'PostgreSQL', purpose: 'Persistent session state, message tracking, and workflow records.' },
    ],
    engineeringTakeaways: [
      'Designing idempotent webhook handlers so duplicate messaging retries never trigger double responses.',
      'Balancing automation speed with clear escalation paths when a human conversation is needed.',
      'Structuring business software around tools customers already use every day instead of forcing new habits.',
    ],
    primaryImageSrc: '/assets/projects/wisewap-main.jpg',
    detailImageSrc: '/assets/projects/wisewap-detail.jpg',
    repoUrl: '',
    liveUrl: 'https://wisewap.xyz/',
    linksNote: 'Live platform available at wisewap.xyz.',
  },
  {
    id: 'krenox',
    reel: '02',
    name: 'KRENOX',
    subtitle: 'University of Buea Campus Queue Management System',
    category: 'Campus Utility & Web Systems',
    role: 'Software Engineer & System Designer',
    context: 'University of Buea Problem-Solving Build',
    ambientTint: '#0C0F14',
    silhouette: 'anamorphic',
    tagline: 'Replacing physical campus waiting lines with structured digital clarity.',
    problemBrief:
      'Long physical campus queues leave students uncertain about wait times and crowd service counters.',
    solutionBrief:
      'Digital ticket check-in and live desk state system giving students real-time position visibility.',
    overview:
      'Krenox was conceived directly from observing daily administrative friction on the University of Buea campus — long, uncertain physical queues for clearances, document processing, and student services where people wait for hours without knowing their turn or desk status.',
    problem:
      'Manual paper lists and crowded hallways create stress for students and administrative staff alike: queue order becomes unclear, bottlenecks go unseen until crowds form, and students lose entire mornings just waiting physically near a counter.',
    architecture:
      'Modeled as a real-time ticket and service-desk state machine. Students join a designated service queue digitally, receive a verifiable queue token and live position state, while staff desks advance, pause, or route tickets through an uncluttered operator interface.',
    roleResponsibilities: [
      'Mapped campus service-desk bottlenecks and defined ticket lifecycle states.',
      'Engineered the student mobile-first check-in flow and live position tracker.',
      'Built the staff operator console for calling next tickets, skipping no-shows, and pausing counters.',
    ],
    capabilitiesBuilt: [
      'Digital queue check-in and structured ticket issuance per campus service counter',
      'Live queue position visibility so students can track turns without crowding hallways',
      'Staff operator dashboard for calling next tickets, handling skips, and managing desk flow',
      'Clear status transitions (Waiting → Called → Serving → Completed) engineered for low-friction mobile use',
    ],
    techStack: [
      'TypeScript',
      'React',
      'Node.js',
      'Real-Time State Sync',
      'Relational SQL',
      'Mobile-First UI',
    ],
    techBreakdown: [
      { name: 'React & Mobile-First UI', purpose: 'Low-friction student ticket check-in and live position display.' },
      { name: 'Node.js & TypeScript', purpose: 'Ticket lifecycle state machine (Waiting → Called → Serving → Completed).' },
      { name: 'Real-Time State Sync', purpose: 'Immediate queue updates across counter displays and student passes.' },
      { name: 'Relational SQL', purpose: 'Structured counter definitions, active queues, and ticket audit trail.' },
    ],
    engineeringTakeaways: [
      'Designing for constrained campus network conditions with lightweight payloads and crisp state clarity.',
      'Handling real-world edge cases like no-shows, desk pauses, and multi-counter routing gracefully.',
      'Observing physical environments first-hand produces far sharper software requirements than guessing in isolation.',
    ],
    primaryImageSrc: '/assets/projects/krenox-main.jpg',
    detailImageSrc: '/assets/projects/krenox-detail.jpg',
    repoUrl: '',
    liveUrl: '',
    linksNote: 'System demo & repository link available on request.',
  },
  {
    id: 'taskflow',
    reel: '03',
    name: 'TASKFLOW',
    subtitle: 'Collaborative Task Management & DevOps Learning Project',
    category: 'Web Application & DevOps Engineering',
    role: 'Full-Stack Developer & DevOps Practitioner',
    context: 'Software Engineering & Deployment Architecture',
    ambientTint: '#0E0E12',
    silhouette: 'diptych',
    tagline: 'Pairing collaborative task execution with disciplined CI/CD and environment craft.',
    problemBrief:
      'Early web builds often neglect deployment parity, automated checks, and container discipline.',
    solutionBrief:
      'Collaborative task board engineered alongside Docker containerization and CI/CD delivery pipelines.',
    overview:
      'TaskFlow is a collaborative task management platform built with dual focus: delivering a clean workspace for organizing shared tasks and serving as a hands-on engineering ground for production DevOps workflows, containerization, and automated delivery pipelines.',
    problem:
      'Many student or early engineering builds focus strictly on UI screens while ignoring how software is versioned, tested, containerized, and reliably shipped across environments.',
    architecture:
      'Structured with clear API boundaries, role-aware workspace state, and automated pipeline stages covering linting, type checking, build verification, and containerized deployment consistency.',
    roleResponsibilities: [
      'Implemented the collaborative task board UI, API endpoints, and strict TypeScript models.',
      'Containerized frontend and backend services with Docker for consistent local/server parity.',
      'Configured automated CI checks for linting, type verification, and repeatable builds.',
    ],
    capabilitiesBuilt: [
      'Collaborative task boards with structured status transitions, assignments, and priority clarity',
      'Clean RESTful API architecture with validation and modular service separation',
      'Containerized runtime setup and automated CI checks for predictable builds across machines',
      'Iterative workflow designed around real team coordination and maintainable deployment scripts',
    ],
    techStack: [
      'TypeScript',
      'React',
      'Node.js',
      'Docker',
      'GitHub Actions',
      'Linux Tooling',
    ],
    techBreakdown: [
      { name: 'React & TypeScript', purpose: 'Collaborative task board UI with strict status transitions and workspace views.' },
      { name: 'Node.js & REST API', purpose: 'Modular backend endpoints with validation and structured workspace boundaries.' },
      { name: 'Docker', purpose: 'Containerized runtime parity across local development and server environments.' },
      { name: 'GitHub Actions', purpose: 'Automated CI checks for linting, TypeScript compilation, and repeatable builds.' },
    ],
    engineeringTakeaways: [
      'Treating build pipelines, environment parity, and automated checks as first-class product features.',
      'Keeping state transitions and API contracts strict prevents subtle coordination bugs in multi-user tools.',
      'Clean operational discipline makes shipping updates faster and calmer.',
    ],
    primaryImageSrc: '/assets/projects/taskflow-main.jpg',
    detailImageSrc: '/assets/projects/taskflow-detail.jpg',
    repoUrl: '',
    liveUrl: '',
    linksNote: 'CI workflow & source walkthrough available on request.',
  },
];
