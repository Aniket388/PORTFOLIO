import { ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { CuttingMatBackdrop } from './components/CuttingMatBackdrop';
import { PassportBook } from './components/PassportBook';
import { ResumeDrawer } from './components/ResumeDrawer';
import {
  BOOK_SECTIONS,
  clampSpreadPage,
  getSectionForPage,
  parsePageQuery,
  PASSPORT_SPREADS,
  TOTAL_SPREADS,
} from './data/passport';
import { useBookAudio } from './hooks/useBookAudio';

export default function App() {
  const [page, setPage] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    return parsePageQuery(window.location.search, TOTAL_SPREADS - 1);
  });
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [resumeOpen, setResumeOpen] = useState(false);

  const lastPage = TOTAL_SPREADS - 1;
  const { audioRef, audioSrc, isMuted, isPlaying, toggleMute, notifyUserTurn } = useBookAudio(
    page,
    lastPage
  );

  const goToPage = useCallback(
    (nextRaw: number) => {
      const next = clampSpreadPage(nextRaw);
      notifyUserTurn(next);
      setPage((prev) => {
        setDirection(next >= prev ? 'next' : 'prev');
        return next;
      });
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.set('page', String(next));
        window.history.replaceState({}, '', url.toString());
      }
    },
    [notifyUserTurn]
  );

  const handleNext = useCallback(() => {
    if (page < lastPage) goToPage(page + 1);
  }, [page, lastPage, goToPage]);

  const handlePrev = useCallback(() => {
    if (page > 0) goToPage(page - 1);
  }, [page, goToPage]);

  // Keyboard navigation (Left/Right arrow flips pages)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (resumeOpen) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [resumeOpen, handleNext, handlePrev]);

  useEffect(() => {
    document.body.dataset.page = String(page);
    document.body.dataset.spread = PASSPORT_SPREADS[page]?.id ?? 'cover-front';
    document.body.dataset.section = getSectionForPage(page).id;
    document.body.dataset.audioPlaying = isPlaying ? 'true' : 'false';
  }, [page, isPlaying]);

  const currentSection = getSectionForPage(page);

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-x-hidden">
      {/* Background soundtrack: starts gently on first page turn, fades out at end of book */}
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        preload="auto"
        data-testid="book-audio"
      />

      <CuttingMatBackdrop coralMood={page >= 6 && page <= 8} />

      {/* Minimal top desk controls positioned cleanly inside the cutting mat margin */}
      <header className="no-print relative z-20 flex h-16 w-full items-end justify-between gap-2 px-3 pb-1 sm:px-14">
        <button
          type="button"
          onClick={() => goToPage(0)}
          className="rounded-full bg-[#134229]/75 px-3.5 py-1.5 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-white shadow-sm transition-colors hover:bg-[#171B22] whitespace-nowrap"
        >
          ANIKET JAIN<span className="hidden sm:inline"> · PORTFOLIO</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            title={isMuted ? 'Unmute soundtrack' : 'Mute soundtrack'}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/35 bg-[#134229]/75 px-3 text-[11px] font-medium text-white shadow-sm transition-colors hover:bg-[#171B22] whitespace-nowrap"
          >
            {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{isMuted ? 'Muted' : isPlaying ? 'Playing' : 'Music'}</span>
          </button>

          <button
            type="button"
            onClick={() => setResumeOpen(true)}
            className="rounded-full border border-white/40 bg-[#134229]/82 px-4 py-1.5 text-[12px] font-semibold text-white shadow-sm transition-colors hover:bg-[#171B22] whitespace-nowrap"
          >
            Full Resume
          </button>
        </div>
      </header>

      {/* Center Stage: Tactile Flipping Book + Side Chevrons */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-5 sm:px-14 sm:py-7">
        <button
          type="button"
          onClick={handlePrev}
          disabled={page === 0}
          aria-label="Previous page"
          className={`no-print fixed left-5 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/45 bg-[#154A2E]/65 text-white shadow-lg transition-all sm:flex ${
            page === 0 ? 'pointer-events-none opacity-0' : 'hover:scale-105 hover:bg-[#171B22]'
          }`}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <PassportBook
          page={page}
          direction={direction}
          onGoToPage={goToPage}
          onOpenResume={() => setResumeOpen(true)}
        />

        <button
          type="button"
          onClick={handleNext}
          disabled={page === lastPage}
          aria-label="Next page"
          className={`no-print fixed right-5 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/45 bg-[#154A2E]/65 text-white shadow-lg transition-all sm:flex ${
            page === lastPage ? 'pointer-events-none opacity-0' : 'hover:scale-105 hover:bg-[#171B22]'
          }`}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </main>

      {/* Bottom section tab switcher + sub-page indicator dots */}
      <footer className="no-print relative z-20 flex flex-col items-center justify-center gap-1.5 px-3 pb-3">
        {/* Sub-page dots for current section */}
        <div
          className="flex items-center gap-2 rounded-full bg-[#123A24]/55 px-3 py-1"
          aria-label={`${currentSection.title} pages`}
        >
          <button
            type="button"
            onClick={handlePrev}
            disabled={page === 0}
            aria-label="Previous page"
            className="text-white/80 hover:text-white disabled:opacity-30 sm:hidden"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="font-mono text-[9.5px] font-semibold tracking-wider text-white/90">
            {currentSection.title.toUpperCase()}
          </span>
          <div className="flex items-center gap-1">
            {Array.from({ length: currentSection.pageCount }).map((_, idx) => {
              const targetPage = currentSection.startPage + idx;
              const isCurrent = targetPage === page;
              return (
                <button
                  key={targetPage}
                  type="button"
                  onClick={() => goToPage(targetPage)}
                  aria-label={`${currentSection.tabLabel} page ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    isCurrent ? 'w-4 bg-[#FDE68A]' : 'w-2 bg-white/45 hover:bg-white/80'
                  }`}
                />
              );
            })}
          </div>
          <span className="font-mono text-[9.5px] tabular-nums text-white/80">
            {page + 1}/{TOTAL_SPREADS}
          </span>
          <button
            type="button"
            onClick={handleNext}
            disabled={page === lastPage}
            aria-label="Next page"
            className="text-white/80 hover:text-white disabled:opacity-30 sm:hidden"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <nav
          aria-label="Book sections"
          className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-white/35 bg-[#123A24]/68 px-1.5 py-1 shadow-sm"
        >
          {BOOK_SECTIONS.map((sec) => {
            const active = sec.id === currentSection.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => goToPage(sec.startPage)}
                aria-label={`Go to ${sec.title}`}
                aria-current={active ? 'true' : undefined}
                title={`${sec.title} (${sec.pageCount} pages)`}
                className={`rounded-full px-2.5 py-1 text-[10.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'bg-white text-[#17202A]' : 'text-white/85 hover:text-white'
                }`}
              >
                {sec.tabLabel}
              </button>
            );
          })}
        </nav>
      </footer>

      <ResumeDrawer
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onJumpToPage={goToPage}
      />
    </div>
  );
}
