import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  BOOK_SECTIONS,
  BOOKS_IMAGE_URL,
  PORTRAIT_IMAGE_URL,
  PROFILE,
  TOTAL_SPREADS,
} from '../data/passport';
import type { SkillCategoryKey } from '../data/portfolio';
import { ContactEnvelopeMatrix, CoverMonogramGlyph } from './DotMatrixGlyph';
import { CoverBioSpreads } from './spreads/CoverBioSpreads';
import { StackPassionsSpreads } from './spreads/StackPassionsSpreads';
import { StudyConnectSpreads } from './spreads/StudyConnectSpreads';
import { WorkAppsSpreads } from './spreads/WorkAppsSpreads';

interface PassportBookProps {
  page: number;
  direction: 'next' | 'prev';
  onGoToPage: (page: number) => void;
  onOpenResume: () => void;
}

interface ActiveTurn {
  fromPage: number;
  toPage: number;
  dir: 'next' | 'prev';
  key: number;
  isCoverTransition: boolean;
}

const LEAF_TURN_MS = 680;
const COVER_TURN_MS = 740;

export function PassportBook({
  page,
  direction,
  onGoToPage,
  onOpenResume,
}: PassportBookProps) {
  const [modelFlapOpen, setModelFlapOpen] = useState(false);
  const [skillCategory, setSkillCategory] = useState<SkillCategoryKey>('all');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [turn, setTurn] = useState<ActiveTurn | null>(null);

  const lastCommittedPageRef = useRef<number>(page);
  const turnKeyRef = useRef(0);
  const activeTurnToRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const lastPage = TOTAL_SPREADS - 1;

  const finishTurn = useCallback((expectedKey: number) => {
    if (turnKeyRef.current !== expectedKey) return;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    activeTurnToRef.current = null;
    setTurn(null);
  }, []);

  // Trigger turning leaf synchronously BEFORE browser paint so the new page never flashes behind it
  useLayoutEffect(() => {
    const prevPage = lastCommittedPageRef.current;
    if (page === prevPage) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const effectiveFrom =
      activeTurnToRef.current !== null ? activeTurnToRef.current : prevPage;

    lastCommittedPageRef.current = page;

    if (page !== 7) {
      setModelFlapOpen(false);
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (prefersReduced || effectiveFrom === page) {
      activeTurnToRef.current = null;
      setTurn(null);
      return;
    }

    const dir: 'next' | 'prev' = page > effectiveFrom ? 'next' : 'prev';
    const isCoverTransition = effectiveFrom === 0 || page === 0;
    const duration = isCoverTransition ? COVER_TURN_MS : LEAF_TURN_MS;

    const nextKey = turnKeyRef.current + 1;
    turnKeyRef.current = nextKey;
    activeTurnToRef.current = page;

    setTurn({
      fromPage: effectiveFrom,
      toPage: page,
      dir,
      key: nextKey,
      isCoverTransition,
    });

    // Safe fallback if animationend is skipped in background tabs
    timerRef.current = window.setTimeout(() => {
      finishTurn(nextKey);
    }, duration + 160);
  }, [page, finishTurn]);

  useEffect(() => {
    [PORTRAIT_IMAGE_URL, BOOKS_IMAGE_URL].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard may be blocked in restricted headless frames
    }
    setCopiedField(field);
    window.setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2000);
  };

  // Renders the pebbled blue front cover face (shared between resting cover and 3D swinging leaf)
  const renderFrontCoverFace = (interactive: boolean) => {
    const inner = (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-[22px] w-[2px] bg-gradient-to-b from-black/10 via-black/20 to-black/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-[24px] w-[1px] bg-white/30"
        />

        <div className="relative z-10 flex w-full flex-col items-center">
          <div className="flex w-full items-center justify-between text-[9px] font-semibold tracking-[0.14em] text-white/80">
            <span>PORTFOLIO</span>
            <span className="font-mono tabular-nums">2026</span>
          </div>
          <h1 className="mt-3 text-center font-display text-[42px] font-extrabold leading-[0.92] tracking-[0.04em] text-white drop-shadow-[0_1px_2px_rgba(30,52,140,0.35)] sm:text-[48px]">
            ANIKET
            <br />
            JAIN
          </h1>
        </div>

        <div className="relative z-10 my-2 transition-transform duration-300 group-hover:scale-[1.04]">
          <CoverMonogramGlyph className="h-[158px] w-[184px] drop-shadow-[0_4px_12px_rgba(25,48,136,0.25)] sm:h-[186px] sm:w-[216px]" />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-1 text-center">
          <span className="text-[10px] font-bold tracking-[0.18em] text-white/95">
            AI/ML · FULL-STACK · CREATOR
          </span>
          <span className="text-[9px] font-medium tracking-[0.12em] text-white/75">
            TAP TO OPEN →
          </span>
        </div>
      </>
    );

    if (!interactive) {
      return (
        <div className="passport-leather relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-l-[10px] rounded-r-[18px] border border-white/30 px-8 py-9 text-white shadow-[inset_10px_0_18px_rgba(32,54,148,0.35)]">
          {inner}
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={() => onGoToPage(1)}
        aria-label="Open Aniket Jain Portfolio"
        className="passport-leather group relative z-10 flex h-[470px] w-[320px] flex-col items-center justify-between overflow-hidden rounded-l-[10px] rounded-r-[22px] border border-white/30 px-7 py-8 text-white shadow-[0_32px_60px_rgba(8,46,28,0.44),0_8px_18px_rgba(8,46,28,0.28),inset_10px_0_18px_rgba(32,54,148,0.35)] transition-transform duration-300 hover:-translate-y-1 sm:h-[526px] sm:w-[404px] sm:px-9 sm:py-9"
      >
        {inner}
      </button>
    );
  };

  // Renders the 2-column content for ANY spread page (1..lastPage)
  const renderSpreadColumns = (targetPage: number, interactive: boolean) => {
    if (targetPage === lastPage) {
      return (
        <>
          <div className="passport-leather relative flex h-full flex-col items-center justify-between overflow-hidden rounded-l-[12px] px-8 py-9 text-white">
            <div className="flex w-full justify-between text-[9px] font-semibold tracking-[0.14em] text-white/75">
              <span>BACK COVER</span>
              <span className="font-mono tabular-nums">IND</span>
            </div>
            <CoverMonogramGlyph className="h-36 w-42" subtle />
            <button
              type="button"
              onClick={interactive ? () => onGoToPage(0) : undefined}
              tabIndex={interactive ? 0 : -1}
              className="text-[9px] font-semibold tracking-[0.16em] text-white/85 hover:text-white"
            >
              ANIKET JAIN · PORTFOLIO 2026
            </button>
          </div>

          <div className="flex h-full flex-col justify-between bg-white p-7 text-[#17202A]">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-[32px] font-bold leading-[0.98] tracking-tight text-[#17202A]">
                What Will We
                <br />
                Build Next?
              </h2>
              <span className="text-right font-mono text-[11px] leading-tight text-[#5B6674]">
                Aniket Jain
                <br />
                2026
              </span>
            </div>

            <div className="my-4 flex items-center justify-center rounded-xl bg-[#FAFBFC] py-4">
              <ContactEnvelopeMatrix className="h-36 w-44" />
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/8 pt-3 text-[12px]">
                <button
                  type="button"
                  onClick={interactive ? () => void handleCopy(PROFILE.email, 'email') : undefined}
                  tabIndex={interactive ? 0 : -1}
                  className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium text-[#2F56C9] hover:text-[#1E3A8A]"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedField === 'email' ? 'Copied email' : PROFILE.email}</span>
                </button>
                <button
                  type="button"
                  onClick={interactive ? () => void handleCopy(PROFILE.phone, 'phone') : undefined}
                  tabIndex={interactive ? 0 : -1}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#5B6674] hover:text-[#17202A]"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-3 w-3" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  <span>{copiedField === 'phone' ? 'Copied' : PROFILE.phoneDisplay}</span>
                </button>
              </div>

              <div className="flex items-center gap-4 text-[12px] font-medium text-[#3B4859]">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={interactive ? 0 : -1}
                  className="inline-flex items-center gap-0.5 hover:text-[#2F56C9]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={interactive ? 0 : -1}
                  className="inline-flex items-center gap-0.5 hover:text-[#2F56C9]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.flowshareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={interactive ? 0 : -1}
                  className="inline-flex items-center gap-0.5 hover:text-[#2F56C9]"
                >
                  <span>FlowShare</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <button
                type="button"
                onClick={interactive ? onOpenResume : undefined}
                tabIndex={interactive ? 0 : -1}
                className="flex w-full items-center justify-between rounded-lg bg-[#171B22] px-4 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#2F56C9]"
              >
                <span>Open Full Resume</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </>
      );
    }

    const noop = () => {};
    const safeGo = interactive ? onGoToPage : noop;
    const safeResume = interactive ? onOpenResume : noop;
    const safeSetFlap = interactive ? setModelFlapOpen : noop;
    const safeSetSkill = interactive ? setSkillCategory : noop;
    const safeCopy = interactive ? (val: string, field: 'email' | 'phone') => void handleCopy(val, field) : noop;

    return (
      <>
        {targetPage === 7 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 38% 42% at 16% 24%, rgba(242, 125, 118, 0.30) 0%, transparent 72%), radial-gradient(ellipse 40% 44% at 62% 76%, rgba(244, 145, 138, 0.28) 0%, transparent 72%), radial-gradient(ellipse 32% 36% at 48% 28%, rgba(246, 152, 142, 0.20) 0%, transparent 72%)',
            }}
          />
        )}

        {targetPage >= 1 && targetPage <= 5 && (
          <CoverBioSpreads page={targetPage} onGoToPage={safeGo} onOpenResume={safeResume} />
        )}

        {targetPage >= 6 && targetPage <= 11 && (
          <WorkAppsSpreads
            page={targetPage}
            modelFlapOpen={interactive && targetPage === 7 ? modelFlapOpen : false}
            setModelFlapOpen={safeSetFlap}
            onGoToPage={safeGo}
            onOpenResume={safeResume}
          />
        )}

        {targetPage >= 12 && targetPage <= 17 && (
          <StackPassionsSpreads
            page={targetPage}
            skillCategory={skillCategory}
            setSkillCategory={safeSetSkill}
          />
        )}

        {targetPage >= 18 && targetPage <= 22 && (
          <StudyConnectSpreads
            page={targetPage}
            copiedField={copiedField}
            onCopy={safeCopy}
            onGoToPage={safeGo}
            onOpenResume={safeResume}
          />
        )}
      </>
    );
  };

  // Clipped single half of any spread (`left` or `right`) using exact 200% grid alignment
  const renderClippedHalf = (targetPage: number, side: 'left' | 'right') => {
    const isBackCoverLeft = targetPage === lastPage && side === 'left';
    return (
      <div
        className={`relative h-full w-full overflow-hidden ${
          isBackCoverLeft ? 'passport-leather' : 'passport-paper'
        } ${side === 'left' ? 'rounded-l-[13px]' : 'rounded-r-[13px]'}`}
      >
        <div
          className={`absolute inset-y-0 grid w-[200%] grid-cols-2 text-[#17202A] ${
            side === 'left' ? 'left-0' : 'right-0'
          }`}
        >
          {renderSpreadColumns(targetPage, false)}
        </div>

        {/* Subtle inner spine crease shadow so both flat pages and turning faces have real depth */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 z-20 w-7 ${
            side === 'left' ? 'right-0' : 'left-0'
          }`}
          style={{
            background:
              side === 'left'
                ? 'linear-gradient(to left, rgba(15,23,42,0.16) 0%, rgba(15,23,42,0.05) 45%, transparent 100%)'
                : 'linear-gradient(to right, rgba(15,23,42,0.16) 0%, rgba(15,23,42,0.05) 45%, transparent 100%)',
          }}
        />
      </div>
    );
  };

  // Mode 1: Resting Closed Front Cover (Page 0)
  if (page === 0 && !turn) {
    return (
      <div
        className="book-stage-3d relative flex items-center justify-center"
        data-turning="idle"
      >
        <div className="relative">
          {/* Peeking die-cut section index tabs along the right edge */}
          <div
            className="absolute -right-[14px] top-10 z-0 flex flex-col gap-1.5 sm:-right-[18px]"
            aria-label="Book section tabs"
          >
            {BOOK_SECTIONS.slice(1, 7).map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => onGoToPage(sec.startPage)}
                title={`Jump to ${sec.title}`}
                aria-label={`Open ${sec.title}`}
                className="flex h-[54px] w-6 items-center justify-center rounded-r-md border border-l-0 border-black/10 text-[7.5px] font-bold tracking-wider text-[#1F2937] shadow-sm transition-transform hover:translate-x-1"
                style={{ backgroundColor: sec.tabColor }}
              >
                <span className="[writing-mode:vertical-rl] leading-none">{sec.tabLabel}</span>
              </button>
            ))}
          </div>

          {renderFrontCoverFace(true)}
        </div>
      </div>
    );
  }

  // Mode 2: Resting Closing Spread (Back Cover + White Contact Card)
  if (page === lastPage && !turn) {
    return (
      <div
        className="book-stage-3d relative w-full max-w-[820px]"
        data-turning="idle"
      >
        <div className="passport-leather relative rounded-[18px] p-[6px] shadow-[0_34px_65px_rgba(8,46,28,0.44),0_8px_20px_rgba(8,46,28,0.24)] sm:p-[7px]">
          <div className="relative grid min-h-[480px] grid-cols-1 overflow-hidden rounded-[13px] md:h-[512px] md:grid-cols-2">
            <button
              type="button"
              onClick={() => onGoToPage(0)}
              aria-label="Close book back to cover"
              className="passport-leather relative hidden h-full w-full flex-col items-center justify-between overflow-hidden rounded-l-[12px] px-8 py-9 text-white md:flex"
            >
              <div className="flex w-full justify-between text-[9px] font-semibold tracking-[0.14em] text-white/75">
                <span>BACK COVER</span>
                <span className="font-mono tabular-nums">IND</span>
              </div>
              <CoverMonogramGlyph className="h-36 w-42" subtle />
              <p className="text-[9px] font-semibold tracking-[0.16em] text-white/80">
                ANIKET JAIN · PORTFOLIO 2026
              </p>
            </button>

            <div className="flex h-full w-full flex-col justify-between bg-white p-7 text-[#17202A]">
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-display text-[32px] font-bold leading-[0.98] tracking-tight text-[#17202A]">
                  What Will We
                  <br />
                  Build Next?
                </h2>
                <span className="text-right font-mono text-[11px] leading-tight text-[#5B6674]">
                  Aniket Jain
                  <br />
                  2026
                </span>
              </div>

              <div className="my-4 flex items-center justify-center rounded-xl bg-[#FAFBFC] py-4">
                <ContactEnvelopeMatrix className="h-36 w-44" />
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/8 pt-3 text-[12px]">
                  <button
                    type="button"
                    onClick={() => void handleCopy(PROFILE.email, 'email')}
                    className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-medium text-[#2F56C9] hover:text-[#1E3A8A]"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedField === 'email' ? 'Copied email' : PROFILE.email}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopy(PROFILE.phone, 'phone')}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#5B6674] hover:text-[#17202A]"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>{copiedField === 'phone' ? 'Copied' : PROFILE.phoneDisplay}</span>
                  </button>
                </div>

                <div className="flex items-center gap-4 text-[12px] font-medium text-[#3B4859]">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 hover:text-[#2F56C9]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 hover:text-[#2F56C9]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.flowshareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 hover:text-[#2F56C9]"
                  >
                    <span>FlowShare</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="flex w-full items-center justify-between rounded-lg bg-[#171B22] px-4 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#2F56C9]"
                >
                  <span>Open Full Resume</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Mode 3: Cover Open / Close Transition (0 -> N or N -> 0)
  if (turn && turn.isCoverTransition) {
    const isOpening = turn.fromPage === 0;
    const innerPage = isOpening ? turn.toPage : turn.fromPage;

    return (
      <div
        className="book-stage-3d relative w-full max-w-[820px]"
        data-turning={`${turn.fromPage}->${turn.toPage}`}
        data-turn-dir={turn.dir}
      >
        {/* Desktop 3D swinging front cover hinged at center spine */}
        <div
          key={`cover-turn-${turn.key}`}
          className={`relative hidden h-[526px] w-full md:block ${
            isOpening ? 'cover-stage-open' : 'cover-stage-close'
          }`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Right-side open book backing + inside right page (stays under the swinging front cover) */}
          <div className="passport-leather absolute inset-y-0 left-1/2 right-0 rounded-r-[18px] p-[7px] pl-0 shadow-[0_34px_65px_rgba(8,46,28,0.42)]">
            <div className="relative h-full w-full overflow-hidden rounded-r-[13px]">
              {renderClippedHalf(innerPage, 'right')}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-0 z-30 w-24 ${
                  isOpening ? 'cast-under-next-right' : 'cast-under-prev-right'
                }`}
              />
            </div>
          </div>

          {/* Physical hinged Front Cover leaf: pebbled leather outside, innerPage left side inside */}
          <div
            onAnimationEnd={(e) => {
              if (e.target === e.currentTarget) finishTurn(turn.key);
            }}
            className={`flip-leaf-pivot ${isOpening ? 'cover-leaf-open' : 'cover-leaf-close'}`}
          >
            {/* Front Face: pebbled blue front cover */}
            <div className="flip-face flip-face-front rounded-l-[10px] rounded-r-[18px] bg-transparent shadow-[0_28px_55px_rgba(8,46,28,0.38)]">
              {renderFrontCoverFace(false)}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-l from-black/30 via-black/10 to-transparent ${
                  isOpening ? 'leaf-shade-out' : 'leaf-shade-in'
                }`}
              />
            </div>

            {/* Back Face: inside left page of the book mounted inside the left leather frame */}
            <div className="flip-face flip-face-back passport-leather rounded-l-[18px] p-[7px] pr-0 shadow-[0_28px_55px_rgba(8,46,28,0.36)]">
              <div className="relative h-full w-full overflow-hidden rounded-l-[13px]">
                {renderClippedHalf(innerPage, 'left')}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-black/28 via-black/8 to-transparent ${
                    isOpening ? 'leaf-shade-in' : 'leaf-shade-out'
                  }`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Crisp mobile fallback */}
        <div
          className={`md:hidden ${isOpening ? 'mobile-turn-next' : 'mobile-turn-prev'}`}
        >
          {isOpening ? (
            <div className="passport-leather rounded-[18px] p-[6px] shadow-[0_28px_55px_rgba(8,46,28,0.4)]">
              <div className="passport-paper relative grid min-h-[480px] grid-cols-1 overflow-hidden rounded-[13px] text-[#17202A]">
                {renderSpreadColumns(innerPage, false)}
              </div>
            </div>
          ) : (
            <div className="flex justify-center">{renderFrontCoverFace(false)}</div>
          )}
        </div>
      </div>
    );
  }

  // Mode 4: Inner Spread Double-Sided Page Turn (A -> B, both > 0)
  if (turn) {
    const isNext = turn.dir === 'next';
    const baseLeftPage = isNext ? turn.fromPage : turn.toPage;
    const baseRightPage = isNext ? turn.toPage : turn.fromPage;

    // NEXT: front face = FROM's right half, back face = TO's left half
    // PREV: front face = FROM's left half,  back face = TO's right half
    const frontSide: 'left' | 'right' = isNext ? 'right' : 'left';
    const backSide: 'left' | 'right' = isNext ? 'left' : 'right';

    return (
      <div
        className="book-stage-3d relative w-full max-w-[820px]"
        data-turning={`${turn.fromPage}->${turn.toPage}`}
        data-turn-dir={turn.dir}
      >
        <div className="passport-leather relative rounded-[18px] p-[6px] shadow-[0_34px_65px_rgba(8,46,28,0.44),0_8px_20px_rgba(8,46,28,0.24)] sm:p-[7px]">
          {/* Desktop true physical double-sided book flip (grounded leather frame, zero bleed-through!) */}
          <div className="relative hidden h-[512px] w-full md:block">
            {/* Stationary underneath LEFT half */}
            <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden rounded-l-[13px]">
              {renderClippedHalf(baseLeftPage, 'left')}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 right-0 z-30 w-28 ${
                  isNext ? 'cast-under-next-left' : 'cast-under-prev-left'
                }`}
              />
            </div>

            {/* Stationary underneath RIGHT half */}
            <div className="absolute inset-y-0 left-1/2 w-1/2 overflow-hidden rounded-r-[13px]">
              {renderClippedHalf(baseRightPage, 'right')}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-0 z-30 w-28 ${
                  isNext ? 'cast-under-next-right' : 'cast-under-prev-right'
                }`}
              />
            </div>

            {/* Center spine seam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-30 w-[1px] -translate-x-1/2 bg-black/15"
            />

            {/* Single opaque 3D turning leaf carrying FROM on its front and TO on its back */}
            <div
              key={`leaf-${turn.key}`}
              onAnimationEnd={(e) => {
                if (e.target === e.currentTarget) finishTurn(turn.key);
              }}
              className={`flip-leaf-pivot ${
                isNext ? 'flip-leaf-pivot-next' : 'flip-leaf-pivot-prev'
              }`}
            >
              {/* Front Face (visible 0° -> 90°) */}
              <div
                className={`flip-face flip-face-front ${
                  frontSide === 'right'
                    ? 'rounded-r-[13px] border-l border-black/15 shadow-[8px_0_24px_rgba(12,22,38,0.16)]'
                    : 'rounded-l-[13px] border-r border-black/15 shadow-[-8px_0_24px_rgba(12,22,38,0.16)]'
                }`}
              >
                {renderClippedHalf(turn.fromPage, frontSide)}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 leaf-shade-out ${
                    frontSide === 'right'
                      ? 'rounded-r-[13px] bg-gradient-to-l from-black/32 via-black/12 to-black/4'
                      : 'rounded-l-[13px] bg-gradient-to-r from-black/32 via-black/12 to-black/4'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 w-16 ${
                    isNext
                      ? 'right-0 rounded-r-[13px] leaf-edge-highlight-next'
                      : 'left-0 rounded-l-[13px] leaf-edge-highlight-prev'
                  }`}
                />
              </div>

              {/* Back Face (visible 90° -> 180°, completely opaque and properly oriented!) */}
              <div
                className={`flip-face flip-face-back ${
                  backSide === 'left'
                    ? 'rounded-l-[13px] border-r border-black/15 shadow-[-8px_0_24px_rgba(12,22,38,0.16)]'
                    : 'rounded-r-[13px] border-l border-black/15 shadow-[8px_0_24px_rgba(12,22,38,0.16)]'
                }`}
              >
                {renderClippedHalf(turn.toPage, backSide)}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 leaf-shade-in ${
                    backSide === 'left'
                      ? 'rounded-l-[13px] bg-gradient-to-r from-black/30 via-black/10 to-black/4'
                      : 'rounded-r-[13px] bg-gradient-to-l from-black/30 via-black/10 to-black/4'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Mobile opaque single-column turn fallback */}
          <div
            className={`passport-paper relative grid min-h-[480px] grid-cols-1 overflow-hidden rounded-[13px] text-[#17202A] md:hidden ${
              isNext ? 'mobile-turn-next' : 'mobile-turn-prev'
            }`}
          >
            {renderSpreadColumns(turn.toPage, false)}
          </div>
        </div>
      </div>
    );
  }

  // Mode 5: Resting Open 2-Page Spread (Pages 1..lastPage-1)
  return (
    <div
      className="book-stage-3d relative w-full max-w-[820px]"
      data-turning="idle"
      data-turn-dir={direction}
    >
      <div className="passport-leather relative rounded-[18px] p-[6px] shadow-[0_34px_65px_rgba(8,46,28,0.44),0_8px_20px_rgba(8,46,28,0.24)] sm:p-[7px]">
        <div className="passport-paper relative grid min-h-[480px] grid-cols-1 overflow-hidden rounded-[13px] text-[#17202A] md:h-[512px] md:grid-cols-2">
          {/* Center spine gutter shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-20 hidden w-8 -translate-x-1/2 md:block"
            style={{
              background:
                'linear-gradient(to right, rgba(17,24,39,0) 0%, rgba(17,24,39,0.09) 46%, rgba(17,24,39,0.18) 50%, rgba(17,24,39,0.07) 55%, rgba(17,24,39,0) 100%)',
            }}
          />

          {renderSpreadColumns(page, true)}
        </div>

        {/* Glossy holographic die-cut "ANIKET" sticker peeking off Bio Identity spread */}
        {page === 3 && (
          <div
            aria-hidden="true"
            className="holo-sticker pointer-events-none absolute -right-4 -bottom-5 z-30 hidden rounded-xl border border-white px-5 py-2.5 sm:block"
            style={{ transform: 'rotate(-8deg)' }}
          >
            <span className="font-display text-[26px] font-extrabold italic tracking-wide text-[#4E5A72]">
              ANIKET
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
