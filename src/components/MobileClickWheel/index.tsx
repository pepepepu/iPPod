import {
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  BsFillPlayFill,
  BsFillSkipBackwardFill,
  BsFillSkipForwardFill,
  BsPauseFill,
} from 'react-icons/bs';
import { tapFeedback } from '../../utils/haptics';
import { MobileStickers } from '../MobileStickers';
import * as S from './styles';

export type WheelDirection = 1 | -1;
export type WheelStepSource = 'spin' | 'button';

export interface MobileClickWheelProps {
  isOff: boolean;
  onStep: (direction: WheelDirection, source: WheelStepSource) => void;
  onMenuBack: () => void;
  onPlayPause: () => void;
  onSelect: () => void;
}

const SPIN_STEP_DEGREES = 22;
const DEAD_ZONE_RATIO = 0.18;

export function MobileClickWheel({
  isOff,
  onStep,
  onMenuBack,
  onPlayPause,
  onSelect,
}: MobileClickWheelProps) {
  const diskRef = useRef<HTMLDivElement>(null);
  const lastAngleRef = useRef<number | null>(null);
  const hasSpunRef = useRef(false);
  const [pressed, setPressed] = useState<S.WheelPosition | null>(null);

  const getAngle = (event: ReactPointerEvent) => {
    const rect = diskRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    if (Math.hypot(dx, dy) < rect.width * DEAD_ZONE_RATIO) return null;
    return Math.atan2(dy, dx) * (180 / Math.PI);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    hasSpunRef.current = false;
    lastAngleRef.current = getAngle(event);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (lastAngleRef.current === null) return;
    const angle = getAngle(event);
    if (angle === null) return;

    let delta = angle - lastAngleRef.current;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    if (Math.abs(delta) < SPIN_STEP_DEGREES) return;

    hasSpunRef.current = true;
    lastAngleRef.current = angle;
    setPressed(null);
    if (isOff) return;
    tapFeedback(4);
    onStep(delta > 0 ? 1 : -1, 'spin');
  };

  const handleRelease = () => {
    lastAngleRef.current = null;
    setPressed(null);
  };

  const handleClickCapture = (event: ReactMouseEvent) => {
    if (!hasSpunRef.current) return;
    hasSpunRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const press = (action: () => void) => () => {
    tapFeedback();
    action();
  };

  const stepBack = press(() => onStep(-1, 'button'));
  const stepForward = press(() => onStep(1, 'button'));

  return (
    <S.Dock>
      <MobileStickers zone="wheel" />

      <S.Disk
        ref={diskRef}
        $pressed={pressed}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handleRelease}
        onPointerCancel={handleRelease}
        onPointerLeave={handleRelease}
        onClickCapture={handleClickCapture}
      >
        <S.WheelButton
          type="button"
          $position="top"
          onPointerDown={() => setPressed('top')}
          onClick={press(onMenuBack)}
        >
          MENU
        </S.WheelButton>
        <S.WheelButton
          type="button"
          $position="left"
          onPointerDown={() => setPressed('left')}
          onClick={stepBack}
          aria-label="Anterior"
        >
          <BsFillSkipBackwardFill />
        </S.WheelButton>
        <S.WheelButton
          type="button"
          $position="right"
          onPointerDown={() => setPressed('right')}
          onClick={stepForward}
          aria-label="Próximo"
        >
          <BsFillSkipForwardFill />
        </S.WheelButton>
        <S.WheelButton
          type="button"
          $position="bottom"
          onPointerDown={() => setPressed('bottom')}
          onClick={press(onPlayPause)}
          aria-label={isOff ? 'Ligar iPPod' : 'Tocar ou pausar'}
        >
          <BsFillPlayFill />
          <BsPauseFill />
        </S.WheelButton>
        <S.CenterButton
          type="button"
          onClick={press(onSelect)}
          aria-label={isOff ? 'Ligar iPPod' : 'Selecionar'}
        />
      </S.Disk>
    </S.Dock>
  );
}
