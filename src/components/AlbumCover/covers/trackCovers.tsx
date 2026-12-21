import { COVER_H, COVER_W, Ground, Type, type ArtworkProps } from '../shared';

const PAPER = '#f2efe9';
const INK = '#1c1e22';

export function BillsCover() {
  return (
    <g>
      <Ground fill={PAPER} />
      <Type x={14} y={184} size={54} weight={800} stretch={96} fill={INK} tracking={-1.5}>
        bills<tspan fill="#0fa968">.</tspan>
      </Type>
    </g>
  );
}

export function AuraCover({ uid }: ArtworkProps) {
  const fields = [
    { id: 'coral', cx: 52, cy: 58, rx: 78, ry: 62, color: '#ff4d8d', opacity: 0.95 },
    { id: 'rose', cx: 120, cy: 30, rx: 50, ry: 36, color: '#ff6b6b', opacity: 0.7 },
    { id: 'amber', cx: 182, cy: 6, rx: 52, ry: 44, color: '#ffb36b', opacity: 0.9 },
    { id: 'violet', cx: 102, cy: 110, rx: 64, ry: 54, color: '#7b5cff', opacity: 0.95 },
    { id: 'cyan', cx: 28, cy: 190, rx: 76, ry: 52, color: '#3ae3d0', opacity: 0.85 },
    { id: 'cyanEdge', cx: 170, cy: 196, rx: 40, ry: 30, color: '#3ae3d0', opacity: 0.35 },
  ];
  return (
    <g>
      <defs>
        <filter id={`${uid}-aura-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id={`${uid}-aura-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0" />
        </filter>
      </defs>
      <Ground fill="#110e22" />
      <g filter={`url(#${uid}-aura-blur)`}>
        {fields.map((field) => (
          <ellipse
            key={field.id}
            cx={field.cx}
            cy={field.cy}
            rx={field.rx}
            ry={field.ry}
            fill={field.color}
            opacity={field.opacity}
          />
        ))}
      </g>
      <rect width={COVER_W} height={COVER_H} filter={`url(#${uid}-aura-grain)`} />
      <Type x={COVER_W / 2} y={108} size={24} weight={500} fill="#f6f4f0" anchor="middle" tracking={1.5}>
        aura
      </Type>
    </g>
  );
}

export function GapCover() {
  return (
    <g>
      <Ground fill="#f1efea" />
      <Type x={COVER_W / 2} y={111} size={30} weight={700} fill="#181a1e" anchor="middle">
        <tspan fontWeight={300}>[</tspan>gap<tspan fontWeight={300}>]</tspan>
      </Type>
    </g>
  );
}

export function MediaCover() {
  return (
    <g>
      <Ground fill="#1d5c57" />
      <Type x={14} y={112} size={50} weight={800} stretch={92} fill={PAPER} tracking={-1.5}>
        media<tspan fill="#eadb8a">.</tspan>
      </Type>
    </g>
  );
}

export function LandingPPageCover() {
  return (
    <g>
      <Ground fill="#1a1f4d" />
      <rect x={132} y={0} width={1} height={COVER_H} fill={PAPER} opacity={0.22} />
      <Type x={14} y={48} size={23} weight={300} stretch={92} fill={PAPER}>
        landing<tspan fontWeight={900} fill="#c8e636">PP</tspan>age
      </Type>
    </g>
  );
}

export function ZineCover() {
  return (
    <g>
      <Ground fill="#eceae4" />
      <Type x={-2} y={146} size={124} weight={900} stretch={62} fill="#141518" fit={190}>
        ZINE
      </Type>
    </g>
  );
}

export function CafeComCaseCover() {
  return (
    <g>
      <Ground fill="#241a16" />
      <Type x={14} y={150} size={28} weight={600} stretch={92} fill="#c88a5b" tracking={0.5}>
        13º
      </Type>
      <Type x={14} y={180} size={23} weight={800} stretch={86} fill="#f2eae0" tracking={-0.2}>
        Café com Case
      </Type>
    </g>
  );
}

export function SgdCover() {
  return (
    <g>
      <Ground fill="#d6d2ca" />
      <rect x={0} y={0} width={18} height={COVER_H} fill="#3a3d42" />
      <Type x={36} y={122} size={50} weight={900} stretch={104} fill={INK} tracking={1}>
        SGD
      </Type>
    </g>
  );
}

export function PortalServidorCover() {
  return (
    <g>
      <Ground fill="#2346b8" />
      <rect x={0} y={0} width={COVER_W} height={52} fill="#1a3591" />
      <Type x={14} y={158} size={24} weight={600} stretch={96} fill={PAPER} tracking={0.4}>
        Portal do
      </Type>
      <Type x={14} y={184} size={24} weight={600} stretch={96} fill={PAPER} tracking={0.4}>
        Servidor
      </Type>
    </g>
  );
}

export function ServidorSeCover() {
  return (
    <g>
      <Ground fill="#1a1d23" />
      <Type x={14} y={110} size={27} weight={800} stretch={88} fill={PAPER} tracking={-0.5}>
        Servidor<tspan fill="#e85d3f">.SE</tspan>
      </Type>
    </g>
  );
}

export function AgendaFacilCover() {
  return (
    <g>
      <Ground fill="#f2efe9" />
      <rect x={0} y={0} width={COVER_W} height={12} fill="#2a8bc9" />
      <Type x={COVER_W / 2} y={110} size={26} weight={300} stretch={92} fill={INK} anchor="middle">
        Agenda<tspan fontWeight={850}>Fácil</tspan>
      </Type>
    </g>
  );
}

export function AgendaAdminCover() {
  return (
    <g>
      <Ground fill={INK} />
      <Type x={14} y={92} size={26} weight={300} stretch={92} fill={PAPER}>
        Agenda
      </Type>
      <Type x={14} y={132} size={40} weight={900} stretch={92} fill="#c8e636" tracking={0.5}>
        ADMIN
      </Type>
    </g>
  );
}
