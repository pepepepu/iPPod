import { homeContent, getAlbumProjects } from '../../content/homeContent';
import { JewelCase } from '../AlbumCover';
import * as S from './styles';

export interface ProjectsScreenProps {
  isMobile: boolean;
  selectedIndex: number;
  onHoverIndex: (index: number) => void;
  onSelect: () => void;
}

const getCoverTransform = (offset: number, spread: number) => {
  if (offset === 0) {
    return 'translateX(-50%) translateZ(30px) rotateY(0deg)';
  }

  const direction = Math.sign(offset);
  const distance = Math.abs(offset);
  const x = direction * (spread + (distance - 1) * spread * 0.4);

  return `translateX(calc(-50% + ${x}px)) translateZ(-70px) rotateY(${
    -direction * 60
  }deg)`;
};

export function ProjectsScreen({
  isMobile,
  selectedIndex,
  onHoverIndex,
  onSelect,
}: ProjectsScreenProps) {
  const { albums } = homeContent;
  const activeAlbum = albums[selectedIndex] || albums[0];
  const trackCount = getAlbumProjects(activeAlbum).length;
  const coverSize = isMobile ? 84 : 156;
  const spread = isMobile ? 68 : 132;

  return (
    <S.CoverFlowBody>
      <S.CoverFlowStage $size={coverSize}>
        {albums.map((album, idx) => {
          const offset = idx - selectedIndex;
          const isActive = offset === 0;

          return (
            <S.CoverFlowItem
              key={album.id}
              type="button"
              $size={coverSize}
              title={album.title}
              onClick={() => (isActive ? onSelect() : onHoverIndex(idx))}
              style={{
                transform: getCoverTransform(offset, spread),
                zIndex: 10 - Math.abs(offset),
                opacity: Math.abs(offset) > 2 ? 0 : 1,
                filter: isActive ? 'none' : 'brightness(0.86)',
              }}
            >
              <JewelCase
                coverId={album.id}
                imageSrc={album.imageSrc}
                title={album.title}
                size={coverSize}
              />
            </S.CoverFlowItem>
          );
        })}
      </S.CoverFlowStage>

      <S.CoverFlowCaption>
        <h2>{activeAlbum.title}</h2>
        <p>{activeAlbum.artist}</p>
        <span>
          {trackCount} {trackCount === 1 ? 'faixa' : 'faixas'} ·{' '}
          {activeAlbum.year}
        </span>
      </S.CoverFlowCaption>
    </S.CoverFlowBody>
  );
}
