import type { ReactElement } from 'react';
import type { CoverMotifId } from '../../content/homeContent';
import type { CoverPalette } from './palettes';

export interface MotifProps {
  palette: CoverPalette;
  chrome: string;
  uid: string;
}

const STROKE = 2.4;

function AnchorSquare({
  x,
  y,
  palette,
}: {
  x: number;
  y: number;
  palette: CoverPalette;
}) {
  return (
    <rect
      x={x - 3.5}
      y={y - 3.5}
      width="7"
      height="7"
      fill={palette.ground}
      stroke={palette.ink}
      strokeWidth="1.4"
    />
  );
}

function Diamond({
  x,
  y,
  size,
  fill,
  stroke,
}: {
  x: number;
  y: number;
  size: number;
  fill: string;
  stroke?: string;
}) {
  return (
    <rect
      x={x - size / 2}
      y={y - size / 2}
      width={size}
      height={size}
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke ? 1.2 : undefined}
      transform={`rotate(45 ${x} ${y})`}
    />
  );
}

function IsoPlane({
  cx,
  cy,
  w,
  h,
  fill,
  stroke,
}: {
  cx: number;
  cy: number;
  w: number;
  h: number;
  fill: string;
  stroke: string;
}) {
  return (
    <path
      d={`M${cx} ${cy - h} L${cx + w} ${cy} L${cx} ${cy + h} L${cx - w} ${cy} Z`}
      fill={fill}
      stroke={stroke}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  );
}

function IsoBox({
  cx,
  cy,
  w,
  h,
  depth,
  top,
  left,
  right,
  stroke,
}: {
  cx: number;
  cy: number;
  w: number;
  h: number;
  depth: number;
  top: string;
  left: string;
  right: string;
  stroke: string;
}) {
  return (
    <g strokeWidth="1.4" stroke={stroke} strokeLinejoin="round">
      <path
        d={`M${cx - w} ${cy} L${cx} ${cy + h} L${cx} ${cy + h + depth} L${cx - w} ${cy + depth} Z`}
        fill={left}
      />
      <path
        d={`M${cx + w} ${cy} L${cx} ${cy + h} L${cx} ${cy + h + depth} L${cx + w} ${cy + depth} Z`}
        fill={right}
      />
      <path
        d={`M${cx} ${cy - h} L${cx + w} ${cy} L${cx} ${cy + h} L${cx - w} ${cy} Z`}
        fill={top}
      />
    </g>
  );
}

function PortraitMotif({ palette, chrome }: MotifProps) {
  const { ink } = palette;
  return (
    <g fill="none" stroke={ink} strokeWidth={STROKE}>
      <circle cx="100" cy="86" r="40" strokeWidth="0.8" strokeDasharray="2 4" />
      <circle cx="100" cy="86" r="24" />
      <path d="M50 162 C 50 124, 150 124, 150 162" />
      <path d="M56 86 H 144 M100 40 V 132" strokeWidth="0.8" />
      <circle cx="148" cy="52" r="11" fill={chrome} stroke="none" />
    </g>
  );
}

function QuadMotif({ palette, chrome }: MotifProps) {
  const { ink, accent } = palette;
  return (
    <g fill="none" stroke={ink} strokeWidth="1.8">
      <rect x="38" y="40" width="58" height="58" strokeWidth="0.8" />
      <rect x="104" y="40" width="58" height="58" strokeWidth="0.8" />
      <rect x="38" y="106" width="58" height="58" strokeWidth="0.8" />
      <rect x="104" y="106" width="58" height="58" strokeWidth="0.8" />
      <path d="M46 88 C 58 52, 76 92, 88 50" />
      <path d="M46 88 L58 62 M88 50 L76 78" strokeWidth="0.8" />
      <IsoPlane cx={133} cy={62} w={18} h={9} fill="none" stroke={ink} />
      <IsoPlane cx={133} cy={74} w={18} h={9} fill={chrome} stroke={ink} />
      <rect x="44" y="114" width="16" height="11" />
      <rect x="74" y="145" width="16" height="11" />
      <path d="M52 125 V 150 H 74" />
      <path d="M110 135 H 156" strokeWidth="0.8" />
      <Diamond x={120} y={135} size={7} fill={ink} />
      <Diamond x={140} y={135} size={7} fill={accent} stroke={ink} />
    </g>
  );
}

function DiscMotif({ palette, chrome }: MotifProps) {
  const { ink, ground } = palette;
  const rings = [30, 36, 42, 48, 54];
  return (
    <g>
      <circle cx="100" cy="100" r="62" fill={chrome} stroke={ink} strokeWidth="1.2" />
      {rings.map((r) => (
        <circle
          key={r}
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke={ink}
          strokeWidth="0.5"
          opacity="0.28"
        />
      ))}
      <path d="M100 100 L148 62 A 62 62 0 0 1 160 92 Z" fill="#ffffff" opacity="0.35" />
      <circle cx="100" cy="100" r="22" fill={ground} stroke={ink} strokeWidth="1.2" />
      <circle cx="100" cy="100" r="8" fill={ink} />
    </g>
  );
}

function JackMotif({ palette, chrome }: MotifProps) {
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

function SyncMotif({ palette, chrome }: MotifProps) {
  const { ink } = palette;
  return (
    <g fill="none" stroke={ink} strokeWidth={STROKE} strokeLinecap="square">
      <path d="M58 92 A 44 44 0 0 1 138 74" />
      <path d="M142 108 A 44 44 0 0 1 62 126" />
      <path d="M138 74 L128 70 M138 74 L140 63" />
      <path d="M62 126 L72 130 M62 126 L60 137" />
      <rect x="78" y="90" width="44" height="20" rx="3" fill={chrome} strokeWidth="1.4" />
      {[84, 89, 94, 99, 104, 109, 114].map((x) => (
        <path key={x} d={`M${x} 96 V 104`} strokeWidth="1.2" />
      ))}
    </g>
  );
}

function FingerprintMotif({ palette, chrome }: MotifProps) {
  const { ink } = palette;
  const ridges = Array.from({ length: 8 }, (_, index) => index);
  return (
    <g fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round">
      {ridges.map((index) => {
        const rx = 10 + index * 8;
        const ry = 13 + index * 9.5;
        const gap = index % 2 === 0 ? 0.22 : 0.12;
        const circumference = Math.PI * (rx + ry);
        return (
          <ellipse
            key={index}
            cx="100"
            cy="102"
            rx={rx}
            ry={ry}
            strokeDasharray={`${circumference * (1 - gap)} ${circumference * gap}`}
            strokeDashoffset={index * 17}
          />
        );
      })}
      <circle cx="100" cy="102" r="4.5" fill={chrome} stroke="none" />
    </g>
  );
}

function BlocksMotif({ palette, chrome }: MotifProps) {
  const { ink, ground, accent } = palette;
  return (
    <g>
      <IsoBox cx={100} cy={132} w={46} h={23} depth={14} top={ground} left={ink} right={ink} stroke={ink} />
      <IsoBox cx={100} cy={104} w={34} h={17} depth={14} top={chrome} left={ink} right={ink} stroke={ink} />
      <IsoBox cx={100} cy={80} w={22} h={11} depth={14} top={accent} left={ink} right={ink} stroke={ink} />
      <path d="M100 46 V 60" stroke={ink} strokeWidth="0.8" strokeDasharray="2 2" />
    </g>
  );
}

function ProtractorMotif({ palette, chrome }: MotifProps) {
  const { ink, accent } = palette;
  const cx = 100;
  const cy = 134;
  const r = 64;
  const ticks = Array.from({ length: 19 }, (_, index) => index * 10);
  const point = (angle: number, radius: number) => {
    const rad = (angle * Math.PI) / 180;
    return [cx + Math.cos(rad) * radius, cy - Math.sin(rad) * radius];
  };
  const [ax, ay] = point(52, 26);
  const [lx, ly] = point(52, r + 10);
  return (
    <g>
      <path d={`M${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`} fill={chrome} stroke={ink} strokeWidth="1.6" />
      <path d={`M${cx - r + 18} ${cy} A ${r - 18} ${r - 18} 0 0 1 ${cx + r - 18} ${cy}`} fill="none" stroke={ink} strokeWidth="0.8" />
      {ticks.map((angle) => {
        const [x1, y1] = point(angle, angle % 30 === 0 ? r - 10 : r - 5);
        const [x2, y2] = point(angle, r);
        return <path key={angle} d={`M${x1} ${y1} L${x2} ${y2}`} stroke={ink} strokeWidth={angle % 30 === 0 ? 1.6 : 0.9} />;
      })}
      <path d={`M${cx + 26} ${cy} A 26 26 0 0 0 ${ax} ${ay} L${cx} ${cy} Z`} fill={accent} stroke={ink} strokeWidth="1.2" />
      <path d={`M${cx} ${cy} L${lx} ${ly}`} stroke={ink} strokeWidth={STROKE} strokeLinecap="square" />
      <path d={`M${cx - r - 8} ${cy} H ${cx + r + 8}`} stroke={ink} strokeWidth={STROKE} />
      <circle cx={cx} cy={cy} r="4" fill={ink} />
    </g>
  );
}

function BezierMotif({ palette, chrome }: MotifProps) {
  const { ink, accent } = palette;
  return (
    <g>
      <rect x="38" y="42" width="124" height="116" fill="none" stroke={ink} strokeWidth="0.9" strokeDasharray="3 3" />
      <g stroke={ink} strokeWidth="0.9">
        <path d="M48 146 L74 64" />
        <path d="M152 58 L126 140" />
      </g>
      <circle cx="74" cy="64" r="4" fill={accent} />
      <circle cx="126" cy="140" r="4" fill={accent} />
      <path d="M48 146 C 74 64, 126 140, 152 58" fill="none" stroke={ink} strokeWidth="2.6" />
      <AnchorSquare x={48} y={146} palette={palette} />
      <AnchorSquare x={152} y={58} palette={palette} />
      <AnchorSquare x={100} y={102} palette={palette} />
      <circle cx="146" cy="146" r="9" fill={chrome} />
    </g>
  );
}

function LayersMotif({ palette, chrome }: MotifProps) {
  const { ink, ground } = palette;
  return (
    <g>
      <IsoPlane cx={100} cy={132} w={58} h={28} fill={ink} stroke={ink} />
      <IsoPlane cx={100} cy={104} w={58} h={28} fill={ground} stroke={ink} />
      <IsoPlane cx={100} cy={76} w={58} h={28} fill={chrome} stroke={ink} />
      <g fill="none" stroke={ink} strokeWidth="2" strokeLinecap="square">
        <path d="M86 70 L78 76 L86 82" />
        <path d="M114 70 L122 76 L114 82" />
        <path d="M104 66 L96 86" />
      </g>
      <path d="M42 104 V 132 M158 104 V 132 M42 76 V 104 M158 76 V 104" stroke={ink} strokeWidth="0.8" strokeDasharray="2 2" />
    </g>
  );
}

function NodesMotif({ palette, chrome }: MotifProps) {
  const { ink, ground, accent } = palette;
  const boxes: [number, number, string][] = [
    [34, 44, ground],
    [122, 44, ground],
    [78, 92, accent],
    [34, 140, ground],
    [122, 140, chrome],
  ];
  return (
    <g>
      <g fill="none" stroke={ink} strokeWidth="1.6">
        <path d="M56 70 V 80 H 100 V 92" />
        <path d="M144 70 V 80 H 100" />
        <path d="M100 118 V 128 H 56 V 140" />
        <path d="M100 128 H 144 V 140" />
      </g>
      {[
        [100, 80],
        [100, 128],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" fill={ink} />
      ))}
      {boxes.map(([x, y, fill]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="44" height="26" fill={fill} stroke={ink} strokeWidth="1.6" />
          <path d={`M${x + 7} ${y + 9} H ${x + 30} M${x + 7} ${y + 16} H ${x + 22}`} stroke={fill === accent ? ground : ink} strokeWidth="1.4" opacity="0.8" />
        </g>
      ))}
    </g>
  );
}

function KeyframesMotif({ palette }: MotifProps) {
  const { ink, accent } = palette;
  const tracks = [
    { y: 82, keys: [48, 92, 140] },
    { y: 112, keys: [64, 118, 152] },
    { y: 142, keys: [48, 104] },
  ];
  return (
    <g>
      <path
        d="M30 54 C 46 34, 62 34, 78 54 S 110 74, 126 54 S 158 34, 172 54"
        fill="none"
        stroke={ink}
        strokeWidth="2.2"
      />
      {tracks.map((track) => (
        <g key={track.y}>
          <path d={`M30 ${track.y} H 172`} stroke={ink} strokeWidth="0.9" />
          {track.keys.map((x, index) => (
            <Diamond
              key={x}
              x={x}
              y={track.y}
              size={9}
              fill={index === 1 ? accent : ink}
              stroke={ink}
            />
          ))}
        </g>
      ))}
      <path d="M122 66 V 160" stroke={accent} strokeWidth="1.8" />
      <path d="M116 64 H 128 L122 72 Z" fill={accent} />
    </g>
  );
}

function EnvelopeMotif({ palette, chrome }: MotifProps) {
  const { ink, ground } = palette;
  return (
    <g>
      <rect x="40" y="66" width="112" height="76" fill={ground} stroke={ink} strokeWidth={STROKE} />
      <path d="M40 66 L96 110 L152 66" fill="none" stroke={ink} strokeWidth={STROKE} strokeLinejoin="miter" />
      <path d="M40 142 L82 100 M152 142 L110 100" fill="none" stroke={ink} strokeWidth="1" />
      <circle cx="150" cy="62" r="16" fill={chrome} stroke={ink} strokeWidth="1.2" />
      <g fill="none" stroke={ink} strokeWidth="1">
        <path d="M118 52 C 126 48, 134 56, 142 52 S 158 48, 168 52" />
        <path d="M118 58 C 126 54, 134 62, 142 58 S 158 54, 168 58" />
      </g>
    </g>
  );
}

function BranchMotif({ palette }: MotifProps) {
  const { ink, accent, ground } = palette;
  return (
    <g>
      <g fill="none" stroke={ink} strokeWidth={STROKE}>
        <path d="M78 40 V 164" />
        <path d="M78 70 C 78 88, 126 82, 126 100 V 118 C 126 136, 78 132, 78 148" />
      </g>
      {[52, 84, 118, 156].map((y) => (
        <circle key={y} cx="78" cy={y} r="6.5" fill={ground} stroke={ink} strokeWidth="2" />
      ))}
      <circle cx="126" cy="104" r="7" fill={accent} stroke={ink} strokeWidth="2" />
      <path d="M140 104 H 162" stroke={ink} strokeWidth="0.8" strokeDasharray="2 2" />
    </g>
  );
}

function LinkMotif({ palette, chrome }: MotifProps) {
  const { ink } = palette;
  return (
    <g transform="rotate(-32 100 100)">
      <rect x="44" y="82" width="70" height="36" rx="18" fill="none" stroke={ink} strokeWidth="9" />
      <rect x="86" y="82" width="70" height="36" rx="18" fill="none" stroke={ink} strokeWidth="13" />
      <rect x="86" y="82" width="70" height="36" rx="18" fill="none" stroke={chrome} strokeWidth="9" />
    </g>
  );
}

function HalftoneMotif({ palette, chrome }: MotifProps) {
  const { ink } = palette;
  const dots: { x: number; y: number; r: number }[] = [];
  const radius = 64;
  for (let x = 100 - radius; x <= 100 + radius; x += 8) {
    for (let y = 100 - radius; y <= 100 + radius; y += 8) {
      const distance = Math.hypot(x - 84, y - 84);
      if (Math.hypot(x - 100, y - 100) > radius) continue;
      const size = Math.max(0.6, 3.8 - distance / 26);
      dots.push({ x, y, r: Number(size.toFixed(2)) });
    }
  }
  return (
    <g>
      {dots.map((dot) => (
        <circle key={`${dot.x}-${dot.y}`} cx={dot.x} cy={dot.y} r={dot.r} fill={ink} />
      ))}
      <circle cx="146" cy="148" r="14" fill={chrome} />
    </g>
  );
}

function BeamsMotif({ palette, chrome }: MotifProps) {
  const { ink, accent } = palette;
  return (
    <g>
      <path d="M52 40 L30 156 H 78 Z" fill={ink} opacity="0.32" />
      <path d="M100 40 L76 156 H 124 Z" fill={accent} opacity="0.85" />
      <path d="M148 40 L122 156 H 170 Z" fill={ink} opacity="0.32" />
      {[52, 100, 148].map((x) => (
        <rect key={x} x={x - 8} y="34" width="16" height="9" fill={chrome} stroke={ink} strokeWidth="1" />
      ))}
      <path d="M24 160 H 176" stroke={ink} strokeWidth={STROKE} />
    </g>
  );
}

function ClockMotif({ palette, chrome }: MotifProps) {
  const { ink, accent } = palette;
  const cx = 100;
  const cy = 102;
  const r = 58;
  const ticks = Array.from({ length: 12 }, (_, index) => index);
  return (
    <g>
      <path d={`M${cx} ${cy} L${cx - r + 6} ${cy} A ${r - 6} ${r - 6} 0 1 1 ${cx} ${cy + r - 6} Z`} fill={accent} opacity="0.9" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={ink} strokeWidth={STROKE} />
      {ticks.map((index) => {
        const angle = (index * Math.PI) / 6;
        const inner = index % 3 === 0 ? r - 12 : r - 7;
        return (
          <path
            key={index}
            d={`M${cx + Math.sin(angle) * inner} ${cy - Math.cos(angle) * inner} L${cx + Math.sin(angle) * (r - 2)} ${cy - Math.cos(angle) * (r - 2)}`}
            stroke={ink}
            strokeWidth={index % 3 === 0 ? 2.4 : 1.2}
          />
        );
      })}
      <path d={`M${cx} ${cy} V ${cy + 32}`} stroke={ink} strokeWidth="4" strokeLinecap="square" />
      <path d={`M${cx} ${cy} V ${cy - 46}`} stroke={ink} strokeWidth="2.4" strokeLinecap="square" />
      <circle cx={cx} cy={cy} r="5" fill={chrome} stroke={ink} strokeWidth="1.2" />
    </g>
  );
}

export const COVER_MOTIFS: Record<CoverMotifId, (props: MotifProps) => ReactElement> = {
  portrait: PortraitMotif,
  quad: QuadMotif,
  disc: DiscMotif,
  jack: JackMotif,
  sync: SyncMotif,
  fingerprint: FingerprintMotif,
  blocks: BlocksMotif,
  protractor: ProtractorMotif,
  bezier: BezierMotif,
  layers: LayersMotif,
  nodes: NodesMotif,
  keyframes: KeyframesMotif,
  envelope: EnvelopeMotif,
  branch: BranchMotif,
  link: LinkMotif,
  halftone: HalftoneMotif,
  beams: BeamsMotif,
  clock: ClockMotif,
};
