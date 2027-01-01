import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  PROFILE,
  SCENES,
  SKILL_GROUPS,
  type SceneDefinition,
  type SkillCategoryKey,
} from '../data/portfolio';

interface StoryOverlayProps {
  scene: SceneDefinition;
  isPlaying: boolean;
  onTogglePlay: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectScene: (index: number) => void;
  activeSkillCategory: SkillCategoryKey;
  onSelectSkillCategory: (key: SkillCategoryKey) => void;
  onOpenResume: () => void;
  holdProgress: number;
  holdCompleted: boolean;
  onHoldProgressChange: (p: number) => void;
  onHoldComplete: () => void;
}

export function StoryOverlay({
  scene,
  isPlaying,
  onTogglePlay,
  audioEnabled,
  onToggleAudio,
  onPrev,
  onNext,
  onSelectScene,
  activeSkillCategory,
  onSelectSkillCategory,
  onOpenResume,
  holdProgress,
  holdCompleted,
  onHoldProgressChange,
  onHoldComplete,
}: StoryOverlayProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const holdingRef = useRef(false);
  const holdStartRef = useRef(0);
  const holdBaseRef = useRef(0);

  const stopHold = () => {
    holdingRef.current = false;
    if (holdTimerRef.current !== null) {
      cancelAnimationFrame(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopHold();
  }, [scene.id]);

  const startHold = () => {
    if (holdCompleted || scene.id !== 'connect') return;
    holdingRef.current = true;
    holdStartRef.current = performance.now();
    holdBaseRef.current = holdProgress;

    const step = () => {
      if (!holdingRef.current) return;
      const elapsed = performance.now() - holdStartRef.current;
      const next = Math.min(1, holdBaseRef.current + elapsed / 1400);
      onHoldProgressChange(next);
      if (next >= 1) {
        stopHold();
        onHoldComplete();
        return;
      }
      holdTimerRef.current = requestAnimationFrame(step);
    };
    holdTimerRef.current = requestAnimationFrame(step);
  };

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback ignored cleanly in restricted environments
    }
    setCopiedField(field);
    window.setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2000);
  };

  const filteredSkills =
    activeSkillCategory === 'all'
      ? SKILL_GROUPS.flatMap((g) => g.items)
      : SKILL_GROUPS.find((g) => g.key === activeSkillCategory)?.items ?? [];

  const circumference = 2 * Math.PI * 24;
  const strokeDashoffset = circumference * (1 - (holdCompleted ? 1 : holdProgress));

  return (
    <main className="no-print pointer-events-none fixed inset-0 z-20 flex flex-col justify-end pt-16">
      {/* Subtle chapter hint floating just beneath the header, never obscuring the center sky */}
      {scene.interactionHint && (
        <div className="pointer-events-none absolute top-[74px] left-1/2 w-full max-w-[92vw] -translate-x-1/2 px-3 text-center">
          <p className="text-[11px] sm:text-[12px] leading-snug tracking-wide text-[#9BAAC4]/90">
            {scene.interactionHint}
          </p>
        </div>
      )}

      {/* Lower-third editorial story stage */}
      <div className="story-copy-scrim pointer-events-auto w-full px-5 pb-4 pt-14 sm:px-8 sm:pb-6">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-5">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end lg:gap-10">
            {/* Primary chapter copy */}
            <div className="max-w-[700px]">
              <p className="mb-1.5 text-[12px] font-medium tracking-[0.04em] text-[#9BAAC4]">
                <span className="font-mono tabular-nums text-[#E8C170]">{scene.chapterLabel}</span>
                <span className="mx-2 text-white/25" aria-hidden="true">·</span>
                <span>{scene.kicker}</span>
              </p>

              <h1
                className="font-display font-semibold leading-[1.06] tracking-tight text-[#F7F3E8]"
                style={{
                  fontSize: 'clamp(2.1rem, 4.6vw, 3.8rem)',
                  textWrap: 'balance',
                }}
              >
                {scene.title}
              </h1>

              <p className="mt-2.5 max-w-[64ch] text-[14px] leading-[1.6] text-[#CBD5E1] sm:text-[15px]">
                {scene.subtitle}
              </p>

              {scene.techLine && (
                <p className="mt-2.5 text-[12px] font-medium tracking-wide text-[#A3D2F8]">
                  {scene.techLine}
                </p>
              )}

              {scene.highlights && scene.highlights.length > 0 && (
                <ul className="mt-2.5 flex flex-col gap-1 text-[13px] text-[#E6EBF5] sm:flex-row sm:flex-wrap sm:gap-x-5">
                  {scene.highlights.map((h) => (
                    <li key={h} className="whitespace-nowrap">
                      {h}
                    </li>
                  ))}
                </ul>
              )}

              {/* Scene 8: Interactive Skill Orbital Filters */}
              {scene.id === 'skills' && (
                <div className="mt-3.5 flex flex-col gap-2.5">
                  <div
                    role="tablist"
                    aria-label="Filter technical skills by category"
                    className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-white/12 bg-[#080E1E]/95 p-1"
                  >
                    {[
                      { key: 'all' as const, label: 'All' },
                      ...SKILL_GROUPS.map((g) => ({ key: g.key, label: g.label })),
                    ].map((tab) => {
                      const active = activeSkillCategory === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => onSelectSkillCategory(tab.key)}
                          className={`rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#E8C170] text-[#0B0F1A]'
                              : 'text-[#C2CFE3] hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                  <p
                    className="max-w-[70ch] text-[13px] leading-[1.65] text-[#E2E8F0]"
                    data-testid="active-skills-list"
                  >
                    {filteredSkills.join(' · ')}
                  </p>
                </div>
              )}

              {/* Scene 10: Direct contact actions */}
              {scene.id === 'connect' && (
                <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
                  <button
                    type="button"
                    onClick={() => void handleCopy(PROFILE.email, 'email')}
                    className="inline-flex items-center gap-1.5 font-mono text-[#E8C170] transition-colors hover:text-[#FFF0C4] whitespace-nowrap"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied email</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{PROFILE.email}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopy(PROFILE.phone, 'phone')}
                    className="inline-flex items-center gap-1.5 font-mono text-[#A3D2F8] transition-colors hover:text-white whitespace-nowrap"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied phone</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{PROFILE.phoneDisplay}</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Scene-level CTA links */}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {scene.id === 'prelude' && (
                  <>
                    <button
                      type="button"
                      onClick={onNext}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#E8C170] px-4 py-2 text-[13px] font-semibold text-[#0B0F1A] transition-colors hover:bg-[#F3D999] whitespace-nowrap shrink-0"
                    >
                      <span>Begin Story</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onOpenResume}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-[13px] font-medium text-[#E9EEF8] transition-colors hover:border-[#E8C170]/60 hover:text-[#E8C170] whitespace-nowrap shrink-0"
                    >
                      <span>View Complete Profile</span>
                    </button>
                  </>
                )}

                {scene.links?.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8C170]/45 bg-[#0C1326]/90 px-4 py-2 text-[13px] font-medium text-[#F3D999] transition-colors hover:bg-[#E8C170] hover:text-[#0B0F1A] whitespace-nowrap shrink-0"
                  >
                    <span>{link.label}</span>
                    {link.external && <ArrowUpRight className="h-3.5 w-3.5" />}
                  </a>
                ))}
              </div>
            </div>

            {/* Right flank: Either quantitative proof strip OR Scene 10 Hold-to-Connect ring */}
            <div className="shrink-0">
              {scene.id === 'connect' ? (
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onPointerDown={startHold}
                    onPointerUp={stopHold}
                    onPointerLeave={stopHold}
                    onPointerCancel={stopHold}
                    onClick={() => {
                      if (!holdCompleted && holdProgress < 0.05) {
                        onHoldProgressChange(1);
                        onHoldComplete();
                      }
                    }}
                    aria-label={
                      holdCompleted
                        ? 'Constellation converged in gold'
                        : 'Hold to converge constellation into gold'
                    }
                    className="group relative flex h-16 w-16 touch-none select-none items-center justify-center rounded-full border border-[#E8C170]/35 bg-[#080E1E]/95 transition-transform active:scale-95"
                  >
                    <svg className="absolute inset-0 h-16 w-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
                      <circle
                        cx="32"
                        cy="32"
                        r="24"
                        fill="none"
                        stroke="rgba(232,193,112,0.18)"
                        strokeWidth="2.5"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="24"
                        fill="none"
                        stroke="#E8C170"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                      />
                    </svg>
                    <span className="text-[11px] font-semibold tracking-wide text-[#F3D999]">
                      {holdCompleted ? 'Gold' : 'Hold'}
                    </span>
                  </button>
                  <div className="max-w-[190px] text-[12px] leading-[1.45] text-[#CBD5E1]">
                    <p className="font-semibold text-[#F5EFE0]">
                      {holdCompleted ? 'Constellation united' : 'Hold to ignite'}
                    </p>
                    <p className="text-[#9BAAC4]">
                      {holdCompleted
                        ? 'Ready to build together — reach out anytime.'
                        : 'Converges the blue & gold dots into one core.'}
                    </p>
                  </div>
                </div>
              ) : (
                scene.metrics &&
                scene.metrics.length > 0 && (
                  <dl className="grid grid-cols-2 gap-x-8 gap-y-3 border-t border-white/12 pt-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    {scene.metrics.map((m) => (
                      <div key={m.label}>
                        <dt className="text-[11px] font-medium tracking-wide text-[#9BAAC4]">
                          {m.label}
                        </dt>
                        <dd className="font-mono text-[19px] font-medium tabular-nums text-[#F5EFE0] sm:text-[21px]">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )
              )}
            </div>
          </div>

          {/* Unified Compact Bottom Chapter Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.10] pt-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous chapter"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#080E1E]/90 text-[#E9EEF8] transition-colors hover:border-[#E8C170]/60 hover:text-[#E8C170]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next chapter"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#080E1E]/90 text-[#E9EEF8] transition-colors hover:border-[#E8C170]/60 hover:text-[#E8C170]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'Pause story autoplay' : 'Play story autoplay'}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-[#080E1E]/90 px-3 text-[12px] font-medium text-[#E9EEF8] transition-colors hover:border-[#E8C170]/60 hover:text-[#E8C170] whitespace-nowrap shrink-0"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Autoplay'}</span>
              </button>
            </div>

            {/* Chapter index dots */}
            <nav aria-label="Story chapters" className="hidden items-center gap-1.5 sm:flex">
              {SCENES.map((item) => {
                const isActive = item.index === scene.index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectScene(item.index)}
                    aria-label={`Chapter ${item.index}: ${item.shortLabel}`}
                    aria-current={isActive ? 'step' : undefined}
                    title={`${item.index}. ${item.shortLabel}`}
                    className={`group flex h-8 items-center justify-center px-1 transition-all`}
                  >
                    <span
                      className={`block rounded-full transition-all ${
                        isActive
                          ? 'h-1.5 w-6 bg-[#E8C170]'
                          : 'h-1.5 w-1.5 bg-white/30 group-hover:bg-[#A3D2F8]'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <span className="font-mono text-[12px] tabular-nums text-[#9BAAC4] sm:hidden">
                {scene.index}/{SCENES.length}
              </span>
              <button
                type="button"
                onClick={onToggleAudio}
                aria-label={audioEnabled ? 'Mute ambient audio' : 'Enable ambient audio'}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  audioEnabled
                    ? 'border-[#E8C170]/50 bg-[#E8C170]/15 text-[#F3D999]'
                    : 'border-white/15 bg-[#080E1E]/90 text-[#CBD5E1] hover:border-white/35'
                }`}
              >
                {audioEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                <span>{audioEnabled ? 'Sound On' : 'Sound'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
