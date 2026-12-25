export function SoundwaveHorizon({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 180"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M0 90 Q 120 38, 240 90 T 480 90 T 720 90 T 960 90 T 1200 90 T 1440 90"
        stroke="url(#wave-gold-a)"
        strokeWidth="1"
      />
      <path
        d="M0 90 Q 160 148, 320 90 T 640 90 T 960 90 T 1280 90 T 1440 90"
        stroke="url(#wave-gold-b)"
        strokeWidth="1"
      />
      <path
        d="M0 90 Q 90 62, 180 90 T 360 90 T 540 90 T 720 90 T 900 90 T 1080 90 T 1260 90 T 1440 90"
        stroke="url(#wave-red-a)"
        strokeWidth="0.75"
      />
      <defs>
        <linearGradient id="wave-gold-a" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C9A45C" stopOpacity="0" />
          <stop offset="30%" stopColor="#C9A45C" stopOpacity="0.32" />
          <stop offset="70%" stopColor="#E2C07A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#C9A45C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="wave-gold-b" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C9A45C" stopOpacity="0" />
          <stop offset="50%" stopColor="#C9A45C" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#C9A45C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="wave-red-a" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9E1F28" stopOpacity="0" />
          <stop offset="45%" stopColor="#B82934" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#9E1F28" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SubtleWaveformRule() {
  const heights = [6, 12, 8, 18, 10, 24, 14, 10, 20, 12, 6, 14, 26, 18, 10, 16, 8, 14, 6];
  return (
    <div aria-hidden="true" className="flex h-7 items-center gap-[3px] opacity-65">
      {heights.map((h, idx) => (
        <span
          key={idx}
          className="w-[1.5px] rounded-full bg-gradient-to-t from-[#C9A45C]/30 via-[#C9A45C] to-[#E2C07A]/60"
          style={{ height: `${h}px` }}
        />
      ))}
    </div>
  );
}
