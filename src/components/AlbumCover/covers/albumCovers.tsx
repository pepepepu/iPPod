import { Ground, Type } from '../shared';

const PAPER = '#f2efe9';
const CHARCOAL = '#1c1e22';

export function AutoraisCover() {
  return (
    <g>
      <Ground fill="#b91c1c" />
      <path d="M128 0 H 186 V 200 H 70 Z" fill={CHARCOAL} />
      <Type x={14} y={46} size={30} weight={800} stretch={88} fill={PAPER} tracking={-0.4}>
        Autorais
      </Type>
    </g>
  );
}

export function CampusSessionsCover() {
  return (
    <g>
      <Ground fill="#16181c" />
      <rect x={44} y={132} width={142} height={26} fill="#d4e137" />
      <Type x={14} y={66} size={34} weight={800} stretch={82} fill={PAPER} tracking={-0.4}>
        Campus
      </Type>
      <Type x={14} y={96} size={34} weight={800} stretch={82} fill={PAPER} tracking={-0.4}>
        Sessions
      </Type>
    </g>
  );
}

export function ExpedienteCover() {
  return (
    <g>
      <Ground fill="#ece8e0" />
      <rect x={0} y={0} width={148} height={130} fill="#1e4fd6" />
      <Type x={14} y={176} size={30} weight={700} stretch={90} fill="#141518" tracking={-0.3}>
        Expediente
      </Type>
    </g>
  );
}
