import { ArrowRight, BookOpen, Camera, Code2, MapPin, Sparkles, Volume2 } from 'lucide-react';
import {
  BOOK_SECTIONS,
  GITHUB_BIO,
  GITHUB_REPO_COUNT,
  PASSPORT_STAMPS,
  PASSIONS,
  PROFILE,
} from '../../data/passport';
import { PortraitPhoto } from '../PortraitPhoto';

interface SpreadCommonProps {
  page: number;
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

export function CoverBioSpreads({ page, onGoToPage }: SpreadCommonProps) {
  // PAGE 1 — Inside Front Cover / Prologue
  if (page === 1) {
    return (
      <>
        <div className="passport-guilloche relative flex flex-col justify-between border-b border-black/10 p-6 sm:p-8 md:border-b-0 md:border-r">
          <SectionBadge label="COVER · 02 / 03" sub="PROLOGUE" />

          <div className="my-4 flex flex-col items-center text-center">
            <div className="h-[224px] w-[184px] overflow-hidden rounded-xl border-2 border-white bg-[#E8EEFF] shadow-[0_14px_28px_rgba(32,54,148,0.18)]">
              <PortraitPhoto objectPosition="50% 42%" />
            </div>
            <p className="mt-3 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#2F56C9]">
              @ANIKET388
            </p>
            <p className="mt-0.5 text-[12px] italic text-[#4A5568]">“{GITHUB_BIO}”</p>
          </div>

          <div className="flex items-center justify-between border-t border-black/10 pt-3 font-mono text-[9px] text-[#5B6674]">
            <span>GREATER NOIDA · IN</span>
            <span>EDITION 2027</span>
          </div>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
              <span>WELCOME</span>
              <span>PAGE 02</span>
            </div>
            <h2 className="mt-3 font-display text-[42px] font-extrabold leading-[0.92] tracking-tight text-[#17202A]">
              Code, models,
              <br />
              &amp; cinema.
            </h2>
            <p className="mt-3 text-[12.5px] leading-[1.65] text-[#4A5568]">
              Inside these pages lives everything I build and care about — from quantized offline
              LLMs and production web apps serving 300+ monthly users to photography, cinematography,
              books, and YouTube storytelling.
            </p>
          </div>

          <div className="space-y-2.5 border-t border-black/10 pt-4">
            <p className="font-mono text-[9px] font-semibold tracking-[0.14em] text-[#5B6674]">
              HOW TO READ
            </p>
            <div className="flex items-start gap-2.5 text-[11.5px] text-[#334155]">
              <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2F56C9]" />
              <span>Use arrow keys, side chevrons, or section tabs below to flip through all 8 chapters.</span>
            </div>
            <div className="flex items-start gap-2.5 text-[11.5px] text-[#334155]">
              <Volume2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2F56C9]" />
              <span>Background soundtrack plays softly as you flip and fades out on the closing page.</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onGoToPage(2)}
            className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg bg-[#171B22] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#2F56C9]"
          >
            <span>Open Contents</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </>
    );
  }

  // PAGE 2 — Table of Contents (all 8 sections)
  if (page === 2) {
    return (
      <>
        <div className="relative flex flex-col justify-between border-b border-black/10 p-6 sm:p-8 md:border-b-0 md:border-r">
          <SectionBadge label="COVER · 03 / 03" sub="INDEX" />

          <div className="my-3">
            <h2 className="font-display text-[48px] font-extrabold leading-[0.88] tracking-tight text-[#17202A]">
              Table of
              <br />
              Contents.
            </h2>
            <p className="mt-2.5 max-w-[30ch] text-[12px] leading-[1.6] text-[#4A5568]">
              Eight curated chapters, 24 spreads in total. Every section carries its own dedicated
              pages — jump anywhere with one click.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 border-t border-black/10 pt-3">
            <div>
              <p className="font-display text-[28px] font-extrabold leading-none tabular-nums text-[#2F56C9]">
                08
              </p>
              <p className="mt-0.5 font-mono text-[8.5px] text-[#5B6674]">SECTIONS</p>
            </div>
            <div>
              <p className="font-display text-[28px] font-extrabold leading-none tabular-nums text-[#17202A]">
                {GITHUB_REPO_COUNT}
              </p>
              <p className="mt-0.5 font-mono text-[8.5px] text-[#5B6674]">REPOS</p>
            </div>
            <div>
              <p className="font-display text-[28px] font-extrabold leading-none tabular-nums text-[#C84E48]">
                {PASSIONS.length}
              </p>
              <p className="mt-0.5 font-mono text-[8.5px] text-[#5B6674]">PASSIONS</p>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col justify-between p-5 sm:p-7">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
            <span>CHAPTERS</span>
            <span>PAGE 03</span>
          </div>

          <ul className="my-2 divide-y divide-black/10">
            {BOOK_SECTIONS.map((sec, idx) => (
              <li key={sec.id}>
                <button
                  type="button"
                  onClick={() => onGoToPage(sec.startPage)}
                  className="group flex w-full items-center justify-between py-2 text-left transition-colors hover:text-[#2F56C9]"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/15"
                      style={{ backgroundColor: sec.tabColor }}
                    />
                    <span className="font-mono text-[10px] font-semibold tabular-nums text-[#7A8699]">
                      0{idx + 1}
                    </span>
                    <span className="text-[13px] font-bold text-[#17202A] group-hover:text-[#2F56C9]">
                      {sec.title}
                    </span>
                  </span>
                  <span className="font-mono text-[9.5px] tabular-nums text-[#5B6674]">
                    {sec.pageCount} pgs · p.{sec.startPage + 1}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <p className="font-mono text-[9px] text-[#5B6674]">
            Tap any row to jump directly to that chapter
          </p>
        </div>
      </>
    );
  }

  // PAGE 3 — Bio Identity Card (User's Real Portrait + Stamps)
  if (page === 3) {
    return (
      <>
        <div className="passport-guilloche relative flex flex-col justify-between border-b border-black/10 p-6 sm:p-8 md:border-b-0 md:border-r">
          <SectionBadge label="BIO · 01 / 03" sub="IND · CSE" />

          <div className="my-4 flex items-start gap-4">
            <div className="h-[144px] w-[112px] shrink-0 overflow-hidden rounded-lg border-2 border-white bg-[#E8EEFF] shadow-[0_8px_18px_rgba(32,54,148,0.18)]">
              <PortraitPhoto objectPosition="50% 72%" />
            </div>
            <dl className="space-y-2 text-[11px]">
              <div>
                <dt className="font-mono text-[8.5px] tracking-[0.1em] text-[#7A8699]">ROLE</dt>
                <dd className="font-semibold text-[#17202A]">Full-Stack &amp; AI/ML</dd>
              </div>
              <div>
                <dt className="font-mono text-[8.5px] tracking-[0.1em] text-[#7A8699]">LOCATION</dt>
                <dd className="font-medium text-[#17202A]">Greater Noida, UP</dd>
              </div>
              <div className="flex gap-4">
                <div>
                  <dt className="font-mono text-[8.5px] tracking-[0.1em] text-[#7A8699]">CGPA</dt>
                  <dd className="font-mono text-[16px] font-semibold tabular-nums text-[#2F56C9]">
                    7.6
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[8.5px] tracking-[0.1em] text-[#7A8699]">USERS</dt>
                  <dd className="font-mono text-[16px] font-semibold tabular-nums text-[#17202A]">
                    300+
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div>
            <p className="font-display text-[50px] font-extrabold leading-[0.86] tracking-tight text-[#8AA4F7] sm:text-[56px]">
              ANIKET
              <br />
              JAIN
            </p>
            <p className="mt-2 font-mono text-[8px] tracking-[0.16em] text-[#7A8699]">
              P&lt;INDJAIN&lt;&lt;ANIKET&lt;&lt;CSE&lt;AI&lt;ML&lt;FULLSTACK&lt;2027
            </p>
          </div>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
              <span>IDENTITY</span>
              <span>PAGE 04</span>
            </div>
            <h2 className="mt-3 font-display text-[36px] font-extrabold leading-[0.95] tracking-tight text-[#17202A]">
              YOUR WORK,
              <br />
              STAMPED.
            </h2>
            <p className="mt-2.5 text-[12px] leading-[1.6] text-[#4A5568]">
              Final-year B.Tech CSE student at NIET Greater Noida building full-stack production software,
              compact language models and search-backed AI tools.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {PASSPORT_STAMPS.slice(0, 4).map((stamp) => (
              <button
                key={stamp.id}
                type="button"
                onClick={() => onGoToPage(stamp.page)}
                title={`Jump to ${stamp.top}`}
                style={{
                  borderColor: stamp.tone,
                  color: stamp.tone,
                  transform: `rotate(${stamp.rotate}deg)`,
                }}
                className="flex h-[70px] w-[70px] flex-col items-center justify-center rounded-full border-2 border-dashed bg-white/55 text-center transition-transform hover:scale-110"
              >
                <span className="font-mono text-[7.5px] font-bold tracking-[0.12em]">
                  {stamp.top}
                </span>
                <span className="font-display text-[17px] font-extrabold leading-none">
                  {stamp.center}
                </span>
                <span className="font-mono text-[7px] tracking-wider opacity-85">
                  {stamp.bottom}
                </span>
              </button>
            ))}
          </div>

          <p className="mt-3 text-center font-mono text-[9.5px] text-[#5B6674]">
            Click any stamp to jump to its chapter
          </p>
        </div>
      </>
    );
  }

  // PAGE 4 — Bio Full Story
  if (page === 4) {
    return (
      <>
        <div className="relative flex flex-col justify-between border-b border-black/10 p-6 sm:p-8 md:border-b-0 md:border-r">
          <SectionBadge label="BIO · 02 / 03" sub="STORY" />

          <div className="my-3">
            <h2 className="font-display text-[42px] font-extrabold leading-[0.92] text-[#17202A]">
              From curiosity
              <br />
              to shipped
              <br />
              systems.
            </h2>
            <p className="mt-3 text-[12px] leading-[1.68] text-[#334155]">
              {PROFILE.summary}
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-[9.5px] text-[#5B6674]">
            <MapPin className="h-3.5 w-3.5 text-[#2F56C9]" />
            <span>Pawapuri, Bihar → Greater Noida, UP</span>
          </div>
        </div>

        <div className="relative flex flex-col justify-between bg-[#F7F9FF] p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
            <span>HOW I WORK</span>
            <span>PAGE 05</span>
          </div>

          <div className="space-y-4">
            <div className="border-b border-black/10 pb-3">
              <div className="flex items-center gap-2 text-[#2F56C9]">
                <Code2 className="h-4 w-4" />
                <h3 className="text-[13px] font-bold text-[#17202A]">Engineering First</h3>
              </div>
              <p className="mt-1 text-[11.5px] leading-[1.55] text-[#4A5568]">
                I prefer shipping working products over slide decks — from 300+ monthly users on
                FlowShare to automated GitHub Actions scrapers saving students daily manual checks.
              </p>
            </div>

            <div className="border-b border-black/10 pb-3">
              <div className="flex items-center gap-2 text-[#2F56C9]">
                <Sparkles className="h-4 w-4" />
                <h3 className="text-[13px] font-bold text-[#17202A]">Practical AI / ML</h3>
              </div>
              <p className="mt-1 text-[11.5px] leading-[1.55] text-[#4A5568]">
                Focused on efficiency and verification: fitting a language model under 100 MB,
                checking claims against live web search, and measuring how fast AI models respond.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-[#C86D52]">
                <Camera className="h-4 w-4" />
                <h3 className="text-[13px] font-bold text-[#17202A]">Creator’s Eye</h3>
              </div>
              <p className="mt-1 text-[11.5px] leading-[1.55] text-[#4A5568]">
                Photography, videography, and cinematography keep my sense of composition, rhythm,
                and storytelling sharp across every interface I design.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onGoToPage(15)}
            className="w-fit font-mono text-[10px] font-semibold text-[#2F56C9] hover:underline"
          >
            Jump to Passions &amp; Hobbies →
          </button>
        </div>
      </>
    );
  }

  // PAGE 5 — Bio Highlights & Full Stamp Wall
  return (
    <>
      <div className="relative flex flex-col justify-between border-b border-black/10 p-6 sm:p-8 md:border-b-0 md:border-r">
        <SectionBadge label="BIO · 03 / 03" sub="AT A GLANCE" />

        <div className="my-3 grid grid-cols-2 gap-x-5 gap-y-5">
          {[
            { num: '0.68', label: 'HCLTech R² score' },
            { num: '119K+', label: 'Transaction logs' },
            { num: '300+', label: 'FlowShare users/mo' },
            { num: String(GITHUB_REPO_COUNT), label: 'Public GitHub repos' },
            { num: '<100MB', label: 'Astro100MB total size' },
            { num: '24', label: 'Pages in this book' },
          ].map((stat) => (
            <div key={stat.label} className="border-b border-black/10 pb-2">
              <p className="font-display text-[36px] font-extrabold leading-none tabular-nums text-[#17202A]">
                {stat.num}
              </p>
              <p className="mt-1 text-[10.5px] text-[#5B6674]">{stat.label}</p>
            </div>
          ))}
        </div>

        <p className="font-mono text-[9px] text-[#5B6674]">
          See the work at github.com/Aniket388
        </p>
      </div>

      <div className="relative flex flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
          <span>STAMP ARCHIVE</span>
          <span>PAGE 06</span>
        </div>

        <div className="my-3 flex flex-wrap items-center justify-center gap-3">
          {PASSPORT_STAMPS.map((stamp) => (
            <button
              key={stamp.id}
              type="button"
              onClick={() => onGoToPage(stamp.page)}
              style={{
                borderColor: stamp.tone,
                color: stamp.tone,
                transform: `rotate(${stamp.rotate}deg)`,
              }}
              className="flex h-[74px] w-[74px] flex-col items-center justify-center rounded-full border-2 border-dashed bg-white/60 text-center transition-transform hover:scale-110"
            >
              <span className="font-mono text-[7.5px] font-bold tracking-[0.12em]">
                {stamp.top}
              </span>
              <span className="font-display text-[17px] font-extrabold leading-none">
                {stamp.center}
              </span>
              <span className="font-mono text-[7px] tracking-wider opacity-85">
                {stamp.bottom}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-black/10 pt-3">
          <span className="font-mono text-[9.5px] text-[#5B6674]">Next chapter: CodSoft Engineering</span>
          <button
            type="button"
            onClick={() => onGoToPage(6)}
            className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#2F56C9] hover:underline"
          >
            <span>Open Work</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </>
  );
}
