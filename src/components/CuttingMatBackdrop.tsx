export function CuttingMatBackdrop({ coralMood = false }: { coralMood?: boolean }) {
  const cols = Array.from({ length: 23 }, (_, i) => i + 1);
  const rows = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#2CA96A]"
      aria-hidden="true"
    >
      {/* Rich sunlit emerald cutting mat base */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 92% 84% at 50% 48%, rgba(76, 218, 138, 0.48) 0%, rgba(22, 122, 70, 0.78) 100%)',
        }}
      />

      {/* Crisp organic dappled sunlight & foliage shadows matching the reference video */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 18% 26% at 11% 22%, rgba(235, 255, 242, 0.96) 0%, rgba(164, 250, 198, 0.56) 44%, transparent 72%),
            radial-gradient(ellipse 16% 24% at 24% 12%, rgba(16, 108, 60, 0.80) 0%, transparent 66%),
            radial-gradient(ellipse 22% 30% at 32% 76%, rgba(236, 255, 244, 0.94) 0%, rgba(146, 244, 186, 0.46) 48%, transparent 72%),
            radial-gradient(ellipse 17% 22% at 13% 88%, rgba(14, 102, 56, 0.76) 0%, transparent 64%),
            radial-gradient(ellipse 20% 26% at 79% 26%, rgba(238, 255, 245, 0.94) 0%, rgba(154, 248, 192, 0.48) 46%, transparent 72%),
            radial-gradient(ellipse 18% 24% at 88% 70%, rgba(228, 255, 238, 0.88) 0%, rgba(138, 240, 182, 0.38) 50%, transparent 72%),
            radial-gradient(ellipse 19% 24% at 68% 86%, rgba(14, 106, 58, 0.76) 0%, transparent 68%),
            radial-gradient(ellipse 18% 22% at 50% 8%, rgba(16, 114, 62, 0.70) 0%, transparent 68%),
            radial-gradient(ellipse 22% 24% at 94% 10%, rgba(14, 100, 54, 0.78) 0%, transparent 66%),
            radial-gradient(ellipse 15% 24% at 4% 52%, rgba(14, 98, 54, 0.68) 0%, transparent 64%),
            radial-gradient(ellipse 18% 22% at 95% 44%, rgba(226, 255, 238, 0.68) 0%, transparent 68%)
          `,
        }}
      />

      {/* Subtle coral ambient reflection when viewing HCLTech Spread 2 */}
      {coralMood && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 46% 52% at 50% 50%, rgba(242, 125, 118, 0.16) 0%, transparent 70%)',
          }}
        />
      )}

      {/* Architectural cutting mat grid lines inset neatly inside viewport */}
      <div
        className="absolute inset-[16px] sm:inset-[26px] border border-white/45"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.25) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.25) 1px, transparent 1px),
            linear-gradient(to right, rgba(255, 255, 255, 0.10) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.10) 1px, transparent 1px)
          `,
          backgroundSize: '84px 84px, 84px 84px, 21px 21px, 21px 21px',
        }}
      >
        {/* Crosshair registration ticks */}
        <div className="absolute -top-2 left-1/2 h-4 w-[1px] -translate-x-1/2 bg-white/60" />
        <div className="absolute -bottom-2 left-1/2 h-4 w-[1px] -translate-x-1/2 bg-white/60" />
        <div className="absolute top-1/2 -left-2 h-[1px] w-4 -translate-y-1/2 bg-white/60" />
        <div className="absolute top-1/2 -right-2 h-[1px] w-4 -translate-y-1/2 bg-white/60" />

        {/* Subtle circular center protractor hairline behind the book */}
        <div className="absolute left-1/2 top-1/2 hidden h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/22 lg:block" />

        {/* Top horizontal ruler numbers */}
        <div className="absolute top-1.5 left-0 right-0 hidden justify-around font-mono text-[9px] font-medium tabular-nums text-white/75 md:flex">
          {cols.map((n) => (
            <span key={`t-${n}`}>{n}</span>
          ))}
        </div>

        {/* Bottom horizontal ruler numbers */}
        <div className="absolute bottom-1.5 left-0 right-0 hidden justify-around font-mono text-[9px] font-medium tabular-nums text-white/75 md:flex">
          {cols.map((n) => (
            <span key={`b-${n}`}>{n}</span>
          ))}
        </div>

        {/* Left vertical ruler numbers */}
        <div className="absolute left-1.5 top-5 bottom-5 hidden flex-col justify-around font-mono text-[9px] font-medium tabular-nums text-white/75 md:flex">
          {rows.map((n) => (
            <span key={`l-${n}`}>{n}</span>
          ))}
        </div>

        {/* Right vertical ruler numbers */}
        <div className="absolute right-1.5 top-5 bottom-5 hidden flex-col justify-around font-mono text-[9px] font-medium tabular-nums text-white/75 md:flex">
          {rows.map((n) => (
            <span key={`r-${n}`}>{n}</span>
          ))}
        </div>

        {/* Quiet corner cutting-mat registration mark positioned cleanly above the bottom ruler */}
        <span className="absolute bottom-6 left-7 hidden font-mono text-[9px] tracking-[0.08em] text-white/70 md:inline">
          ANIKET · PORT-2027
        </span>
      </div>

      {/* Lightweight analog speckle overlay */}
      <div className="mat-grain absolute inset-0" />
    </div>
  );
}
