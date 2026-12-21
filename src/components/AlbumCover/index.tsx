import { useId } from 'react';
import { getCoverArtSpec, type ProjectAlbumId } from '../../content/homeContent';
import { COVER_ARTWORK } from './covers/artwork';
import { TECHNICAL_COVERS, type TechnicalCoverSpec } from './covers/menuCovers';
import './coverFonts.css';
import { COVER_H, COVER_W } from './shared';
import * as S from './styles';

interface SvgCoverProps {
  title?: string;
  decorative?: boolean;
}

function useCoverUid() {
  return `cv${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
}

interface TechnicalCoverProps extends SvgCoverProps {
  spec: TechnicalCoverSpec;
}

function TechnicalCover({ spec, title, decorative }: TechnicalCoverProps) {
  const uid = useCoverUid();
  const { palette, Motif } = spec;
  const chrome = `url(#${uid}-chrome)`;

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
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.08 0" />
        </filter>
      </defs>

      <rect width="200" height="200" fill={palette.ground} />
      <rect
        width="200"
        height="200"
        fill={`url(#${uid}-dots)`}
        mask={`url(#${uid}-mask)`}
        opacity={palette.dotOpacity * 0.8}
      />
      <g transform="translate(100 100) scale(0.74) translate(-100 -100)">
        <Motif palette={palette} chrome={chrome} />
      </g>
      <rect width="200" height="200" filter={`url(#${uid}-grain)`} />
    </svg>
  );
}

interface EditorialCoverProps extends SvgCoverProps {
  coverId: string;
}

function EditorialCover({ coverId, title, decorative }: EditorialCoverProps) {
  const uid = useCoverUid();
  const Artwork = COVER_ARTWORK[coverId];
  if (!Artwork) return <S.CoverBlank aria-hidden="true" />;

  return (
    <svg
      viewBox={`0 0 ${COVER_W} ${COVER_H}`}
      width="100%"
      height="100%"
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative || !title ? undefined : `Capa: ${title}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ display: 'block' }}
    >
      <defs>
        <filter id={`${uid}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.05 0" />
        </filter>
      </defs>
      <Artwork uid={uid} />
      <rect width={COVER_W} height={COVER_H} filter={`url(#${uid}-grain)`} />
    </svg>
  );
}

interface CoverArtProps {
  coverId: string;
  imageUrl?: string;
  title?: string;
  decorative?: boolean;
}

export function CoverArt({
  coverId,
  imageUrl,
  title,
  decorative = false,
}: CoverArtProps) {
  const source = imageUrl ?? getCoverArtSpec(coverId)?.imageUrl;

  if (source) {
    return (
      <S.CoverImage
        src={source}
        alt={decorative || !title ? '' : `Capa: ${title}`}
        draggable={false}
        loading="lazy"
        decoding="async"
      />
    );
  }

  const technical = TECHNICAL_COVERS[coverId];
  if (technical) {
    return <TechnicalCover spec={technical} title={title} decorative={decorative} />;
  }

  return <EditorialCover coverId={coverId} title={title} decorative={decorative} />;
}

interface AlbumCoverProps {
  albumId: ProjectAlbumId;
  imageUrl?: string;
  title?: string;
}

export function AlbumCover({ albumId, imageUrl, title }: AlbumCoverProps) {
  return <CoverArt coverId={albumId} imageUrl={imageUrl} title={title} />;
}

export interface JewelCaseProps {
  coverId: string;
  imageUrl?: string;
  title?: string;
  size: number;
  mobileSize?: number;
  reflection?: boolean;
  className?: string;
}

export function JewelCase({
  coverId,
  imageUrl,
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
          <CoverArt coverId={coverId} imageUrl={imageUrl} title={title} />
        </S.ArtWindow>
        <S.Spine aria-hidden="true" />
        <S.PlasticGlare aria-hidden="true" />
      </S.CaseBody>
      {reflection && (
        <S.Reflection aria-hidden="true">
          <S.ReflectionInner>
            <S.CaseBody>
              <S.ArtWindow>
                <CoverArt coverId={coverId} imageUrl={imageUrl} decorative />
              </S.ArtWindow>
              <S.Spine />
            </S.CaseBody>
          </S.ReflectionInner>
        </S.Reflection>
      )}
    </S.CaseRoot>
  );
}
