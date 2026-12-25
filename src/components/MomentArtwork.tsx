interface MomentArtworkProps {
  type: 'arena' | 'stage' | 'community';
}

export function MomentArtwork({ type }: MomentArtworkProps) {
  if (type === 'arena') {
    return (
      <div className="relative h-44 w-full overflow-hidden border-b border-[#222F4A]/80 bg-gradient-to-br from-[#0E1628] via-[#13192C] to-[#231015]">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 180"
          className="h-full w-full"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Abstract energy arcs evoking an exhibition match */}
          <path d="M-20 155 Q 150 20, 420 120" stroke="#C9A45C" strokeOpacity="0.45" strokeWidth="1.25" />
          <path d="M-20 170 Q 170 40, 420 140" stroke="#9E1F28" strokeOpacity="0.55" strokeWidth="1.5" />
          <path d="M-20 185 Q 190 60, 420 155" stroke="#C9A45C" strokeOpacity="0.22" strokeWidth="1" />
          <circle cx="290" cy="72" r="46" stroke="#C9A45C" strokeOpacity="0.28" strokeWidth="1" />
          <circle cx="290" cy="72" r="24" stroke="#E2C07A" strokeOpacity="0.4" strokeWidth="1" />
          <line x1="0" y1="145" x2="400" y2="145" stroke="#F4F0E8" strokeOpacity="0.08" strokeWidth="1" />
          <line x1="290" y1="0" x2="290" y2="180" stroke="#F4F0E8" strokeOpacity="0.06" strokeWidth="1" />
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1526] via-transparent to-transparent"
        />
      </div>
    );
  }

  if (type === 'stage') {
    const bars = [14, 24, 18, 36, 52, 40, 62, 48, 34, 58, 44, 30, 46, 28, 18, 38, 22, 16];
    return (
      <div className="relative h-44 w-full overflow-hidden border-b border-[#222F4A]/80 bg-gradient-to-br from-[#0D1526] via-[#121D33] to-[#1A160E]">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 180"
          className="h-full w-full"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Abstract spotlight beams and voice waveform */}
          <polygon points="200,-10 70,180 330,180" fill="url(#stage-spot)" />
          <line x1="40" y1="115" x2="360" y2="115" stroke="#C9A45C" strokeOpacity="0.2" strokeWidth="1" />
          {bars.map((height, i) => {
            const x = 68 + i * 15;
            return (
              <rect
                key={i}
                x={x}
                y={115 - height / 2}
                width="3"
                height={height}
                rx="1.5"
                fill={i % 3 === 0 ? '#E2C07A' : '#C9A45C'}
                fillOpacity={i % 2 === 0 ? '0.68' : '0.35'}
              />
            );
          })}
          <defs>
            <linearGradient id="stage-spot" x1="200" y1="0" x2="200" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E2C07A" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#E2C07A" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1526] via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden border-b border-[#222F4A]/80 bg-gradient-to-br from-[#0F172A] via-[#131C31] to-[#1E131B]">
      <svg
        aria-hidden="true"
        viewBox="0 0 400 180"
        className="h-full w-full"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Intersecting rings evoking human connection across communities */}
        <circle cx="155" cy="90" r="56" stroke="#C9A45C" strokeOpacity="0.45" strokeWidth="1.25" />
        <circle cx="155" cy="90" r="34" stroke="#C9A45C" strokeOpacity="0.2" strokeWidth="1" />
        <circle cx="245" cy="90" r="56" stroke="#B82934" strokeOpacity="0.48" strokeWidth="1.25" />
        <circle cx="245" cy="90" r="34" stroke="#E2C07A" strokeOpacity="0.28" strokeWidth="1" />
        <circle cx="200" cy="90" r="4" fill="#E2C07A" fillOpacity="0.85" />
        <line x1="20" y1="90" x2="380" y2="90" stroke="#F4F0E8" strokeOpacity="0.08" strokeWidth="1" />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1526] via-transparent to-transparent"
      />
    </div>
  );
}
