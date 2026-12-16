import { useId } from 'react';
import {
  getCoverArtSpec,
  type CoverArtSpec,
  type ProjectAlbumId,
} from '../../content/homeContent';
import { COVER_MOTIFS } from './motifs';
import { COVER_PALETTES } from './palettes';
import * as S from './styles';

const OS_FONT = "'Helvetica Neue', Helvetica, 'Inter', Arial, sans-serif";

interface VectorCoverProps {
  spec: CoverArtSpec;
  title?: string;
  decorative?: boolean;
}

function VectorCover({ spec, title, decorative }: VectorCoverProps) {
  const uid = `cv${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const palette = COVER_PALETTES[spec.palette];
  const Motif = COVER_MOTIFS[spec.motif];
  const chrome = `url(#${uid}-chrome)`;
  const barcode = [0, 2, 3, 6, 7, 9, 12, 13, 15, 18, 19, 21];

  return (
    <svg
      viewBox="0 0 200 200"
      width="100%"
      height="100%"
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative || !title ? undefined : `Capa: ${title}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ display: 'block' }}
    >
      <defs>
        <linearGradient id={`${uid}-chrome`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#fbfbfa" />
          <stop offset="0.38" stopColor="#c3c6cb" />
          <stop offset="0.5" stopColor="#70747b" />
          <stop offset="0.62" stopColor="#e4e5e8" />
          <stop offset="1" stopColor="#999ca3" />
        </linearGradient>
        <pattern id={`${uid}-dots`} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.05" fill={palette.ink} />
        </pattern>
        <radialGradient id={`${uid}-fade`} cx="1" cy="1" r="0.9">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#000000" />
        </radialGradient>
        <mask id={`${uid}-mask`}>
          <rect width="200" height="200" fill={`url(#${uid}-fade)`} />
        </mask>
        <filter id={`${uid}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.09 0" />
        </filter>
      </defs>

      <rect width="200" height="200" fill={palette.ground} />
      <rect
        width="200"
        height="200"
        fill={`url(#${uid}-dots)`}
        mask={`url(#${uid}-mask)`}
        opacity={palette.dotOpacity}
      />
      <g stroke={palette.ink} strokeWidth="0.5" opacity={palette.gridOpacity}>
        {[25, 50, 75, 100, 125, 150, 175].map((line) => (
          <g key={line}>
            <path d={`M${line} 30 V 170`} />
            <path d={`M14 ${line} H 186`} />
          </g>
        ))}
      </g>

      <Motif palette={palette} chrome={chrome} uid={uid} />

      <g style={{ fontFamily: OS_FONT }} fill={palette.ink}>
        <text x="14" y="19" fontSize="7.5" fontWeight="700" letterSpacing="0.9">
          {spec.catalog}
        </text>
        <text x="186" y="19" fontSize="6" fontWeight="500" letterSpacing="1.4" textAnchor="end" opacity="0.8">
          iPPOD EDITIONS
        </text>
      </g>
      <path d="M14 25 H 186" stroke={palette.ink} strokeWidth="0.7" />
      <path d="M14 176 H 186" stroke={palette.ink} strokeWidth="0.7" opacity="0.6" />

      <g>
        <rect x="14" y="181" width="6" height="6" fill={palette.ink} />
        <rect x="22" y="181" width="6" height="6" fill={palette.accent} stroke={palette.ink} strokeWidth="0.5" />
        <rect x="30" y="181" width="6" height="6" fill={chrome} stroke={palette.ink} strokeWidth="0.5" />
      </g>
      <g fill={palette.ink}>
        {barcode.map((offset, index) => (
          <rect
            key={offset}
            x={163 + offset}
            y="180"
            width={index % 3 === 0 ? 1.4 : 0.7}
            height="8"
          />
        ))}
      </g>

      <rect width="200" height="200" filter={`url(#${uid}-grain)`} />
    </svg>
  );
}

interface CoverArtProps {
  coverId: string;
  title?: string;
  decorative?: boolean;
}

export function CoverArt({ coverId, title, decorative = false }: CoverArtProps) {
  const spec = getCoverArtSpec(coverId);
  if (!spec) return null;

  if (spec.image) {
    return (
      <S.CoverImage
        src={spec.image}
        alt={decorative ? '' : spec.imageAlt ?? (title ? `Capa: ${title}` : '')}
        draggable={false}
        loading="lazy"
      />
    );
  }

  return <VectorCover spec={spec} title={title} decorative={decorative} />;
}

interface AlbumCoverProps {
  albumId: ProjectAlbumId;
  title?: string;
}

export function AlbumCover({ albumId, title }: AlbumCoverProps) {
  return <CoverArt coverId={albumId} title={title} />;
}

export interface JewelCaseProps {
  coverId: string;
  title?: string;
  size: number;
  mobileSize?: number;
  reflection?: boolean;
  className?: string;
}

export function JewelCase({
  coverId,
  title,
  size,
  mobileSize,
  reflection = true,
  className,
}: JewelCaseProps) {
  return (
    <S.CaseRoot $size={size} $mobileSize={mobileSize ?? size} className={className}>
      <S.CaseBody>
        <S.ArtWindow>
          <CoverArt coverId={coverId} title={title} />
        </S.ArtWindow>
        <S.Spine aria-hidden="true" />
        <S.PlasticGlare aria-hidden="true" />
      </S.CaseBody>
      {reflection && (
        <S.Reflection aria-hidden="true">
          <S.ReflectionInner>
            <S.CaseBody>
              <S.ArtWindow>
                <CoverArt coverId={coverId} decorative />
              </S.ArtWindow>
              <S.Spine />
            </S.CaseBody>
          </S.ReflectionInner>
        </S.Reflection>
      )}
    </S.CaseRoot>
  );
}
