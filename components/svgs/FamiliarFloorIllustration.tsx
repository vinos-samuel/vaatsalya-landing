export default function FamiliarFloorIllustration() {
  return (
    <svg
      viewBox="0 0 360 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Bathroom tiles - floor */}
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={80 + col * 50}
            y={200 + row * 40}
            width="48"
            height="38"
            rx="1"
            stroke="#2D5240"
            strokeWidth="1"
            fill={row === 2 && col === 1 ? "#C4733A" : "#EDE8DF"}
            fillOpacity={row === 2 && col === 1 ? "0.3" : "0.5"}
          />
        ))
      )}

      {/* Wet floor mark */}
      <ellipse cx="145" cy="278" rx="18" ry="8" fill="#4A7C59" fillOpacity="0.25" />
      <text x="135" y="282" fontSize="9" fill="#2D5240" fontFamily="sans-serif" opacity="0.7">wet</text>

      {/* Figure fallen / at risk */}
      <circle cx="180" cy="155" r="22" stroke="#C4733A" strokeWidth="2.5" fill="#F7F3EC" />
      {/* unsteady arms */}
      <path
        d="M180 177 Q178 200 175 215"
        stroke="#C4733A"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M176 188 Q158 192 148 195"
        stroke="#C4733A"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M178 188 Q196 185 208 182"
        stroke="#C4733A"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* legs splayed / slipping */}
      <path
        d="M173 215 L155 240 M177 215 L192 238"
        stroke="#C4733A"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Motion lines — unsteady */}
      <path d="M208 148 Q215 145 218 150" stroke="#C4733A" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <path d="M210 156 Q218 154 220 160" stroke="#C4733A" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <path d="M208 164 Q216 163 218 169" stroke="#C4733A" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />

      {/* Grab bar (missing — shown as dotted outline) */}
      <rect
        x="240"
        y="175"
        width="70"
        height="14"
        rx="7"
        stroke="#2D5240"
        strokeWidth="2"
        strokeDasharray="5 3"
        fill="none"
        opacity="0.4"
      />
      <text x="245" y="197" fontSize="8" fill="#2D5240" fontFamily="sans-serif" opacity="0.5">no grab bar</text>

      {/* Step threshold hazard */}
      <path
        d="M70 200 L70 190 L120 190 L120 200"
        stroke="#C4733A"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="#C4733A"
        fillOpacity="0.15"
      />
      <text x="72" y="188" fontSize="8" fill="#C4733A" fontFamily="sans-serif">step</text>

      {/* Dim light indicator */}
      <circle cx="180" cy="80" r="20" stroke="#D4954A" strokeWidth="2" fill="#D4954A" fillOpacity="0.1" />
      <circle cx="180" cy="80" r="8" fill="#D4954A" fillOpacity="0.3" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <line
          key={i}
          x1={180 + 12 * Math.cos((angle * Math.PI) / 180)}
          y1={80 + 12 * Math.sin((angle * Math.PI) / 180)}
          x2={180 + 16 * Math.cos((angle * Math.PI) / 180)}
          y2={80 + 16 * Math.sin((angle * Math.PI) / 180)}
          stroke="#D4954A"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.5"
        />
      ))}
      <text x="165" y="115" fontSize="8" fill="#D4954A" fontFamily="sans-serif">dim light</text>

      {/* Wall */}
      <rect x="70" y="60" width="220" height="145" rx="2" stroke="#2D5240" strokeWidth="1.5" fill="none" opacity="0.3" />
    </svg>
  );
}
