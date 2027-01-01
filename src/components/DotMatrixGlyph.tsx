/**
 * Pure SVG dot-matrix halftone motifs matching the tactile rounded-square pixel style
 * from the Builder Passport reference video.
 */

export function CoverMonogramGlyph({ className = 'w-44 h-44', subtle = false }: { className?: string; subtle?: boolean }) {
  // Stylized geometric "A" / double-chevron ribbon silhouette on a 15x13 dot grid
  const pattern = [
    '000001111100000',
    '000011111110000',
    '000111101111000',
    '001111000111100',
    '011110000011110',
    '011100011001110',
    '111100111101111',
    '111111111111111',
    '111111111111111',
    '111100000001111',
    '111100000001111',
    '111000000000111',
    '011000000000110',
  ];

  return (
    <svg
      viewBox="0 0 150 130"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      {pattern.map((row, r) =>
        row.split('').map((cell, c) => {
          if (cell !== '1') return null;
          // Subtle diagonal fade/halftone size variance like embossed foil dots
          const edge = r === 0 || r === 12 || c === 0 || c === 14 ? 0.72 : 1;
          const diagFade = Math.max(0.42, 1 - Math.abs(r - 6) * 0.055);
          const s = 7.4 * edge;
          const x = c * 10 + (10 - s) / 2;
          const y = r * 10 + (10 - s) / 2;
          return (
            <rect
              key={`${r}-${c}`}
              x={x}
              y={y}
              width={s}
              height={s}
              rx={1.8}
              fill={subtle ? '#E6ECFF' : '#FFFFFF'}
              opacity={subtle ? diagFade * 0.36 : diagFade * 0.96}
            />
          );
        })
      )}
    </svg>
  );
}

export function PortraitDotMatrix({ className = 'w-24 h-28' }: { className?: string }) {
  // Stylized passport halftone bust portrait silhouette on a 12x14 grid
  const rows = [
    '000011110000',
    '000111111000',
    '001111111100',
    '001110011100',
    '001111111100',
    '000111111000',
    '000011110000',
    '000001100000',
    '000111111000',
    '001111111100',
    '011111111110',
    '111111111111',
    '111111111111',
    '111111111111',
  ];

  return (
    <svg viewBox="0 0 120 140" className={className} aria-hidden="true">
      {rows.map((row, r) =>
        row.split('').map((cell, c) => {
          const filled = cell === '1';
          const grad = 0.25 + (1 - c / 12) * 0.5 + (r / 14) * 0.25;
          return (
            <circle
              key={`${r}-${c}`}
              cx={c * 10 + 5}
              cy={r * 10 + 5}
              r={filled ? 3.8 : 1.0}
              fill={filled ? '#4A6FE0' : '#CBD7FA'}
              opacity={filled ? Math.min(0.95, grad) : 0.45}
            />
          );
        })
      )}
    </svg>
  );
}

export function ContactEnvelopeMatrix({ className = 'w-44 h-36' }: { className?: string }) {
  // Charming dark-dot-matrix sparkle/gift box motif echoing the closing spread of the recording
  const rows = [
    '000011000110000',
    '000100101001000',
    '000011111110000',
    '001111111111100',
    '001111010111100',
    '001111010111100',
    '000111010111000',
    '000111111111000',
    '000111010111000',
    '000111010111000',
    '000111010111000',
    '000111111111000',
  ];

  return (
    <svg viewBox="0 0 180 144" className={className} aria-hidden="true">
      {/* Subtle light background grid dots */}
      {Array.from({ length: 12 }).map((_, r) =>
        Array.from({ length: 15 }).map((__, c) => (
          <rect
            key={`bg-${r}-${c}`}
            x={c * 12 + 3.5}
            y={r * 12 + 3.5}
            width={4.2}
            height={4.2}
            rx={1}
            fill="#E5E9F0"
          />
        ))
      )}
      {rows.map((row, r) =>
        row.split('').map((cell, c) => {
          if (cell !== '1') return null;
          const isRibbon = c === 7 || r === 3;
          return (
            <rect
              key={`fg-${r}-${c}`}
              x={c * 12 + 1.5}
              y={r * 12 + 1.5}
              width={8.4}
              height={8.4}
              rx={1.8}
              fill={isRibbon ? '#2A3342' : '#4E5868'}
              opacity={r < 2 ? 0.8 : 0.92}
            />
          );
        })
      )}
    </svg>
  );
}

export function BarcodeMark({ code = 'ASTRO-100MB-2026' }: { code?: string }) {
  const widths = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2];
  let x = 0;
  return (
    <div className="inline-flex flex-col items-start gap-1" aria-hidden="true">
      <svg viewBox="0 0 112 28" className="h-7 w-28" fill="#17202A">
        {widths.map((w, idx) => {
          const rectX = x;
          x += w + 1.6;
          return idx % 2 === 0 ? (
            <rect key={idx} x={rectX} y={0} width={w} height={28} />
          ) : null;
        })}
      </svg>
      <span className="font-mono text-[8px] tracking-[0.18em] text-[#5B6674]">{code}</span>
    </div>
  );
}
