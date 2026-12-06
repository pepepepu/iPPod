import { COVER_FONTS } from './fonts';
import { CoverText, Sparkle, type CoverProps } from './shared';

export function AboutMenuCover({ uid }: CoverProps) {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb21e" />
          <stop offset="1" stopColor="#ff5a00" />
        </linearGradient>
        <pattern id={`${uid}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.3" fill="#ffffff" opacity="0.35" />
        </pattern>
      </defs>
      <rect width="200" height="200" fill={`url(#${uid}-bg)`} />
      <circle cx="160" cy="58" r="70" fill={`url(#${uid}-dots)`} />
      <g fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round">
        <path d="M78 74 C 58 48, 24 52, 26 78 C 28 98, 54 98, 54 80 C 54 70, 42 68, 40 78" />
        <path d="M70 98 C 40 102, 22 128, 36 146 C 48 160, 70 146, 60 134 C 54 126, 44 132, 48 138" />
        <path d="M92 58 C 92 30, 116 14, 136 26 C 150 36, 140 54, 128 48 C 120 44, 124 36, 130 38" />
        <path d="M60 112 C 40 112, 18 108, 8 92" />
      </g>
      {[
        [24, 40],
        [18, 120],
        [150, 18],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`} fill="#ffffff">
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse key={angle} cx={cx} cy={cy - 6} rx="3.2" ry="6" transform={`rotate(${angle} ${cx} ${cy})`} />
          ))}
          <circle cx={cx} cy={cy} r="3" fill="#ff5a00" />
        </g>
      ))}
      <path
        d="M70 200 L70 178 C 66 160, 56 150, 58 128 C 60 100, 76 74, 104 66 C 130 58, 158 70, 164 96 C 166 106, 164 112, 168 120 L 178 136 C 180 140, 176 143, 171 143 L 169 152 C 171 157, 167 160, 165 161 C 167 167, 163 172, 156 172 L 142 172 C 137 174, 137 184, 139 200 Z"
        fill="#111111"
      />
      <CoverText font={COVER_FONTS.pacifico} size={30} x={14} y={184} rotate={-7} outline="#b33a00" outlineWidth={4}>
        sobre mim
      </CoverText>
    </>
  );
}

export function SkillsMenuCover({ uid }: CoverProps) {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-bg`} cx="0.7" cy="0.2" r="1">
          <stop offset="0" stopColor="#3aa0ff" />
          <stop offset="0.5" stopColor="#0b2f8a" />
          <stop offset="1" stopColor="#020617" />
        </radialGradient>
        <linearGradient id={`${uid}-chrome`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.3" stopColor="#c9dcff" />
          <stop offset="0.48" stopColor="#2a3a66" />
          <stop offset="0.55" stopColor="#0d1530" />
          <stop offset="0.75" stopColor="#7fa6e6" />
          <stop offset="1" stopColor="#e6f0ff" />
        </linearGradient>
        <linearGradient id={`${uid}-chrome2`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.4" stopColor="#5d7bb8" />
          <stop offset="0.6" stopColor="#0d1530" />
          <stop offset="1" stopColor="#9fc0ff" />
        </linearGradient>
        <radialGradient id={`${uid}-ball`} cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.3" stopColor="#bcd3ff" />
          <stop offset="0.7" stopColor="#1b2a55" />
          <stop offset="1" stopColor="#8fb2f0" />
        </radialGradient>
        <radialGradient id={`${uid}-flare`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="0.25" stopColor="#bfe3ff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#3aa0ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${uid}-bg)`} />
      <g transform="rotate(-18 100 112)">
        <ellipse cx="100" cy="112" rx="74" ry="42" fill={`url(#${uid}-chrome)`} />
        <ellipse cx="100" cy="106" rx="38" ry="15" fill={`url(#${uid}-chrome2)`} />
        <ellipse cx="100" cy="110" rx="34" ry="11" fill="#04102e" />
      </g>
      <circle cx="56" cy="150" r="16" fill={`url(#${uid}-ball)`} />
      <circle cx="150" cy="58" r="9" fill={`url(#${uid}-ball)`} />
      <circle cx="152" cy="36" r="40" fill={`url(#${uid}-flare)`} />
      <rect x="40" y="35" width="200" height="2" fill="#ffffff" opacity="0.7" transform="rotate(-8 152 36)" />
      <circle cx="96" cy="66" r="5" fill="#bfe3ff" opacity="0.4" />
      <circle cx="74" cy="82" r="9" fill="#bfe3ff" opacity="0.15" />
      <CoverText font={COVER_FONTS.orbitron} size={10.5} weight={700} spacing={4} x={100} y={30} anchor="middle" color="#d6e8ff">
        O QUE EU FAÇO
      </CoverText>
    </>
  );
}

export function DiscographyMenuCover({ uid }: CoverProps) {
  const wedges = ['#ff9de6', '#9ef0ff', '#fbff9e', '#b8a6ff', '#8affc8', '#ffb58a'];

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-disc`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f4f7fb" />
          <stop offset="1" stopColor="#c3ccd9" />
        </radialGradient>
        <clipPath id={`${uid}-clip`}>
          <circle cx="150" cy="150" r="146" />
        </clipPath>
      </defs>
      <rect width="200" height="200" fill="#e9edf3" />
      <circle cx="150" cy="150" r="146" fill={`url(#${uid}-disc)`} />
      <g clipPath={`url(#${uid}-clip)`} style={{ mixBlendMode: 'multiply' }}>
        {wedges.map((color, index) => {
          const a1 = (index * Math.PI) / 3 - 2.2;
          const a2 = a1 + 0.32;
          return (
            <path
              key={color}
              d={`M150 150 L${150 + 220 * Math.cos(a1)} ${150 + 220 * Math.sin(a1)} L${150 + 220 * Math.cos(a2)} ${150 + 220 * Math.sin(a2)} Z`}
              fill={color}
              opacity="0.4"
            />
          );
        })}
      </g>
      {[140, 126, 112, 98, 84, 70].map((r) => (
        <circle key={r} cx="150" cy="150" r={r} fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.6" />
      ))}
      <circle cx="150" cy="150" r="46" fill="#f4f7fb" stroke="#b5bfcd" />
      <circle cx="150" cy="150" r="18" fill="#e9edf3" stroke="#b5bfcd" />
      <Sparkle x={58} y={96} r={10} />
      <CoverText font={COVER_FONTS.majorMono} size={17} x={14} y={30} color="#1b2233">
        discografia
      </CoverText>
    </>
  );
}

export function PlaylistMenuCover() {
  return (
    <>
      <rect width="200" height="200" fill="#8cf03c" />
      <g transform="translate(-16 0)">
        <g stroke="#0a0a0a" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M100 62 L104 118" strokeWidth="26" />
          <path d="M92 72 L64 52 L52 26" strokeWidth="10" />
          <path d="M110 72 L142 90 L166 74" strokeWidth="10" />
          <path d="M100 118 L76 150 L60 192" strokeWidth="13" />
          <path d="M108 118 L136 148 L162 144" strokeWidth="13" />
        </g>
        <circle cx="98" cy="40" r="15" fill="#0a0a0a" />
        <path d="M86 46 C 80 70, 112 70, 112 96 C 112 106, 106 110, 110 114" fill="none" stroke="#ffffff" strokeWidth="1.6" />
        <circle cx="86" cy="45" r="3" fill="#ffffff" />
        <rect x="106" y="112" width="9" height="14" rx="2" fill="#ffffff" />
      </g>
      <CoverText font={COVER_FONTS.bebas} size={38} x={192} y={194} rotate={-90} color="#0a0a0a">
        MINHA PLAYLIST
      </CoverText>
    </>
  );
}

export function ContactMenuCover({ uid }: CoverProps) {
  const bokeh = [
    [30, 40, 22, '#ff4fb8'],
    [60, 150, 30, '#7f5cff'],
    [170, 170, 26, '#ff9de6'],
    [24, 100, 12, '#ffd1f0'],
    [176, 24, 16, '#b18cff'],
  ] as const;

  return (
    <>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a0a3d" />
          <stop offset="1" stopColor="#5e0f5c" />
        </linearGradient>
        <radialGradient id={`${uid}-bokeh`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="0.8" stopColor="#ffffff" stopOpacity="0.25" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5d6577" />
          <stop offset="0.25" stopColor="#f4f7fb" />
          <stop offset="0.55" stopColor="#aeb8c9" />
          <stop offset="1" stopColor="#4a5164" />
        </linearGradient>
        <radialGradient id={`${uid}-screen`} cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#c8f4ff" />
          <stop offset="1" stopColor="#1aa3e8" />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${uid}-bg)`} />
      {bokeh.map(([cx, cy, r, color]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={r} fill={color} opacity="0.35" />
          <circle cx={cx} cy={cy} r={r} fill={`url(#${uid}-bokeh)`} />
        </g>
      ))}
      <g transform="rotate(-16 110 120)">
        <rect x="78" y="10" width="64" height="92" rx="14" fill={`url(#${uid}-body)`} stroke="#2b2f3a" strokeWidth="1.5" />
        <rect x="88" y="22" width="44" height="58" rx="4" fill={`url(#${uid}-screen)`} stroke="#2b2f3a" />
        <path d="M110 62 C 96 50, 100 38, 110 46 C 120 38, 124 50, 110 62 Z" fill="#ff2f9b" />
        <rect x="104" y="12" width="12" height="3" rx="1.5" fill="#2b2f3a" />
        <rect x="78" y="104" width="64" height="110" rx="14" fill={`url(#${uid}-body)`} stroke="#2b2f3a" strokeWidth="1.5" />
        <rect x="80" y="98" width="60" height="10" rx="5" fill="#8a93a6" stroke="#2b2f3a" />
        {Array.from({ length: 12 }).map((_, index) => (
          <rect
            key={index}
            x={88 + (index % 3) * 15}
            y={118 + Math.floor(index / 3) * 14}
            width="12"
            height="9"
            rx="3"
            fill="#e9edf3"
            stroke="#6b7489"
            strokeWidth="0.8"
          />
        ))}
      </g>
      <Sparkle x={150} y={40} r={7} />
      <CoverText font={COVER_FONTS.vt323} size={26} x={12} y={190} color="#ff8ae0" glow="#ff2fb3">
        contato_
      </CoverText>
    </>
  );
}
