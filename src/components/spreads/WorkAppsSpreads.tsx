import { ArrowRight, ArrowUpRight, Sparkles, Star, X } from 'lucide-react';
import {
  BRANDPIXLR,
  CODSOFT_REPO_URL,
  EXPERIENCE,
  GITHUB_REPOS,
  HCLTECH_REPO_URL,
  PROFILE,
  PROJECTS,
} from '../../data/passport';
import { BarcodeMark } from '../DotMatrixGlyph';

interface WorkAppsSpreadsProps {
  page: number;
  modelFlapOpen: boolean;
  setModelFlapOpen: (open: boolean) => void;
  onGoToPage: (page: number) => void;
  onOpenResume: () => void;
}

function SectionBadge({ label, sub }: { label: string; sub: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="inline-flex items-center rounded-full bg-[#1E2532] px-2.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-white">
        {label}
      </span>
      <span className="font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">{sub}</span>
    </div>
  );
}

export function WorkAppsSpreads({
  page,
  modelFlapOpen,
  setModelFlapOpen,
  onGoToPage,
  onOpenResume,
}: WorkAppsSpreadsProps) {
  const hcl = EXPERIENCE[0];

  // PAGE 6 — WORK 01 / 03: CodSoft Engineering (FIRST)
  if (page === 6) {
    const tasks = [
      { file: 'To_do_list_task1.py', label: 'To-Do List Manager' },
      { file: 'simple_calculator_task2.py', label: 'Simple Calculator' },
      { file: 'password_generator_task3.py', label: 'Password Generator' },
      { file: 'rock_paper_scissors_task4.py', label: 'Rock Paper Scissors' },
      { file: 'contact_book_task5.py', label: 'Contact Book Utility' },
    ];

    return (
      <>
        <div className="relative flex flex-col justify-between border-b border-black/10 p-6 sm:p-8 md:border-b-0 md:border-r">
          <SectionBadge label="WORK · 01 / 03" sub="SEP 2024" />

          <div className="my-3">
            <p className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#C84E48]">
              SOFTWARE &amp; PYTHON INTERNSHIP
            </p>
            <h2 className="mt-1 font-display text-[48px] font-extrabold leading-[0.88] text-[#17202A]">
              CodSoft
              <br />
              Engineering.
            </h2>
            <p className="mt-3 text-[12px] leading-[1.6] text-[#4A5568]">
              First hands-on engineering internship — delivering five structured Python utilities
              with clean control flow, reusable logic, and Poetry dependency management.
            </p>
          </div>

          <a
            href={CODSOFT_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-black/15 bg-white px-3 py-1.5 font-mono text-[10px] font-semibold text-[#17202A] hover:border-[#2F56C9] hover:text-[#2F56C9]"
          >
            <span>GitHub Repo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
            <span>5 DELIVERABLES</span>
            <span>PAGE 07</span>
          </div>

          <ul className="my-3 divide-y divide-black/10">
            {tasks.map((t, i) => (
              <li key={t.file} className="flex items-center justify-between py-2.5">
                <div>
                  <p className="text-[12.5px] font-bold text-[#17202A]">
                    <span className="mr-2 font-mono text-[10px] text-[#7A8699]">0{i + 1}</span>
                    {t.label}
                  </p>
                  <p className="ml-5 font-mono text-[9.5px] text-[#5B6674]">{t.file}</p>
                </div>
                <span className="font-mono text-[9px] font-semibold text-[#2F56C9]">PY</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between border-t border-black/10 pt-2.5">
            <span className="font-mono text-[9px] text-[#5B6674]">Foundation → HCLTech</span>
            <button
              type="button"
              onClick={() => onGoToPage(7)}
              className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#2F56C9] hover:underline"
            >
              <span>Next: HCLTech</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </>
    );
  }

  // PAGE 7 — WORK 02 / 03: HCLTech Internship (SECOND — Coral Dapple + Interactive Dark Flap)
  if (page === 7) {
    return (
      <>
        <div className="relative flex flex-col justify-between border-b border-black/10 p-6 sm:p-8 md:border-b-0 md:border-r">
          <SectionBadge label="WORK · 02 / 03" sub={hcl.period.toUpperCase()} />

          <div className="my-3">
            <p className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#C84E48]">
              {hcl.role.toUpperCase()}
            </p>
            <h2 className="mt-1 font-display text-[48px] font-extrabold leading-[0.88] text-[#17202A]">
              HCLTech
              <br />
              Internship.
            </h2>
            <p className="mt-3 text-[12px] leading-[1.6] text-[#4A5568]">
              {hcl.project} — built an end-to-end machine learning pipeline on 1,500 records and
              scaled v2.0 across 119,390 transaction logs for peak-demand pricing.
            </p>
            <p className="mt-2.5 font-mono text-[9.5px] text-[#5B6674]">
              {hcl.stack.join(' · ')}
            </p>
          </div>

          <a
            href={HCLTECH_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-black/15 bg-white px-3 py-1.5 font-mono text-[10px] font-semibold text-[#17202A] hover:border-[#2F56C9] hover:text-[#2F56C9]"
          >
            <span>GitHub Repo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
              <span>PIPELINE METRICS</span>
              <span>PAGE 08</span>
            </div>

            <div className="space-y-2.5">
              {hcl.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex items-baseline justify-between border-b border-black/12 pb-2"
                >
                  <div>
                    <p className="font-display text-[30px] font-bold leading-none tabular-nums text-[#2B2624]">
                      {m.value}
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-[#5B6674]">{m.detail}</p>
                  </div>
                  <span className="font-mono text-[9.5px] font-medium text-[#5B6674]">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="my-2 flex items-center justify-between">
            <div
              className="inline-flex flex-col items-center justify-center border border-[#D48D88] px-3 py-2 text-center text-[#B85751]"
              style={{ transform: 'rotate(-8deg)' }}
            >
              <span className="font-mono text-[8px] font-bold tracking-[0.14em]">HCLTECH</span>
              <span className="font-mono text-[10px] font-semibold">2026</span>
            </div>

            <button
              type="button"
              onClick={() => setModelFlapOpen(true)}
              className="passport-dark-flap flex h-[108px] w-[156px] flex-col justify-between rounded-xl p-4 text-left text-white shadow-[0_14px_26px_rgba(24,18,14,0.34)] transition-transform hover:-translate-y-0.5"
            >
              <p className="font-display text-[24px] font-extrabold leading-[0.92] tracking-wide">
                THE
                <br />
                MODEL
              </p>
              <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-semibold tracking-wider text-[#F4B6B2]">
                <span>OPEN ME</span>
                <ArrowRight className="h-3 w-3" />
              </span>
            </button>
          </div>

          {modelFlapOpen && (
            <div className="passport-dark-flap absolute inset-0 z-30 flex flex-col justify-between p-6 text-[#F5EFE9] sm:p-7">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.14em] text-[#F4B6B2]">
                    HCLTECH · V2.0 ENGINE
                  </p>
                  <h3 className="mt-1 font-display text-[32px] font-extrabold leading-none">
                    Pipeline Notes
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModelFlapOpen(false)}
                  aria-label="Close model notes flap"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ul className="space-y-3 text-[12px] leading-[1.6] text-[#E6DDD5]">
                {hcl.bullets.map((b) => (
                  <li key={b} className="border-b border-white/10 pb-2.5 last:border-b-0">
                    {b}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setModelFlapOpen(false)}
                  className="w-fit font-mono text-[10px] font-semibold tracking-wider text-[#F4B6B2] hover:text-white"
                >
                  ← FOLD BACK
                </button>
                <a
                  href={HCLTECH_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-mono text-[10px] font-semibold text-white hover:underline"
                >
                  <span>Open Repo</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          )}
        </div>
      </>
    );
  }

  // PAGE 8 — WORK 03 / 03: BrandPixlr
  if (page === 8) {
    return (
      <>
        <div className="relative flex flex-col justify-between border-b border-black/10 bg-[#FFF8F6] p-6 sm:p-8 md:border-b-0 md:border-r">
          <SectionBadge label="WORK · 03 / 03" sub={BRANDPIXLR.period} />

          <div className="my-4">
            <span className="inline-flex items-center gap-1 rounded border border-[#C84E48]/35 bg-[#FCEAE8] px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-[#B2403A]">
              <Sparkles className="h-3 w-3" />
              <span>{BRANDPIXLR.status}</span>
            </span>
            <h2 className="mt-2 font-display text-[48px] font-extrabold leading-[0.88] text-[#17202A]">
              {BRANDPIXLR.company}
            </h2>
            <p className="mt-1 font-display text-[26px] font-bold text-[#C84E48]">
              {BRANDPIXLR.role}
            </p>
            <p className="mt-3 text-[12px] leading-[1.6] text-[#4A5568]">
              {BRANDPIXLR.summary}
            </p>
          </div>

          <p className="font-mono text-[9px] text-[#5B6674]">
            Stack: {BRANDPIXLR.stack.join(' · ')}
          </p>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
            <span>ROLE HIGHLIGHTS</span>
            <span>PAGE 09</span>
          </div>

          <div className="my-3 space-y-3">
            {BRANDPIXLR.highlights.map((item, idx) => (
              <div key={item} className="flex gap-3 border-b border-black/10 pb-2.5 last:border-b-0">
                <span className="font-mono text-[10.5px] font-bold text-[#C84E48]">
                  0{idx + 1}
                </span>
                <p className="text-[12px] leading-[1.55] text-[#334155]">{item}</p>
              </div>
            ))}

            <div className="mt-3 grid grid-cols-2 gap-3 rounded-lg border border-dashed border-[#C84E48]/35 bg-[#FFFBFB] p-3">
              <div>
                <p className="font-mono text-[8.5px] text-[#7A8699]">FOCUS</p>
                <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#5B6674]">
                  AI automation
                </p>
              </div>
              <div>
                <p className="font-mono text-[8.5px] text-[#7A8699]">TIMELINE</p>
                <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#5B6674]">
                  Dec 2026 – now
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-black/10 pt-2.5">
            <span className="font-mono text-[9px] text-[#5B6674]">Greater Noida · On-site</span>
            <button
              type="button"
              onClick={() => onGoToPage(9)}
              className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#2F56C9] hover:underline"
            >
              <span>Next: Apps</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </>
    );
  }

  // PAGE 9 — APPS 01 / 03: Astro100MB & TruthGuard Bot (both with Repo links)
  if (page === 9) {
    const astro = PROJECTS[0];
    const truth = PROJECTS[1];

    return (
      <>
        <div
          className="relative flex flex-col justify-between border-b border-black/10 p-6 sm:p-8 md:border-b-0 md:border-r"
          style={{
            backgroundImage: 'linear-gradient(125deg, #FBFCF9 52%, rgba(252, 232, 132, 0.42) 100%)',
          }}
        >
          <SectionBadge label="APPS · 01 / 03" sub="EDGE AI" />

          <div>
            <p className="font-display text-[88px] font-extrabold leading-[0.84] tracking-tight text-[#25211E] sm:text-[98px]">
              100MB
            </p>
            <h3 className="mt-1 text-[14px] font-bold text-[#17202A]">{astro.title}</h3>
            <p className="mt-1 max-w-[29ch] text-[11.5px] leading-[1.55] text-[#4A5568]">
              {astro.bullets[0]}
            </p>
            <div className="mt-3">
              <BarcodeMark code="ASTRO-100MB-4BIT" />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-black/10 pt-2.5">
            <span className="font-mono text-[9px] text-[#5B6674]">{astro.stack.join(' · ')}</span>
            <a
              href={astro.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-mono text-[9.5px] font-semibold text-[#2F56C9] hover:underline"
            >
              <span>Repo</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
            <span>VERIFICATION AI</span>
            <span>PAGE 10</span>
          </div>

          <div className="my-3">
            <p className="font-mono text-[10px] font-semibold text-[#2F56C9]">
              @TRUTHGUARD0BOT
            </p>
            <h2 className="mt-1 font-display text-[44px] font-extrabold leading-[0.9] text-[#17202A]">
              {truth.title}
            </h2>
            <p className="mt-1 font-display text-[26px] font-bold text-[#C84E48]">
              Searches first, then answers.
            </p>
            <p className="mt-2.5 text-[12px] leading-[1.58] text-[#4A5568]">{truth.bullets[0]}</p>
            <p className="mt-2 text-[11px] leading-[1.5] text-[#5B6674]">
              Send a claim or screenshot on Telegram and get a verdict with a short reason.
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-black/10 pt-3">
            <span className="font-mono text-[9px] text-[#5B6674]">{truth.stack.join(' · ')}</span>
            <div className="flex items-center gap-3">
              <a
                href={truth.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-mono text-[9.5px] font-semibold text-[#17202A] hover:text-[#2F56C9]"
              >
                <span>Repo</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={truth.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-mono text-[9.5px] font-semibold text-[#2F56C9] hover:underline"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </>
    );
  }

  // PAGE 10 — APPS 02 / 03: FlowShare & NIET Attendance Bot (both with Repo links)
  if (page === 10) {
    const niet = PROJECTS[2];
    const flow = PROJECTS[3];

    return (
      <>
        <div
          className="relative flex flex-col justify-between border-b border-black/10 p-6 sm:p-8 md:border-b-0 md:border-r"
          style={{
            backgroundImage: 'linear-gradient(145deg, #FBFCF9 55%, rgba(252, 232, 132, 0.32) 100%)',
          }}
        >
          <SectionBadge label="APPS · 02 / 03" sub="PRODUCTION" />

          <div className="my-3">
            <div className="flex items-center gap-2 font-mono text-[9.5px] font-semibold text-[#B45309]">
              <Star className="h-3 w-3 fill-current" />
              <span>FLOWSHARE.NETLIFY.APP</span>
            </div>
            <h2 className="mt-1 font-display text-[48px] font-extrabold leading-[0.88] text-[#17202A]">
              {flow.title}
            </h2>
            <p className="mt-1 font-display text-[32px] font-extrabold text-[#2F56C9]">
              300+ users/mo
            </p>
            <p className="mt-2.5 text-[12px] leading-[1.58] text-[#4A5568]">
              Marvel-themed private file-sharing &amp; chat web app relaying text, multi-file
              bundles (&lt;100MB), and real-time rooms with zero accounts or logins.
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-black/10 pt-2.5">
            <span className="font-mono text-[9px] text-[#5B6674]">FastAPI · React · WebSockets</span>
            <div className="flex items-center gap-3">
              <a
                href={flow.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-mono text-[9.5px] font-semibold text-[#17202A] hover:text-[#2F56C9]"
              >
                <span>Repo</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.flowshareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-mono text-[9.5px] font-semibold text-[#2F56C9] hover:underline"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
            <span>AUTOMATION</span>
            <span>PAGE 11</span>
          </div>

          <div className="my-3">
            <div className="flex items-center gap-2 font-mono text-[9.5px] font-semibold text-[#B45309]">
              <Star className="h-3 w-3 fill-current" />
              <span>7 PARALLEL WORKERS</span>
            </div>
            <h2 className="mt-1 font-display text-[38px] font-extrabold leading-[0.92] text-[#17202A]">
              {niet.title}
            </h2>
            <p className="mt-2.5 text-[12px] leading-[1.58] text-[#4A5568]">
              Python bot that reads attendance from the NIET Cloud portal via Selenium on GitHub Actions.
              Emails each student a report with the exact classes
              needed to maintain 75%.
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-black/10 pt-3">
              <div>
                <p className="font-display text-[24px] font-extrabold leading-none text-[#17202A]">75%</p>
                <p className="mt-0.5 font-mono text-[8px] text-[#5B6674]">THRESHOLD</p>
              </div>
              <div>
                <p className="font-display text-[24px] font-extrabold leading-none text-[#17202A]">7</p>
                <p className="mt-0.5 font-mono text-[8px] text-[#5B6674]">WORKERS</p>
              </div>
              <div>
                <p className="font-display text-[24px] font-extrabold leading-none text-[#17202A]">$0</p>
                <p className="mt-0.5 font-mono text-[8px] text-[#5B6674]">HOSTING</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-black/10 pt-2.5">
            <span className="font-mono text-[9px] text-[#5B6674]">Supabase · Fernet · Selenium</span>
            <div className="flex items-center gap-3">
              <a
                href={niet.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-mono text-[9.5px] font-semibold text-[#17202A] hover:text-[#2F56C9]"
              >
                <span>Repo</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={niet.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-mono text-[9.5px] font-semibold text-[#2F56C9] hover:underline"
              >
                <span>Register</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </>
    );
  }

  // PAGE 11 — APPS 03 / 03: STRICTLY 3 projects ("More from Aniket Created"):
  // Campus Circle · Dino AI Latency Benchmark · Shayaar Bot (all with GitHub repo links!)
  const campus = GITHUB_REPOS[0];
  const dino = GITHUB_REPOS[1];
  const shayaar = GITHUB_REPOS[2];

  return (
    <>
      <div className="relative flex flex-col justify-between border-b border-black/10 p-6 sm:p-8 md:border-b-0 md:border-r">
        <SectionBadge label="APPS · 03 / 03" sub="SELECTED 3" />

        <div className="my-2 space-y-3">
          <h2 className="font-display text-[36px] font-extrabold leading-[0.92] text-[#17202A]">
            More from
            <br />
            Aniket Created.
          </h2>

          <article className="border-t border-black/10 pt-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-[14px] font-bold text-[#17202A]">{campus.title}</h3>
              <a
                href={campus.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto mr-3 inline-flex shrink-0 items-center gap-0.5 font-mono text-[9.5px] font-semibold text-[#2F56C9] hover:underline"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={campus.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[9.5px] font-semibold text-[#2F56C9] hover:underline"
              >
                <span>Repo</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
            <p className="mt-0.5 font-mono text-[9.5px] text-[#5B6674]">
              {campus.language} · {campus.updated}
            </p>
            <p className="mt-1.5 text-[11.5px] leading-[1.52] text-[#4A5568]">
              {campus.description}
            </p>
            <ul className="mt-2 space-y-1 font-mono text-[9.5px] text-[#334155]">
              {campus.highlights.map((h) => (
                <li key={h}>· {h}</li>
              ))}
            </ul>
          </article>
        </div>

        <button
          type="button"
          onClick={onOpenResume}
          className="w-fit font-mono text-[9.5px] font-semibold text-[#17202A] hover:text-[#2F56C9]"
        >
          Open complete CV summary →
        </button>
      </div>

      <div className="relative flex flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
          <span>BENCHMARK &amp; BOT</span>
          <span>PAGE 12</span>
        </div>

        <div className="my-2 divide-y divide-black/10">
          {[dino, shayaar].map((repo) => (
            <article key={repo.repo} className="py-3.5 first:pt-1 last:pb-1">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[13.5px] font-bold text-[#17202A]">{repo.title}</h3>
                <div className="flex shrink-0 items-center gap-2.5">
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-mono text-[9.5px] font-semibold text-[#2F56C9] hover:underline"
                    >
                      <span>{repo.liveLabel ?? 'Live'}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  <a
                    href={repo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-[9.5px] font-semibold text-[#17202A] hover:text-[#2F56C9]"
                  >
                    <span>Repo</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <p className="mt-0.5 font-mono text-[9.5px] text-[#5B6674]">
                {repo.language} · {repo.updated}
              </p>
              <p className="mt-1 text-[11.5px] leading-[1.5] text-[#4A5568]">
                {repo.description}
              </p>
              <p className="mt-1 font-mono text-[9px] text-[#5B6674]">
                {repo.highlights.join(' · ')}
              </p>
            </article>
          ))}
        </div>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-1 rounded-lg bg-[#171B22] px-3 py-1.5 font-mono text-[10px] font-semibold text-white hover:bg-[#2F56C9]"
        >
          <span>GitHub Profile (@Aniket388)</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </>
  );
}
