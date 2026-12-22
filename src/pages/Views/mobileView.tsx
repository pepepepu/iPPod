import { useRef } from 'react';
import {
  MobileClickWheel,
  type WheelDirection,
  type WheelStepSource,
} from '../../components/MobileClickWheel';
import { MobileScreen } from '../../components/MobileScreen';
import { MobileStickers } from '../../components/MobileStickers';
import type { PowerStatus } from '../../components/ScreenArea';
import type { IPPodColorPreset, ScreenId } from '../../content/homeContent';
import { getChassisColor, getMetalFinishVars } from '../../utils/metalFinish';
import * as S from './mobileView.styles';

export interface MobileViewProps {
  powerStatus: PowerStatus;
  colorPreset: IPPodColorPreset;
  currentScreen: ScreenId;
  selectedIndex: number;
  activeProjectIndex: number;
  statusFeedback: string | null;
  onSelectColor: (preset: IPPodColorPreset) => void;
  onOpenColors: () => void;
  onTurnOn: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelect: () => void;
  onMenuBack: () => void;
  onPlayPause: () => void;
  onSelectIndex: (idx: number) => void;
  onNavigateScreen: (screen: ScreenId, idx?: number) => void;
  onOpenProjectDetail: (projectIdx: number) => void;
  onExecuteProjectAction: (actionIdx: number) => void;
}

const SCROLL_ONLY_SCREENS: ScreenId[] = ['about', 'skills', 'playlist'];
const SPIN_SCROLL_DISTANCE = 44;
const PAGE_SCROLL_RATIO = 0.7;

export function MobileView({
  powerStatus,
  colorPreset,
  currentScreen,
  selectedIndex,
  activeProjectIndex,
  statusFeedback,
  onSelectColor,
  onOpenColors,
  onTurnOn,
  onPrev,
  onNext,
  onSelect,
  onMenuBack,
  onPlayPause,
  onSelectIndex,
  onNavigateScreen,
  onOpenProjectDetail,
  onExecuteProjectAction,
}: MobileViewProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isOn = powerStatus === 'on';
  const whenOn = (action: () => void) => (isOn ? action : onTurnOn);

  const handleStep = (direction: WheelDirection, source: WheelStepSource) => {
    if (!isOn) {
      onTurnOn();
      return;
    }

    const scroller = scrollRef.current;
    if (scroller && SCROLL_ONLY_SCREENS.includes(currentScreen)) {
      const isSpin = source === 'spin';
      scroller.scrollBy({
        top:
          direction *
          (isSpin
            ? SPIN_SCROLL_DISTANCE
            : scroller.clientHeight * PAGE_SCROLL_RATIO),
        behavior: isSpin ? 'auto' : 'smooth',
      });
      return;
    }

    if (direction > 0) onNext();
    else onPrev();
  };

  return (
    <>
      <S.MobileGlobalStyle $chassisColor={getChassisColor(colorPreset)} />
      <S.Chassis style={getMetalFinishVars(colorPreset)}>
        <S.Body>
          <S.VisorSlot>
            <MobileScreen
              scrollRef={scrollRef}
              powerStatus={powerStatus}
              currentScreen={currentScreen}
              selectedIndex={selectedIndex}
              activeProjectIndex={activeProjectIndex}
              activeColorId={colorPreset.id}
              statusFeedback={statusFeedback}
              onTurnOn={onTurnOn}
              onSelectColor={onSelectColor}
              onOpenColors={onOpenColors}
              onMenuBack={onMenuBack}
              onNext={onNext}
              onPrev={onPrev}
              onSelect={onSelect}
              onSelectIndex={onSelectIndex}
              onNavigateScreen={onNavigateScreen}
              onOpenProjectDetail={onOpenProjectDetail}
              onExecuteProjectAction={onExecuteProjectAction}
            />
            <MobileStickers zone="visor" />
          </S.VisorSlot>

          <MobileClickWheel
            isOff={!isOn}
            onStep={handleStep}
            onMenuBack={whenOn(onMenuBack)}
            onPlayPause={whenOn(onPlayPause)}
            onSelect={whenOn(onSelect)}
          />
        </S.Body>
      </S.Chassis>
    </>
  );
}
