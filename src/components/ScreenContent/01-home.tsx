import type { RefObject } from 'react';
import { BsChevronRight } from 'react-icons/bs';
import { homeContent } from '../../content/homeContent';
import { JewelCase } from '../AlbumCover';
import * as S from './styles';

export interface HomeScreenProps {
  selectedIndex: number;
  listContainerRef: RefObject<HTMLUListElement | null>;
  onHoverIndex: (index: number) => void;
  onNavigateScreen: (screenId: 'about' | 'skills' | 'projects' | 'playlist' | 'contact', index?: number) => void;
}

export function HomeScreen({
  selectedIndex,
  listContainerRef,
  onHoverIndex,
  onNavigateScreen,
}: HomeScreenProps) {
  const activeMenu = homeContent.mainMenu[selectedIndex] || homeContent.mainMenu[0];

  return (
    <S.SplitBody>
      <S.LeftPane>
        <S.MenuList ref={listContainerRef}>
          {homeContent.mainMenu.map((item, idx) => (
            <S.MenuItemRow
              key={item.id}
              $active={idx === selectedIndex}
              onMouseEnter={() => onHoverIndex(idx)}
              onClick={() => onNavigateScreen(item.id, 0)}
            >
              <span className="truncate">{item.label}</span>
              <BsChevronRight size={14} />
            </S.MenuItemRow>
          ))}
        </S.MenuList>
      </S.LeftPane>

      <S.RightPane>
        <S.RightPaneCentered>
          <JewelCase
            coverId={activeMenu.id}
            imageUrl={activeMenu.imageSrc}
            title={activeMenu.label}
            size={136}
            mobileSize={72}
          />
          <S.PreviewTitle>{activeMenu.previewTitle}</S.PreviewTitle>
          <S.PreviewSubtitle>{activeMenu.previewSubtitle}</S.PreviewSubtitle>
        </S.RightPaneCentered>
      </S.RightPane>
    </S.SplitBody>
  );
}