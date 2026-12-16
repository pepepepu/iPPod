import { useEffect, useRef } from 'react';
import {
  getAlbumIndexForProject,
  homeContent,
  type HeadphonesState,
  type ScreenId,
} from '../../content/homeContent';
import { HomeScreen } from '../ScreenContent/01-home';
import { AboutScreen } from '../ScreenContent/02-about';
import { SkillsScreen } from '../ScreenContent/03-skills';
import { AlbumScreen } from '../ScreenContent/04-album';
import { ProjectsScreen } from '../ScreenContent/04-projects';
import { ProjectDetailScreen } from '../ScreenContent/05-project-detail';
import { PlaylistScreen } from '../ScreenContent/06-playlist';
import { ContactScreen } from '../ScreenContent/07-contact';
import * as S from './styles';

export type PowerStatus = 'off' | 'booting' | 'on';

export interface ScreenAreaProps {
  isMobile: boolean;
  powerStatus: PowerStatus;
  currentScreen: ScreenId;
  selectedIndex: number;
  activeProjectIndex: number;
  headphonesState: HeadphonesState;
  volume: number;
  showVolumeHud: boolean;
  statusFeedback: string | null;
  onTogglePower: () => void;
  onSelect: () => void;
  onOpenPlaylist: () => void;
  onHoverIndex: (index: number) => void;
  onNavigateScreen: (screen: ScreenId, index?: number) => void;
  onOpenProjectDetail: (projectIdx: number) => void;
  onExecuteProjectAction: (actionIdx: number) => void;
}

function HeadphonesGlyph() {
  return (
    <S.StatusGlyph
      viewBox="0 0 16 14"
      width="16"
      height="14"
      role="img"
      aria-label="Fone conectado"
    >
      <path
        d="M2.2 9 V7.4 A5.8 5.8 0 0 1 13.8 7.4 V9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="0.8"
        y="8"
        width="3.8"
        height="5.2"
        rx="1.1"
        fill="currentColor"
      />
      <rect
        x="11.4"
        y="8"
        width="3.8"
        height="5.2"
        rx="1.1"
        fill="currentColor"
      />
    </S.StatusGlyph>
  );
}

function SpeakerGlyph({ loud }: { loud: boolean }) {
  return (
    <svg viewBox="0 0 16 14" width="14" height="12" aria-hidden="true">
      <path d="M1 5 H4 L8 1.5 V12.5 L4 9 H1 Z" fill="currentColor" />
      {loud && (
        <path
          d="M10.5 4 C 12 5.5, 12 8.5, 10.5 10 M12.6 2 C 15.2 4.6, 15.2 9.4, 12.6 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function ScreenArea({
  isMobile,
  powerStatus,
  currentScreen,
  selectedIndex,
  activeProjectIndex,
  headphonesState,
  volume,
  showVolumeHud,
  statusFeedback,
  onTogglePower,
  onSelect,
  onOpenPlaylist,
  onHoverIndex,
  onNavigateScreen,
  onOpenProjectDetail,
  onExecuteProjectAction,
}: ScreenAreaProps) {
  const listContainerRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listContainerRef.current;
    if (!list) return;
    const scroller = list.parentElement;
    const activeEl = list.children[selectedIndex] as HTMLElement | undefined;
    if (!scroller || !activeEl) return;

    const itemTop = activeEl.offsetTop;
    const itemBottom = itemTop + activeEl.offsetHeight;

    if (itemTop < scroller.scrollTop) {
      scroller.scrollTop = itemTop;
    } else if (itemBottom > scroller.scrollTop + scroller.clientHeight) {
      scroller.scrollTop = itemBottom - scroller.clientHeight;
    }
  }, [selectedIndex, currentScreen]);

  const getHeaderTitle = () => {
    switch (currentScreen) {
      case 'home':
        return homeContent.deviceName;
      case 'about':
        return homeContent.about.title;
      case 'skills':
        return homeContent.whatIDo.title;
      case 'projects':
        return 'Meus Projetos';
      case 'album':
        return homeContent.albums[getAlbumIndexForProject(activeProjectIndex)]
          .title;
      case 'project-detail':
        return homeContent.projects[activeProjectIndex]?.title || 'Projeto';
      case 'playlist':
        return 'Minha Playlist';
      case 'contact':
        return homeContent.contact.title;
    }
  };

  if (powerStatus === 'off') {
    return (
      <S.ScreenWrapper $isMobile={isMobile}>
        <S.ScreenSurface $isMobile={isMobile}>
          <S.BlankOffScreen onClick={onTogglePower} />
          <S.GlassOverlay aria-hidden="true" />
        </S.ScreenSurface>
      </S.ScreenWrapper>
    );
  }

  if (powerStatus === 'booting') {
    return (
      <S.ScreenWrapper $isMobile={isMobile}>
        <S.ScreenSurface $isMobile={isMobile}>
          <S.BootScreen role="status" aria-label="Ligando o iPPod">
            <S.BootBacklight>
              <S.BootLogo aria-hidden="true">:P</S.BootLogo>
              <S.BootProgressTrack aria-hidden="true">
                <S.BootProgressFill />
              </S.BootProgressTrack>
            </S.BootBacklight>
          </S.BootScreen>
          <S.GlassOverlay aria-hidden="true" />
        </S.ScreenSurface>
      </S.ScreenWrapper>
    );
  }

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen
            selectedIndex={selectedIndex}
            listContainerRef={listContainerRef}
            onHoverIndex={onHoverIndex}
            onNavigateScreen={onNavigateScreen}
          />
        );
      case 'about':
        return (
          <AboutScreen
            selectedIndex={selectedIndex}
            listContainerRef={listContainerRef}
            onHoverIndex={onHoverIndex}
          />
        );
      case 'skills':
        return (
          <SkillsScreen
            selectedIndex={selectedIndex}
            listContainerRef={listContainerRef}
            onHoverIndex={onHoverIndex}
          />
        );
      case 'projects':
        return (
          <ProjectsScreen
            isMobile={isMobile}
            selectedIndex={selectedIndex}
            onHoverIndex={onHoverIndex}
            onSelect={onSelect}
          />
        );
      case 'album':
        return (
          <AlbumScreen
            activeProjectIndex={activeProjectIndex}
            selectedIndex={selectedIndex}
            listContainerRef={listContainerRef}
            onHoverIndex={onHoverIndex}
            onOpenProjectDetail={onOpenProjectDetail}
          />
        );
      case 'project-detail':
        return (
          <ProjectDetailScreen
            activeProjectIndex={activeProjectIndex}
            selectedIndex={selectedIndex}
            statusFeedback={statusFeedback}
            onHoverIndex={onHoverIndex}
            onExecuteProjectAction={onExecuteProjectAction}
          />
        );
      case 'playlist':
        return (
          <PlaylistScreen
            isMobile={isMobile}
            headphonesState={headphonesState}
            statusFeedback={statusFeedback}
            onOpenPlaylist={onOpenPlaylist}
          />
        );
      case 'contact':
        return (
          <ContactScreen
            selectedIndex={selectedIndex}
            statusFeedback={statusFeedback}
            listContainerRef={listContainerRef}
            onHoverIndex={onHoverIndex}
          />
        );
      default:
        return null;
    }
  };

  const showHeadphones = isMobile
    ? currentScreen === 'playlist'
    : headphonesState === 'plugged';

  return (
    <S.ScreenWrapper $isMobile={isMobile}>
      <S.ScreenSurface $isMobile={isMobile}>
        <S.StatusBar>
          <S.StatusTitle>{getHeaderTitle()}</S.StatusTitle>
          <S.StatusRight>
            {showHeadphones && <HeadphonesGlyph />}
            <S.BatteryIcon aria-label="Bateria">
              <S.BatteryFill />
            </S.BatteryIcon>
          </S.StatusRight>
        </S.StatusBar>

        {renderActiveScreen()}

        {showVolumeHud && (
          <S.VolumeHudOverlay role="status" aria-label={`Volume ${volume}%`}>
            <SpeakerGlyph loud={false} />
            <S.VolumeTrack>
              <S.VolumeFill $level={volume} />
            </S.VolumeTrack>
            <SpeakerGlyph loud />
          </S.VolumeHudOverlay>
        )}

        <S.BootVeil aria-hidden="true" />
        <S.GlassOverlay aria-hidden="true" />
      </S.ScreenSurface>
    </S.ScreenWrapper>
  );
}
