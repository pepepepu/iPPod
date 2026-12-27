import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

const RENDERED_FRAMES_BEFORE_READY = 2;

interface StageReadySignalProps {
  onReady: () => void;
}

export function StageReadySignal({ onReady }: StageReadySignalProps) {
  const frameCountRef = useRef(0);

  useFrame(() => {
    if (frameCountRef.current > RENDERED_FRAMES_BEFORE_READY) return;
    if (frameCountRef.current === RENDERED_FRAMES_BEFORE_READY) onReady();
    frameCountRef.current += 1;
  });

  return null;
}
