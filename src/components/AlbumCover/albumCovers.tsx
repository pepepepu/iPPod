import { COVER_FONTS } from './fonts';
import { CoverText, Sparkle, type CoverProps } from './shared';

export function AutoraisCover({ uid }: CoverProps) {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-bg`} cx="0.5" cy="0.45" r="0.8">
          <stop offset="0" stopColor="#ff5ccf" />
          <stop offset="0.6" stopColor="#9b1fd6" />
          <stop offset="1" stopColor="#2a0647" />
        </radialGradient>
        <linearGradient id={`${uid}-wingA`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7ff6ff" />
          <stop offset="0.5" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ff9be6" />
        </linearGradient>
        <linearGradient id={`${uid}-wingB`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe36b" />
          <stop offset="1" stopColor="#ff4fb8" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${uid}-bg)`} />
      <g transform="rotate(-10 100 100)" stroke="#2a0647" strokeWidth="1.5">
        <path d="M98 96 C 70 40, 18 40, 26 82 C 30 104, 66 108, 98 100 Z" fill={`url(#${uid}-wingA)`} />
        <path d="M102 96 C 130 40, 182 40, 174 82 C 170 104, 134 108, 102 100 Z" fill={`url(#${uid}-wingA)`} />
        <path d="M98 104 C 66 110, 40 146, 62 158 C 80 168, 96 136, 98 108 Z" fill={`url(#${uid}-wingB)`} />
        <path d="M102 104 C 134 110, 160 146, 138 158 C 120 168, 104 136, 102 108 Z" fill={`url(#${uid}-wingB)`} />
        <ellipse cx="100" cy="104" rx="4" ry="30" fill="#2a0647" />
        <path d="M98 76 C 92 60, 84 54, 78 52 M102 76 C 108 60, 116 54, 122 52" fill="none" />
        <circle cx="56" cy="72" r="8" fill="#ffffff" opacity="0.7" stroke="none" />
        <circle cx="144" cy="72" r="8" fill="#ffffff" opacity="0.7" stroke="none" />
      </g>
      <Sparkle x={36} y={150} r={8} />
      <Sparkle x={170} y={36} r={6} />
      <CoverText font={COVER_FONTS.orbitron} size={7} weight={700} spacing={3} x={100} y={22} anchor="middle" color="#ffd1f5">
        PEDRO PAULO
      </CoverText>
      <CoverText font={COVER_FONTS.monoton} size={30} x={100} y={188} anchor="middle" color="#ffd1f5" glow="#ff4fd8">
        autorais
      </CoverText>
    </>
  );
}

export function CampusSessionsCover({ uid }: CoverProps) {
  const beams = [
    { x: 40, color: '#ff9a1f', angle: 14 },
    { x: 100, color: '#4fb4ff', angle: -6 },
    { x: 160, color: '#ff4fb8', angle: -18 },
  ];

  return (
    <>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050816" />
          <stop offset="1" stopColor="#1a1440" />
        </linearGradient>
        {beams.map((beam) => (
          <linearGradient key={beam.x} id={`${uid}-beam-${beam.x}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={beam.color} stopOpacity="0.95" />
            <stop offset="1" stopColor={beam.color} stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>
      <rect width="200" height="200" fill={`url(#${uid}-bg)`} />
      {beams.map((beam) => (
        <path
          key={beam.x}
          d={`M${beam.x - 4} 0 L${beam.x + 4} 0 L${beam.x + 46} 170 L${beam.x - 46} 170 Z`}
          fill={`url(#${uid}-beam-${beam.x})`}
          opacity="0.7"
          transform={`rotate(${beam.angle} ${beam.x} 0)`}
          style={{ mixBlendMode: 'screen' }}
        />
      ))}
      {beams.map((beam) => (
        <circle key={beam.x} cx={beam.x} cy="4" r="6" fill="#ffffff" />
      ))}
      <g fill="#000000">
        <path d="M0 200 V168 C 20 160, 40 166, 60 160 C 80 154, 100 164, 120 158 C 140 152, 170 162, 200 156 V200 Z" />
        {[12, 34, 56, 80, 104, 126, 150, 172, 192].map((cx, index) => (
          <circle key={cx} cx={cx} cy={160 - (index % 3) * 4} r={9 - (index % 2)} />
        ))}
      </g>
      <g stroke="#000000" strokeWidth="7" strokeLinecap="round">
        <path d="M30 156 L22 128 L16 118" />
        <path d="M92 152 L98 124 L94 112" />
        <path d="M140 154 L150 128 L160 120" />
        <path d="M178 150 L184 132" />
      </g>
      <CoverText font={COVER_FONTS.stencil} size={19} x={100} y={40} anchor="middle">
        CAMPUS SESSIONS
      </CoverText>
      <CoverText font={COVER_FONTS.stencil} size={9} spacing={3} x={100} y={56} anchor="middle" color="#ffb14a">
        PEDRO PAULO • AO VIVO
      </CoverText>
    </>
  );
}

export function ExpedienteCover({ uid }: CoverProps) {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3c27a" />
          <stop offset="1" stopColor="#b8642a" />
        </linearGradient>
        <linearGradient id={`${uid}-mug`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1a0f08" />
          <stop offset="0.4" stopColor="#3a2416" />
          <stop offset="1" stopColor="#120a05" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${uid}-bg)`} />
      <g transform="rotate(-24 100 100)" fill="#fff3dc" opacity="0.38">
        {Array.from({ length: 9 }).map((_, index) => (
          <rect key={index} x="-60" y={-30 + index * 26} width="320" height="12" />
        ))}
      </g>
      <rect x="0" y="150" width="200" height="50" fill="#6b3414" opacity="0.55" />
      <g>
        <path d="M70 92 H134 L128 160 C 127 166, 122 170, 116 170 H88 C 82 170, 77 166, 76 160 Z" fill={`url(#${uid}-mug)`} />
        <path d="M132 104 C 152 104, 154 136, 128 140" fill="none" stroke="#1a0f08" strokeWidth="8" />
        <ellipse cx="102" cy="92" rx="32" ry="5" fill="#4a2c18" />
        <ellipse cx="102" cy="173" rx="44" ry="5" fill="#000000" opacity="0.25" />
      </g>
      <g fill="none" stroke="#fff3dc" strokeWidth="2.4" strokeLinecap="round" opacity="0.75">
        <path d="M90 80 C 80 66, 100 58, 90 42" />
        <path d="M106 82 C 96 64, 118 56, 106 34" />
        <path d="M120 80 C 112 68, 128 62, 120 50" />
      </g>
      <CoverText font={COVER_FONTS.typewriter} size={10} x={14} y={168} color="#fff3dc" opacity={0.85}>
        pedro paulo
      </CoverText>
      <CoverText font={COVER_FONTS.typewriter} size={26} x={14} y={190} color="#fff3dc">
        expediente
      </CoverText>
    </>
  );
}
