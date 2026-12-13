import React from 'react';

export function SharedSvgDefs() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <clipPath id="archClip" clipPathUnits="objectBoundingBox">
          <path d="M0,1 V0.42 C0,0.22 0.18,0.14 0.3,0.1 C0.4,0.066 0.46,0.04 0.5,0 C0.54,0.04 0.6,0.066 0.7,0.1 C0.82,0.14 1,0.22 1,0.42 V1 Z" />
        </clipPath>
        <linearGradient id="goldGrad" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#8A6420" />
          <stop offset="0.35" stopColor="#E9C982" />
          <stop offset="0.55" stopColor="#B8893B" />
          <stop offset="0.8" stopColor="#F3DD9C" />
          <stop offset="1" stopColor="#8A6420" />
        </linearGradient>
        <linearGradient id="goldGrad2" x1="0" x2="1">
          <stop offset="0" stopColor="#F7E6AE" />
          <stop offset="0.5" stopColor="#D9B26A" />
          <stop offset="1" stopColor="#B8893B" />
        </linearGradient>
        <symbol id="mandalaSym" viewBox="-200 -200 400 400">
          <g fill="none" stroke="#B8893B" strokeWidth="1">
            <circle r="196" />
            <circle r="188" strokeDasharray="2 6" />
            <circle r="150" />
            <circle r="92" />
            <circle r="40" />
            <circle r="18" />
            <g id="mpetal">
              <path d="M0,-40 C22,-70 22,-120 0,-150 C-22,-120 -22,-70 0,-40Z" />
              <path d="M0,-60 C10,-82 10,-112 0,-132 C-10,-112 -10,-82 0,-60Z" />
              <path d="M0,-150 C30,-160 40,-176 26,-190 C14,-180 6,-170 0,-150 C-6,-170 -14,-180 -26,-190 C-40,-176 -30,-160 0,-150Z" />
            </g>
            {[
              22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315,
              337.5,
            ].map((deg) => (
              <use key={deg} href="#mpetal" transform={`rotate(${deg})`} />
            ))}
            <g id="minner">
              <path d="M0,-18 C12,-30 12,-46 0,-60 C-12,-46 -12,-30 0,-18Z" />
            </g>
            {[45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <use key={deg} href="#minner" transform={`rotate(${deg})`} />
            ))}
          </g>
        </symbol>
      </defs>
    </svg>
  );
}

export function BotanicalBloomSvg({ className = '' }: { className?: string }) {
  const outerAngles = [18, 54, 90, 126, 162, 198, 234, 270, 306, 342];
  const innerAngles = [0, 51.4, 102.9, 154.3, 205.7, 257.1, 308.6];
  const smallAngles = [10, 55, 100, 145, 190, 235, 280, 325];

  return (
    <svg viewBox="0 0 200 260" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="pg1" cx="50%" cy="100%" r="100%">
          <stop offset="0" stopColor="#E07A95" />
          <stop offset="0.6" stopColor="#F4B9C7" />
          <stop offset="1" stopColor="#FFF4F6" />
        </radialGradient>
        <radialGradient id="pg2" cx="50%" cy="100%" r="100%">
          <stop offset="0" stopColor="#B23A55" />
          <stop offset="0.7" stopColor="#E98AA2" />
          <stop offset="1" stopColor="#F9D3DC" />
        </radialGradient>
        <radialGradient id="pg3" cx="50%" cy="100%" r="100%">
          <stop offset="0" stopColor="#C9862D" />
          <stop offset="0.6" stopColor="#F3C98C" />
          <stop offset="1" stopColor="#FFF4DE" />
        </radialGradient>
        <linearGradient id="lg1" x1="0" x2="1">
          <stop offset="0" stopColor="#5C7A4E" />
          <stop offset="1" stopColor="#9DBB86" />
        </linearGradient>
      </defs>
      <path d="M100,258 C94,210 106,160 98,100" stroke="#5C7A4E" strokeWidth="3" fill="none" />
      <path d="M100,214 C116,200 128,196 140,186" stroke="#5C7A4E" strokeWidth="2" fill="none" />
      <path d="M99,196 C66,186 46,160 42,128 C74,136 94,160 99,196Z" fill="url(#lg1)" />
      <path d="M99,196 C80,170 62,150 44,130" stroke="#3F5A35" strokeWidth="0.8" fill="none" />
      <path d="M101,166 C130,156 150,132 156,104 C128,110 108,134 101,166Z" fill="url(#lg1)" />
      <path d="M101,166 C120,146 138,124 155,106" stroke="#3F5A35" strokeWidth="0.8" fill="none" />
      <g transform="translate(98 84)">
        {outerAngles.map((a) => (
          <ellipse
            key={a}
            rx="15"
            ry="32"
            cy="-26"
            fill="url(#pg1)"
            stroke="#D98A9E"
            strokeWidth="0.5"
            transform={`rotate(${a})`}
          />
        ))}
        {innerAngles.map((a) => (
          <ellipse
            key={a}
            rx="12"
            ry="24"
            cy="-18"
            fill="url(#pg2)"
            stroke="#D98A9E"
            strokeWidth="0.5"
            transform={`rotate(${a})`}
          />
        ))}
        <circle r="11" fill="#E9B64A" />
        <circle r="1.8" cx="7" cy="0" fill="#7E5A1C" />
        <circle r="1.8" cx="4.4" cy="5.5" fill="#7E5A1C" />
        <circle r="1.8" cx="-1.6" cy="6.8" fill="#7E5A1C" />
        <circle r="1.8" cx="-6.3" cy="3" fill="#7E5A1C" />
        <circle r="1.8" cx="-6.3" cy="-3.1" fill="#7E5A1C" />
        <circle r="1.8" cx="-1.5" cy="-6.8" fill="#7E5A1C" />
        <circle r="1.8" cx="4.4" cy="-5.4" fill="#7E5A1C" />
      </g>
      <g transform="translate(140 186) scale(0.42)">
        {smallAngles.map((a) => (
          <ellipse
            key={a}
            rx="15"
            ry="32"
            cy="-26"
            fill="url(#pg3)"
            stroke="#C9A066"
            strokeWidth="0.5"
            transform={`rotate(${a})`}
          />
        ))}
        <circle r="11" fill="#C9862D" />
      </g>
      <g transform="translate(56 122) scale(0.3)">
        <ellipse rx="16" ry="34" cy="-20" fill="url(#pg2)" />
        <ellipse rx="14" ry="30" cy="-20" fill="url(#pg1)" transform="rotate(-24)" />
        <ellipse rx="14" ry="30" cy="-20" fill="url(#pg1)" transform="rotate(24)" />
      </g>
    </svg>
  );
}

export function GaneshaMedallion({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Lord Ganesha"
      className={`rounded-full flex items-center justify-center shrink-0 ${className}`}
      style={{
        background: 'radial-gradient(circle at 40% 35%, #FFFDF6, #F3E6C8)',
        boxShadow:
          '0 0 0 2px var(--gold-l), 0 0 0 5px rgba(184,137,59,0.32), 0 8px 24px -6px rgba(90,50,10,0.45)',
      }}
    >
      <svg viewBox="0 0 100 100" className="w-[82%] h-[82%]" aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="none" stroke="#C9A04F" strokeWidth="1" strokeDasharray="2 3" />
        {/* Sacred Halo */}
        <circle cx="50" cy="40" r="24" fill="#FBE8B8" opacity="0.55" />
        {/* Crown (Mukut) */}
        <path
          d="M36 30 L42 16 L50 22 L58 16 L64 30 Z"
          fill="url(#goldGrad)"
          stroke="#7E5A1C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="14" r="2.6" fill="#B23A55" />
        {/* Ears */}
        <path
          d="M34 36 C21 32 16 44 21 55 C25 63 32 61 36 56"
          fill="#E9B872"
          stroke="#7E5A1C"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M66 36 C79 32 84 44 79 55 C75 63 68 61 64 56"
          fill="#E9B872"
          stroke="#7E5A1C"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Head & Trunk */}
        <path
          d="M35 34 C35 26 65 26 65 34 C66 48 60 56 54 60 C50 64 46 68 46 73 C46 77 50 79 54 77 C57 75 57 71 54 71"
          fill="#F6D8A4"
          stroke="#7E5A1C"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Tilak */}
        <path d="M50 32 V40 M47 35 H53" stroke="#9E2235" strokeWidth="1.6" strokeLinecap="round" />
        {/* Eyes */}
        <path d="M41 44 Q44 42 46 44" fill="none" stroke="#4E0F20" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M54 44 Q56 42 59 44" fill="none" stroke="#4E0F20" strokeWidth="1.5" strokeLinecap="round" />
        {/* Tusk */}
        <path d="M57 54 L63 59" stroke="#FFFDF8" strokeWidth="2.2" strokeLinecap="round" />
        {/* Lotus Base */}
        <path
          d="M30 82 Q50 74 70 82 Q50 90 30 82 Z"
          fill="#E07A95"
          stroke="#7A1F37"
          strokeWidth="0.9"
        />
      </svg>
    </div>
  );
}

export function BabaMohanRamMedallion({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Baba Mohan Ram"
      className={`rounded-full flex items-center justify-center shrink-0 ${className}`}
      style={{
        background: 'radial-gradient(circle at 40% 35%, #FFFDF6, #F3E6C8)',
        boxShadow:
          '0 0 0 2px var(--gold-l), 0 0 0 5px rgba(184,137,59,0.32), 0 8px 24px -6px rgba(90,50,10,0.45)',
      }}
    >
      <svg viewBox="0 0 100 100" className="w-[82%] h-[82%]" aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="none" stroke="#C9A04F" strokeWidth="1" strokeDasharray="2 3" />
        {/* Radiating Divine Rays */}
        <g stroke="#D9A74A" strokeWidth="1.1" opacity="0.75">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line key={deg} x1="50" y1="12" x2="50" y2="20" transform={`rotate(${deg} 50 48)`} />
          ))}
        </g>
        <circle cx="50" cy="48" r="26" fill="#FDEAC0" opacity="0.65" />
        {/* Sacred Akhand Jyoti Flame */}
        <path
          d="M50 18 C59 32 62 44 50 56 C38 44 41 32 50 18 Z"
          fill="#F59E0B"
          stroke="#9A3412"
          strokeWidth="1.2"
        />
        <path d="M50 28 C55 37 56 44 50 52 C44 44 45 37 50 28 Z" fill="#FFF7D6" />
        {/* Temple Diya Lamp */}
        <path
          d="M28 58 Q50 54 72 58 C70 70 60 76 50 76 C40 76 30 70 28 58 Z"
          fill="url(#goldGrad)"
          stroke="#7E5A1C"
          strokeWidth="1.3"
        />
        {/* Decorative Tilak & Pedestal */}
        <path d="M36 82 H64" stroke="#7E5A1C" strokeWidth="2" strokeLinecap="round" />
        <circle cx="50" cy="66" r="3.2" fill="#9E2235" />
      </svg>
    </div>
  );
}

export function RoyalMonogram({
  className = 'w-28 h-28',
  decorative = false,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 180 180"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={decorative ? undefined : 'Seema and Bhupesh monogram'}
    >
      {/* Ornate wreath ring */}
      <circle cx="90" cy="90" r="78" fill="none" stroke="url(#goldGrad)" strokeWidth="2" />
      <circle
        cx="90"
        cy="90"
        r="70"
        fill="none"
        stroke="#B8893B"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      {/* Top Lotus Crown */}
      <path
        d="M90 12 C95 20 97 26 90 32 C83 26 85 20 90 12 Z"
        fill="url(#goldGrad)"
      />
      <path
        d="M90 32 C80 28 74 22 72 16 C79 18 85 24 90 32 Z"
        fill="#C9A04F"
      />
      <path
        d="M90 32 C100 28 106 22 108 16 C101 18 95 24 90 32 Z"
        fill="#C9A04F"
      />
      {/* Bottom Flourish */}
      <path
        d="M66 150 Q90 162 114 150"
        fill="none"
        stroke="url(#goldGrad)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="90" cy="156" r="2.8" fill="#B8893B" />
      {/* Intertwined S & B */}
      <text
        x="62"
        y="108"
        textAnchor="middle"
        fill="#4E0F20"
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '64px',
          fontWeight: 500,
        }}
      >
        S
      </text>
      <text
        x="91"
        y="104"
        textAnchor="middle"
        fill="url(#goldGrad)"
        style={{
          fontFamily: '"Great Vibes", cursive',
          fontSize: '36px',
        }}
      >
        &amp;
      </text>
      <text
        x="119"
        y="108"
        textAnchor="middle"
        fill="#4E0F20"
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '64px',
          fontWeight: 500,
        }}
      >
        B
      </text>
    </svg>
  );
}

export function CrownMarkerIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="#B8893B"
      strokeWidth="1.4"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 23 L4 10 L10 15 L16 6 L22 15 L28 10 L27 23 Z" />
      <path d="M5 26.5h22" />
      <circle cx="16" cy="18" r="1.6" />
      <circle cx="10.5" cy="19" r="1" />
      <circle cx="21.5" cy="19" r="1" />
    </svg>
  );
}

export function LotusSvg({
  idSuffix,
  bloomed,
  className = '',
}: {
  idSuffix: string;
  bloomed: boolean;
  className?: string;
}) {
  const petals: Array<{ r: number; delay: number; fill: string; stroke: string; len: number }> = [
    { r: -80, delay: 0, fill: `lp1-${idSuffix}`, stroke: '#C9567A', len: 70 },
    { r: -58, delay: 0.12, fill: `lp1-${idSuffix}`, stroke: '#C9567A', len: 70 },
    { r: 58, delay: 0.24, fill: `lp1-${idSuffix}`, stroke: '#C9567A', len: 70 },
    { r: 80, delay: 0.36, fill: `lp1-${idSuffix}`, stroke: '#C9567A', len: 70 },
    { r: -38, delay: 0.4, fill: `lp1-${idSuffix}`, stroke: '#C9567A', len: 90 },
    { r: 38, delay: 0.5, fill: `lp1-${idSuffix}`, stroke: '#C9567A', len: 90 },
    { r: -18, delay: 0.6, fill: `lp2-${idSuffix}`, stroke: '#D6869E', len: 92 },
    { r: 18, delay: 0.7, fill: `lp2-${idSuffix}`, stroke: '#D6869E', len: 92 },
    { r: 0, delay: 0.85, fill: `lp2-${idSuffix}`, stroke: '#D6869E', len: 100 },
  ];

  return (
    <div className={`${bloomed ? 'lotus-bloomed' : ''} ${className}`}>
      <svg viewBox="0 0 200 170" className="w-full h-auto overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id={`lp1-${idSuffix}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#F7C9D6" />
            <stop offset="1" stopColor="#E77D9A" />
          </linearGradient>
          <linearGradient id={`lp2-${idSuffix}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#FFF1F5" />
            <stop offset="1" stopColor="#F3A6BC" />
          </linearGradient>
          <radialGradient id={`lglow-${idSuffix}`}>
            <stop offset="0" stopColor="#FFE7A8" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FFE7A8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="100" cy="150" rx="90" ry="12" fill="#1F4D3E" opacity="0.9" />
        <ellipse cx="100" cy="148" rx="70" ry="8" fill="#2E6B52" />
        <circle cx="100" cy="110" r="60" fill={`url(#lglow-${idSuffix})`} opacity="0.5" />
        {petals.map((p, idx) => (
          <g
            key={idx}
            className="lotus-petal"
            style={
              {
                '--r': `${p.r}deg`,
                transitionDelay: `${p.delay}s`,
              } as React.CSSProperties
            }
          >
            <path
              d={`M100,150 C${100 - p.len * 0.32},${150 - p.len * 0.45} ${100 - p.len * 0.18},${150 - p.len * 0.85} 100,${150 - p.len} C${100 + p.len * 0.18},${150 - p.len * 0.85} ${100 + p.len * 0.32},${150 - p.len * 0.45} 100,150Z`}
              fill={`url(#${p.fill})`}
              stroke={p.stroke}
              strokeWidth="0.6"
            />
          </g>
        ))}
        <circle cx="100" cy="128" r="7" fill="#F2C14E" />
      </svg>
    </div>
  );
}
