export function StreetFoodIllustration({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#FFF1F5] via-[#FCE4EC] to-[#F8BBD0]/60 dark:from-[#2B1B24] dark:via-[#24161E] dark:to-[#3A202D] flex items-center justify-center ${className}`}
      role="img"
      aria-label="Illustrated street food platter with tacos, steamed bao bun, and crispy samosas"
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full object-cover"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="streetGlow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F8BBD0" stopOpacity="0.2" />
          </radialGradient>
        </defs>

        <rect width="400" height="300" fill="url(#streetGlow)" />

        {/* Ceramic serving plate */}
        <ellipse cx="200" cy="175" rx="142" ry="86" fill="#FFFFFF" stroke="#F48FB1" strokeWidth="2.5" />
        <ellipse cx="200" cy="175" rx="118" ry="68" fill="#FFF8FA" stroke="#F8BBD0" strokeWidth="1.5" strokeDasharray="5 5" />

        {/* Steamed Bao Bun (left) */}
        <g transform="translate(96, 132)">
          <ellipse cx="38" cy="48" rx="34" ry="14" fill="#FCE4EC" />
          <path
            d="M8 42 C8 16, 68 16, 68 42 C68 50, 8 50, 8 42 Z"
            fill="#FFFDF9"
            stroke="#E75480"
            strokeWidth="2"
          />
          <path d="M22 28 Q38 18 54 28" fill="none" stroke="#F48FB1" strokeWidth="2" strokeLinecap="round" />
          <circle cx="38" cy="24" r="2.2" fill="#E75480" />
          <circle cx="30" cy="27" r="1.8" fill="#E75480" />
          <circle cx="46" cy="27" r="1.8" fill="#E75480" />
        </g>

        {/* Crispy Samosa / Chaats (top right) */}
        <g transform="translate(222, 108)">
          <path
            d="M36 8 L70 60 Q72 66 64 66 L8 66 Q0 66 2 60 Z"
            fill="#F6C87A"
            stroke="#C97A2E"
            strokeWidth="2"
          />
          <path d="M24 38 Q36 30 48 38" fill="none" stroke="#E75480" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="36" cy="26" r="3" fill="#4CAF50" />
          <circle cx="28" cy="50" r="2.5" fill="#E75480" />
          <circle cx="45" cy="50" r="2.5" fill="#E75480" />
        </g>

        {/* Street Taco (center-bottom) */}
        <g transform="translate(132, 162)">
          <path
            d="M12 44 C12 8, 124 8, 124 44 Z"
            fill="#F9D58B"
            stroke="#C98A32"
            strokeWidth="2.2"
          />
          {/* Fresh fillings peeking out */}
          <path d="M20 34 Q38 14 56 26 Q74 12 94 26 Q108 18 116 34" fill="none" stroke="#43A047" strokeWidth="5" strokeLinecap="round" />
          <circle cx="44" cy="25" r="4.5" fill="#E75480" />
          <circle cx="72" cy="21" r="4.5" fill="#E75480" />
          <circle cx="96" cy="27" r="4" fill="#F06292" />
          <path d="M24 38 Q68 28 112 38" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Chutney dipping bowl + lime wedge */}
        <g transform="translate(260, 178)">
          <circle cx="26" cy="24" r="20" fill="#FFFFFF" stroke="#E75480" strokeWidth="2" />
          <circle cx="26" cy="24" r="14" fill="#E75480" opacity="0.85" />
          <circle cx="22" cy="21" r="2.5" fill="#FCE4EC" />
        </g>

        {/* Fresh lime wedge */}
        <g transform="translate(88, 186)">
          <path d="M6 18 A18 18 0 0 1 42 18 Z" fill="#81C784" stroke="#388E3C" strokeWidth="1.8" />
          <path d="M11 17 A13 13 0 0 1 37 17 Z" fill="#DCEDC8" />
        </g>

        {/* Garnish herbs */}
        <circle cx="152" cy="122" r="3" fill="#E75480" opacity="0.55" />
        <circle cx="312" cy="146" r="2.5" fill="#E75480" opacity="0.55" />
        <circle cx="108" cy="108" r="2.5" fill="#66BB6A" opacity="0.7" />
      </svg>
    </div>
  );
}
