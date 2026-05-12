export default function NRIFamilyIllustration() {
  return (
    <svg
      viewBox="0 0 420 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Left side — parent in India */}
      {/* House */}
      <path d="M40 160 L100 110 L160 160 L160 240 L40 240 Z" stroke="#2D5240" strokeWidth="2" fill="#EDE8DF" fillOpacity="0.6" />
      <rect x="80" y="190" width="40" height="50" rx="3" stroke="#2D5240" strokeWidth="1.5" fill="#C4B89A" fillOpacity="0.4" />

      {/* Parent figure */}
      <circle cx="100" cy="140" r="14" stroke="#C4733A" strokeWidth="2" fill="#F7F3EC" />
      <path d="M100 154 L100 185 M96 165 L85 175 M104 165 L115 175 M97 185 L90 205 M103 185 L108 205"
        stroke="#C4733A" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* white hair */}
      <path d="M88 136 Q88 128 100 126 Q112 128 112 136" stroke="#C4733A" strokeWidth="1.5" fill="none" />

      {/* India label */}
      <text x="72" y="255" fontSize="10" fill="#2D5240" fontFamily="sans-serif" fontWeight="500">Mumbai</text>
      <circle cx="68" cy="251" r="4" fill="#C4733A" />

      {/* Right side — NRI child abroad */}
      {/* City skyline silhouette */}
      <rect x="285" y="180" width="20" height="60" rx="2" fill="#2D5240" fillOpacity="0.15" stroke="#2D5240" strokeWidth="1.5" />
      <rect x="310" y="160" width="25" height="80" rx="2" fill="#2D5240" fillOpacity="0.15" stroke="#2D5240" strokeWidth="1.5" />
      <rect x="340" y="170" width="18" height="70" rx="2" fill="#2D5240" fillOpacity="0.15" stroke="#2D5240" strokeWidth="1.5" />
      <rect x="363" y="185" width="22" height="55" rx="2" fill="#2D5240" fillOpacity="0.15" stroke="#2D5240" strokeWidth="1.5" />

      {/* NRI figure with phone */}
      <circle cx="325" cy="130" r="16" stroke="#2D5240" strokeWidth="2" fill="#F7F3EC" />
      <path d="M325 146 L325 185 M320 160 L308 168 M330 160 L342 168 M322 185 L315 205 M328 185 L333 205"
        stroke="#2D5240" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Phone in hand */}
      <rect x="342" y="163" width="12" height="18" rx="2" stroke="#2D5240" strokeWidth="1.5" fill="#4A7C59" fillOpacity="0.3" />
      <line x1="345" y1="168" x2="351" y2="168" stroke="#2D5240" strokeWidth="1" />
      <line x1="345" y1="172" x2="351" y2="172" stroke="#2D5240" strokeWidth="1" />
      <line x1="345" y1="176" x2="349" y2="176" stroke="#2D5240" strokeWidth="1" />

      {/* Singapore label */}
      <text x="298" y="220" fontSize="10" fill="#2D5240" fontFamily="sans-serif" fontWeight="500">Singapore</text>
      <circle cx="294" cy="216" r="4" fill="#2D5240" />

      {/* Connection arc — the bridge */}
      <path
        d="M160 175 Q210 80 285 155"
        stroke="#4A7C59"
        strokeWidth="2"
        strokeDasharray="6 4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Vaatsalya logo mark at midpoint of arc */}
      <circle cx="210" cy="115" r="18" fill="#1C3A2E" fillOpacity="0.9" />
      <text x="203" y="120" fontSize="9" fill="#F7F3EC" fontFamily="serif" fontWeight="500">वात्</text>

      {/* Worry/anxiety small icons floating from NRI */}
      <path d="M315 110 Q310 100 315 92 Q320 84 316 78" stroke="#C4733A" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5" />
      <path d="M330 108 Q326 98 330 90 Q334 82 330 76" stroke="#C4733A" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.35" />

      {/* Peace check mark emerging after Vaatsalya */}
      <path d="M248 125 L255 133 L268 118" stroke="#4A7C59" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
