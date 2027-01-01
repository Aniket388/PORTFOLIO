import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { getSceneIndexById, PROFILE, type SceneKind } from '../data/portfolio';

interface TopBarProps {
  activeSceneId: SceneKind;
  onSelectScene: (index: number) => void;
  onOpenResume: () => void;
}

const NAV_ITEMS: Array<{ label: string; target: SceneKind; matchIds: SceneKind[] }> = [
  { label: 'Prelude', target: 'prelude', matchIds: ['prelude', 'summary'] },
  { label: 'Experience', target: 'experience', matchIds: ['experience'] },
  { label: 'Projects', target: 'astro', matchIds: ['astro', 'truthguard', 'attendance', 'flowshare'] },
  { label: 'Skills', target: 'skills', matchIds: ['skills'] },
  { label: 'Education', target: 'education', matchIds: ['education'] },
];

export function TopBar({ activeSceneId, onSelectScene, onOpenResume }: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="no-print fixed top-0 left-0 right-0 z-30 border-b border-white/[0.10] bg-[#040711]/88">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#prelude"
          onClick={(e) => {
            e.preventDefault();
            onSelectScene(1);
            setMobileMenuOpen(false);
          }}
          className="font-display text-[22px] font-semibold tracking-tight text-[#F5EFE0] transition-colors hover:text-[#E8C170] whitespace-nowrap shrink-0"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-[14px] font-medium">
          {NAV_ITEMS.map((item) => {
            const isActive = item.matchIds.includes(activeSceneId);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectScene(getSceneIndexById(item.target))}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#E8C170]' : 'text-[#C2CFE3] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#E8C170]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + compact mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="rounded-lg border border-[#E8C170]/50 bg-[#E8C170] px-4 py-2 text-[13px] font-semibold text-[#0B0F1A] transition-colors hover:bg-[#F3D999] whitespace-nowrap shrink-0"
          >
            Full Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-[#E9EEF8] transition-colors hover:border-[#E8C170]/50 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#050914] px-5 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.matchIds.includes(activeSceneId);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    onSelectScene(getSceneIndexById(item.target));
                    setMobileMenuOpen(false);
                  }}
                  className={`flex h-11 items-center justify-between border-b border-white/[0.06] text-left text-[15px] font-medium last:border-b-0 ${
                    isActive ? 'text-[#E8C170]' : 'text-[#D6DFEE]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-[12px] text-[#E8C170]">Current</span>}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
