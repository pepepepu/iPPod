import type { RefObject } from 'react';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { ColorPicker } from '../../components/ColorPicker';
import { ControlsBar } from '../../components/ControlsBar';
import type { PowerStatus } from '../../components/ScreenArea';
import { StatusHeader } from '../../components/StatusHeader';
import { StickerAlbum } from '../../components/StickerAlbum';
import { StudioStage3D } from '../../components/StudioStage3D';
import type {
  HeadphonesState,
  IPPodColorPreset,
  PendingStickerDrop,
  PlacedSticker,
  ScreenId,
} from '../../content/homeContent';
import * as S from '../Home/styles';

export interface WebViewProps {
  controlsRef: RefObject<OrbitControlsImpl | null>;
  isDeviceActive: boolean;
  isInspectMode: boolean;
  isStageReady: boolean;
  powerStatus: PowerStatus;
  colorPreset: IPPodColorPreset;
  placedStickers: PlacedSticker[];
  pendingDrop: PendingStickerDrop | null;
  currentScreen: ScreenId;
  selectedIndex: number;
  activeProjectIndex: number;
  headphonesState: HeadphonesState;
  volume: number;
  showVolumeHud: boolean;
  statusFeedback: string | null;
  onSelectColor: (preset: IPPodColorPreset) => void;
  onDropSticker: (drop: PendingStickerDrop) => void;
  onPlaceSticker: (sticker: PlacedSticker) => void;
  onConsumeDrop: () => void;
  onTogglePower: () => void;
  onVolumeUp: () => void;
  onVolumeDown: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSelect: () => void;
  onMenuBack: () => void;
  onPlayPause: () => void;
  onOpenPlaylist: () => void;
  onHeadphonesPlugged: () => void;
  onHoverIndex: (idx: number) => void;
  onNavigateScreen: (screen: ScreenId, idx?: number) => void;
  onOpenProjectDetail: (projectIdx: number) => void;
  onExecuteProjectAction: (actionIdx: number) => void;
  onStageReady: () => void;
}

export function WebView({
  controlsRef,
  isDeviceActive,
  isInspectMode,
  isStageReady,
  powerStatus,
  colorPreset,
  placedStickers,
  pendingDrop,
  currentScreen,
  selectedIndex,
  activeProjectIndex,
  headphonesState,
  volume,
  showVolumeHud,
  statusFeedback,
  onSelectColor,
  onDropSticker,
  onPlaceSticker,
  onConsumeDrop,
  onTogglePower,
  onVolumeUp,
  onVolumeDown,
  onNext,
  onPrev,
  onSelect,
  onMenuBack,
  onPlayPause,
  onOpenPlaylist,
  onHeadphonesPlugged,
  onHoverIndex,
  onNavigateScreen,
  onOpenProjectDetail,
  onExecuteProjectAction,
  onStageReady,
}: WebViewProps) {
  return (
    <S.ViewportContainer>
      <S.StudioGrain aria-hidden="true" />
      <StatusHeader powerStatus={powerStatus} />

      <StudioStage3D
        controlsRef={controlsRef}
        isStageReady={isStageReady}
        isDeviceActive={isDeviceActive}
        isInspectMode={isInspectMode}
        powerStatus={powerStatus}
        colorPreset={colorPreset}
        currentScreen={currentScreen}
        selectedIndex={selectedIndex}
        activeProjectIndex={activeProjectIndex}
        headphonesState={headphonesState}
        volume={volume}
        showVolumeHud={showVolumeHud}
        statusFeedback={statusFeedback}
        placedStickers={placedStickers}
        pendingDrop={pendingDrop}
        onPlaceSticker={onPlaceSticker}
        onConsumeDrop={onConsumeDrop}
        onTogglePower={onTogglePower}
        onVolumeUp={onVolumeUp}
        onVolumeDown={onVolumeDown}
        onNext={onNext}
        onPrev={onPrev}
        onSelect={onSelect}
        onMenuBack={onMenuBack}
        onPlayPause={onPlayPause}
        onOpenPlaylist={onOpenPlaylist}
        onHeadphonesPlugged={onHeadphonesPlugged}
        onHoverIndex={onHoverIndex}
        onNavigateScreen={onNavigateScreen}
        onOpenProjectDetail={onOpenProjectDetail}
        onExecuteProjectAction={onExecuteProjectAction}
        onStageReady={onStageReady}
      />

      <StickerAlbum
        placedStickers={placedStickers}
        onDropSticker={onDropSticker}
      />

      <ColorPicker
        activeColorId={colorPreset.id}
        onSelectColor={onSelectColor}
      />

      <ControlsBar
        powerStatus={powerStatus}
        isInspectMode={isInspectMode}
      />
    </S.ViewportContainer>
  );
}
