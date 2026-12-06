import { COVER_FONTS } from './fonts';
import { CoverText, type CoverProps } from './shared';

export function EmailCover({ uid }: CoverProps) {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f6fff" />
          <stop offset="0.6" stopColor="#ff8fc8" />
          <stop offset="1" stopColor="#ffd08a" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${uid}-sky)`} />
      <ellipse cx="44" cy="150" rx="40" ry="10" fill="#ffffff" opacity="0.45" />
      <ellipse cx="160" cy="176" rx="50" ry="9" fill="#ffffff" opacity="0.35" />
      <path
        d="M14 170 C 40 120, 90 150, 70 112 C 56 84, 96 80, 112 92"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
        strokeDasharray="5 6"
        strokeLinecap="round"
      />
      <g transform="rotate(-18 140 70)">
        <path d="M84 84 L190 52 L120 96 Z" fill="#ffffff" />
        <path d="M120 96 L190 52 L130 116 Z" fill="#dfe6f3" />
        <path d="M120 96 L130 116 L118 104 Z" fill="#b9c4d8" />
        <path d="M84 84 L120 96 L106 100 Z" fill="#eef2f9" />
      </g>
      <CoverText font={COVER_FONTS.marker} size={32} x={18} y={52} rotate={-8}>
        e-mail
      </CoverText>
    </>
  );
}

export function GithubCover({ uid }: CoverProps) {
  const main = [30, 56, 82, 108, 134, 160];

  return (
    <>
      <defs>
        <filter id={`${uid}-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="200" height="200" fill="#05070a" />
      <g fill="none" strokeWidth="4" strokeLinecap="round" filter={`url(#${uid}-glow)`}>
        <path d="M100 14 V176" stroke="#39ff88" />
        <path d="M100 56 C 100 70, 146 66, 146 84 V118 C 146 132, 100 128, 100 142" stroke="#ff2fb3" />
        <path d="M100 82 C 100 92, 56 90, 56 104 V150 C 56 164, 100 158, 100 168" stroke="#2fd6ff" />
      </g>
      <g filter={`url(#${uid}-glow)`}>
        {main.map((y) => (
          <circle key={y} cx="100" cy={y} r="7" fill="#05070a" stroke="#39ff88" strokeWidth="3" />
        ))}
        {[84, 104].map((y) => (
          <circle key={y} cx="146" cy={y} r="6" fill="#05070a" stroke="#ff2fb3" strokeWidth="3" />
        ))}
        {[112, 132].map((y) => (
          <circle key={y} cx="56" cy={y} r="6" fill="#05070a" stroke="#2fd6ff" strokeWidth="3" />
        ))}
      </g>
      <CoverText font={COVER_FONTS.pressStart} size={10} x={186} y={190} anchor="end" color="#39ff88" glow="#39ff88">
        github
      </CoverText>
    </>
  );
}

export function LinkedinCover({ uid }: CoverProps) {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-bg`} cx="0.5" cy="0.4" r="0.8">
          <stop offset="0" stopColor="#4aa3ff" />
          <stop offset="1" stopColor="#06306e" />
        </radialGradient>
        <linearGradient id={`${uid}-chrome`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#b7c6dc" />
          <stop offset="0.5" stopColor="#3b4a66" />
          <stop offset="0.65" stopColor="#dfe8f5" />
          <stop offset="1" stopColor="#7d8ca6" />
        </linearGradient>
        <clipPath id={`${uid}-front`}>
          <rect x="100" y="0" width="100" height="98" />
        </clipPath>
      </defs>
      <rect width="200" height="200" fill={`url(#${uid}-bg)`} />
      <g fill="none" strokeWidth="16">
        <circle cx="78" cy="100" r="40" stroke="#1b2740" strokeWidth="19" />
        <circle cx="78" cy="100" r="40" stroke={`url(#${uid}-chrome)`} />
        <circle cx="124" cy="100" r="40" stroke="#1b2740" strokeWidth="19" />
        <circle cx="124" cy="100" r="40" stroke={`url(#${uid}-chrome)`} />
        <g clipPath={`url(#${uid}-front)`}>
          <circle cx="78" cy="100" r="40" stroke="#1b2740" strokeWidth="19" />
          <circle cx="78" cy="100" r="40" stroke={`url(#${uid}-chrome)`} />
        </g>
      </g>
      <ellipse cx="62" cy="66" rx="10" ry="4" fill="#ffffff" opacity="0.8" transform="rotate(-35 62 66)" />
      <CoverText font={COVER_FONTS.playfair} size={30} weight={700} italic x={100} y={182} anchor="middle">
        LinkedIn
      </CoverText>
    </>
  );
}
