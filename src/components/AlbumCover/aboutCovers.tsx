import { COVER_FONTS } from './fonts';
import { CoverText, type CoverProps } from './shared';

export function IdentityCover({ uid }: CoverProps) {
  const ridges = Array.from({ length: 11 }, (_, index) => 10 + index * 7.5);

  return (
    <>
      <defs>
        <linearGradient id={`${uid}-ink`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00f0ff" />
          <stop offset="0.5" stopColor="#7a5cff" />
          <stop offset="1" stopColor="#ff2fb3" />
        </linearGradient>
        <filter id={`${uid}-glow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="200" height="200" fill="#07070c" />
      <g fill="none" stroke={`url(#${uid}-ink)`} strokeWidth="3.2" strokeLinecap="round" filter={`url(#${uid}-glow)`}>
        {ridges.map((r, index) => (
          <ellipse
            key={r}
            cx={104 + index * 0.6}
            cy={104 - index * 1.2}
            rx={r * 0.78}
            ry={r}
            strokeDasharray={index % 3 === 0 ? `${r * 2.2} 9` : index % 3 === 1 ? `${r * 3.4} 7` : undefined}
            strokeDashoffset={index * 11}
            transform={`rotate(${-12 + index * 1.5} 104 104)`}
          />
        ))}
      </g>
      <CoverText font={COVER_FONTS.michroma} size={9} spacing={4.5} x={100} y={188} anchor="middle" color="#9ff6ff">
        IDENTIDADE
      </CoverText>
    </>
  );
}

function IsoBlock({
  x,
  y,
  size,
  height,
  top,
  left,
  right,
}: {
  x: number;
  y: number;
  size: number;
  height: number;
  top: string;
  left: string;
  right: string;
}) {
  const hw = size;
  const hh = size / 2;
  return (
    <g stroke="#111111" strokeWidth="1" strokeLinejoin="round">
      <path d={`M${x} ${y - height} L${x + hw} ${y - height + hh} L${x} ${y - height + size} L${x - hw} ${y - height + hh} Z`} fill={top} />
      <path d={`M${x - hw} ${y - height + hh} L${x} ${y - height + size} L${x} ${y + size} L${x - hw} ${y + hh} Z`} fill={left} />
      <path d={`M${x + hw} ${y - height + hh} L${x} ${y - height + size} L${x} ${y + size} L${x + hw} ${y + hh} Z`} fill={right} />
    </g>
  );
}

export function WorkCover() {
  const blocks = [
    { x: 100, y: 70, h: 40 },
    { x: 72, y: 84, h: 70 },
    { x: 128, y: 84, h: 24 },
    { x: 44, y: 98, h: 30 },
    { x: 100, y: 98, h: 96 },
    { x: 156, y: 98, h: 52 },
    { x: 72, y: 112, h: 48 },
    { x: 128, y: 112, h: 64 },
    { x: 100, y: 126, h: 34 },
  ];

  return (
    <>
      <rect width="200" height="200" fill="#ff6a00" />
      {Array.from({ length: 10 }).map((_, index) => (
        <path key={index} d={`M0 ${120 + index * 10} L200 ${20 + index * 10}`} stroke="#111111" strokeWidth="0.5" opacity="0.25" />
      ))}
      {blocks.map((block) => (
        <IsoBlock
          key={`${block.x}-${block.y}`}
          x={block.x}
          y={block.y}
          size={26}
          height={block.h}
          top="#ffffff"
          left="#111111"
          right="#ff8a2a"
        />
      ))}
      <CoverText font={COVER_FONTS.rubikMono} size={34} x={12} y={188} color="#111111">
        sead
      </CoverText>
    </>
  );
}

export function AcademyCover({ uid }: CoverProps) {
  const meridians = [56, 42, 26, 10];

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-bg`} cx="0.5" cy="0.45" r="0.7">
          <stop offset="0" stopColor="#123a7a" />
          <stop offset="1" stopColor="#020617" />
        </radialGradient>
        <filter id={`${uid}-glow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="200" height="200" fill={`url(#${uid}-bg)`} />
      {Array.from({ length: 40 }).map((_, index) => (
        <circle
          key={index}
          cx={(index * 53) % 200}
          cy={(index * 89) % 200}
          r={index % 5 === 0 ? 1.2 : 0.6}
          fill="#ffffff"
          opacity="0.7"
        />
      ))}
      <g fill="none" stroke="#38e8ff" strokeWidth="1.3" filter={`url(#${uid}-glow)`}>
        <circle cx="100" cy="92" r="58" />
        {meridians.map((rx) => (
          <ellipse key={rx} cx="100" cy="92" rx={rx} ry="58" />
        ))}
        {[-40, -20, 0, 20, 40].map((dy) => {
          const half = Math.sqrt(58 * 58 - dy * dy);
          return <ellipse key={dy} cx="100" cy={92 + dy} rx={half} ry={half * 0.18} />;
        })}
      </g>
      <g fill="none" stroke="#ffcf3a" strokeWidth="1.6" filter={`url(#${uid}-glow)`}>
        <ellipse cx="100" cy="92" rx="84" ry="22" transform="rotate(-20 100 92)" />
      </g>
      <circle cx="176" cy="66" r="5" fill="#ffcf3a" />
      <circle cx="24" cy="118" r="3.5" fill="#ffcf3a" />
      <defs>
        <path id={`${uid}-orbit`} d="M16 92 A 84 22 0 0 0 184 92" transform="rotate(-20 100 92)" />
      </defs>
      <text fontFamily={COVER_FONTS.audiowide} fontSize="13" letterSpacing="3" fill="#ffcf3a" stroke="#020617" strokeWidth="3" paintOrder="stroke" dy="-6">
        <textPath href={`#${uid}-orbit`} startOffset="50%" textAnchor="middle">
          UFS &amp; LAWD
        </textPath>
      </text>
    </>
  );
}
