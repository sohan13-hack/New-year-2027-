interface GiftBoxProps {
  isOpening: boolean;
}

export function GiftBoxSticker({ isOpening }: GiftBoxProps) {
  return (
    <div className="relative mx-auto w-52 sm:w-60 select-none sticker-shadow">
      <svg
        viewBox="0 0 240 230"
        className="w-full h-auto"
        role="img"
        aria-label="Wobbling 2026 Rewind gift box sticker"
      >
        <defs>
          <linearGradient id="boxMain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF4D8D" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>
          <linearGradient id="boxLid" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF6BA6" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
        </defs>

        {/* Sticker White Die-Cut Backing */}
        <rect
          x="32"
          y="80"
          width="176"
          height="130"
          rx="22"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="12"
        />

        {/* Gift Box Body */}
        <rect
          x="38"
          y="86"
          width="164"
          height="118"
          rx="18"
          fill="url(#boxMain)"
          stroke="#140D33"
          strokeWidth="4"
        />

        {/* Vertical Ribbon */}
        <rect x="106" y="86" width="28" height="118" fill="#FFD166" stroke="#140D33" strokeWidth="3.5" />

        {/* Horizontal Ribbon Accent */}
        <rect x="38" y="138" width="164" height="22" fill="#34D399" stroke="#140D33" strokeWidth="3.5" />

        {/* Popping Lid + Bow */}
        <g
          style={{
            transformOrigin: '120px 80px',
            transform: isOpening
              ? 'translate3d(0, -34px, 0) rotate(-10deg)'
              : 'translate3d(0, 0px, 0) rotate(0deg)',
            transition: 'transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          {/* Bow Loops White Outline */}
          <path
            d="M120 56 C92 22 58 34 74 60 C82 72 110 66 120 62 C130 66 158 72 166 60 C182 34 148 22 120 56 Z"
            fill="#FFD166"
            stroke="#FFFFFF"
            strokeWidth="12"
            strokeLinejoin="round"
          />
          <rect
            x="24"
            y="58"
            width="192"
            height="36"
            rx="14"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="10"
          />

          {/* Lid */}
          <rect
            x="26"
            y="60"
            width="188"
            height="34"
            rx="12"
            fill="url(#boxLid)"
            stroke="#140D33"
            strokeWidth="4"
          />
          <rect x="105" y="60" width="30" height="34" fill="#FFD166" stroke="#140D33" strokeWidth="3.5" />

          {/* Bow Loops */}
          <path
            d="M120 58 C92 24 58 36 74 60 C84 72 112 65 120 60 C128 65 156 72 166 60 C182 36 148 24 120 58 Z"
            fill="#FFD166"
            stroke="#140D33"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="120" cy="58" r="10" fill="#34D399" stroke="#140D33" strokeWidth="3.5" />
        </g>

        {/* Sparkle Stickers */}
        <path
          d="M28 28 L33 41 L46 46 L33 51 L28 64 L23 51 L10 46 L23 41 Z"
          fill="#A3E635"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M210 24 L214 34 L224 38 L214 42 L210 52 L206 42 L196 38 L206 34 Z"
          fill="#38BDF8"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function HussKidSticker() {
  return (
    <div className="relative mx-auto w-full max-w-[340px] h-64 sm:h-72 select-none">
      {/* Background Partying Town Silhouette */}
      <svg
        viewBox="0 0 360 220"
        className="absolute inset-x-0 bottom-4 w-full h-auto opacity-85"
        aria-hidden="true"
      >
        {/* Town Buildings */}
        <rect x="14" y="96" width="46" height="110" rx="6" fill="#1E1B4B" stroke="#38BDF8" strokeWidth="2" />
        <rect x="66" y="72" width="54" height="134" rx="6" fill="#271854" stroke="#FF4D8D" strokeWidth="2" />
        <rect x="242" y="84" width="50" height="122" rx="6" fill="#1E1B4B" stroke="#FFD166" strokeWidth="2" />
        <rect x="298" y="106" width="46" height="100" rx="6" fill="#271854" stroke="#34D399" strokeWidth="2" />

        {/* Glowing Party Windows */}
        <rect x="26" y="114" width="9" height="11" rx="2" fill="#FFD166" />
        <rect x="40" y="114" width="9" height="11" rx="2" fill="#38BDF8" />
        <rect x="78" y="92" width="10" height="12" rx="2" fill="#FF4D8D" />
        <rect x="96" y="92" width="10" height="12" rx="2" fill="#FFD166" />
        <rect x="256" y="104" width="10" height="12" rx="2" fill="#34D399" />
        <rect x="272" y="104" width="10" height="12" rx="2" fill="#FFD166" />

        {/* Party Bunting Pennants Across Town */}
        <path d="M12 68 Q180 112 348 64" fill="none" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="4 4" />
        <polygon points="36,75 48,79 40,92" fill="#FF4D8D" />
        <polygon points="74,84 86,86 78,99" fill="#FFD166" />
        <polygon points="274,84 286,81 281,95" fill="#34D399" />
        <polygon points="312,73 324,69 320,83" fill="#38BDF8" />

        {/* Court Ground Line */}
        <rect x="24" y="204" width="312" height="6" rx="3" fill="#38BDF8" opacity="0.55" />
      </svg>

      {/* Cartoon Kid in Beanie + Dribbling Basketball */}
      <div className="relative z-10 flex items-end justify-center h-full pb-3">
        <div className="relative flex items-end gap-2">
          {/* Cartoon Kid Sticker */}
          <svg
            viewBox="0 0 150 185"
            className="w-36 h-44 sticker-shadow animate-kid-groove"
            role="img"
            aria-label="Cartoon kid wearing a beanie and visor shades dribbling a basketball"
          >
            {/* White Sticker Outline Layer */}
            <g stroke="#FFFFFF" strokeWidth="10" strokeLinejoin="round" fill="#FFFFFF">
              <circle cx="72" cy="64" r="28" />
              <path d="M44 58 C44 26 100 26 100 58 Z" />
              <rect x="44" y="92" width="56" height="54" rx="18" />
              <rect x="52" y="142" width="16" height="32" rx="7" />
              <rect x="76" y="142" width="16" height="32" rx="7" />
            </g>

            {/* Legs & Sneakers */}
            <rect x="52" y="138" width="16" height="30" rx="7" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
            <rect x="76" y="138" width="16" height="30" rx="7" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
            <ellipse cx="58" cy="171" rx="12" ry="6" fill="#FF4D8D" stroke="#0F172A" strokeWidth="3" />
            <ellipse cx="86" cy="171" rx="12" ry="6" fill="#FF4D8D" stroke="#0F172A" strokeWidth="3" />

            {/* Hoodie Torso */}
            <rect x="44" y="90" width="56" height="54" rx="18" fill="#38BDF8" stroke="#0F172A" strokeWidth="3.5" />
            <path d="M58 118 L86 118 L82 136 L62 136 Z" fill="#0284C7" />

            {/* Dribbling Arm Reaching Right */}
            <path
              d="M96 104 Q122 108 124 128"
              fill="none"
              stroke="#0F172A"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <path
              d="M96 104 Q122 108 124 128"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <circle cx="124" cy="129" r="7" fill="#FDBA74" stroke="#0F172A" strokeWidth="3" />

            {/* Stylized Cartoon Head + Visor Shades (No Real Face) */}
            <circle cx="72" cy="64" r="27" fill="#FDBA74" stroke="#0F172A" strokeWidth="3.5" />
            {/* Cool Neon Visor Shades */}
            <rect x="49" y="55" width="46" height="16" rx="7" fill="#0F172A" stroke="#FFD166" strokeWidth="2.5" />
            <path d="M55 60 L67 60" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" />
            {/* Playful Smile */}
            <path d="M64 78 Q72 84 80 78" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />

            {/* Cozy Ribbed Beanie */}
            <path d="M44 54 C44 22 100 22 100 54 Z" fill="#FF6B35" stroke="#0F172A" strokeWidth="3.5" />
            <circle cx="72" cy="24" r="8" fill="#FFD166" stroke="#0F172A" strokeWidth="3" />
            <rect x="41" y="45" width="62" height="13" rx="6.5" fill="#FFD166" stroke="#0F172A" strokeWidth="3.5" />
          </svg>

          {/* Dribbling Basketball + "HUSS!" Pop Sticker */}
          <div className="relative w-20 h-40 flex flex-col items-center justify-start">
            <div className="animate-huss-pop bg-[#FFD166] text-[#140D33] font-display font-bold text-sm sm:text-base px-3 py-1 rounded-xl border-2 border-white sticker-badge whitespace-nowrap">
              HUSS!
            </div>

            <svg
              viewBox="0 0 64 64"
              className="w-14 h-14 mt-2 animate-ball-dribble sticker-shadow"
              aria-hidden="true"
            >
              <circle cx="32" cy="32" r="28" fill="#FFFFFF" />
              <circle cx="32" cy="32" r="24" fill="#FF6B35" stroke="#140D33" strokeWidth="3.5" />
              <path d="M8 32 L56 32 M32 8 L32 56" stroke="#140D33" strokeWidth="2.8" />
              <path d="M16 14 Q28 32 16 50 M48 14 Q36 32 48 50" fill="none" stroke="#140D33" strokeWidth="2.8" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SixSevenSeesawSticker() {
  return (
    <div className="relative mx-auto w-full max-w-sm h-60 sm:h-64 flex items-center justify-center select-none">
      <div className="relative flex items-center justify-center gap-4 sm:gap-7">
        {/* Left Hand + Giant 6 */}
        <div className="flex flex-col items-center animate-seesaw-six">
          <div className="font-display font-bold text-7xl sm:text-8xl leading-none text-[#34D399] drop-shadow-[0_6px_0_#064E3B] [-webkit-text-stroke:4px_#FFFFFF]">
            6
          </div>
          {/* Stylized Cartoon Palm Hand */}
          <svg viewBox="0 0 90 54" className="w-20 h-12 -mt-2 sticker-shadow" aria-hidden="true">
            <path
              d="M14 26 C14 14 34 10 48 16 L72 16 C80 16 82 26 72 28 L52 30 L74 36 C80 38 78 46 68 46 L26 44 C16 42 14 34 14 26 Z"
              fill="#FDBA74"
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d="M14 26 C14 14 34 10 48 16 L72 16 C80 16 82 26 72 28 L52 30 L74 36 C80 38 78 46 68 46 L26 44 C16 42 14 34 14 26 Z"
              fill="#FDBA74"
              stroke="#0F172A"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Center Pivot Dot */}
        <div className="w-3 h-3 rounded-full bg-white/40 shrink-0" aria-hidden="true" />

        {/* Right Hand + Giant 7 */}
        <div className="flex flex-col items-center animate-seesaw-seven">
          <div className="font-display font-bold text-7xl sm:text-8xl leading-none text-[#FFD166] drop-shadow-[0_6px_0_#78350F] [-webkit-text-stroke:4px_#FFFFFF]">
            7
          </div>
          {/* Stylized Cartoon Palm Hand (Mirrored) */}
          <svg viewBox="0 0 90 54" className="w-20 h-12 -mt-2 sticker-shadow scale-x-[-1]" aria-hidden="true">
            <path
              d="M14 26 C14 14 34 10 48 16 L72 16 C80 16 82 26 72 28 L52 30 L74 36 C80 38 78 46 68 46 L26 44 C16 42 14 34 14 26 Z"
              fill="#FDBA74"
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d="M14 26 C14 14 34 10 48 16 L72 16 C80 16 82 26 72 28 L52 30 L74 36 C80 38 78 46 68 46 L26 44 C16 42 14 34 14 26 Z"
              fill="#FDBA74"
              stroke="#0F172A"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function EspanaTrophySticker() {
  return (
    <div className="relative mx-auto w-56 sm:w-64 select-none">
      {/* Campeones Sticker Ribbon */}
      <div className="mb-2 inline-block -rotate-3 bg-[#FFD166] text-[#5C0915] font-display font-bold text-2xl sm:text-3xl px-5 py-1.5 rounded-2xl border-4 border-white sticker-badge">
        Campeones!
      </div>

      <svg
        viewBox="0 0 220 210"
        className="w-48 sm:w-52 h-auto mx-auto animate-trophy-shine sticker-shadow"
        role="img"
        aria-label="Original golden championship trophy sticker with red and yellow ribbons"
      >
        <defs>
          <linearGradient id="trophyGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="45%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        {/* White Sticker Backing */}
        <g stroke="#FFFFFF" strokeWidth="12" strokeLinejoin="round" fill="#FFFFFF">
          <path d="M56 40 L164 40 L146 118 C142 134 126 144 110 144 C94 144 78 134 74 118 Z" />
          <rect x="96" y="142" width="28" height="24" />
          <rect x="66" y="166" width="88" height="24" rx="8" />
        </g>

        {/* Flowing Red & Yellow Champion Ribbons */}
        <path d="M58 64 C24 58 20 100 54 106" fill="none" stroke="#EF233C" strokeWidth="10" strokeLinecap="round" />
        <path d="M162 64 C196 58 200 100 166 106" fill="none" stroke="#FFD166" strokeWidth="10" strokeLinecap="round" />

        {/* Cup Handles */}
        <path d="M58 54 C32 54 32 96 64 98" fill="none" stroke="#D97706" strokeWidth="8" strokeLinecap="round" />
        <path d="M162 54 C188 54 188 96 156 98" fill="none" stroke="#D97706" strokeWidth="8" strokeLinecap="round" />

        {/* Trophy Cup */}
        <path
          d="M56 40 L164 40 L146 118 C142 134 126 144 110 144 C94 144 78 134 74 118 Z"
          fill="url(#trophyGold)"
          stroke="#450A0A"
          strokeWidth="4"
        />

        {/* Gloss Highlight + Star Emblem */}
        <path d="M72 54 L82 114" stroke="rgba(255,255,255,0.65)" strokeWidth="6" strokeLinecap="round" />
        <path
          d="M110 66 L116 80 L131 82 L120 92 L123 107 L110 99 L97 107 L100 92 L89 82 L104 80 Z"
          fill="#EF233C"
          stroke="#450A0A"
          strokeWidth="2.5"
        />

        {/* Stem & Base */}
        <rect x="96" y="142" width="28" height="24" fill="url(#trophyGold)" stroke="#450A0A" strokeWidth="3.5" />
        <rect x="66" y="166" width="88" height="24" rx="8" fill="#EF233C" stroke="#450A0A" strokeWidth="3.5" />
        <rect x="78" y="173" width="64" height="10" rx="4" fill="#FFD166" />
      </svg>
    </div>
  );
}

export function GoldenBootSticker() {
  return (
    <div className="relative mx-auto w-60 sm:w-68 select-none flex flex-col items-center">
      {/* Spinning Golden Boot */}
      <div className="relative z-10 [perspective:700px]">
        <svg
          viewBox="0 0 210 140"
          className="w-48 h-32 animate-boot-spin sticker-shadow"
          role="img"
          aria-label="Spinning golden football boot on a podium"
        >
          <defs>
            <linearGradient id="bootGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>

          {/* Sticker White Backing */}
          <path
            d="M42 30 L88 26 L104 66 C126 70 154 74 176 88 C186 95 184 112 168 112 L38 112 C28 112 28 96 34 80 Z"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="12"
            strokeLinejoin="round"
          />

          {/* Cleat Studs */}
          <rect x="44" y="110" width="12" height="12" rx="3" fill="#FDE047" stroke="#1E1B4B" strokeWidth="3" />
          <rect x="76" y="110" width="12" height="12" rx="3" fill="#FDE047" stroke="#1E1B4B" strokeWidth="3" />
          <rect x="128" y="110" width="12" height="12" rx="3" fill="#FDE047" stroke="#1E1B4B" strokeWidth="3" />
          <rect x="156" y="110" width="12" height="12" rx="3" fill="#FDE047" stroke="#1E1B4B" strokeWidth="3" />

          {/* Golden Boot Upper */}
          <path
            d="M42 30 L88 26 L104 66 C126 70 154 74 176 88 C186 95 184 112 168 112 L38 112 C28 112 28 96 34 80 Z"
            fill="url(#bootGold)"
            stroke="#1E1B4B"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* Racing Stripes & Laces */}
          <path d="M74 62 L92 104 M90 66 L108 104" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          <path d="M98 44 L112 40 M104 54 L118 50" stroke="#1E1B4B" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Podium */}
      <svg
        viewBox="0 0 240 68"
        className="w-56 h-16 -mt-3 sticker-shadow"
        aria-hidden="true"
      >
        <rect x="20" y="14" width="200" height="46" rx="12" fill="#1E293B" stroke="#FFFFFF" strokeWidth="4" />
        <rect x="30" y="8" width="180" height="14" rx="6" fill="#38BDF8" stroke="#1E1B4B" strokeWidth="3" />
        <text
          x="120"
          y="46"
          textAnchor="middle"
          fill="#FFD166"
          fontFamily="Fredoka, sans-serif"
          fontWeight="700"
          fontSize="20"
        >
          10 GOALS
        </text>
      </svg>
    </div>
  );
}
