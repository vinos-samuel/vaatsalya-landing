export default function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 620 640"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        {/* Warm radial glow — amber centered between figures */}
        <radialGradient id="warmGlow" cx="58%" cy="62%" r="45%" fx="58%" fy="62%">
          <stop offset="0%" stopColor="#C4733A" stopOpacity="0.28" />
          <stop offset="45%" stopColor="#D4954A" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#F7F3EC" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Background fill */}
      <rect width="620" height="640" fill="#F7F3EC" />

      {/* Radial warm glow */}
      <ellipse cx="370" cy="400" rx="290" ry="270" fill="url(#warmGlow)" />

      {/* Outer concentric circle */}
      <circle cx="400" cy="290" r="265" stroke="#2D5240" strokeWidth="0.8" opacity="0.18" />
      {/* Inner concentric circle */}
      <circle cx="400" cy="290" r="185" stroke="#2D5240" strokeWidth="0.8" opacity="0.18" />

      {/* ── Standing figure (adult child) — left ── */}
      {/* Head */}
      <circle cx="170" cy="245" r="44" stroke="#2D5240" strokeWidth="2" />
      {/* Subtle hair line inside head */}
      <path d="M148 218 Q170 210 192 220" stroke="#2D5240" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5" />
      {/* Body — two lines forming a slim upright silhouette */}
      <path
        d="M148 288 C140 340 130 430 118 580"
        stroke="#2D5240" strokeWidth="2" strokeLinecap="round" fill="none"
      />
      <path
        d="M192 288 C198 340 202 430 208 580"
        stroke="#2D5240" strokeWidth="2" strokeLinecap="round" fill="none"
      />
      {/* Arm reaching toward elderly figure */}
      <path
        d="M192 340 Q250 370 298 395"
        stroke="#2D5240" strokeWidth="2" strokeLinecap="round" fill="none"
      />

      {/* ── Elderly figure — right, seated/wrapped ── */}
      {/* Head — slightly smaller, lower */}
      <circle cx="410" cy="415" r="42" stroke="#2D5240" strokeWidth="2" />
      {/* Head wrap / scarf arc inside */}
      <path
        d="M378 400 Q410 388 442 400"
        stroke="#2D5240" strokeWidth="1.5" strokeLinecap="round" fill="none"
      />
      {/* Shawl / wrapped body — wide rounded shape */}
      <path
        d="M368 455 C330 480 295 520 288 580"
        stroke="#2D5240" strokeWidth="2" strokeLinecap="round" fill="none"
      />
      <path
        d="M452 455 C490 480 510 525 514 580"
        stroke="#2D5240" strokeWidth="2" strokeLinecap="round" fill="none"
      />
      {/* Bottom of shawl — curved hem */}
      <path
        d="M288 580 Q400 610 514 580"
        stroke="#2D5240" strokeWidth="2" strokeLinecap="round" fill="none"
      />
      {/* Inner shawl fold */}
      <path
        d="M355 470 Q410 488 465 470"
        stroke="#2D5240" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.5"
      />

      {/* ── Connection point — terracotta dot where arm meets shawl ── */}
      <circle cx="302" cy="396" r="8" fill="#C4733A" />

      {/* Small terracotta arc below — warmth/connection symbol */}
      <path
        d="M315 420 Q340 438 368 422"
        stroke="#C4733A" strokeWidth="1.8" strokeLinecap="round" fill="none"
      />
    </svg>
  );
}
