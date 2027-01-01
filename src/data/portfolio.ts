export type SceneKind =
  | 'prelude'
  | 'summary'
  | 'experience'
  | 'astro'
  | 'truthguard'
  | 'attendance'
  | 'flowshare'
  | 'skills'
  | 'education'
  | 'connect';

export type SkillCategoryKey = 'all' | 'languages' | 'web' | 'aiml' | 'cloud' | 'tools';

export interface SceneMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface SceneDefinition {
  index: number; // 1..10
  id: SceneKind;
  shortLabel: string;
  chapterLabel: string;
  kicker: string;
  title: string;
  subtitle: string;
  highlights?: string[];
  metrics?: SceneMetric[];
  techLine?: string;
  links?: { label: string; href: string; external?: boolean }[];
  accent: 'gold' | 'blue';
  interactionHint?: string;
  durationMs: number;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  project: string;
  stack: string[];
  bullets: string[];
  metrics: SceneMetric[];
}

export interface ProjectItem {
  id: SceneKind;
  title: string;
  tagline: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  bullets: string[];
  metrics: SceneMetric[];
}

export interface SkillGroup {
  key: Exclude<SkillCategoryKey, 'all'>;
  label: string;
  items: string[];
  orbitIndex: number;
}

export interface EducationItem {
  degree: string;
  score: string;
  period: string;
  institution: string;
  location: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const PROFILE = {
  name: 'Aniket Jain',
  wordmark: 'ANIKET',
  role: 'Full-Stack Developer & AI/ML Engineer Intern',
  location: 'Greater Noida, Uttar Pradesh',
  email: 'jainaniket388@gmail.com',
  phone: '+916299106814',
  phoneDisplay: '+91 62991 06814',
  linkedin: 'https://www.linkedin.com/in/aniket-jain-202a9527b',
  linkedinDisplay: 'linkedin.com/in/aniket-jain-202a9527b',
  github: 'https://github.com/Aniket388',
  githubDisplay: 'github.com/Aniket388',
  youtube: 'https://www.youtube.com/@Anitimetech',
  youtubeDisplay: 'youtube.com/@Anitimetech',
  flowshareUrl: 'https://flowshare.netlify.app/',
  truthguardUrl: 'https://t.me/TruthGuard0bot',
  summary:
    'I am a final-year B.Tech CSE student and AI/ML Engineer intern at BrandPixlr, where I find manual work that AI can take over and build the tools to do it. Before that, I completed a 5-month AI & ML project internship with HCLTech, building a hotel pricing model. I have also shipped FlowShare, a file-sharing app with 300+ monthly users, and fine-tuned a small astrophysics language model that runs offline in under 100 MB.',
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'AI & ML Project-Based Intern',
    company: 'HCLTech',
    period: 'Feb – June 2026',
    project: 'Dynamic Hotel Revenue Management',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
    bullets: [
      'Built an end-to-end ML pipeline on a 1,500-record booking dataset and scaled the v2.0 engine across 119,390 transaction logs using cyclical (sin/cos) feature encoding, RobustScaler, and unsupervised K-Means demand clustering.',
      'Trained a Decision Tree on those bookings, reaching an R² of 0.68 and a mean absolute error of 16.12, and built a Streamlit app that suggests a nightly room price.',
    ],
    metrics: [
      { label: 'R² Score', value: '0.68', detail: 'Decision Tree' },
      { label: 'Transaction Logs', value: '119,390', detail: 'Scaled v2.0 engine' },
      { label: 'Demand Levels', value: '3', detail: 'K-Means clusters' },
      { label: 'Mean Abs. Error', value: '16.12', detail: 'Per night' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'astro',
    title: 'Astro100MB',
    tagline: 'Sub-100MB Quantization & Micro-RAG',
    stack: ['PyTorch', 'Transformers', 'llama.cpp', 'BM25'],
    repoUrl: 'https://github.com/Aniket388/astro100mb',
    bullets: [
      'Fine-tuned a 135M-parameter language model on astrophysics, compressed it to 4-bit and paired it with its own searchable notes. The whole package is 93 MB and runs offline.',
      'Fine-tuning raised its answer score (token F1) on unseen topics from 19 to 34, and it is trained to say when its notes do not hold the answer.',
    ],
    metrics: [
      { label: 'Total Size', value: '93 MB', detail: 'Model and notes' },
      { label: 'Precision', value: '4-bit', detail: 'IQ4_XS GGUF' },
      { label: 'Execution', value: 'Offline', detail: 'Zero-network RAG' },
    ],
  },
  {
    id: 'truthguard',
    title: 'TruthGuard Bot',
    tagline: 'Fact-checking Telegram Bot',
    stack: ['Python', 'Gemini', 'Tavily Search', 'Telegram'],
    repoUrl: 'https://github.com/Aniket388/truthguard-bot',
    liveUrl: 'https://t.me/TruthGuard0bot',
    liveLabel: 'Open Live Bot',
    bullets: [
      'Built and deployed a Telegram bot that checks claims and screenshots. It searches the web first, then asks Gemini to judge the claim using only that evidence.',
      'It can also read text inside an image and give an opinion on whether a photo looks AI-generated.',
    ],
    metrics: [
      { label: 'Evidence', value: 'Live web', detail: 'Top 3 search results' },
      { label: 'Verdicts', value: '4', detail: 'True · False · Misleading · Unsubstantiated' },
      { label: 'Inputs', value: 'Text + Image', detail: 'Inside Telegram' },
    ],
  },
  {
    id: 'attendance',
    title: 'NIET Attendance Bot',
    tagline: 'Automated Attendance Notifier',
    stack: ['Python', 'GitHub Actions', 'Supabase', 'Fernet', 'Selenium'],
    repoUrl: 'https://github.com/Aniket388/Attendance-notify',
    liveUrl: 'https://attendance-notify.vercel.app',
    liveLabel: 'Register',
    bullets: [
      'Built a bot to scrape the NIET ERP portal and fetch real-time, subject-wise attendance data daily via Selenium.',
      'Implemented logic to track overall percentages, display the exact classes needed to maintain the 75% attendance threshold and email it to 300+ students every morning.',
    ],
    metrics: [
      { label: 'Threshold', value: '75%', detail: 'Exact class calculator' },
      { label: 'Cadence', value: 'Daily', detail: 'Morning Gmail digest' },
      { label: 'Security', value: 'Fernet', detail: 'Encrypted credentials' },
    ],
  },
  {
    id: 'flowshare',
    title: 'FlowShare',
    tagline: 'Production Full-Stack Application',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'WebSockets'],
    repoUrl: 'https://github.com/Aniket388/Flow_share',
    liveUrl: 'https://flowshare.netlify.app/',
    liveLabel: 'Visit FlowShare',
    bullets: [
      'Built and deployed a production web application serving 300+ active users monthly using FastAPI, React and PostgreSQL, hosted on Render and Netlify.',
      'Engineered with REST APIs, real-time WebSocket services, and automated CI/CD deployment workflows.',
    ],
    metrics: [
      { label: 'Active Users', value: '300+/mo', detail: 'Production deployment' },
      { label: 'Stack', value: 'React · FastAPI', detail: 'PostgreSQL' },
      { label: 'Transport', value: 'REST + WS', detail: 'Real-time services' },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    key: 'languages',
    label: 'Languages',
    items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'],
    orbitIndex: 0,
  },
  {
    key: 'web',
    label: 'Web & APIs',
    items: ['React', 'Tailwind CSS', 'FastAPI', 'Express', 'WebSockets', 'REST APIs', 'Streamlit'],
    orbitIndex: 0,
  },
  {
    key: 'aiml',
    label: 'AI / ML',
    items: [
      'PyTorch',
      'Transformers',
      'Hugging Face',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'K-Means',
      'Decision Trees',
      'CNNs',
      'RNNs',
      'LoRA/QLoRA',
      'Model Quantisation',
    ],
    orbitIndex: 1,
  },
  {
    key: 'cloud',
    label: 'Databases & Cloud',
    items: ['PostgreSQL', 'Supabase', 'DBMS', 'AWS (EC2)', 'Cloud Deployment', 'Linux'],
    orbitIndex: 2,
  },
  {
    key: 'tools',
    label: 'Tools & Core CS',
    items: [
      'Git',
      'GitHub',
      'GitHub Actions',
      'CI/CD',
      'Selenium',
      'Data Structures',
      'Operating Systems',
      'OOPs',
    ],
    orbitIndex: 3,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    score: 'CGPA: 7.6',
    period: '2023 – 2027',
    institution: 'Noida Institute of Engineering and Technology',
    location: 'Greater Noida',
  },
  {
    degree: 'Class XII',
    score: '90%',
    period: '2021',
    institution: 'Tirthankar Mahaveer Vidya Mandir',
    location: 'Pawapuri, Bihar',
  },
  {
    degree: 'Class X',
    score: '90%',
    period: '2019',
    institution: 'Tirthankar Mahaveer Vidya Mandir',
    location: 'Pawapuri, Bihar',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Deep Learning for Developers', issuer: 'Infosys Springboard' },
  { title: 'Spring Boot and Angular-React Stack', issuer: 'Infosys Springboard' },
  { title: 'Introduction to Modern AI', issuer: 'Cisco Networking Academy' },
  { title: 'Mobile App Development using Flutter', issuer: 'Infosys Springboard' },
  { title: 'Java Programming Fundamentals', issuer: 'Infosys Springboard' },
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy' },
  { title: 'ReactJS', issuer: 'Infosys Springboard' },
  { title: 'Network Technician Career Path', issuer: 'Cisco Networking Academy' },
];

export const SCENES: SceneDefinition[] = [
  {
    index: 1,
    id: 'prelude',
    shortLabel: 'Prelude',
    chapterLabel: '01 / 10 · Prelude',
    kicker: 'Greater Noida, Uttar Pradesh · B.Tech CSE & Developer',
    title: 'Aniket Jain',
    subtitle:
      'Same dots, different constellations — building full-stack production systems, quantized LLMs, and applied machine learning pipelines that scale.',
    accent: 'gold',
    durationMs: 7500,
    interactionHint: 'Drag sky to orbit stars · Use arrows or chapter dock to explore',
  },
  {
    index: 2,
    id: 'summary',
    shortLabel: 'Profile',
    chapterLabel: '02 / 10 · Profile',
    kicker: 'Software Developer · Full-Stack & AI/ML',
    title: 'Turning complex models into living software',
    subtitle:
      'From a 5-month AI & ML internship at HCLTech to deployed web apps serving 300+ monthly users, every star in this sky represents shipped engineering work.',
    metrics: [
      { label: 'HCLTech Model', value: '0.68 R²' },
      { label: 'FlowShare Reach', value: '300+/mo' },
      { label: 'Dataset Scale', value: '119,390' },
      { label: 'B.Tech CGPA', value: '7.6' },
    ],
    accent: 'blue',
    durationMs: 8000,
  },
  {
    index: 3,
    id: 'experience',
    shortLabel: 'HCLTech',
    chapterLabel: '03 / 10 · Experience',
    kicker: 'AI & ML Project-Based Intern · HCLTech · Feb – June 2026',
    title: 'Dynamic Hotel Revenue Management',
    subtitle:
      'Scaled a 1,500-record booking pipeline to 119,390 transaction logs using cyclical (sin/cos) encoding, RobustScaler, K-Means demand clustering, and a pruned Decision Tree Regressor.',
    metrics: [
      { label: 'R² Score', value: '0.68' },
      { label: 'Demand Levels', value: '3' },
      { label: 'Mean Abs. Error', value: '16.12' },
      { label: 'Logs Processed', value: '119,390' },
    ],
    techLine: 'Python · Scikit-learn · Pandas · NumPy · Matplotlib',
    accent: 'gold',
    durationMs: 9000,
  },
  {
    index: 4,
    id: 'astro',
    shortLabel: 'Astro100MB',
    chapterLabel: '04 / 10 · Project 01',
    kicker: 'Edge AI · Model Compression & Offline Retrieval',
    title: 'Astro100MB',
    subtitle:
      'A fine-tuned astrophysics language model and its searchable notes, compressed to 93 MB and running offline.',
    metrics: [
      { label: 'Footprint', value: '< 100 MB' },
      { label: 'Quantization', value: '4-bit' },
      { label: 'Runs', value: 'Offline' },
    ],
    techLine: 'PyTorch · Transformers · llama.cpp · BM25',
    accent: 'blue',
    interactionHint: 'Move pointer across the constellation to scatter & re-quantize particles',
    durationMs: 8500,
  },
  {
    index: 5,
    id: 'truthguard',
    shortLabel: 'TruthGuard',
    chapterLabel: '05 / 10 · Project 02',
    kicker: 'LLMs · Search-backed Fact Checking',
    title: 'TruthGuard Bot',
    subtitle:
      'A Telegram bot that searches the web, then asks Gemini to judge a claim or screenshot using that evidence.',
    metrics: [
      { label: 'Evidence', value: 'Live web' },
      { label: 'Verdicts', value: '4' },
      { label: 'Inputs', value: 'Text + Image' },
    ],
    techLine: 'Python · Gemini · Tavily · Telegram Bot API',
    links: [{ label: 'Open TruthGuard Bot', href: 'https://t.me/TruthGuard0bot', external: true }],
    accent: 'gold',
    durationMs: 8500,
  },
  {
    index: 6,
    id: 'attendance',
    shortLabel: 'Attendance Bot',
    chapterLabel: '06 / 10 · Project 03',
    kicker: 'Automation · Daily ERP Scraper & Notifier',
    title: 'NIET Attendance Bot',
    subtitle:
      'Fetches subject-wise attendance daily from the NIET ERP portal via Selenium, calculates the exact classes needed to stay above 75%, and delivers morning Gmail digests.',
    metrics: [
      { label: 'Target Threshold', value: '75%' },
      { label: 'Schedule', value: 'Daily Morning' },
      { label: 'Encryption', value: 'Fernet' },
    ],
    techLine: 'Python · GitHub Actions · Supabase · Fernet · Selenium',
    accent: 'blue',
    durationMs: 8000,
  },
  {
    index: 7,
    id: 'flowshare',
    shortLabel: 'FlowShare',
    chapterLabel: '07 / 10 · Production App',
    kicker: 'Full-Stack · REST APIs, WebSockets & Cloud Deployment',
    title: 'FlowShare',
    subtitle:
      'Production web application serving 300+ active users monthly, built with FastAPI, React, PostgreSQL and WebSockets.',
    metrics: [
      { label: 'Monthly Users', value: '300+' },
      { label: 'Core Backend', value: 'FastAPI · PostgreSQL' },
      { label: 'Hosting', value: 'Render · Netlify' },
    ],
    techLine: 'React · Python · FastAPI · PostgreSQL',
    links: [{ label: 'Visit FlowShare', href: 'https://flowshare.netlify.app/', external: true }],
    accent: 'gold',
    durationMs: 8000,
  },
  {
    index: 8,
    id: 'skills',
    shortLabel: 'Skills',
    chapterLabel: '08 / 10 · Technical Constellation',
    kicker: 'Four Orbital Rings of Craft',
    title: 'Technical Skills',
    subtitle: 'Select an orbital discipline below to illuminate its cluster across the night sky.',
    accent: 'blue',
    durationMs: 9500,
  },
  {
    index: 9,
    id: 'education',
    shortLabel: 'Education',
    chapterLabel: '09 / 10 · Foundations',
    kicker: 'Academic Journey & Certifications',
    title: 'Education & Credentials',
    subtitle:
      'Noida Institute of Engineering and Technology (B.Tech CSE, 2023–2027, CGPA 7.6) · Tirthankar Mahaveer Vidya Mandir (Class XII 90%, Class X 90%).',
    highlights: [
      'Deep Learning for Developers — Infosys Springboard',
      'Introduction to Modern AI — Cisco Networking Academy',
    ],
    accent: 'gold',
    durationMs: 8500,
  },
  {
    index: 10,
    id: 'connect',
    shortLabel: 'Connect',
    chapterLabel: '10 / 10 · Finale',
    kicker: 'Greater Noida · Open to Software & AI/ML Roles',
    title: 'Let us connect the dots',
    subtitle:
      'Hold the luminous ring to converge the constellation into gold, or reach out directly via email, phone, LinkedIn, or GitHub.',
    links: [
      { label: 'Email', href: 'mailto:jainaniket388@gmail.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aniket-jain-202a9527b', external: true },
      { label: 'GitHub', href: 'https://github.com/Aniket388', external: true },
    ],
    accent: 'gold',
    interactionHint: 'Hold the ring to converge stars into gold',
    durationMs: 12000,
  },
];

export function parseSceneQuery(search: string, maxScenes: number = SCENES.length): number {
  const params = new URLSearchParams(search);
  const raw = params.get('scene');
  if (!raw) return 1;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < 1) return 1;
  if (parsed > maxScenes) return maxScenes;
  return parsed;
}

export function getSceneByIndex(index: number): SceneDefinition {
  const clamped = Math.max(1, Math.min(SCENES.length, index));
  return SCENES[clamped - 1];
}

export function getSceneIndexById(id: SceneKind): number {
  const found = SCENES.find((s) => s.id === id);
  return found ? found.index : 1;
}
