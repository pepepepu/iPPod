import type { RefObject } from 'react';
import { BsChevronRight } from 'react-icons/bs';
import { homeContent } from '../../content/homeContent';
import { JewelCase } from '../AlbumCover';
import * as S from './styles';

export interface AboutScreenProps {
  selectedIndex: number;
  listContainerRef: RefObject<HTMLUListElement | null>;
  onHoverIndex: (index: number) => void;
}

export function AboutScreen({
  selectedIndex,
  listContainerRef,
  onHoverIndex,
}: AboutScreenProps) {
  const activeBioTrack =
    homeContent.about.tracks[selectedIndex] || homeContent.about.tracks[0];

  return (
    <S.SplitBody>
      <S.LeftPane>
        <S.MenuList ref={listContainerRef}>
          {homeContent.about.tracks.map((item, idx) => (
            <S.MenuItemRow
              key={item.id}
              $active={idx === selectedIndex}
              onMouseEnter={() => onHoverIndex(idx)}
              onClick={() => onHoverIndex(idx)}
            >
              <span className="truncate">{item.label}</span>
              <BsChevronRight size={13} />
            </S.MenuItemRow>
          ))}
        </S.MenuList>
      </S.LeftPane>

      <S.RightPane>
        <S.InfoSheet>
          <S.InfoHead>
            <JewelCase
              coverId={activeBioTrack.id}
              imageUrl={activeBioTrack.imageSrc}
              title={activeBioTrack.label}
              size={78}
              mobileSize={56}
            />
            <S.InfoTitleBlock>
              <h2>{homeContent.about.title}</h2>
              <p>{homeContent.about.subtitle}</p>
            </S.InfoTitleBlock>
          </S.InfoHead>
          <S.InfoRule />
          <S.InfoMetaLine>
            {activeBioTrack.meta}
          </S.InfoMetaLine>
          <S.InfoRule />
          <S.InfoBody>{activeBioTrack.content}</S.InfoBody>
        </S.InfoSheet>
      </S.RightPane>
    </S.SplitBody>
  );
}
