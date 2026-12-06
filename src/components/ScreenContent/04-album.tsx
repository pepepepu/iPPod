import type { RefObject } from 'react';
import { BsChevronRight } from 'react-icons/bs';
import {
  getAlbumIndexForProject,
  getAlbumProjects,
  homeContent,
} from '../../content/homeContent';
import { AlbumCover } from '../AlbumCover';
import * as S from './styles';

export interface AlbumScreenProps {
  activeProjectIndex: number;
  selectedIndex: number;
  listContainerRef: RefObject<HTMLUListElement | null>;
  onHoverIndex: (index: number) => void;
  onOpenProjectDetail: (projectIdx: number) => void;
}

export function AlbumScreen({
  activeProjectIndex,
  selectedIndex,
  listContainerRef,
  onHoverIndex,
  onOpenProjectDetail,
}: AlbumScreenProps) {
  const album = homeContent.albums[getAlbumIndexForProject(activeProjectIndex)];
  const tracks = getAlbumProjects(album);
  const activeTrack = tracks[selectedIndex] || tracks[0];

  return (
    <S.SplitBody>
      <S.LeftPane>
        <S.MenuList ref={listContainerRef}>
          {tracks.map((track, idx) => (
            <S.MenuItemRow
              key={track.id}
              $active={idx === selectedIndex}
              onMouseEnter={() => onHoverIndex(idx)}
              onClick={() =>
                onOpenProjectDetail(
                  homeContent.projects.findIndex(
                    (project) => project.id === track.id
                  )
                )
              }
            >
              <span className="truncate">
                {track.trackNumber}. {track.title}
              </span>
              <BsChevronRight size={14} />
            </S.MenuItemRow>
          ))}
        </S.MenuList>
      </S.LeftPane>

      <S.RightPane>
        <S.RightPaneInner>
          <S.AlbumArtFrame $size={118} $mobileSize={64}>
            <AlbumCover albumId={album.id} title={album.title} />
          </S.AlbumArtFrame>
          <S.PreviewTitle>{activeTrack.title}</S.PreviewTitle>
          <S.PreviewSubtitle>{activeTrack.contextLabel}</S.PreviewSubtitle>
          <S.TagRow>
            {activeTrack.tags.slice(0, 4).map((tech) => (
              <S.MiniTag key={tech}>{tech}</S.MiniTag>
            ))}
          </S.TagRow>
        </S.RightPaneInner>
      </S.RightPane>
    </S.SplitBody>
  );
}
