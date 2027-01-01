import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type SkillCategoryKey,
} from './portfolio';

export type SectionId =
  | 'cover'
  | 'bio'
  | 'work'
  | 'apps'
  | 'stack'
  | 'passions'
  | 'study'
  | 'connect';

export interface BookSectionMeta {
  id: SectionId;
  tabLabel: string;
  title: string;
  tabColor: string;
  startPage: number;
  endPage: number;
  pageCount: number;
}

export interface PassportSpreadMeta {
  page: number; // 0..23
  id: string;
  sectionId: SectionId;
  sectionPage: number; // 1..3 within section
  sectionTotal: number;
  tabLabel: string;
  title: string;
  tabColor: string;
}

export interface GitHubProjectItem {
  repo: string;
  title: string;
  tagline: string;
  language: string;
  stars: number;
  description: string;
  highlights: string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  updated: string;
}

export interface PassionItem {
  id: string;
  title: string;
  group: 'lens' | 'mind';
  kicker: string;
  summary: string;
  focus: string[];
}

export interface CertificateEntry {
  title: string;
  issuer: string;
  year: string;
}

export const PORTRAIT_IMAGE_URL = 'assets/portrait.jpg';
export const BOOKS_IMAGE_URL = 'assets/bookshelf.jpg';
export const BACKGROUND_AUDIO_URL = 'assets/soundtrack.mp3';
export const RESUME_PDF_URL = 'assets/Aniket-Jain-Resume.pdf';
export const GITHUB_BIO = 'If I do it twice, I automate it.';
export const GITHUB_REPO_COUNT = 14;
export const HCLTECH_REPO_URL =
  'https://github.com/Aniket388/Hospitality-Travel-Dynamic-Hotel-Revenue-Management';
export const CODSOFT_REPO_URL = 'https://github.com/Aniket388/Codsoft-Internship_ANIKET';

export const BRANDPIXLR = {
  company: 'BrandPixlr',
  role: 'AI/ML Engineer Intern',
  period: 'Dec 2026 – Present',
  status: 'CURRENT ROLE',
  summary:
    'I study how the company works, find repetitive tasks that AI can take over, and build the tools to do them.',
  highlights: [
    'Mapped workflows across the company to find repetitive work suited to AI automation.',
    'Built an AI research tool that turns one link, script or upload into a single brief with context, key people, news, images, videos and social posts.',
    'Engineered its multimodal LLM pipeline: speech and on-screen text extraction, parallel source lookup, structured output and automatic model fallback.',
  ],
  stack: ['Python', 'Streamlit', 'Gemini API', 'LLMs'],
};

export const BOOK_SECTIONS: BookSectionMeta[] = [
  { id: 'cover', tabLabel: 'Cover', title: 'Cover & Index', tabColor: '#9AB4FF', startPage: 0, endPage: 2, pageCount: 3 },
  { id: 'bio', tabLabel: 'Bio', title: 'Bio & Story', tabColor: '#E8EEFF', startPage: 3, endPage: 5, pageCount: 3 },
  { id: 'work', tabLabel: 'Work', title: 'Experience', tabColor: '#F5B5B0', startPage: 6, endPage: 8, pageCount: 3 },
  { id: 'apps', tabLabel: 'Apps', title: 'Projects Archive', tabColor: '#FCE68A', startPage: 9, endPage: 11, pageCount: 3 },
  { id: 'stack', tabLabel: 'Stack', title: 'Tech Stack', tabColor: '#A5C0FF', startPage: 12, endPage: 14, pageCount: 3 },
  { id: 'passions', tabLabel: 'Passions', title: 'Passions & Hobbies', tabColor: '#F7C9B6', startPage: 15, endPage: 17, pageCount: 3 },
  { id: 'study', tabLabel: 'Study', title: 'Education & Certs', tabColor: '#F7D89C', startPage: 18, endPage: 20, pageCount: 3 },
  { id: 'connect', tabLabel: 'Mail', title: 'Connect', tabColor: '#D6F5E4', startPage: 21, endPage: 23, pageCount: 3 },
];

export const PASSPORT_SPREADS: PassportSpreadMeta[] = [
  // Cover (3)
  { page: 0, id: 'cover-front', sectionId: 'cover', sectionPage: 1, sectionTotal: 3, tabLabel: 'Cover', title: 'Aniket Jain — Portfolio', tabColor: '#9AB4FF' },
  { page: 1, id: 'cover-prologue', sectionId: 'cover', sectionPage: 2, sectionTotal: 3, tabLabel: 'Cover', title: 'Prologue', tabColor: '#9AB4FF' },
  { page: 2, id: 'cover-index', sectionId: 'cover', sectionPage: 3, sectionTotal: 3, tabLabel: 'Cover', title: 'Table of Contents', tabColor: '#9AB4FF' },
  // Bio (3)
  { page: 3, id: 'bio-identity', sectionId: 'bio', sectionPage: 1, sectionTotal: 3, tabLabel: 'Bio', title: 'Identity Card', tabColor: '#E8EEFF' },
  { page: 4, id: 'bio-story', sectionId: 'bio', sectionPage: 2, sectionTotal: 3, tabLabel: 'Bio', title: 'My Story', tabColor: '#E8EEFF' },
  { page: 5, id: 'bio-stamps', sectionId: 'bio', sectionPage: 3, sectionTotal: 3, tabLabel: 'Bio', title: 'Highlights & Stamps', tabColor: '#E8EEFF' },
  // Work (3) — CodSoft FIRST, HCLTech SECOND, BrandPixlr THIRD
  { page: 6, id: 'work-codsoft', sectionId: 'work', sectionPage: 1, sectionTotal: 3, tabLabel: 'Work', title: 'CodSoft Engineering', tabColor: '#F5B5B0' },
  { page: 7, id: 'work-hcl', sectionId: 'work', sectionPage: 2, sectionTotal: 3, tabLabel: 'Work', title: 'HCLTech Internship', tabColor: '#F5B5B0' },
  { page: 8, id: 'work-brandpixlr', sectionId: 'work', sectionPage: 3, sectionTotal: 3, tabLabel: 'Work', title: 'BrandPixlr — AI/ML Engineer Intern', tabColor: '#F5B5B0' },
  // Apps (3)
  { page: 9, id: 'apps-ai', sectionId: 'apps', sectionPage: 1, sectionTotal: 3, tabLabel: 'Apps', title: 'Astro100MB & TruthGuard', tabColor: '#FCE68A' },
  { page: 10, id: 'apps-prod', sectionId: 'apps', sectionPage: 2, sectionTotal: 3, tabLabel: 'Apps', title: 'FlowShare & Attendance Bot', tabColor: '#FCE68A' },
  { page: 11, id: 'apps-more', sectionId: 'apps', sectionPage: 3, sectionTotal: 3, tabLabel: 'Apps', title: 'More from Aniket Created', tabColor: '#FCE68A' },
  // Stack (3)
  { page: 12, id: 'stack-overview', sectionId: 'stack', sectionPage: 1, sectionTotal: 3, tabLabel: 'Stack', title: 'Core Toolkit', tabColor: '#A5C0FF' },
  { page: 13, id: 'stack-aiml', sectionId: 'stack', sectionPage: 2, sectionTotal: 3, tabLabel: 'Stack', title: 'AI/ML & Vision', tabColor: '#A5C0FF' },
  { page: 14, id: 'stack-fullstack', sectionId: 'stack', sectionPage: 3, sectionTotal: 3, tabLabel: 'Stack', title: 'Full-Stack & Cloud', tabColor: '#A5C0FF' },
  // Passions (3)
  { page: 15, id: 'passions-manifesto', sectionId: 'passions', sectionPage: 1, sectionTotal: 3, tabLabel: 'Passions', title: 'Beyond the Terminal', tabColor: '#F7C9B6' },
  { page: 16, id: 'passions-lens', sectionId: 'passions', sectionPage: 2, sectionTotal: 3, tabLabel: 'Passions', title: 'Behind the Lens', tabColor: '#F7C9B6' },
  { page: 17, id: 'passions-mind', sectionId: 'passions', sectionPage: 3, sectionTotal: 3, tabLabel: 'Passions', title: 'Books, YouTube & Tech', tabColor: '#F7C9B6' },
  // Study (3)
  { page: 18, id: 'study-timeline', sectionId: 'study', sectionPage: 1, sectionTotal: 3, tabLabel: 'Study', title: 'Academic Timeline', tabColor: '#F7D89C' },
  { page: 19, id: 'study-certs', sectionId: 'study', sectionPage: 2, sectionTotal: 3, tabLabel: 'Study', title: 'Certificate', tabColor: '#F7D89C' },
  { page: 20, id: 'study-cert-list', sectionId: 'study', sectionPage: 3, sectionTotal: 3, tabLabel: 'Study', title: 'Certificates Earned', tabColor: '#F7D89C' },
  // Connect (3)
  { page: 21, id: 'connect-collab', sectionId: 'connect', sectionPage: 1, sectionTotal: 3, tabLabel: 'Mail', title: 'Work Together', tabColor: '#D6F5E4' },
  { page: 22, id: 'connect-directory', sectionId: 'connect', sectionPage: 2, sectionTotal: 3, tabLabel: 'Mail', title: 'Direct Links', tabColor: '#D6F5E4' },
  { page: 23, id: 'connect-card', sectionId: 'connect', sectionPage: 3, sectionTotal: 3, tabLabel: 'Mail', title: 'Back Cover & Contact', tabColor: '#D6F5E4' },
];

export const PASSPORT_STAMPS = [
  { id: 'brandpixlr', top: 'BRANDPIXLR', center: 'AI/ML', bottom: 'NOW', page: 8, tone: '#4A68C8', rotate: -10 },
  { id: 'hcl', top: 'HCL', center: '2026', bottom: '0.68 R²', page: 7, tone: '#587BE8', rotate: 8 },
  { id: 'astro', top: 'ASTRO', center: '100MB', bottom: 'OFFLINE', page: 9, tone: '#3C64D8', rotate: -6 },
  { id: 'truth', top: 'TRUTH', center: 'FACT', bottom: 'CHECK', page: 9, tone: '#5A7DE6', rotate: 10 },
  { id: 'flow', top: 'FLOW', center: '300+', bottom: 'USERS', page: 10, tone: '#2F56C9', rotate: -12 },
  { id: 'lens', top: 'FILM', center: '6', bottom: 'PASSIONS', page: 15, tone: '#C86D52', rotate: 7 },
];

/** Smaller projects linked from the same page */
export const MORE_LINKS = [
  { label: 'Pomodoro timer', href: 'https://github.com/Aniket388/My-pomodoro' },
  { label: 'Veritas (image check experiment)', href: 'https://github.com/Aniket388/Veritas' },
];

/** The 4 projects shown under "More from Aniket Created" */
export const GITHUB_REPOS: GitHubProjectItem[] = [
  {
    repo: 'keyclack-windows',
    title: 'KeyClack',
    tagline: 'Mechanical keyboard sounds for any Windows laptop',
    language: 'C#',
    stars: 0,
    description:
      'A 0.4 MB Windows app that plays mechanical switch sounds as you type, slightly different for every key. It has no networking code and never saves what you type.',
    highlights: ['5 switch types', 'Free and open source', 'Built with AI assistance'],
    githubUrl: 'https://github.com/Aniket388/keyclack-windows',
    liveUrl: 'https://github.com/Aniket388/keyclack-windows/releases/latest',
    liveLabel: 'Download',
    updated: '2027-01',
  },
  {
    repo: 'campus-circle',
    title: 'Campus Circle',
    tagline: 'Anonymous NIET student community (@niet.co.in)',
    language: 'TypeScript',
    stars: 0,
    description:
      'College-verified anonymous community for NIET students featuring discussion feeds, polls, Circles with open/request/invite modes, and consent-based DMs.',
    highlights: ['React 19 + TypeScript + Tailwind', 'Express + Supabase PostgreSQL RLS', 'Strict identity isolation'],
    githubUrl: 'https://github.com/Aniket388/campus-circle',
    liveUrl: 'https://campus-circle-4fd7.onrender.com/',
    liveLabel: 'Open App',
    updated: '2026-11',
  },
  {
    repo: 'Dino-AI-comparision-Latency-Benchmark',
    title: 'Dino AI Latency Benchmark',
    tagline: 'JEV vs Gemini real-time game benchmark',
    language: 'TypeScript',
    stars: 0,
    description:
      'Side-by-side Chrome Dino-style game comparing TypeSafe JEV against general LLMs like Google Gemini on identical seeded obstacles so inference latency is visible.',
    highlights: ['Real-time deadline decisions', 'Timed decision latency race', 'Live web demo'],
    githubUrl: 'https://github.com/Aniket388/Dino-AI-comparision-Latency-Benchmark',
    liveUrl: 'https://jev-vs-general-llms-real-time-dino.onrender.com/',
    liveLabel: 'Play Demo',
    updated: '2026-10',
  },
  {
    repo: 'Shayaar',
    title: 'Shayaar Bot',
    tagline: 'Automated Telegram-to-video poetry pipeline',
    language: 'Python',
    stars: 0,
    description:
      'Ingests Shayaris from Telegram into a Google Sheets queue, renders styled frames with Pillow, adds background video and music with MoviePy, and posts the finished Reel to Instagram.',
    highlights: ['Telegram + Google Sheets API', 'Pillow frame typography', 'MoviePy video compositing'],
    githubUrl: 'https://github.com/Aniket388/Shayaar',
    updated: '2026-11',
  },
];

export const PASSIONS: PassionItem[] = [
  {
    id: 'photographer',
    title: 'Photographer',
    group: 'lens',
    kicker: '01 · STILLS & LIGHT',
    summary:
      'Capturing architecture, candid moments, symmetry, and changing natural light — treating framing the same way I treat clean UI layout.',
    focus: ['Composition', 'Architecture', 'Natural light', 'Candid moments'],
  },
  {
    id: 'videographer',
    title: 'Videographer',
    group: 'lens',
    kicker: '02 · MOTION & RHYTHM',
    summary:
      'Shooting real-world sequences, handheld transitions, and clean visual storytelling designed for pacing, clarity, and replayability.',
    focus: ['B-roll sequences', 'Visual pacing', 'Transitions', 'Story capture'],
  },
  {
    id: 'cinematographer',
    title: 'Cinematographer',
    group: 'lens',
    kicker: '03 · FRAME & MOOD',
    summary:
      'Obsessed with depth, shadow falloff, camera movement, and color mood — turning everyday locations into intentional cinematic frames.',
    focus: ['Framing & depth', 'Lighting mood', 'Color grading', 'Camera movement'],
  },
  {
    id: 'reader',
    title: 'Book Reader',
    group: 'mind',
    kicker: '04 · DEEP READING',
    summary:
      'Slowing down from fast feeds to absorb books on ideas, technology, storytelling, and personal growth — fueling better writing and thinking.',
    focus: ['Non-fiction & ideas', 'Storytelling', 'Long-form focus'],
  },
  {
    id: 'youtuber',
    title: 'YouTuber',
    group: 'mind',
    kicker: '05 · CREATOR & STORYTELLER',
    summary:
      'I run Anitimetech, a channel of short videos that explain tech and AI in a simple way. I do the scripting, visuals and editing.',
    focus: ['Scripting & editing', 'Visual hooks', 'Tech Shorts'],
  },
  {
    id: 'tech',
    title: 'Tech Enthusiast',
    group: 'mind',
    kicker: '06 · JUST ANOTHER TECH GEEK',
    summary:
      'Always tracking new AI models, developer hardware, cameras, open-source tools, and clever software products — testing what is worth building next.',
    focus: ['AI & LLMs', 'Hardware & gear', 'Open-source tools'],
  },
];

export const CERTIFICATE_LIST: CertificateEntry[] = [
  { title: 'Deep Learning for Developers', issuer: 'Infosys Springboard', year: 'Oct 2026' },
  { title: 'Spring Boot and Angular-React Stack', issuer: 'Infosys Springboard', year: 'Oct 2026' },
  { title: 'Introduction to Modern AI', issuer: 'Cisco Networking Academy', year: 'Oct 2026' },
  { title: 'Mobile App Development using Flutter', issuer: 'Infosys Springboard', year: 'Apr 2026' },
  { title: 'Java Programming Fundamentals', issuer: 'Infosys Springboard', year: 'Apr 2026' },
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', year: 'Feb 2026' },
  { title: 'ReactJS', issuer: 'Infosys Springboard', year: 'Nov 2025' },
  { title: 'Network Technician Career Path', issuer: 'Cisco Networking Academy', year: 'Nov 2025' },
];

export const TOTAL_SPREADS = PASSPORT_SPREADS.length;

export function parsePageQuery(search: string, maxPage: number = TOTAL_SPREADS - 1): number {
  const params = new URLSearchParams(search);
  const raw = params.get('page');
  if (raw === null) return 0;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  if (parsed > maxPage) return maxPage;
  return parsed;
}

export function clampSpreadPage(page: number): number {
  if (!Number.isFinite(page)) return 0;
  return Math.max(0, Math.min(TOTAL_SPREADS - 1, Math.round(page)));
}

export function getSectionForPage(page: number): BookSectionMeta {
  const clamped = clampSpreadPage(page);
  return (
    BOOK_SECTIONS.find((sec) => clamped >= sec.startPage && clamped <= sec.endPage) ??
    BOOK_SECTIONS[0]
  );
}

export function filterSkillsByCategory(category: SkillCategoryKey) {
  if (category === 'all') {
    return SKILL_GROUPS.flatMap((g) => g.items.map((item) => ({ item, group: g.label })));
  }
  const found = SKILL_GROUPS.find((g) => g.key === category);
  if (!found) return [];
  return found.items.map((item) => ({ item, group: found.label }));
}

export function countAllSkills(): number {
  return SKILL_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
}

export { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILL_GROUPS };
