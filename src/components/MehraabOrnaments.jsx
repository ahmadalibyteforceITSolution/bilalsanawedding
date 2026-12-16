import React from 'react';

/**
 * Embossed Gold Mughal Scalloped Arch & Floral Corner Flourishes
 * Designed to sit symmetrically across the Left and Right gatefold doors.
 */
export function GatefoldDoorArt({ side = 'left' }) {
  const isRight = side === 'right';
  return (
    <svg
      viewBox="0 0 220 760"
      preserveAspectRatio="none"
      className={`gatefold-svg ${isRight ? 'gatefold-svg-right' : 'gatefold-svg-left'}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`goldStroke-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d8b878" />
          <stop offset="45%" stopColor="#b08a47" />
          <stop offset="75%" stopColor="#e5cb94" />
          <stop offset="100%" stopColor="#9b7537" />
        </linearGradient>
      </defs>

      {/* Outer fine gold hairline */}
      <path
        d="M 14 16 L 220 16 M 14 16 L 14 744 L 220 744"
        fill="none"
        stroke={`url(#goldStroke-${side})`}
        strokeWidth="1.2"
        opacity="0.65"
      />

      {/* Inner embossed Mughal cusped arch half (meets cleanly at x=220) */}
      <path
        d="M 220 42
           C 210 56, 198 68, 182 72
           C 178 88, 162 96, 146 98
           C 138 116, 120 124, 102 126
           C 92 146, 72 156, 54 162
           C 42 184, 32 206, 28 232
           L 28 724
           L 220 724"
        fill="none"
        stroke={`url(#goldStroke-${side})`}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.88"
      />

      {/* Second delicate inner parallel arch */}
      <path
        d="M 220 52
           C 211 65, 200 76, 186 80
           C 182 94, 167 102, 152 104
           C 145 120, 128 128, 111 130
           C 101 148, 82 158, 64 164
           C 53 184, 43 206, 39 232
           L 39 714
           L 220 714"
        fill="none"
        stroke={`url(#goldStroke-${side})`}
        strokeWidth="0.95"
        opacity="0.55"
      />

      {/* Top corner delicate botanical vine */}
      <g stroke={`url(#goldStroke-${side})`} fill="none" strokeWidth="1.15" opacity="0.72">
        <path d="M 26 30 C 46 32, 62 46, 74 66" />
        <path d="M 30 62 C 44 58, 56 50, 68 38" />
        <path d="M 42 36 C 48 44, 52 54, 46 66" />
        <circle cx="76" cy="69" r="3" fill="#c7a15a" stroke="none" />
        <circle cx="48" cy="48" r="2.2" fill="#c7a15a" stroke="none" />
        <path d="M 24 88 C 36 82, 46 86, 54 96 C 42 100, 32 98, 24 88 Z" fill="#d3b270" fillOpacity="0.22" />
        <path d="M 88 26 C 82 38, 86 48, 96 54 C 100 42, 98 32, 88 26 Z" fill="#d3b270" fillOpacity="0.22" />
      </g>

      {/* Bottom corner floral cluster (matches Mehraab lower gold florals) */}
      <g stroke={`url(#goldStroke-${side})`} fill="none" strokeWidth="1.15" opacity="0.78">
        <path d="M 28 696 C 48 688, 66 672, 82 648" />
        <path d="M 38 712 C 62 706, 86 694, 108 674" />
        <path d="M 52 674 C 46 660, 50 644, 62 634 C 66 648, 62 664, 52 674 Z" fill="#d2b06d" fillOpacity="0.28" />
        <path d="M 74 686 C 86 676, 102 678, 114 688 C 100 694, 84 694, 74 686 Z" fill="#d2b06d" fillOpacity="0.28" />
        <path d="M 32 652 C 42 644, 52 648, 56 658 C 44 662, 36 660, 32 652 Z" fill="#d2b06d" fillOpacity="0.22" />
        <circle cx="84" cy="645" r="2.8" fill="#b7914c" stroke="none" />
        <circle cx="111" cy="671" r="2.4" fill="#b7914c" stroke="none" />
        <circle cx="62" cy="700" r="3.2" fill="#c9a55e" stroke="none" />
      </g>
    </svg>
  );
}

/**
 * Realistic Golden Silk Tassel tied at the center of the gatefold cord
 */
export function SilkTassel({ pullOffset = 0 }) {
  return (
    <div
      className="silk-tassel-wrap"
      style={{
        transform: `translateY(${pullOffset}px)`,
      }}
    >
      <svg viewBox="0 0 110 210" className="silk-tassel-svg" aria-hidden="true">
        <defs>
          <linearGradient id="tasselGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9d793b" />
            <stop offset="28%" stopColor="#e5c888" />
            <stop offset="50%" stopColor="#f5e1b0" />
            <stop offset="72%" stopColor="#c9a157" />
            <stop offset="100%" stopColor="#8d6b31" />
          </linearGradient>
          <linearGradient id="tasselStrands" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c7a055" />
            <stop offset="35%" stopColor="#e6cb8e" />
            <stop offset="75%" stopColor="#b89046" />
            <stop offset="100%" stopColor="#947032" />
          </linearGradient>
          <radialGradient id="knotBead" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fff2cf" />
            <stop offset="45%" stopColor="#d7b269" />
            <stop offset="100%" stopColor="#846229" />
          </radialGradient>
          <filter id="tasselShadow" x="-20%" y="-10%" width="140%" height="130%">
            <feDropShadow dx="0" dy="8" stdDeviation="5" floodColor="#5c4218" floodOpacity="0.28" />
          </filter>
        </defs>

        <g filter="url(#tasselShadow)">
          {/* Center braided knot sitting on the silk cord */}
          <ellipse cx="55" cy="18" rx="13" ry="11" fill="url(#knotBead)" />
          <path
            d="M 44 16 Q 55 24 66 16"
            fill="none"
            stroke="#8a672c"
            strokeWidth="1.5"
            opacity="0.7"
          />

          {/* Short hanging neck cord */}
          <rect x="51.5" y="27" width="7" height="16" rx="3" fill="url(#tasselGold)" />

          {/* Wrapped gold thread collar */}
          <rect x="44" y="42" width="22" height="11" rx="4" fill="url(#knotBead)" />
          <line x1="45" y1="45.5" x2="65" y2="45.5" stroke="#8c6a2e" strokeWidth="1" opacity="0.65" />
          <line x1="45" y1="49" x2="65" y2="49" stroke="#8c6a2e" strokeWidth="1" opacity="0.65" />

          {/* Silk tassel body (flared softly like real combed silk) */}
          <path
            d="M 45 53
               C 41 94, 31 142, 24 188
               Q 55 196 86 188
               C 79 142, 69 94, 65 53 Z"
            fill="url(#tasselStrands)"
          />

          {/* Fine silk strand highlights */}
          {[-22, -16, -11, -6, -2, 3, 8, 13, 18, 23].map((offset, idx) => (
            <path
              key={idx}
              d={`M ${55 + offset * 0.35} 54 Q ${55 + offset * 0.72} 122 ${55 + offset} 189`}
              fill="none"
              stroke={idx % 2 === 0 ? '#f8e9c1' : '#8d6a2d'}
              strokeWidth={idx % 2 === 0 ? '1.15' : '0.85'}
              opacity={idx % 2 === 0 ? '0.62' : '0.38'}
            />
          ))}

          {/* Second wrapped waist band */}
          <rect x="43" y="54" width="24" height="5" rx="2.5" fill="url(#tasselGold)" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Full Ornate Mughal Marble Mehraab Arch Backdrop
 * Features carved sandstone/ivory arch relief, sunlit golden-hour vista,
 * reflective marble courtyard with rose petals, and romantic Pakistani couple silhouette.
 */
export function MarbleArchArtwork() {
  return (
    <svg
      viewBox="0 0 600 980"
      preserveAspectRatio="xMidYMid slice"
      className="hero-arch-svg"
      aria-hidden="true"
    >
      <defs>
        {/* Warm sunlit golden-hour sky inside the arch */}
        <linearGradient id="archSunlitSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fbf6eb" />
          <stop offset="48%" stopColor="#f8eedc" />
          <stop offset="70%" stopColor="#f3d8a8" />
          <stop offset="82%" stopColor="#e6b06b" />
          <stop offset="100%" stopColor="#d18e52" />
        </linearGradient>

        {/* Glowing sunset halo behind the couple */}
        <radialGradient id="sunsetHalo" cx="50%" cy="77%" r="34%">
          <stop offset="0%" stopColor="#fff8e1" stopOpacity="0.98" />
          <stop offset="32%" stopColor="#f8d48c" stopOpacity="0.82" />
          <stop offset="68%" stopColor="#e5a25d" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#e5a25d" stopOpacity="0" />
        </radialGradient>

        {/* Reflective marble courtyard floor */}
        <linearGradient id="marbleFloor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e8b67a" />
          <stop offset="28%" stopColor="#d99f6c" />
          <stop offset="65%" stopColor="#c28b67" />
          <stop offset="100%" stopColor="#9c6a52" />
        </linearGradient>

        {/* Carved ivory sandstone outer spandrel frame */}
        <linearGradient id="sandstoneFrame" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e3d3bc" />
          <stop offset="50%" stopColor="#d4bfa2" />
          <stop offset="100%" stopColor="#c1a784" />
        </linearGradient>

        <linearGradient id="archGoldTrim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d9b672" />
          <stop offset="50%" stopColor="#a77f3c" />
          <stop offset="100%" stopColor="#e5c88a" />
        </linearGradient>

        {/* Clip path for the inside of the Mughal scalloped arch */}
        <clipPath id="mehraabInnerClip">
          <path
            d="M 300 72
               C 282 96, 260 112, 232 118
               C 224 144, 198 158, 170 162
               C 158 190, 130 206, 102 214
               C 84 244, 72 276, 68 314
               L 68 980
               L 532 980
               L 532 314
               C 528 276, 516 244, 498 214
               C 470 206, 442 190, 430 162
               C 402 158, 376 144, 368 118
               C 340 112, 318 96, 300 72 Z"
          />
        </clipPath>

        {/* Subtle arabesque pattern for the carved sandstone spandrels */}
        <pattern id="carvedTile" width="48" height="48" patternUnits="userSpaceOnUse">
          <path
            d="M 24 4 L 30 18 L 44 24 L 30 30 L 24 44 L 18 30 L 4 24 L 18 18 Z"
            fill="none"
            stroke="#b1946d"
            strokeWidth="0.9"
            opacity="0.42"
          />
          <circle cx="24" cy="24" r="4.5" fill="none" stroke="#9e7f55" strokeWidth="0.8" opacity="0.38" />
          <circle cx="0" cy="0" r="3" fill="none" stroke="#b1946d" strokeWidth="0.7" opacity="0.35" />
          <circle cx="48" cy="48" r="3" fill="none" stroke="#b1946d" strokeWidth="0.7" opacity="0.35" />
        </pattern>
      </defs>

      {/* Outer carved sandstone arch wall */}
      <rect x="0" y="0" width="600" height="980" fill="url(#sandstoneFrame)" />
      <rect x="0" y="0" width="600" height="980" fill="url(#carvedTile)" />

      {/* Outer border molding */}
      <rect
        x="16"
        y="16"
        width="568"
        height="948"
        fill="none"
        stroke="url(#archGoldTrim)"
        strokeWidth="2"
        opacity="0.7"
      />
      <rect
        x="26"
        y="26"
        width="548"
        height="928"
        fill="none"
        stroke="#8d6f48"
        strokeWidth="1"
        opacity="0.45"
      />

      {/* Inside the Mughal Arch */}
      <g clipPath="url(#mehraabInnerClip)">
        {/* Sunlit ivory-to-gold backdrop */}
        <rect x="60" y="65" width="480" height="915" fill="url(#archSunlitSky)" />
        <rect x="60" y="540" width="480" height="440" fill="url(#sunsetHalo)" />

        {/* Distant sunlit Mughal dome silhouette on horizon */}
        <g opacity="0.22" fill="#c58a50">
          <path d="M 110 785 L 110 742 Q 130 720 150 742 L 150 785 Z" />
          <path d="M 450 785 L 450 742 Q 470 720 490 742 L 490 785 Z" />
          <path d="M 225 785 L 225 732 Q 300 668 375 732 L 375 785 Z" />
          <rect x="298" y="675" width="4" height="18" />
        </g>

        {/* Reflective marble courtyard floor */}
        <polygon points="68,782 532,782 532,980 68,980" fill="url(#marbleFloor)" />

        {/* Golden sunlight reflection path on the marble */}
        <polygon
          points="245,782 355,782 435,980 165,980"
          fill="#ffe4ab"
          opacity="0.38"
        />

        {/* Subtle marble tile perspective lines */}
        <g stroke="#fff3d6" strokeWidth="0.9" opacity="0.28">
          <line x1="68" y1="812" x2="532" y2="812" />
          <line x1="68" y1="852" x2="532" y2="852" />
          <line x1="68" y1="904" x2="532" y2="904" />
          <line x1="300" y1="782" x2="300" y2="980" />
          <line x1="210" y1="782" x2="115" y2="980" />
          <line x1="390" y1="782" x2="485" y2="980" />
        </g>

        {/* Soft reflection of couple on marble */}
        <g opacity="0.22" transform="translate(0, 1568) scale(1, -1)">
          <ellipse cx="272" cy="755" rx="22" ry="38" fill="#6b1d28" />
          <ellipse cx="326" cy="755" rx="15" ry="36" fill="#d8c39e" />
        </g>

        {/* Traditional Pakistani Bride (left) in deep crimson/maroon & gold lehenga */}
        <g transform="translate(244, 676)">
          {/* Flowing lehenga skirt */}
          <path
            d="M 26 42 C 12 68, 2 92, -4 112 Q 26 120 56 112 C 48 90, 42 68, 34 42 Z"
            fill="#7a1929"
          />
          {/* Gold embroidery hem */}
          <path
            d="M -2 106 Q 26 113 54 106"
            fill="none"
            stroke="#e3bd72"
            strokeWidth="3.2"
          />
          <path
            d="M 1 99 Q 26 105 51 99"
            fill="none"
            stroke="#f0d598"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          {/* Bridal choli & draped crimson dupatta over head */}
          <path
            d="M 20 14 C 15 26, 13 38, 12 52 L 42 52 C 41 38, 38 26, 34 14 Z"
            fill="#8c1f30"
          />
          {/* Head & dupatta drape */}
          <circle cx="27" cy="11" r="9" fill="#5e1320" />
          <path
            d="M 18 8 Q 27 -2 36 8 C 42 26, 46 58, 52 104 L 38 104 C 35 66, 33 36, 30 16 Z"
            fill="#9b2234"
            opacity="0.92"
          />
          {/* Gold dupatta border */}
          <path
            d="M 36 8 C 42 26, 46 58, 52 104"
            fill="none"
            stroke="#e8c67e"
            strokeWidth="1.8"
          />
        </g>

        {/* Traditional Pakistani Groom (right) in ivory sherwani & gold turban */}
        <g transform="translate(306, 666)">
          {/* Cream sherwani coat */}
          <path
            d="M 14 26 L 34 26 L 39 92 L 9 92 Z"
            fill="#efe3cc"
            stroke="#c9b086"
            strokeWidth="0.9"
          />
          {/* Trousers */}
          <rect x="13" y="90" width="8.5" height="31" rx="2" fill="#e4d4b7" />
          <rect x="26.5" y="90" width="8.5" height="31" rx="2" fill="#e4d4b7" />
          {/* Maroon velvet shawl / stole */}
          <path
            d="M 13 28 C 20 44, 28 58, 37 78"
            fill="none"
            stroke="#7a1929"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M 13 28 C 20 44, 28 58, 37 78"
            fill="none"
            stroke="#e0bc73"
            strokeWidth="1"
          />
          {/* Head & Kulla / Turban */}
          <circle cx="24" cy="15" r="8.5" fill="#d9c09b" />
          <path
            d="M 14 14 Q 24 1 34 14 Q 24 18 14 14 Z"
            fill="#f4e7cf"
            stroke="#c5a15b"
            strokeWidth="1.2"
          />
          <circle cx="24" cy="9" r="2.2" fill="#7a1929" />
        </g>

        {/* Scattered crimson rose petals on the reflective marble */}
        <g fill="#9e1f30" opacity="0.82">
          <ellipse cx="145" cy="836" rx="7" ry="3.2" transform="rotate(-18 145 836)" />
          <ellipse cx="188" cy="884" rx="8.5" ry="3.6" transform="rotate(14 188 884)" />
          <ellipse cx="222" cy="932" rx="6.5" ry="2.8" transform="rotate(-24 222 932)" />
          <ellipse cx="128" cy="918" rx="9" ry="3.8" transform="rotate(22 128 918)" />
          <ellipse cx="424" cy="842" rx="7.5" ry="3.2" transform="rotate(16 424 842)" />
          <ellipse cx="465" cy="895" rx="8.5" ry="3.5" transform="rotate(-14 465 895)" />
          <ellipse cx="386" cy="924" rx="7" ry="3" transform="rotate(25 386 924)" />
          <ellipse cx="315" cy="948" rx="6.5" ry="2.6" transform="rotate(-10 315 948)" />
          <ellipse cx="268" cy="862" rx="5.5" ry="2.4" transform="rotate(18 268 862)" />
        </g>
        <g fill="#c93647" opacity="0.65">
          <ellipse cx="164" cy="860" rx="5" ry="2.3" transform="rotate(30 164 860)" />
          <ellipse cx="442" cy="872" rx="5.5" ry="2.5" transform="rotate(-28 442 872)" />
          <ellipse cx="348" cy="898" rx="6" ry="2.5" transform="rotate(12 348 898)" />
        </g>
      </g>

      {/* Deep carved bevel shadow + double gold rim around the Mehraab arch */}
      <path
        d="M 300 72
           C 282 96, 260 112, 232 118
           C 224 144, 198 158, 170 162
           C 158 190, 130 206, 102 214
           C 84 244, 72 276, 68 314
           L 68 980
           M 300 72
           C 318 96, 340 112, 368 118
           C 376 144, 402 158, 430 162
           C 442 190, 470 206, 498 214
           C 516 244, 528 276, 532 314
           L 532 980"
        fill="none"
        stroke="url(#archGoldTrim)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M 300 60
           C 280 86, 256 103, 226 109
           C 217 137, 190 152, 160 156
           C 148 186, 118 202, 90 211
           C 72 242, 60 276, 56 314
           L 56 980
           M 300 60
           C 320 86, 344 103, 374 109
           C 383 137, 410 152, 440 156
           C 452 186, 482 202, 510 211
           C 528 242, 540 276, 544 314
           L 544 980"
        fill="none"
        stroke="#8f6c39"
        strokeWidth="1.2"
        opacity="0.65"
      />

      {/* Crown finial at the apex of the Mehraab */}
      <g fill="url(#archGoldTrim)" transform="translate(300, 48)">
        <path d="M 0 -16 C 5 -6, 6 2, 0 12 C -6 2, -5 -6, 0 -16 Z" />
        <circle cx="0" cy="14" r="3" />
      </g>
    </svg>
  );
}

/**
 * Delicate Gold Filigree Divider between sections
 */
export function GoldDivider() {
  return (
    <div className="gold-divider" aria-hidden="true">
      <svg viewBox="0 0 260 24" className="gold-divider-svg">
        <line x1="8" y1="12" x2="104" y2="12" stroke="#c49f59" strokeWidth="0.9" opacity="0.7" />
        <line x1="156" y1="12" x2="252" y2="12" stroke="#c49f59" strokeWidth="0.9" opacity="0.7" />
        <path
          d="M 130 3 L 138 12 L 130 21 L 122 12 Z"
          fill="none"
          stroke="#b38b42"
          strokeWidth="1.2"
        />
        <circle cx="130" cy="12" r="2.6" fill="#7a1c2b" />
        <circle cx="113" cy="12" r="1.8" fill="#c49f59" />
        <circle cx="147" cy="12" r="1.8" fill="#c49f59" />
      </svg>
    </div>
  );
}
