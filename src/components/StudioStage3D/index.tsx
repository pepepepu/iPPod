import { Environment, Float, OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import gsap from 'gsap';
import { Suspense, useEffect, useRef, type RefObject } from 'react';
import type { Group } from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type {
  HeadphonesState,
  IPPodColorPreset,
  PendingStickerDrop,
  PlacedSticker,
  ScreenId,
} from '../../content/homeContent';
import { DeviceBody } from '../DeviceBody';
import type { PowerStatus } from '../ScreenArea';
import { StageReadySignal } from './StageReadySignal';
import { StageShadow } from './StageShadow';
import * as S from './styles';

export interface StudioStage3DProps {
  controlsRef: RefObject<OrbitControlsImpl | null>;
  isDeviceActive: boolean;
  isInspectMode: boolean;
  isStageReady: boolean;
  powerStatus: PowerStatus;
  colorPreset: IPPodColorPreset;
  currentScreen: ScreenId;
  selectedIndex: number;
  activeProjectIndex: number;
  headphonesState: HeadphonesState;
  volume: number;
  showVolumeHud: boolean;
  statusFeedback: string | null;
  placedStickers: PlacedSticker[];
  pendingDrop: PendingStickerDrop | null;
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

export function StudioStage3D({
  controlsRef,
  isDeviceActive,
  isInspectMode,
  isStageReady,
  powerStatus,
  colorPreset,
  currentScreen,
  selectedIndex,
  activeProjectIndex,
  headphonesState,
  volume,
  showVolumeHud,
  statusFeedback,
  placedStickers,
  pendingDrop,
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
}: StudioStage3DProps) {
  const floatRef = useRef<Group>(null);
  const isOrbitEnabled = !isDeviceActive || isInspectMode;

  useEffect(() => {
    const floatGroup = floatRef.current;
    if (!floatGroup || !isDeviceActive) return;

    const syncMatrix = () => floatGroup.updateMatrix();
    const tweens = [
      gsap.to(floatGroup.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 0.85,
        ease: 'power3.inOut',
        onUpdate: syncMatrix,
      }),
      gsap.to(floatGroup.position, {
        x: 0,
        y: 0,
        z: 0,
        duration: 0.85,
        ease: 'power3.inOut',
        onUpdate: syncMatrix,
        onComplete: syncMatrix,
      }),
    ];

    return () => {
      tweens.forEach((tween) => tween.kill());
    };
  }, [isDeviceActive]);

  return (
    <S.CanvasStage $isInteractive={isOrbitEnabled} $isReady={isStageReady}>
      <Canvas
        shadows
        camera={{ position: [0, 0, 7.6], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.72} color="#fbfbfa" />
        <directionalLight
          position={[4.5, 7, 6]}
          intensity={1.55}
          color="#fffaf4"
          castShadow
        />
        <directionalLight position={[-6, -2, 4]} intensity={0.55} color="#e8eefc" />
        <directionalLight position={[0, 4, -6]} intensity={0.45} color="#ffffff" />
        <pointLight position={[0, 3, 4]} intensity={0.4} color="#ffffff" />

        <Suspense fallback={null}>
          <Environment files="/hdri/studio.exr" />
          <Float
            ref={floatRef}
            enabled={!isDeviceActive}
            speed={1.5}
            rotationIntensity={isDeviceActive ? 0 : 0.1}
            floatIntensity={isDeviceActive ? 0 : 0.18}
          >
            <DeviceBody
              isMobile={false}
              powerStatus={powerStatus}
              colorPreset={colorPreset}
              currentScreen={currentScreen}
              selectedIndex={selectedIndex}
              activeProjectIndex={activeProjectIndex}
              headphonesState={headphonesState}
              isInspectMode={isInspectMode}
              volume={volume}
              showVolumeHud={showVolumeHud}
              statusFeedback={statusFeedback}
              placedStickers={placedStickers}
              pendingDrop={pendingDrop}
              controlsRef={controlsRef}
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
            />
          </Float>
          <StageShadow targetRef={floatRef} isDeviceActive={isDeviceActive} />
          <StageReadySignal onReady={onStageReady} />
        </Suspense>

        <OrbitControls
          ref={controlsRef}
          enabled={isOrbitEnabled}
          enableZoom={false}
          enablePan={false}
          enableRotate={isOrbitEnabled}
          minPolarAngle={Math.PI / 2 - 0.45}
          maxPolarAngle={Math.PI / 2 + 0.45}
        />
      </Canvas>
    </S.CanvasStage>
  );
}
