import { ArrowUpRight, BookOpen, Camera, Clapperboard, Cpu, Film, Sun, Youtube } from 'lucide-react';
import {
  BOOKS_IMAGE_URL,
  countAllSkills,
  filterSkillsByCategory,
  GITHUB_BIO,
  PASSIONS,
  SKILL_GROUPS,
} from '../../data/passport';
import { PROFILE } from '../../data/portfolio';
import type { SkillCategoryKey } from '../../data/portfolio';
import { PortraitPhoto } from '../PortraitPhoto';

interface StackPassionsSpreadsProps {
  page: number;
  skillCategory: SkillCategoryKey;
  setSkillCategory: (key: SkillCategoryKey) => void;
}

function SectionBadge({ label, sub, light = false }: { label: string; sub: string; light?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span
        className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-white ${
          light ? 'bg-white/20' : 'bg-[#1E2532]'
        }`}
      >
        {label}
      </span>
      <span className={`font-mono text-[9px] tracking-[0.14em] ${light ? 'text-white/80' : 'text-[#5B6674]'}`}>
        {sub}
      </span>
    </div>
  );
}

export function StackPassionsSpreads({
  page,
  skillCategory,
  setSkillCategory,
}: StackPassionsSpreadsProps) {
  const filteredSkills = filterSkillsByCategory(skillCategory);
  const totalSkillCount = countAllSkills();

  // PAGE 12 — STACK 01 / 03: Interactive Core Toolkit (including Java, Python, HTML, CSS, JavaScript, SQL)
  if (page === 12) {
    return (
      <>
        <div className="relative flex flex-col justify-between bg-[#6F90F5] p-6 text-white sm:p-8">
          <SectionBadge label="STACK · 01 / 03" sub="5 DISCIPLINES" light />

          <div className="my-4">
            <p className="text-[11px] font-medium text-white/85">Core engineering stack</p>
            <h2 className="mt-1 font-display text-[46px] font-extrabold leading-[0.94] tracking-tight text-white">
              Built for
              <br />
              AI/ML &amp;
              <br />
              full-stack.
            </h2>
          </div>

          <div className="flex items-end justify-between gap-2">
            <div className="flex flex-nowrap items-center gap-1" role="tablist" aria-label="Filter skills">
              {[
                { key: 'all' as const, label: 'All' },
                { key: 'languages' as const, label: 'Lang' },
                { key: 'web' as const, label: 'Web' },
                { key: 'aiml' as const, label: 'AI/ML' },
                { key: 'cloud' as const, label: 'Cloud' },
                { key: 'tools' as const, label: 'Tools' },
              ].map((tab) => {
                const active = skillCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSkillCategory(tab.key)}
                    className={`rounded-md px-2 py-1 text-[10px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#F7D44C] text-[#17202A]'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F7D44C]/95 text-[#17202A] shadow-md sm:flex">
              <Sun className="h-6 w-6" />
            </div>
          </div>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
              <span>CORE TOOLKIT</span>
              <span>PAGE 13</span>
            </div>

            <div className="mt-2 flex items-baseline gap-3">
              <span
                className="font-display text-[72px] font-extrabold leading-none tabular-nums text-[#587CEB]"
                data-testid="skills-count"
              >
                {skillCategory === 'all' ? totalSkillCount : filteredSkills.length}
              </span>
              <span className="text-[12px] font-medium text-[#5B6674]">
                {skillCategory === 'all'
                  ? 'skills across 5 groups.'
                  : `skills in ${SKILL_GROUPS.find((g) => g.key === skillCategory)?.label}.`}
              </span>
            </div>

            {/* Coding language keycap badges */}
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {['JAVA', 'PY', 'TS', 'JS', 'SQL', 'REACT'].map((code) => (
                <span
                  key={code}
                  className="inline-flex h-7 items-center justify-center rounded border border-[#E6BE2E] bg-[#FDE68A] px-2 font-mono text-[10px] font-bold text-[#1F2937]"
                >
                  {code}
                </span>
              ))}
            </div>

            <div
              className="mt-4 max-h-[184px] overflow-y-auto pr-1 text-[12px] leading-[1.7] text-[#334155] custom-scroll"
              data-testid="passport-skills-list"
            >
              {filteredSkills.map((s) => s.item).join(' · ')}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-black/10 pt-2.5">
            <span className="font-mono text-[9px] text-[#5B6674]">
              React · FastAPI · PostgreSQL · PyTorch
            </span>
            <span className="font-mono text-[9px] font-semibold text-[#2F56C9]">READY</span>
          </div>
        </div>
      </>
    );
  }

  // PAGE 13 — STACK 02 / 03: AI/ML, LLMs & Computer Vision Breakdown
  if (page === 13) {
    const pillars = [
      {
        title: 'LLMs & Quantization',
        items: 'PyTorch · Transformers · Hugging Face · Fine-tuning · 4-bit GGUF · RAG',
        used: 'Used in Astro100MB',
      },
      {
        title: 'Classical ML & Analytics',
        items: 'Scikit-learn · Pandas · NumPy · Matplotlib · K-Means · Decision Trees · RobustScaler',
        used: 'Used in HCLTech Dynamic Hotel Revenue Engine (0.68 R²)',
      },
      {
        title: 'Vision & Verification',
        items: 'Gemini vision · Web search · Text from images · Search-backed answers',
        used: 'Used in TruthGuard Bot',
      },
    ];

    return (
      <>
        <div className="relative flex flex-col justify-between border-b border-black/10 bg-[#F0F4FF] p-6 sm:p-8 md:border-b-0 md:border-r">
          <SectionBadge label="STACK · 02 / 03" sub="AI & ML" />

          <div className="my-4">
            <h2 className="font-display text-[48px] font-extrabold leading-[0.88] text-[#1E3A8A]">
              Models that
              <br />
              fit &amp; ship.
            </h2>
            <p className="mt-3 text-[12px] leading-[1.65] text-[#334155]">
              My ML work spans both sides: training interpretable tabular models for revenue
              optimization and shrinking neural networks to run offline under 100MB.
            </p>
          </div>

          <div className="flex gap-6 border-t border-[#1E3A8A]/15 pt-3">
            <div>
              <p className="font-display text-[28px] font-extrabold leading-none text-[#1E3A8A]">12</p>
              <p className="mt-0.5 font-mono text-[8.5px] text-[#5B6674]">AI/ML SKILLS</p>
            </div>
            <div>
              <p className="font-display text-[28px] font-extrabold leading-none text-[#1E3A8A]">4-bit</p>
              <p className="mt-0.5 font-mono text-[8.5px] text-[#5B6674]">QUANTIZED</p>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
            <span>APPLIED MAP</span>
            <span>PAGE 14</span>
          </div>

          <div className="my-2 space-y-4">
            {pillars.map((p) => (
              <div key={p.title} className="border-b border-black/10 pb-3 last:border-b-0">
                <h3 className="text-[13px] font-bold text-[#17202A]">{p.title}</h3>
                <p className="mt-1 text-[11.5px] leading-[1.52] text-[#334155]">{p.items}</p>
                <p className="mt-1 font-mono text-[9.5px] text-[#2F56C9]">{p.used}</p>
              </div>
            ))}
          </div>

          <p className="font-mono text-[9px] text-[#5B6674]">
            Also exploring: TypeScript + Gemini &amp; JEV real-time agent loops
          </p>
        </div>
      </>
    );
  }

  // PAGE 14 — STACK 03 / 03: Full-Stack, Cloud, Automation & Core CS
  if (page === 14) {
    const groups = [
      { title: 'Frontend & Languages', stack: 'Java · Python · HTML · CSS · JavaScript · React 19 · TypeScript · Tailwind', apps: 'FlowShare, Campus Circle, Dino Benchmark' },
      { title: 'APIs & Backend', stack: 'FastAPI · Express · REST APIs · WebSockets', apps: 'FlowShare, Campus Circle' },
      { title: 'Data & Cloud', stack: 'PostgreSQL · Supabase (RLS) · SQL · DBMS · AWS (EC2) · Linux', apps: 'Campus Circle, Attendance Bot, FlowShare' },
      { title: 'Automation & Core CS', stack: 'Git · GitHub Actions · CI/CD · Selenium · Fernet · DSA · OS · OOPs', apps: 'NIET Attendance Bot, Shayaar Bot' },
    ];

    return (
      <>
        <div className="relative flex flex-col justify-between border-b border-black/10 p-6 sm:p-8 md:border-b-0 md:border-r">
          <SectionBadge label="STACK · 03 / 03" sub="SYSTEMS" />

          <div className="my-4">
            <h2 className="font-display text-[46px] font-extrabold leading-[0.88] text-[#17202A]">
              Full-stack
              <br />
              to bare
              <br />
              Linux.
            </h2>
            <p className="mt-3 text-[12px] leading-[1.6] text-[#4A5568]">
              From clean HTML, CSS, JavaScript, and React interfaces to encrypted cron jobs,
              relational schemas, and cloud deployments serving real daily users.
            </p>
          </div>

          <p className="font-mono text-[9px] text-[#5B6674]">
            Deploy targets: Render · Vercel · Netlify · GitHub Actions
          </p>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
            <span>ENGINEERING LAYERS</span>
            <span>PAGE 15</span>
          </div>

          <div className="my-2 divide-y divide-black/10">
            {groups.map((g) => (
              <div key={g.title} className="py-2.5 first:pt-1 last:pb-1">
                <h3 className="text-[12.5px] font-bold text-[#17202A]">{g.title}</h3>
                <p className="mt-0.5 text-[11px] text-[#334155]">{g.stack}</p>
                <p className="mt-0.5 font-mono text-[9px] text-[#5B6674]">{g.apps}</p>
              </div>
            ))}
          </div>

          <p className="font-mono text-[9px] font-semibold text-[#2F56C9]">
            Next chapter: Passions &amp; Hobbies →
          </p>
        </div>
      </>
    );
  }

  // PAGE 15 — PASSIONS 01 / 03: Manifesto (Features Aniket's Real Photo in Viewfinder Frame)
  if (page === 15) {
    return (
      <>
        <div
          className="relative flex flex-col justify-between border-b border-black/10 p-6 sm:p-8 md:border-b-0 md:border-r"
          style={{
            backgroundImage: 'linear-gradient(155deg, #FFFBF7 45%, rgba(247, 201, 182, 0.45) 100%)',
          }}
        >
          <SectionBadge label="PASSIONS · 01 / 03" sub="CREATIVE" />

          <div className="my-3 flex flex-col items-center">
            <div className="relative w-full max-w-[244px] rounded-lg border border-black/15 bg-white p-2 shadow-[0_14px_26px_rgba(40,26,18,0.16)]">
              <div className="relative h-[230px] w-full overflow-hidden rounded">
                <PortraitPhoto objectPosition="50% 42%" alt="Aniket Jain portrait at Victoria Memorial" />
                <span aria-hidden="true" className="absolute top-2 left-2 h-3.5 w-3.5 border-t-2 border-l-2 border-white/85" />
                <span aria-hidden="true" className="absolute top-2 right-2 h-3.5 w-3.5 border-t-2 border-r-2 border-white/85" />
                <span aria-hidden="true" className="absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-white/85" />
                <span aria-hidden="true" className="absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-white/85" />
              </div>
              <div className="mt-2 flex items-center justify-between px-1 font-mono text-[8.5px] text-[#5B6674]">
                <span>FRAME 01</span>
                <span>VICTORIA MEMORIAL · IN</span>
              </div>
            </div>
          </div>

          <p className="text-center font-mono text-[9px] text-[#7A5648]">
            Storytelling through lenses, pages, &amp; silicon
          </p>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
            <span>6 PASSIONS</span>
            <span>PAGE 16</span>
          </div>

          <div className="my-2">
            <h2 className="font-display text-[44px] font-extrabold leading-[0.9] text-[#17202A]">
              Beyond the
              <br />
              terminal.
            </h2>
            <p className="mt-2.5 text-[12px] leading-[1.6] text-[#4A5568]">
              When I close the IDE, I still live in frames, stories, and emerging hardware. These
              six pursuits shape how I observe light, pace ideas, and build human-centered software.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-black/10 pt-3">
            {PASSIONS.map((p) => (
              <div key={p.id} className="text-[12px]">
                <p className="font-bold text-[#17202A]">{p.title}</p>
                <p className="font-mono text-[8.5px] text-[#A25A43]">{p.kicker.split(' · ')[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  // PAGE 16 — PASSIONS 02 / 03: Behind the Lens
  if (page === 16) {
    const lensPassions = PASSIONS.filter((p) => p.group === 'lens');
    const icons = {
      photographer: Camera,
      videographer: Film,
      cinematographer: Clapperboard,
    };

    return (
      <>
        <div className="passport-dark-flap relative flex flex-col justify-between p-6 text-[#F7F1EB] sm:p-8">
          <SectionBadge label="PASSIONS · 02 / 03" sub="MOTION & STILLS" light />

          <div className="my-4">
            <p className="font-mono text-[9.5px] tracking-[0.16em] text-[#F4B6B2]">VISUAL CRAFT</p>
            <h2 className="mt-2 font-display text-[50px] font-extrabold leading-[0.88] text-white">
              Behind
              <br />
              the lens.
            </h2>
            <p className="mt-3 text-[12px] leading-[1.65] text-[#DDD3CA]">
              Photographer, videographer, and cinematographer — drawn to symmetry, golden light,
              honest movement, and visual stories that linger after the cut.
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[9px] text-[#D2C6BA]">
            <span>24 FPS MINDSET</span>
            <span>LIGHT · FRAME · MOTION</span>
          </div>
        </div>

        <div className="relative flex flex-col justify-between bg-[#FFF9F4] p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
            <span>THREE DISCIPLINES</span>
            <span>PAGE 17</span>
          </div>

          <div className="my-2 divide-y divide-black/10">
            {lensPassions.map((item) => {
              const Icon = icons[item.id as keyof typeof icons] ?? Camera;
              return (
                <div key={item.id} className="py-3 first:pt-1 last:pb-1">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-[#C85F47]" />
                    <h3 className="text-[14px] font-bold text-[#17202A]">{item.title}</h3>
                  </div>
                  <p className="mt-1 text-[11.5px] leading-[1.52] text-[#4A5568]">{item.summary}</p>
                  <p className="mt-1 font-mono text-[9px] text-[#A25A43]">
                    {item.focus.join(' · ')}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="font-mono text-[9px] text-[#5B6674]">
            Visual taste fuels both film edits and frontend craft
          </p>
        </div>
      </>
    );
  }

  // PAGE 17 — PASSIONS 03 / 03: Book Reader · YouTuber · Tech Enthusiast
  const mindPassions = PASSIONS.filter((p) => p.group === 'mind');
  const mindIcons = {
    reader: BookOpen,
    youtuber: Youtube,
    tech: Cpu,
  };

  return (
    <>
      <div className="relative flex flex-col justify-between border-b border-black/10 bg-[#F2F8F4] p-6 sm:p-7 md:border-b-0 md:border-r">
        <SectionBadge label="PASSIONS · 03 / 03" sub="CURIOSITY" />

        <div className="my-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-[9px] font-semibold tracking-[0.14em] text-[#2B6E4C]">
              OFFLINE &amp; ONLINE
            </p>
            <h2 className="mt-1 font-display text-[42px] font-extrabold leading-[0.88] text-[#17202A]">
              Books,
              <br />
              YouTube
              <br />
              &amp; tech.
            </h2>
          </div>

          {/* Authentic Polaroid print of Aniket's actual bookshelf */}
          <figure
            className="relative mx-auto w-[166px] shrink-0 rounded-[4px] border border-black/10 bg-[#FFFEFB] p-2 pb-4 shadow-[0_14px_26px_rgba(24,42,30,0.22),0_2px_6px_rgba(24,42,30,0.12)] sm:mx-0 sm:w-[172px]"
            style={{ transform: 'rotate(2.8deg)' }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-12 -translate-x-1/2 rounded-[1px] border border-black/5 bg-[#F4EAD2]/80 shadow-xs"
              style={{ transform: 'rotate(-2deg)' }}
            />
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#E8EFE9]">
              <img
                src={BOOKS_IMAGE_URL}
                alt="Aniket Jain's stack of books including Steve Jobs, Zero to One, A Brief History of Time, The Alchemist, Harry Potter, Elon Musk, and Wings of Fire"
                className="h-full w-full object-cover"
                loading="eager"
                decoding="sync"
              />
            </div>
            <figcaption className="mt-2 flex items-center justify-between px-0.5 font-mono text-[7.5px] font-semibold tracking-wider text-[#4F5F56]">
              <span>MY BOOKSHELF</span>
              <span>REAL STACK</span>
            </figcaption>
          </figure>
        </div>

        <p className="text-[11.5px] leading-[1.6] text-[#3B4C42]">
          My rule is simple: “{GITHUB_BIO}” Reading deepens how I think, YouTube
          sharpens how I explain, and tracking tech keeps me building what is next.
        </p>

        <p className="mt-2 font-mono text-[9px] text-[#466353]">
          Always learning · Always documenting · Always testing
        </p>
      </div>

      <div className="relative flex flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
          <span>THREE HABITS</span>
          <span>PAGE 18</span>
        </div>

        <div className="my-2 divide-y divide-black/10">
          {mindPassions.map((item) => {
            const Icon = mindIcons[item.id as keyof typeof mindIcons] ?? Cpu;
            return (
              <div key={item.id} className="py-3 first:pt-1 last:pb-1">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-[#2B6E4C]" />
                  <h3 className="text-[14px] font-bold text-[#17202A]">{item.title}</h3>
                  {item.id === 'youtuber' && (
                    <a
                      href={PROFILE.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-0.5 font-mono text-[10px] font-semibold text-[#2F56C9] hover:underline"
                    >
                      <span>@Anitimetech</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <p className="mt-1 text-[11.5px] leading-[1.52] text-[#4A5568]">{item.summary}</p>
                <p className="mt-1 font-mono text-[9px] text-[#2B6E4C]">
                  {item.focus.join(' · ')}
                </p>
              </div>
            );
          })}
        </div>

        <p className="font-mono text-[9px] font-semibold text-[#2F56C9]">
          Next chapter: Education &amp; Certificates →
        </p>
      </div>
    </>
  );
}
