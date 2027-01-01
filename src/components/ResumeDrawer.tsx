import { ArrowUpRight, Check, Copy, Printer, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BRANDPIXLR,
  CERTIFICATIONS,
  CODSOFT_REPO_URL,
  EDUCATION,
  EXPERIENCE,
  GITHUB_REPOS,
  HCLTECH_REPO_URL,
  PASSIONS,
  PROFILE,
  PROJECTS,
  RESUME_PDF_URL,
  SKILL_GROUPS,
} from '../data/passport';
import { PortraitPhoto } from './PortraitPhoto';

interface ResumeDrawerProps {
  open: boolean;
  onClose: () => void;
  onJumpToPage: (page: number) => void;
}

export function ResumeDrawer({ open, onClose, onJumpToPage }: ResumeDrawerProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Clipboard may be blocked in restricted headless frames
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-end bg-[#0E2419]/55"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="print-sheet passport-paper relative flex h-full w-full max-w-[820px] flex-col border-l border-black/15 text-[#17202A] shadow-[-24px_0_60px_rgba(8,38,24,0.28)]">
        {/* Top Action Row */}
        <div className="no-print flex shrink-0 items-center justify-between border-b border-black/10 bg-[#FAFBF8] px-6 py-4 sm:px-10">
          <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#5B6674]">
            CURRICULUM VITAE · FULL PROFILE
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-black/15 bg-white px-3 text-[12px] font-medium text-[#17202A] transition-colors hover:border-[#4A6FE0] hover:text-[#2F56C9] whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close full resume"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/15 bg-white text-[#17202A] transition-colors hover:border-[#4A6FE0] hover:text-[#2F56C9]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="custom-scroll flex-1 overflow-y-auto px-6 py-7 sm:px-10 sm:py-9">
          {/* Header with Portrait */}
          <header className="flex flex-col gap-5 border-b border-black/12 pb-6 sm:flex-row sm:items-center">
            <div className="h-[104px] w-[88px] shrink-0 overflow-hidden rounded-xl border-2 border-white bg-[#E8EEFF] shadow-md">
              <PortraitPhoto objectPosition="50% 72%" />
            </div>
            <div>
              <h2
                id="resume-dialog-title"
                className="font-display text-[42px] font-extrabold leading-[1.0] tracking-tight text-[#17202A] sm:text-[50px]"
              >
                {PROFILE.name}
              </h2>
              <p className="mt-2 text-[14px] text-[#4A5568]">
                {PROFILE.location}
                <span className="mx-2 text-black/25" aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => void copyEmail()}
                  className="inline-flex items-center gap-1 font-mono text-[13px] font-medium text-[#2F56C9] hover:text-[#1E3A8A]"
                >
                  {copiedEmail ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedEmail ? 'Copied' : PROFILE.email}</span>
                </button>
                <span className="mx-2 text-black/25" aria-hidden="true">·</span>
                <span className="font-mono text-[13px] tabular-nums">{PROFILE.phoneDisplay}</span>
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] font-medium text-[#2F56C9]">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <span>{PROFILE.linkedinDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <span>{PROFILE.githubDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={RESUME_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-print inline-flex items-center gap-1 text-[#17202A] hover:text-[#2F56C9]"
                >
                  <span>Original PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </header>

          {/* Summary */}
          <section className="border-b border-black/10 py-6">
            <h3 className="mb-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2F56C9]">
              SUMMARY
            </h3>
            <p className="max-w-[68ch] text-[14px] leading-[1.7] text-[#334155]">
              {PROFILE.summary}
            </p>
          </section>

          {/* Technical Skills */}
          <section className="border-b border-black/10 py-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2F56C9]">
                TECHNICAL SKILLS
              </h3>
              <button
                type="button"
                onClick={() => {
                  onJumpToPage(12);
                  onClose();
                }}
                className="no-print text-[12px] font-medium text-[#2F56C9] hover:underline"
              >
                Open section
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.key}>
                  <h4 className="text-[13px] font-bold text-[#17202A]">{group.label}</h4>
                  <p className="mt-1 text-[13px] leading-[1.6] text-[#4A5568]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Experience (CodSoft -> HCLTech -> BrandPixlr) */}
          <section className="border-b border-black/10 py-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2F56C9]">
                EXPERIENCE
              </h3>
              <button
                type="button"
                onClick={() => {
                  onJumpToPage(6);
                  onClose();
                }}
                className="no-print text-[12px] font-medium text-[#2F56C9] hover:underline"
              >
                Open section
              </button>
            </div>
            <div className="space-y-5">
              <div className="space-y-1.5 border-b border-black/[0.08] pb-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-[24px] font-bold text-[#17202A]">
                    CodSoft Engineering
                  </h4>
                  <span className="font-mono text-[12px] tabular-nums text-[#5B6674]">Sep 2024</span>
                </div>
                <p className="text-[13px] text-[#334155]">
                  Python internship archive — To-Do List, Calculator, Password Generator, Rock Paper Scissors, and Contact Book.
                </p>
                <a
                  href={CODSOFT_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-print inline-flex items-center gap-0.5 font-mono text-[11px] font-semibold text-[#2F56C9] hover:underline"
                >
                  <span>GitHub Repo</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>

              {EXPERIENCE.map((exp) => (
                <div key={exp.company} className="space-y-2 border-b border-black/[0.08] pb-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-[26px] font-bold text-[#17202A]">
                      {exp.role} — {exp.company}
                    </h4>
                    <span className="font-mono text-[12px] tabular-nums text-[#5B6674]">
                      {exp.period}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
                    <span className="font-semibold text-[#C84E48]">{exp.project}</span>
                    <span className="text-[#4A5568]">{exp.stack.join(', ')}</span>
                    <a
                      href={HCLTECH_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-print inline-flex items-center gap-0.5 font-mono text-[11px] font-semibold text-[#2F56C9] hover:underline"
                    >
                      <span>GitHub Repo</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                  <ul className="list-disc space-y-1.5 pl-4 text-[13.5px] leading-[1.6] text-[#334155] marker:text-[#2F56C9]">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-[24px] font-bold text-[#17202A]">
                    {BRANDPIXLR.role} — {BRANDPIXLR.company}
                  </h4>
                  <span className="font-mono text-[11px] text-[#B2403A]">{BRANDPIXLR.period}</span>
                </div>
                <p className="text-[13px] text-[#4A5568]">{BRANDPIXLR.summary}</p>
              </div>
            </div>
          </section>

          {/* Featured Projects + GitHub Archive */}
          <section className="border-b border-black/10 py-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2F56C9]">
                FEATURED &amp; GITHUB PROJECTS
              </h3>
              <button
                type="button"
                onClick={() => {
                  onJumpToPage(9);
                  onClose();
                }}
                className="no-print text-[12px] font-medium text-[#2F56C9] hover:underline"
              >
                Open section
              </button>
            </div>
            <div className="space-y-5">
              {PROJECTS.map((proj) => (
                <article
                  key={proj.id}
                  className="border-b border-black/[0.08] pb-4 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-[25px] font-bold text-[#17202A]">
                      {proj.title}
                      <span className="ml-2 font-sans text-[13px] font-normal text-[#5B6674]">
                        {proj.tagline}
                      </span>
                    </h4>
                    <div className="no-print flex items-center gap-3">
                      {proj.repoUrl && (
                        <a
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-[#17202A] hover:text-[#2F56C9]"
                        >
                          <span>Repo</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-[#2F56C9] hover:underline"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="mt-0.5 font-mono text-[11.5px] text-[#5B6674]">
                    {proj.stack.join(' · ')}
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13px] leading-[1.6] text-[#334155] marker:text-[#4A6FE0]">
                    {proj.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="mt-6 border-t border-black/10 pt-5">
              <h4 className="mb-3 font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#5B6674]">
                MORE FROM ANIKET CREATED
              </h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {GITHUB_REPOS.map((repo) => (
                  <a
                    key={repo.repo}
                    href={repo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-black/10 bg-white/70 p-3 transition-colors hover:border-[#2F56C9]"
                  >
                    <p className="flex items-center justify-between text-[12.5px] font-bold text-[#17202A]">
                      <span>{repo.title}</span>
                      <ArrowUpRight className="h-3 w-3 text-[#5B6674]" />
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#4A5568]">{repo.tagline}</p>
                    <p className="mt-1 font-mono text-[9.5px] text-[#5B6674]">
                      {repo.language} · {repo.updated}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* Passions & Hobbies */}
          <section className="border-b border-black/10 py-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2F56C9]">
                PASSIONS &amp; HOBBIES
              </h3>
              <button
                type="button"
                onClick={() => {
                  onJumpToPage(15);
                  onClose();
                }}
                className="no-print text-[12px] font-medium text-[#2F56C9] hover:underline"
              >
                Open section
              </button>
            </div>
            <p className="text-[13.5px] leading-[1.7] text-[#334155]">
              {PASSIONS.map((p) => p.title).join(' · ')}
            </p>
          </section>

          {/* Education & Certifications */}
          <section className="py-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2F56C9]">
                EDUCATION
              </h3>
              <button
                type="button"
                onClick={() => {
                  onJumpToPage(18);
                  onClose();
                }}
                className="no-print text-[12px] font-medium text-[#2F56C9] hover:underline"
              >
                Open section
              </button>
            </div>
            <div className="space-y-3.5">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h4 className="text-[14px] font-bold text-[#17202A]">
                      {edu.degree}
                      <span className="mx-2 text-black/25" aria-hidden="true">·</span>
                      <span className="font-mono text-[13px] tabular-nums text-[#2F56C9]">
                        {edu.score}
                      </span>
                    </h4>
                    <p className="text-[13px] text-[#4A5568]">
                      {edu.institution}, {edu.location}
                    </p>
                  </div>
                  <span className="font-mono text-[12px] tabular-nums text-[#5B6674]">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>

            <h3 className="mb-3 mt-7 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#2F56C9]">
              CERTIFICATIONS
            </h3>
            <ul className="space-y-2 text-[13.5px] text-[#334155]">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title}>
                  <span className="font-semibold text-[#17202A]">{cert.title}</span>
                  <span className="mx-2 text-black/25" aria-hidden="true">·</span>
                  <span className="text-[#5B6674]">{cert.issuer}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
