import type { RefObject } from 'react';
import { BsChevronRight } from 'react-icons/bs';
import { homeContent } from '../../content/homeContent';
import { JewelCase } from '../AlbumCover';
import * as S from './styles';

export interface SkillsScreenProps {
  selectedIndex: number;
  listContainerRef: RefObject<HTMLUListElement | null>;
  onHoverIndex: (index: number) => void;
}

export function SkillsScreen({
  selectedIndex,
  listContainerRef,
  onHoverIndex,
}: SkillsScreenProps) {
  const activeTopic =
    homeContent.whatIDo.topics[selectedIndex] ||
    homeContent.whatIDo.topics[0];

  return (
    <S.SplitBody>
      <S.LeftPane>
        <S.MenuList ref={listContainerRef}>
          {homeContent.whatIDo.topics.map((topic, idx) => (
            <S.MenuItemRow
              key={topic.id}
              $active={idx === selectedIndex}
              onMouseEnter={() => onHoverIndex(idx)}
              onClick={() => onHoverIndex(idx)}
            >
              <span className="truncate">{topic.label}</span>
              <BsChevronRight size={13} />
            </S.MenuItemRow>
          ))}
        </S.MenuList>
      </S.LeftPane>

      <S.RightPane>
        <S.InfoSheet>
          <S.InfoHead>
            <JewelCase
              coverId={activeTopic.id}
              imageUrl={activeTopic.imageSrc}
              title={activeTopic.label}
              size={78}
              mobileSize={56}
            />
            <S.InfoTitleBlock>
              <h2>{activeTopic.label}</h2>
              <p>{activeTopic.subtitle}</p>
            </S.InfoTitleBlock>
          </S.InfoHead>
          <S.InfoRule />
          <S.InfoMetaLine>{activeTopic.tools}</S.InfoMetaLine>
          <S.InfoRule />
          <S.InfoBody>{activeTopic.description}</S.InfoBody>
        </S.InfoSheet>
      </S.RightPane>
    </S.SplitBody>
  );
}
