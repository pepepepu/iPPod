import { COVER_FONTS } from '../components/AlbumCover/fonts';
import { CoverText, Sparkle } from '../components/AlbumCover/shared';

// Capa do "álbum" da versão rápida, no mesmo estilo das capas do iPod.
export function FrontCover({ uid }: { uid: string }) {
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" style={{ display: 'block' }}>
      <defs>
        <radialGradient id={`${uid}-bg`} cx="0.35" cy="0.3" r="0.95">
          <stop offset="0" stopColor="#00f0ff" />
          <stop offset="0.45" stopColor="#1d4ed8" />
          <stop offset="1" stopColor="#090d16" />
        </radialGradient>
        <linearGradient id={`${uid}-chrome`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.48" stopColor="#c9d6ea" />
          <stop offset="0.52" stopColor="#7d8fb0" />
          <stop offset="1" stopColor="#f2f6ff" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${uid}-bg)`} />
      {/* iPod em silhueta */}
      <g transform="translate(118 46) scale(0.82) rotate(-8 30 52) translate(-98 -50)">
        <rect x="98" y="50" width="62" height="104" rx="9" fill={`url(#${uid}-chrome)`} />
        <rect x="104" y="57" width="50" height="38" rx="3" fill="#0b1622" />
        <rect x="107" y="61" width="44" height="7" fill="#1362d6" />
        <rect x="107" y="71" width="30" height="3" fill="#5a6578" />
        <rect x="107" y="78" width="36" height="3" fill="#5a6578" />
        <rect x="107" y="85" width="26" height="3" fill="#5a6578" />
        <circle cx="129" cy="124" r="20" fill="#18191c" />
        <circle cx="129" cy="124" r="7" fill={`url(#${uid}-chrome)`} />
      </g>
      <Sparkle x={36} y={150} r={9} />
      <Sparkle x={176} y={40} r={6} />
      <Sparkle x={70} y={40} r={4} opacity={0.8} />
      <CoverText font={COVER_FONTS.orbitron} size={7} weight={700} spacing={3} x={14} y={22} color="#bdf7ff">
        IPPOD-001
      </CoverText>
      <CoverText font={COVER_FONTS.bebas} size={42} x={12} y={84} color="#ffffff">
        PEDRO
      </CoverText>
      <CoverText font={COVER_FONTS.bebas} size={42} x={12} y={120} color="#ffffff">
        PAULO
      </CoverText>
      <CoverText font={COVER_FONTS.monoton} size={21} x={100} y={188} anchor="middle" color="#bdf7ff" glow="#00f0ff">
        ippod
      </CoverText>
    </svg>
  );
}
