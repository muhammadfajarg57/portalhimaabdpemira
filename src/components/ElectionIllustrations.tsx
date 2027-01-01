/**
 * Formal Civic & Institutional Vector Illustrations
 * Designed specifically for PEMIRA HIMA ABD Politeknik Hasnur 2027/2028
 * Matching the atmospheric depth & layered aesthetic without childish elements.
 */

export function LogoMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sealBg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#C2410C" />
        </linearGradient>
      </defs>
      {/* Formal octagonal institutional crest */}
      <polygon
        points="20,2 33,7.5 38,20 33,32.5 20,38 7,32.5 2,20 7,7.5"
        fill="url(#sealBg)"
      />
      <polygon
        points="20,5 30.5,9.5 35,20 30.5,30.5 20,35 9.5,30.5 5,20 9.5,9.5"
        fill="none"
        stroke="rgba(255,255,255,0.4)"
        strokeWidth="1"
      />
      {/* Stylized ballot box & precision check */}
      <rect x="11" y="18.5" width="18" height="10.5" rx="1.8" fill="#0B1E52" />
      <rect x="13" y="17" width="14" height="2" rx="1" fill="#FDE68A" />
      <rect x="15.5" y="11" width="9" height="8" rx="1" fill="#FFFFFF" />
      <path
        d="M17.8 14.8L19.4 16.4L22.5 13.1"
        stroke="#EA580C"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Hero Panoramic Architectural Illustration (3-depth-ready visual plane)
 * Replaces childish cartoons with an authoritative institutional civic horizon:
 * Classical sunlit auditorium colonnade, sweeping light arcs, glass & brushed-gold ballot podium.
 */
export function HeroCivicScene() {
  return (
    <svg
      viewBox="0 0 1440 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Ilustrasi arsitektur formal gedung kampus dan podium kotak suara transparan PEMIRA HIMA ABD 2027/2028"
    >
      <defs>
        <linearGradient id="horizonWater" x1="720" y1="260" x2="720" y2="460" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#133486" />
          <stop offset="100%" stopColor="#102B6D" />
        </linearGradient>
        <linearGradient id="hillLeft" x1="120" y1="150" x2="420" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6B8CC4" />
          <stop offset="100%" stopColor="#2A4D96" />
        </linearGradient>
        <linearGradient id="hillRight" x1="1320" y1="140" x2="980" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C9BCE" />
          <stop offset="100%" stopColor="#1F428C" />
        </linearGradient>
        <linearGradient id="pillarLight" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E2ECFF" />
          <stop offset="55%" stopColor="#9DB7E4" />
          <stop offset="100%" stopColor="#4A6EB3" />
        </linearGradient>
        <linearGradient id="goldTrim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="55%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#9A3412" />
        </linearGradient>
        <linearGradient id="glassBox" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#BFDBFE" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id="ballotPaper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        <linearGradient id="beamGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Distant geometric campus hills / silhouettes for depth */}
      <path d="M0 300 L180 232 L360 278 L540 245 L720 276 L920 240 L1140 270 L1320 220 L1440 258 L1440 460 L0 460 Z" fill="url(#hillLeft)" opacity="0.5" />
      <path d="M0 326 Q240 274 490 318 T980 296 T1440 314 L1440 460 L0 460 Z" fill="url(#hillRight)" opacity="0.72" />

      {/* Left architectural colonnade silhouette (distant dignified campus hall) */}
      <g opacity="0.9">
        <polygon points="108,294 108,162 296,120 400,158 400,294" fill="#23448B" />
        <polygon points="108,162 254,104 400,158" fill="#4669AE" />
        <polygon points="122,160 254,114 386,160" fill="#1D3A78" />
        {/* Columns */}
        {[140, 184, 228, 272, 316, 356].map((cx) => (
          <g key={cx}>
            <rect x={cx} y="168" width="18" height="118" fill="url(#pillarLight)" opacity="0.88" />
            <rect x={cx - 4} y="164" width="26" height="6" rx="1" fill="#E2ECFF" />
            <rect x={cx - 4} y="284" width="26" height="7" rx="1" fill="#93B2E5" />
          </g>
        ))}
        {/* Orange institutional accent pediment line */}
        <line x1="112" y1="162" x2="396" y2="162" stroke="#FB923C" strokeWidth="2.5" opacity="0.8" />
      </g>

      {/* Right sleek modern tower & flagpoles (formal university skyline) */}
      <g opacity="0.88">
        <rect x="1084" y="138" width="76" height="162" fill="#1E3F88" />
        <rect x="1160" y="172" width="118" height="128" fill="#274C9C" />
        <polygon points="1084,138 1122,110 1160,138" fill="#4C74C0" />
        {/* Architectural glass vertical fins */}
        {[1098, 1114, 1130, 1146].map((wx) => (
          <rect key={wx} x={wx} y="152" width="4" height="126" fill="#93C5FD" opacity="0.45" />
        ))}
        {[1176, 1196, 1216, 1236, 1256].map((wx) => (
          <rect key={wx} x={wx} y="186" width="8" height="92" fill="#BFDBFE" opacity="0.28" />
        ))}
        {/* Two ceremonial flagpoles */}
        <line x1="1032" y1="126" x2="1032" y2="300" stroke="#E2E8F0" strokeWidth="2.5" />
        <path d="M1032 132 L1070 140 L1032 152 Z" fill="#EA580C" />
        <line x1="1054" y1="158" x2="1054" y2="300" stroke="#CBD5E1" strokeWidth="2" />
        <path d="M1054 162 L1082 169 L1054 178 Z" fill="#F8FAFC" opacity="0.9" />
      </g>

      {/* Deep reflective horizon plane */}
      <path d="M0 302 Q360 278 720 296 T1440 288 L1440 460 L0 460 Z" fill="url(#horizonWater)" />
      {/* Subtle geometric reflection lines */}
      <line x1="180" y1="322" x2="430" y2="322" stroke="#93C5FD" strokeWidth="1" opacity="0.35" />
      <line x1="940" y1="328" x2="1280" y2="328" stroke="#93C5FD" strokeWidth="1" opacity="0.32" />
      <line x1="480" y1="358" x2="960" y2="358" stroke="#BFDBFE" strokeWidth="1.2" opacity="0.28" />
      <line x1="290" y1="392" x2="1150" y2="392" stroke="#93C5FD" strokeWidth="1" opacity="0.2" />

      {/* Crisp sweeping orbital governance arcs */}
      <ellipse cx="720" cy="340" rx="520" ry="72" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" strokeDasharray="6 6" />
      <ellipse cx="720" cy="340" rx="340" ry="44" stroke="rgba(251,146,60,0.3)" strokeWidth="1.4" />

      {/* CENTER HERO PIECE: Monumental Glass & Brushed-Gold Civic Ballot Podium */}
      <g transform="translate(558, 134)">
        {/* Ambient spotlight glow behind podium */}
        <polygon points="162,-40 34,210 290,210" fill="url(#beamGlow)" opacity="0.28" />

        {/* Stepped Marble/Navy Pedestal */}
        <rect x="44" y="216" width="236" height="14" rx="2" fill="#1E3A8A" stroke="rgba(191,219,254,0.3)" />
        <rect x="22" y="230" width="280" height="18" rx="2" fill="#142C6E" stroke="rgba(191,219,254,0.22)" />
        <rect x="0" y="248" width="324" height="22" rx="3" fill="#0B1E52" stroke="rgba(251,146,60,0.35)" />

        {/* Isometric Acrylic/Glass Ballot Box */}
        <g transform="translate(76, 86)">
          {/* Shadow inside box base */}
          <polygon points="12,118 86,144 160,118 86,92" fill="#0B1E52" opacity="0.7" />
          {/* Left face */}
          <polygon points="12,38 86,66 86,144 12,118" fill="url(#glassBox)" stroke="#E0F2FE" strokeWidth="1.5" />
          {/* Right face */}
          <polygon points="160,38 86,66 86,144 160,118" fill="#1D4ED8" fillOpacity="0.48" stroke="#BFDBFE" strokeWidth="1.5" />
          {/* Top face */}
          <polygon points="86,10 160,38 86,66 12,38" fill="#FFFFFF" fillOpacity="0.82" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* Ballot slot */}
          <polygon points="62,36 110,36 113,41 59,41" fill="#0B1E52" transform="rotate(-12 86 38)" />
          {/* Orange/Gold seal emblem on front edge */}
          <rect x="66" y="88" width="40" height="28" rx="3" fill="#0B1E52" stroke="url(#goldTrim)" strokeWidth="2" />
          <path d="M78 102L84 108L95 96" stroke="#FB923C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Official ballot sheets softly descending (formal animation) */}
        <g className="animate-float">
          <g transform="translate(128, 8) rotate(-8)">
            <rect width="64" height="82" rx="4" fill="url(#ballotPaper)" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="10" y="12" width="44" height="6" rx="1.5" fill="#1E3A8A" />
            <line x1="10" y1="28" x2="52" y2="28" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <line x1="10" y1="38" x2="44" y2="38" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <circle cx="32" cy="58" r="11" fill="#EA580C" />
            <path d="M27.5 58L30.8 61.2L37 54.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>

        {/* Secondary crisp floating verification card */}
        <g className="animate-float-delay" opacity="0.92">
          <g transform="translate(242, 74) rotate(8)">
            <rect width="58" height="40" rx="4" fill="rgba(11,30,82,0.88)" stroke="rgba(251,146,60,0.6)" strokeWidth="1.5" />
            <line x1="10" y1="14" x2="36" y2="14" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="10" y1="23" x2="46" y2="23" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
            <circle cx="44" cy="14" r="3.5" fill="#EA580C" />
          </g>
        </g>

        <g className="animate-float" opacity="0.9">
          <g transform="translate(18, 92) rotate(-7)">
            <rect width="54" height="36" rx="4" fill="rgba(255,255,255,0.92)" stroke="#93C5FD" strokeWidth="1.5" />
            <line x1="9" y1="12" x2="38" y2="12" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="9" y1="22" x2="29" y2="22" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}

/**
 * Pop-Out Isometric 3D Formal Ornaments for the 3-Card Carousel Showcase
 * Matching the protruding volumetric drama of the reference video with formal civic icons.
 */
export function PopOutDossierSvg() {
  return (
    <svg viewBox="0 0 180 180" fill="none" className="w-40 h-40 sm:w-44 sm:h-44" aria-hidden="true">
      <defs>
        <linearGradient id="dosCover" x1="20" y1="30" x2="140" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#C2410C" />
        </linearGradient>
        <linearGradient id="dosPaper" x1="50" y1="20" x2="135" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DBEAFE" />
        </linearGradient>
        <linearGradient id="penBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      {/* Ambient halo */}
      <ellipse cx="90" cy="148" rx="64" ry="14" fill="#061233" opacity="0.48" />
      {/* Back document sheet */}
      <g transform="translate(56, 18) rotate(8)">
        <rect width="84" height="114" rx="8" fill="#93C5FD" opacity="0.85" />
      </g>
      {/* Main white official dossier sheet */}
      <g transform="translate(38, 22) rotate(-6)">
        <rect width="92" height="122" rx="9" fill="url(#dosPaper)" stroke="#FFFFFF" strokeWidth="2" />
        <rect x="14" y="18" width="44" height="8" rx="2" fill="#0B1E52" />
        <line x1="14" y1="38" x2="76" y2="38" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="14" y1="52" x2="68" y2="52" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        <line x1="14" y1="66" x2="72" y2="66" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        {/* Official wax seal */}
        <circle cx="62" cy="96" r="16" fill="url(#dosCover)" stroke="#FDE68A" strokeWidth="2.5" />
        <path d="M55 96L60 101L69 91" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Front sleek folder tab */}
      <path d="M22 92 L124 72 L134 142 L32 160 Z" fill="url(#dosCover)" stroke="#FED7AA" strokeWidth="1.5" />
      <line x1="42" y1="112" x2="96" y2="101" stroke="#FFF7ED" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      {/* Fountain / executive pen resting diagonally */}
      <g transform="translate(128, 34) rotate(24)">
        <rect width="14" height="96" rx="5" fill="url(#penBody)" stroke="#BFDBFE" strokeWidth="1.2" />
        <rect x="0" y="24" width="14" height="7" fill="#FCD34D" />
        <polygon points="0,96 14,96 7,114" fill="#FDE68A" />
        <polygon points="5,109 9,109 7,116" fill="#0B1E52" />
      </g>
    </svg>
  );
}

export function PopOutEvotingSvg() {
  return (
    <svg viewBox="0 0 180 180" fill="none" className="w-40 h-40 sm:w-44 sm:h-44" aria-hidden="true">
      <defs>
        <linearGradient id="kioskBody" x1="25" y1="28" x2="145" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#0F2A72" />
        </linearGradient>
        <linearGradient id="screenGrad" x1="42" y1="44" x2="132" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B1E52" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="154" rx="64" ry="13" fill="#061233" opacity="0.52" />
      {/* Tilted isometric e-voting kiosk terminal */}
      <g transform="translate(22, 24)">
        {/* Stand base */}
        <polygon points="34,122 104,122 122,136 16,136" fill="#0B1E52" stroke="#60A5FA" strokeWidth="1.5" />
        <rect x="54" y="98" width="30" height="28" fill="#1E3A8A" />
        {/* Main tablet shell */}
        <rect x="10" y="16" width="118" height="86" rx="14" fill="url(#kioskBody)" stroke="#93C5FD" strokeWidth="2" />
        <rect x="19" y="25" width="100" height="68" rx="8" fill="url(#screenGrad)" />
        {/* Two clean candidate rows on terminal */}
        <rect x="28" y="36" width="82" height="20" rx="5" fill="rgba(255,255,255,0.12)" stroke="rgba(251,146,60,0.7)" strokeWidth="1.2" />
        <circle cx="40" cy="46" r="6" fill="#EA580C" />
        <path d="M37.5 46L39.5 48L43 44" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="52" y="43" width="44" height="5" rx="2.5" fill="#F8FAFC" />
        <rect x="28" y="63" width="82" height="20" rx="5" fill="rgba(255,255,255,0.08)" stroke="rgba(147,197,253,0.3)" strokeWidth="1" />
        <circle cx="40" cy="73" r="6" fill="rgba(147,197,253,0.3)" />
        <rect x="52" y="70" width="36" height="5" rx="2.5" fill="#93C5FD" />
        {/* Floating verified encryption badge */}
        <g transform="translate(106, -4)">
          <circle cx="18" cy="18" r="19" fill="#EA580C" stroke="#FDE68A" strokeWidth="2.5" />
          <path d="M18 8 L26 11.5 V18 C26 22.8 22.6 26.8 18 28.5 C13.4 26.8 10 22.8 10 18 V11.5 Z" fill="#FFFFFF" />
          <path d="M14.5 18L17 20.5L21.5 15.5" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* Geometric data cubes (representing real-time sync) */}
        <g transform="translate(-8, 72) rotate(-14)">
          <polygon points="16,0 32,8 16,16 0,8" fill="#60A5FA" />
          <polygon points="0,8 16,16 16,32 0,24" fill="#2563EB" />
          <polygon points="32,8 16,16 16,32 32,24" fill="#1D4ED8" />
        </g>
      </g>
    </svg>
  );
}

export function PopOutAuditSvg() {
  return (
    <svg viewBox="0 0 180 180" fill="none" className="w-40 h-40 sm:w-44 sm:h-44" aria-hidden="true">
      <defs>
        <linearGradient id="shieldOuter" x1="40" y1="20" x2="140" y2="155" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="50%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#9A3412" />
        </linearGradient>
        <linearGradient id="shieldInner" x1="50" y1="30" x2="130" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#0B1E52" />
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="154" rx="58" ry="12" fill="#061233" opacity="0.52" />
      {/* Subtle architectural concentric ring */}
      <circle cx="90" cy="84" r="64" stroke="rgba(147,197,253,0.28)" strokeWidth="1.5" strokeDasharray="5 5" />
      {/* Minimalist laurel arcs left & right */}
      <path d="M40 120 C24 98 24 68 42 46" stroke="#FCD34D" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      <path d="M140 120 C156 98 156 68 138 46" stroke="#FCD34D" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      {/* Main Institutional Crest Shield */}
      <path
        d="M90 18 L142 38 V82 C142 115 119 140 90 152 C61 140 38 115 38 82 V38 Z"
        fill="url(#shieldOuter)"
        stroke="#FEF3C7"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M90 29 L132 45 V81 C132 108 113 129 90 139 C67 129 48 108 48 81 V45 Z"
        fill="url(#shieldInner)"
      />
      {/* Crisp white balance-scale / geometric check crest */}
      <path
        d="M72 82 L85 95 L110 68"
        stroke="#FFFFFF"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Top star emblem */}
      <path
        d="M90 42 L93 50 L101 50.5 L95 55.5 L97 63.5 L90 59 L83 63.5 L85 55.5 L79 50.5 L87 50 Z"
        fill="#FCD34D"
      />
      {/* Floating secondary witness node */}
      <circle cx="144" cy="40" r="14" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2.5" />
      <path d="M139 40L142.5 43.5L149 36.5" stroke="#0B1E52" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Subtle Architectural Columns Backdrop for the Schedule / Spotlight Section
 * Formal institutional equivalent of the reference video's bottom pillars.
 */
export function FormalColumnsBackdrop() {
  return (
    <svg
      viewBox="0 0 1440 240"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none select-none w-full h-auto absolute bottom-0 inset-x-0 z-0 opacity-45"
    >
      <defs>
        <linearGradient id="colFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0B1E52" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {/* Left classical column pair */}
      <rect x="64" y="54" width="38" height="186" fill="url(#colFade)" />
      <rect x="52" y="42" width="62" height="12" rx="2" fill="#BFDBFE" opacity="0.35" />
      <rect x="138" y="96" width="30" height="144" fill="url(#colFade)" />
      <rect x="128" y="86" width="50" height="10" rx="2" fill="#BFDBFE" opacity="0.28" />

      {/* Right classical column pair */}
      <rect x="1338" y="46" width="40" height="194" fill="url(#colFade)" />
      <rect x="1326" y="34" width="64" height="12" rx="2" fill="#BFDBFE" opacity="0.35" />
      <rect x="1268" y="92" width="30" height="148" fill="url(#colFade)" />
      <rect x="1258" y="82" width="50" height="10" rx="2" fill="#BFDBFE" opacity="0.28" />

      {/* Subtle architectural perspective arcs */}
      <path d="M0 205 Q360 148 720 198 T1440 165" stroke="rgba(191,219,254,0.22)" strokeWidth="1.5" />
      <path d="M0 226 Q420 176 860 218 T1440 186" stroke="rgba(251,146,60,0.22)" strokeWidth="1.2" />
    </svg>
  );
}
