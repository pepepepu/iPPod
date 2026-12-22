import type { TechnicalPalette } from './palettes';

export interface MotifProps {
  palette: TechnicalPalette;
  chrome: string;
}

const STROKE = 2;

function Cota({
  x1,
  y1,
  x2,
  y2,
  color,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
}) {
  const vertical = x1 === x2;
  const tick = vertical
    ? `M${x1 - 4} ${y1} H ${x1 + 4} M${x2 - 4} ${y2} H ${x2 + 4}`
    : `M${x1} ${y1 - 4} V ${y1 + 4} M${x2} ${y2 - 4} V ${y2 + 4}`;
  return (
    <g stroke={color} strokeWidth="0.8" fill="none">
      <path d={`M${x1} ${y1} L${x2} ${y2}`} />
      <path d={tick} />
    </g>
  );
}

export function JackMotif({ palette, chrome }: MotifProps) {
  const { ink } = palette;
  return (
    <g>
      <path
        d="M42 100 C 24 100, 22 128, 30 150 C 34 162, 30 170, 22 176"
        fill="none"
        stroke={ink}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect x="40" y="86" width="56" height="28" rx="4" fill={ink} />
      {[50, 58, 66].map((x) => (
        <rect key={x} x={x} y="86" width="2" height="28" fill={chrome} opacity="0.55" />
      ))}
      <rect x="96" y="93" width="48" height="14" fill={chrome} stroke={ink} strokeWidth="1" />
      <rect x="112" y="93" width="3" height="14" fill={ink} />
      <rect x="128" y="93" width="3" height="14" fill={ink} />
      <path d="M144 93 L152 95 C 160 97, 160 103, 152 105 L144 107 Z" fill={chrome} stroke={ink} strokeWidth="1" />
      <g stroke={ink} strokeWidth="0.8" fill="none">
        <path d="M96 128 H 158" />
        <path d="M96 124 V 132 M158 124 V 132" />
        <path d="M96 128 L102 125 M96 128 L102 131 M158 128 L152 125 M158 128 L152 131" />
        <path d="M96 72 V 86 M144 72 V 93" strokeDasharray="2 2" />
      </g>
    </g>
  );
}

export function PocketPlayerMotif({ palette }: MotifProps) {
  const ink = '#181a1e';
  return (
    <g fill="none" stroke={ink} strokeWidth={STROKE}>
      <rect x="72" y="52" width="56" height="96" rx="8" />
      <rect x="80" y="61" width="40" height="30" rx="1.5" fill={ink} />
      <circle cx="100" cy="121" r="18" />
      <circle cx="100" cy="121" r="6" fill={palette.accent} />
      <Cota x1={142} y1={52} x2={142} y2={148} color={ink} />
    </g>
  );
}

export function ViewfinderMotif() {
  const ink = '#1a1c20';
  const corners = 'M60 82 V 70 H 72 M128 70 H 140 V 82 M140 118 V 130 H 128 M72 130 H 60 V 118';
  return (
    <g>
      <path d={corners} fill="none" stroke={ink} strokeWidth={STROKE} strokeLinecap="square" />
      <circle cx="100" cy="100" r="16" fill="none" stroke={ink} strokeWidth="1.5" />
      <path d="M80 100 H 85 M115 100 H 120" stroke={ink} strokeWidth="1.5" />
      <circle cx="100" cy="100" r="2.6" fill="#d94126" />
      <Cota x1={60} y1={146} x2={140} y2={146} color={ink} />
    </g>
  );
}

export function SetSquareMotif({ palette, chrome }: MotifProps) {
  const { ink } = palette;
  return (
    <g>
      <path
        d="M60 140 L 140 140 L 60 60 Z M74 126 L 106 126 L 74 94 Z"
        fill={chrome}
        fillRule="evenodd"
        stroke={ink}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <path d="M118 140 A 22 22 0 0 0 124.4 124.4" fill="none" stroke={ink} strokeWidth="0.8" />
      <path d="M60 154 H 140" stroke={ink} strokeWidth="0.8" />
      <path d="M60 150 V 158 M140 150 V 158" stroke={ink} strokeWidth="0.8" />
    </g>
  );
}

export function CaseStackMotif({ palette, chrome }: MotifProps) {
  const { ink, accent } = palette;
  const fills = [chrome, ink, accent];
  return (
    <g>
      {[70, 93, 116].map((x, idx) => (
        <rect
          key={x}
          x={x}
          y="64"
          width="14"
          height="72"
          rx="1.5"
          fill={fills[idx]}
          stroke={ink}
          strokeWidth={STROKE}
        />
      ))}
      <Cota x1={70} y1={150} x2={130} y2={150} color={ink} />
    </g>
  );
}

export function JackSocketMotif({ palette, chrome }: MotifProps) {
  const { ink } = palette;
  return (
    <g>
      <rect x="78" y="84" width="62" height="32" rx="3" fill={ink} />
      <rect x="66" y="90" width="12" height="20" fill={chrome} stroke={ink} strokeWidth="1" />
      <rect x="64" y="96" width="4" height="8" fill={ink} />
      {[92, 108, 124].map((x) => (
        <rect key={x} x={x} y="116" width="3" height="16" fill={ink} />
      ))}
      <path d="M30 100 H 60" stroke={ink} strokeWidth="0.8" strokeDasharray="2 2" />
    </g>
  );
}

export function ToggleMotif({ palette, chrome }: MotifProps) {
  const { ink } = palette;
  return (
    <g>
      <rect x="62" y="88" width="76" height="26" rx="13" fill="none" stroke={ink} strokeWidth={STROKE} />
      <circle cx="125" cy="101" r="9" fill={chrome} stroke={ink} strokeWidth={STROKE} />
      <Cota x1={75} y1={74} x2={125} y2={74} color={ink} />
    </g>
  );
}

export function ChipMotif({ palette, chrome }: MotifProps) {
  const { ink, ground } = palette;
  const pins = [70, 82, 94, 106, 118, 130];
  return (
    <g>
      {pins.map((y) => (
        <g key={y} fill={chrome}>
          <rect x="66" y={y - 2} width="10" height="4" />
          <rect x="124" y={y - 2} width="10" height="4" />
        </g>
      ))}
      <rect x="76" y="60" width="48" height="80" rx="3" fill={ink} />
      <path d="M93 60 A 7 7 0 0 0 107 60" fill={ground} />
      <Cota x1={146} y1={60} x2={146} y2={140} color={ink} />
    </g>
  );
}

export function SelectionMotif({ palette }: MotifProps) {
  const { ink, ground, accent } = palette;
  const corners: [number, number][] = [
    [60, 66],
    [140, 66],
    [60, 122],
    [140, 122],
  ];
  return (
    <g>
      <rect x="60" y="66" width="80" height="56" fill="none" stroke={ink} strokeWidth={STROKE} />
      {corners.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x - 4}
          y={y - 4}
          width="8"
          height="8"
          fill={ground}
          stroke={ink}
          strokeWidth="1.5"
        />
      ))}
      <path
        d="M128 112 L 128 144 L 136 136 L 142 148 L 147 146 L 141 134 L 152 134 Z"
        fill={accent}
        stroke={ink}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </g>
  );
}

export function PlanesMotif({ palette, chrome }: MotifProps) {
  const { ink } = palette;
  return (
    <g strokeLinejoin="round">
      <path d="M100 96 L 146 118 L 100 140 L 54 118 Z" fill="none" stroke={ink} strokeWidth={STROKE} />
      <path d="M100 62 L 146 84 L 100 106 L 54 84 Z" fill={chrome} stroke={ink} strokeWidth={STROKE} />
      <path d="M54 84 V 118 M146 84 V 118" stroke={ink} strokeWidth="0.8" strokeDasharray="2 2" />
    </g>
  );
}

export function RackMotif({ palette }: MotifProps) {
  const { ink, accent } = palette;
  const units = [66, 92, 118];
  return (
    <g>
      {units.map((y, idx) => (
        <g key={y}>
          <rect x="62" y={y} width="76" height="20" rx="2" fill="none" stroke={ink} strokeWidth={STROKE} />
          <circle
            cx="75"
            cy={y + 10}
            r="3"
            fill={idx === 1 ? accent : idx === 0 ? ink : 'none'}
            stroke={ink}
            strokeWidth="1.2"
          />
        </g>
      ))}
    </g>
  );
}

export function BezierMotif({ palette }: MotifProps) {
  const { ink, ground, accent } = palette;
  return (
    <g>
      <path d="M56 140 L 112 140 M144 60 L 88 60" stroke={ink} strokeWidth="0.8" />
      <path d="M56 140 C 112 140, 88 60, 144 60" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="112" cy="140" r="4" fill={ground} stroke={ink} strokeWidth="1.5" />
      <circle cx="88" cy="60" r="4" fill={ground} stroke={ink} strokeWidth="1.5" />
      <rect x="52" y="136" width="8" height="8" fill={ink} />
      <rect x="140" y="56" width="8" height="8" fill={accent} stroke={ink} strokeWidth="1.2" />
    </g>
  );
}

export function FoldMotif({ palette }: MotifProps) {
  const { ink, accent } = palette;
  return (
    <g strokeLinejoin="round">
      <path d="M64 64 H 116 L 136 84 V 136 H 64 Z" fill="none" stroke={ink} strokeWidth={STROKE} />
      <path d="M116 64 V 84 H 136 Z" fill={accent} stroke={ink} strokeWidth={STROKE} />
    </g>
  );
}

export function BranchMotif({ palette }: MotifProps) {
  const { ink, ground } = palette;
  return (
    <g>
      <path d="M84 60 V 140" stroke={ink} strokeWidth={STROKE} />
      <path d="M84 124 C 84 102, 120 106, 120 80" fill="none" stroke={ink} strokeWidth={STROKE} />
      {[
        [84, 140],
        [84, 60],
        [120, 78],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" fill={ground} stroke={ink} strokeWidth={STROKE} />
      ))}
    </g>
  );
}

export function LinkedModulesMotif({ palette, chrome }: MotifProps) {
  const { ink } = palette;
  return (
    <g>
      <rect x="54" y="84" width="34" height="32" rx="2" fill={chrome} stroke={ink} strokeWidth={STROKE} />
      <rect x="112" y="84" width="34" height="32" rx="2" fill="none" stroke={ink} strokeWidth={STROKE} />
      <path d="M88 100 H 112" stroke={ink} strokeWidth={STROKE} />
      <Cota x1={88} y1={128} x2={112} y2={128} color={ink} />
    </g>
  );
}

const FINISH_SWATCHES = [
  '#4d5259',
  '#dfe2e7',
  '#1f3a60',
  '#65a30d',
  '#be185d',
  '#b91c1c',
];

export function FinishesMotif({ palette }: MotifProps) {
  const { ink } = palette;
  return (
    <g stroke={ink} strokeWidth={STROKE}>
      {FINISH_SWATCHES.map((swatch, index) => (
        <circle
          key={swatch}
          cx={58 + (index % 3) * 42}
          cy={index < 3 ? 78 : 120}
          r="16"
          fill={swatch}
        />
      ))}
      <Cota x1={42} y1={150} x2={158} y2={150} color={ink} />
    </g>
  );
}

export function LeafletMotif({ palette }: MotifProps) {
  const { ink, accent } = palette;
  return (
    <g fill="none" stroke={ink} strokeWidth={STROKE}>
      <path d="M62 46 H 122 L138 62 V 154 H 62 Z" />
      <path d="M122 46 V 62 H 138" />
      <path d="M74 78 H 126 M74 90 H 126 M74 102 H 108" />
      <path d="M78 118 L96 130 L78 142 Z" fill={accent} />
      <path d="M100 118 L118 130 L100 142 Z" fill={accent} />
    </g>
  );
}
