import { ArrowRight, ArrowUpRight, Award, Check, Copy, Sparkles } from 'lucide-react';
import {
  CERTIFICATE_LIST,
  EDUCATION,
  GITHUB_REPO_COUNT,
  PROFILE,
  RESUME_PDF_URL,
} from '../../data/passport';

interface StudyConnectSpreadsProps {
  page: number;
  copiedField: 'email' | 'phone' | null;
  onCopy: (value: string, field: 'email' | 'phone') => void;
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

const CERT_USES = [
  { project: 'Astro100MB', detail: 'Training data, fine-tuning, testing and 4-bit compression of a small language model.' },
  { project: 'TruthGuard Bot', detail: 'Web search plus an LLM that judges claims from evidence.' },
  { project: 'BrandPixlr research tool', detail: 'One link in, a full research brief out, using text, audio and video.' },
];

export function StudyConnectSpreads({
  page,
  copiedField,
  onCopy,
  onGoToPage,
  onOpenResume,
}: StudyConnectSpreadsProps) {
  // PAGE 18 — STUDY 01 / 03: Education Timeline
  if (page === 18) {
    return (
      <>
        <div className="relative flex flex-col justify-between border-b border-black/10 p-6 sm:p-8 md:border-b-0 md:border-r">
          <SectionBadge label="STUDY · 01 / 03" sub="2019 – PRESENT" />

          <div className="my-4">
            <h2 className="font-display text-[44px] font-extrabold leading-[0.92] text-[#17202A]">
              Education,
              <br />
              by the
              <br />
              numbers.
            </h2>
            <p className="mt-3 text-[12px] leading-[1.6] text-[#4A5568]">
              Consistent academic foundation from Pawapuri, Bihar through Computer Science &amp;
              Engineering at NIET, Greater Noida.
            </p>
          </div>

          <div className="flex items-end gap-6 border-t border-black/10 pt-3">
            <div>
              <p className="font-display text-[32px] font-extrabold leading-none tabular-nums text-[#2F56C9]">
                7.6
              </p>
              <p className="mt-0.5 font-mono text-[8.5px] text-[#5B6674]">B.TECH CGPA</p>
            </div>
            <div>
              <p className="font-display text-[32px] font-extrabold leading-none tabular-nums text-[#17202A]">
                89%
              </p>
              <p className="mt-0.5 font-mono text-[8.5px] text-[#5B6674]">CLASS XII</p>
            </div>
            <div>
              <p className="font-display text-[32px] font-extrabold leading-none tabular-nums text-[#17202A]">
                90%
              </p>
              <p className="mt-0.5 font-mono text-[8.5px] text-[#5B6674]">CLASS X</p>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
            <span>TIMELINE</span>
            <span>PAGE 19</span>
          </div>

          <div className="my-3 space-y-4">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="border-b border-black/10 pb-3.5 last:border-b-0">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[13px] font-bold text-[#17202A]">{edu.degree}</p>
                  <span className="shrink-0 font-mono text-[12px] font-semibold tabular-nums text-[#2F56C9]">
                    {edu.score}
                  </span>
                </div>
                <p className="mt-0.5 text-[11.5px] text-[#4A5568]">
                  {edu.institution}, {edu.location}
                </p>
                <p className="mt-0.5 font-mono text-[9.5px] text-[#7A8699]">{edu.period}</p>
              </div>
            ))}
          </div>

          <p className="font-mono text-[9px] text-[#5B6674]">
            Noida Institute of Engineering &amp; Technology
          </p>
        </div>
      </>
    );
  }

  // PAGE 19 — STUDY 02 / 03: "CERTIFICATE" cover page + Gold Seal (replaces "SHIP IT. IN 2026.")
  if (page === 19) {
    return (
      <>
        <div className="relative flex flex-col justify-between border-b border-black/10 bg-[#FFFCF5] p-6 sm:p-8 md:border-b-0 md:border-r">
          <SectionBadge label="STUDY · 02 / 03" sub="CREDENTIALS" />

          <div>
            <h2 className="font-display text-[62px] font-extrabold leading-[0.86] tracking-tight text-[#F08A7C] sm:text-[70px]">
              Certificate
            </h2>
            <p className="mt-3 max-w-[28ch] text-[12px] leading-[1.6] text-[#4A5568]">
              Verified technical certifications and completed coursework earned alongside my
              engineering degree and project work.
            </p>
          </div>

          <div className="flex items-end justify-between">
            <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-[#5B6674]">
              <Sparkles className="h-3.5 w-3.5 text-[#C99112]" />
              <span>Earned credentials</span>
            </span>
            <div
              className="gold-seal flex h-[76px] w-[76px] flex-col items-center justify-center rounded-full border border-[#FFF5C0] text-[#5E4004]"
              style={{ transform: 'rotate(-9deg)' }}
            >
              <span className="font-mono text-[7px] font-bold tracking-[0.14em]">CERTIFIED</span>
              <span className="font-display text-[22px] font-extrabold leading-none">2026</span>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
            <span>HIGHLIGHTED</span>
            <span>PAGE 20</span>
          </div>

          <div className="my-3 space-y-4">
            {CERTIFICATE_LIST.map((cert, idx) => (
              <div key={cert.title} className="border-b border-black/10 pb-3.5 last:border-b-0">
                <span className="font-mono text-[9px] font-semibold text-[#C99112]">
                  CERT 0{idx + 1} · {cert.year.toUpperCase()}
                </span>
                <p className="mt-1 text-[14.5px] font-bold text-[#17202A]">{cert.title}</p>
                <p className="mt-0.5 text-[12px] text-[#5B6674]">{cert.issuer}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-black/10 pt-3">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-mono text-[10px] font-semibold text-[#2F56C9] hover:underline"
            >
              <span>LinkedIn Profile</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <button
              type="button"
              onClick={() => onGoToPage(20)}
              className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#17202A] hover:text-[#2F56C9]"
            >
              <span>Full List</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </>
    );
  }

  // PAGE 20 — STUDY 03 / 03: Dedicated Space Listing All Certificates Earned 
  if (page === 20) {
    return (
      <>
        <div className="relative flex flex-col justify-between border-b border-black/10 bg-[#FFFCF5] p-6 sm:p-8 md:border-b-0 md:border-r">
          <SectionBadge label="STUDY · 03 / 03" sub="ALL CERTIFICATES" />

          <div className="my-2">
            <h2 className="font-display text-[36px] font-extrabold leading-[0.92] text-[#17202A]">
              Certificates
              <br />
              Earned.
            </h2>

            <div className="mt-4 space-y-3.5">
              {CERTIFICATE_LIST.map((cert, i) => (
                <div
                  key={cert.title}
                  className="rounded-lg border border-black/10 bg-white/80 p-3 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[9px] font-semibold text-[#C99112]">
                      <Award className="h-3.5 w-3.5" />
                      <span>0{i + 1} · {cert.issuer.toUpperCase()}</span>
                    </span>
                    <span className="font-mono text-[8.5px] text-[#5B6674]">{cert.year}</span>
                  </div>
                  <p className="mt-1 text-[13px] font-bold text-[#17202A]">{cert.title}</p>
                  <p className="mt-0.5 text-[11px] leading-[1.45] text-[#4A5568]">{cert.note}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="font-mono text-[9px] text-[#5B6674]">
            Alongside my B.Tech in Computer Science
          </p>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
            <span>WHERE I APPLY AI</span>
            <span>PAGE 21</span>
          </div>

          <div className="my-2 space-y-3">
            {CERT_USES.map((use) => (
              <div key={use.project} className="rounded-lg border border-black/10 bg-white/60 px-3.5 py-3">
                <p className="text-[13px] font-bold text-[#17202A]">{use.project}</p>
                <p className="mt-1 text-[11.5px] leading-[1.5] text-[#4A5568]">{use.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-black/10 pt-2.5">
            <span className="font-mono text-[9px] text-[#5B6674]">Learning by building</span>
            <button
              type="button"
              onClick={() => onGoToPage(21)}
              className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#2F56C9] hover:underline"
            >
              <span>Next: Connect</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </>
    );
  }

  // PAGE 21 — MAIL 01 / 03: Work Together
  if (page === 21) {
    return (
      <>
        <div className="relative flex flex-col justify-between border-b border-black/10 bg-[#EFFAF4] p-6 sm:p-8 md:border-b-0 md:border-r">
          <SectionBadge label="MAIL · 01 / 03" sub="OPEN TO ROLES" />

          <div className="my-4">
            <h2 className="font-display text-[48px] font-extrabold leading-[0.88] text-[#17202A]">
              Let’s build
              <br />
              something
              <br />
              real.
            </h2>
            <p className="mt-3 text-[12px] leading-[1.65] text-[#334155]">
              Based in Greater Noida, UP and open to Software Engineering, AI/ML internships,
              full-stack product builds, and creative video/tech collaborations.
            </p>
          </div>

          <p className="font-mono text-[9.5px] font-semibold text-[#2B6E4C]">
            Fastest reply: Email or LinkedIn
          </p>
        </div>

        <div className="relative flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
            <span>WAYS TO TEAM UP</span>
            <span>PAGE 22</span>
          </div>

          <div className="my-2 divide-y divide-black/10">
            {[
              { title: 'Software & Full-Stack Roles', detail: 'Java, Python, HTML, CSS, JavaScript, React, TypeScript, FastAPI, PostgreSQL, AWS, and WebSockets.' },
              { title: 'AI / ML & Vision Engineering', detail: 'Quantized LLMs, RAG systems, scikit-learn models and fact-checking tools.' },
              { title: 'Creative & Content Collabs', detail: 'Photography, videography, cinematography, product launch reels, and YouTube storytelling.' },
            ].map((item) => (
              <div key={item.title} className="py-3 first:pt-1 last:pb-1">
                <h3 className="text-[13px] font-bold text-[#17202A]">{item.title}</h3>
                <p className="mt-1 text-[11.5px] leading-[1.52] text-[#4A5568]">{item.detail}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onGoToPage(22)}
            className="inline-flex w-fit items-center gap-1 font-mono text-[10px] font-semibold text-[#2F56C9] hover:underline"
          >
            <span>See Direct Links</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </>
    );
  }

  // PAGE 22 — MAIL 02 / 03: Direct Channels Directory
  return (
    <>
      <div className="relative flex flex-col justify-between border-b border-black/10 p-6 sm:p-8 md:border-b-0 md:border-r">
        <SectionBadge label="MAIL · 02 / 03" sub="DIRECTORY" />

        <div className="my-3 space-y-4">
          <h2 className="font-display text-[38px] font-extrabold leading-[0.92] text-[#17202A]">
            Direct
            <br />
            channels.
          </h2>

          <div className="space-y-3 border-t border-black/10 pt-3">
            <div>
              <p className="font-mono text-[8.5px] tracking-[0.12em] text-[#7A8699]">EMAIL</p>
              <button
                type="button"
                onClick={() => onCopy(PROFILE.email, 'email')}
                className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-[12px] font-semibold text-[#2F56C9] hover:text-[#1E3A8A]"
              >
                {copiedField === 'email' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedField === 'email' ? 'Copied email!' : PROFILE.email}</span>
              </button>
            </div>
            <div>
              <p className="font-mono text-[8.5px] tracking-[0.12em] text-[#7A8699]">PHONE</p>
              <button
                type="button"
                onClick={() => onCopy(PROFILE.phone, 'phone')}
                className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#17202A] hover:text-[#2F56C9]"
              >
                {copiedField === 'phone' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedField === 'phone' ? 'Copied phone!' : PROFILE.phoneDisplay}</span>
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenResume}
          className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-[#171B22] px-3.5 py-2 text-[12px] font-semibold text-white hover:bg-[#2F56C9]"
        >
          <span>Open Full Resume</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="relative flex flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#5B6674]">
          <span>VERIFIED LINKS</span>
          <span>PAGE 23</span>
        </div>

        <ul className="my-2 divide-y divide-black/10">
          {[
            { label: 'GitHub (@Aniket388)', sub: `${GITHUB_REPO_COUNT} public repos`, href: PROFILE.github },
            { label: 'LinkedIn', sub: 'aniket-jain-202a9527b', href: PROFILE.linkedin },
            { label: 'FlowShare', sub: 'flowshare.netlify.app', href: PROFILE.flowshareUrl },
            { label: 'TruthGuard Bot', sub: 't.me/TruthGuard0bot', href: PROFILE.truthguardUrl },
            { label: 'NIET Attendance Bot', sub: 'attendance-notify.vercel.app', href: 'https://attendance-notify.vercel.app' },
            { label: 'Original Resume PDF', sub: 'Download / View PDF', href: RESUME_PDF_URL },
          ].map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-2.5 text-left"
              >
                <div>
                  <p className="text-[12.5px] font-bold text-[#17202A] group-hover:text-[#2F56C9]">
                    {link.label}
                  </p>
                  <p className="font-mono text-[9px] text-[#5B6674]">{link.sub}</p>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#5B6674] group-hover:text-[#2F56C9]" />
              </a>
            </li>
          ))}
        </ul>

        <p className="font-mono text-[9px] text-[#5B6674]">
          Turn to the final page to close the book &amp; fade out music
        </p>
      </div>
    </>
  );
}
