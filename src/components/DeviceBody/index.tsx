import { Html, RoundedBox } from '@react-three/drei';
import { useMemo, type RefObject } from 'react';
import {
  BsFillPlayFill,
  BsFillSkipBackwardFill,
  BsFillSkipForwardFill,
  BsPauseFill,
} from 'react-icons/bs';
import { ThemeProvider } from 'styled-components';
import {
  BufferAttribute,
  BufferGeometry,
  FrontSide,
} from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
  homeContent,
  type HeadphonesState,
  type IPPodColorPreset,
  type PendingStickerDrop,
  type PlacedSticker,
  type ScreenId,
  type StickerPreset,
} from '../../content/homeContent';
import { useDeviceBody } from '../../hooks/useDeviceBody';
import { theme } from '../../styles/theme';
import {
  getBackplateEngravingTextures,
  getBrushedMetalTexture,
  getRubberNoiseTexture,
  getSticker3DTextures,
} from '../../utils/stickerCanvas';
import { HeadphoneJack, Headphones3D } from '../Headphones3D';
import { ScreenArea, type PowerStatus } from '../ScreenArea';
import * as S from './styles';

interface FoldedStickerMeshProps {
  placed: PlacedSticker;
  preset: StickerPreset;
  layer: number;
}

const STICKER_BASE_LIFT = 0.0004;
const STICKER_LAYER_LIFT = 0.0012;

function FoldedStickerMesh({ placed, preset, layer }: FoldedStickerMeshProps) {
  const { map, bumpMap, iridescenceMap } = useMemo(
    () => getSticker3DTextures(preset.id),
    [preset.id]
  );

  const geometry = useMemo(() => {
    const segs = 32;
    const geom = new BufferGeometry();
    const numVerts = (segs + 1) * (segs + 1);
    const positions = new Float32Array(numVerts * 3);
    const uvs = new Float32Array(numVerts * 2);
    const indices: number[] = [];

    const [cx, cy, cz] = placed.position;
    const isFront = cz >= 0;
    const tilt = placed.rotation[2] || 0;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);

    const w = preset.width3D * placed.scale;
    const h = preset.height3D * placed.scale;

    const halfBodyW = 1.35;
    const halfBodyH = 2.25;
    const edgeRadius = 0.14;
    const flatW = halfBodyW - edgeRadius;
    const flatH = halfBodyH - edgeRadius;

    let ptr = 0;
    let uvPtr = 0;

    for (let iy = 0; iy <= segs; iy++) {
      const vRatio = iy / segs;
      const localY = (vRatio - 0.5) * h;

      for (let ix = 0; ix <= segs; ix++) {
        const uRatio = ix / segs;
        const localX = (uRatio - 0.5) * w;

        const orientedX = isFront ? localX : -localX;
        const dx = orientedX * cosT - localY * sinT;
        const dy = orientedX * sinT + localY * cosT;

        const sx = cx + dx;
        const sy = cy + dy;

        let px = sx;
        let py = sy;
        let dropX = 0;
        let dropY = 0;

        if (Math.abs(sx) > flatW) {
          const overX = Math.abs(sx) - flatW;
          const angleX = Math.min(overX / edgeRadius, Math.PI / 2);
          const extraSideX = Math.max(0, overX - (Math.PI / 2) * edgeRadius);
          px = Math.sign(sx) * (flatW + Math.sin(angleX) * edgeRadius);
          dropX = (1 - Math.cos(angleX)) * edgeRadius + extraSideX;
        }

        if (Math.abs(sy) > flatH) {
          const overY = Math.abs(sy) - flatH;
          const angleY = Math.min(overY / edgeRadius, Math.PI / 2);
          const extraSideY = Math.max(0, overY - (Math.PI / 2) * edgeRadius);
          py = Math.sign(sy) * (flatH + Math.sin(angleY) * edgeRadius);
          dropY = (1 - Math.cos(angleY)) * edgeRadius + extraSideY;
        }

        const totalDrop = Math.min(0.13, dropX + dropY);

        let pz = isFront ? 0.142 - totalDrop : -0.144 + totalDrop;

        if (isFront && totalDrop < 0.02) {
          const dxBezel = Math.max(0, Math.abs(px) - 1.14);
          const dyBezel = Math.max(0, 0.26 - py, py - 1.98);
          const distOutsideBezel = Math.hypot(dxBezel, dyBezel);

          if (distOutsideBezel < 0.04) {
            const bezelFactor = 1 - distOutsideBezel / 0.04;
            pz = 0.142 + bezelFactor * 0.02;
          }

          const insideLcdOpening =
            Math.abs(px) < 1.015 && py > 0.325 && py < 1.915;

          if (insideLcdOpening) {
            const dLeft = Math.abs(px - -1.015);
            const dRight = Math.abs(1.015 - px);
            const dBottom = Math.abs(py - 0.325);
            const dTop = Math.abs(1.915 - py);
            const minEdgeDist = Math.min(dLeft, dRight, dBottom, dTop);

            if (minEdgeDist > 0.018) {
              pz = 0.135;
            } else {
              pz = 0.162 - (minEdgeDist / 0.018) * 0.024;
            }
          }
        }

        positions[ptr++] = px;
        positions[ptr++] = py;
        positions[ptr++] = pz;

        uvs[uvPtr++] = uRatio;
        uvs[uvPtr++] = vRatio;
      }
    }

    for (let iy = 0; iy < segs; iy++) {
      for (let ix = 0; ix < segs; ix++) {
        const a = iy * (segs + 1) + ix;
        const b = iy * (segs + 1) + (ix + 1);
        const c = (iy + 1) * (segs + 1) + ix;
        const d = (iy + 1) * (segs + 1) + (ix + 1);

        indices.push(a, b, d);
        indices.push(a, d, c);
      }
    }

    geom.setAttribute('position', new BufferAttribute(positions, 3));
    geom.setAttribute('uv', new BufferAttribute(uvs, 2));
    geom.setIndex(indices);
    geom.computeVertexNormals();

    const lift = STICKER_BASE_LIFT + layer * STICKER_LAYER_LIFT;
    const normals = geom.getAttribute('normal');
    for (let i = 0; i < numVerts; i++) {
      positions[i * 3] += normals.getX(i) * lift;
      positions[i * 3 + 1] += normals.getY(i) * lift;
      positions[i * 3 + 2] += normals.getZ(i) * lift;
    }
    geom.getAttribute('position').needsUpdate = true;
    geom.computeVertexNormals();
    geom.computeBoundingSphere();
    return geom;
  }, [placed, preset, layer]);

  const depthBias = -(2 + layer * 2);

  return (
    <mesh geometry={geometry} renderOrder={10 + layer}>
      <meshPhysicalMaterial
        map={map}
        bumpMap={bumpMap}
        bumpScale={0.004}
        iridescence={0.95}
        iridescenceIOR={1.35}
        iridescenceThicknessRange={[140, 420]}
        iridescenceMap={iridescenceMap}
        clearcoat={1}
        clearcoatRoughness={0.12}
        roughness={0.22}
        metalness={0.25}
        transparent
        alphaTest={0.08}
        depthWrite
        side={FrontSide}
        polygonOffset
        polygonOffsetFactor={depthBias}
        polygonOffsetUnits={depthBias}
      />
    </mesh>
  );
}

export interface DeviceBodyProps {
  isMobile: boolean;
  powerStatus: PowerStatus;
  colorPreset: IPPodColorPreset;
  currentScreen: ScreenId;
  selectedIndex: number;
  activeProjectIndex: number;
  headphonesState: HeadphonesState;
  isInspectMode: boolean;
  volume: number;
  showVolumeHud: boolean;
  statusFeedback: string | null;
  placedStickers: PlacedSticker[];
  pendingDrop: PendingStickerDrop | null;
  controlsRef: RefObject<OrbitControlsImpl | null>;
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
}

export function DeviceBody({
  isMobile,
  powerStatus,
  colorPreset,
  currentScreen,
  selectedIndex,
  activeProjectIndex,
  headphonesState,
  isInspectMode,
  volume,
  showVolumeHud,
  statusFeedback,
  placedStickers,
  pendingDrop,
  controlsRef,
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
}: DeviceBodyProps) {
  const {
    ipodGroupRef,
    chassisMeshRef,
    bezelMeshRef,
    wheelElementRef,
    isFrontFacing,
    handleWheelScroll,
    handleWheelPointerDown,
    handleWheelPointerMove,
    handleWheelPointerUp,
    handlePointerOver,
    handlePointerOut,
  } = useDeviceBody({
    powerStatus,
    headphonesState,
    isInspectMode,
    controlsRef,
    pendingDrop,
    onPlaceSticker,
    onConsumeDrop,
    onNext,
    onPrev,
  });

  const wheelAction = (action: () => void) =>
    isInspectMode ? undefined : powerStatus === 'on' ? action : onTogglePower;

  const isSilver = colorPreset.id === 'silver-classic';
  const backplateRelief = useMemo(
    () => getBackplateEngravingTextures(colorPreset),
    [colorPreset]
  );
  const brushedMetal = useMemo(() => getBrushedMetalTexture(), []);
  const rubberNoise = useMemo(() => getRubberNoiseTexture(), []);

  const layeredStickers = useMemo(
    () =>
      placedStickers
        .map((placed, index) => ({
          placed,
          order: placed.layerIndex ?? index,
          index,
        }))
        .sort((a, b) => a.order - b.order || a.index - b.index)
        .map(({ placed }, layer) => ({ placed, layer })),
    [placedStickers]
  );

  return (
    <group ref={ipodGroupRef} scale={0.76}>
      <RoundedBox
        args={[0.12, 0.48, 0.16]}
        radius={0.03}
        smoothness={4}
        position={[1.36, 1.45, 0]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={(e) => {
          e.stopPropagation();
          onTogglePower();
        }}
      >
        <meshStandardMaterial
          key={isSilver ? 'silver-button' : 'anodized-button'}
          color={colorPreset.bodyColor}
          metalness={isSilver ? 0.9 : 0.82}
          roughness={isSilver ? 0.3 : 0.28}
          envMapIntensity={isSilver ? 0.8 : 1}
        />
      </RoundedBox>

      <RoundedBox
        args={[0.12, 0.36, 0.16]}
        radius={0.03}
        smoothness={4}
        position={[-1.36, 1.56, 0]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={(e) => {
          e.stopPropagation();
          onVolumeUp();
        }}
      >
        <meshStandardMaterial
          key={isSilver ? 'silver-button' : 'anodized-button'}
          color={colorPreset.bodyColor}
          metalness={isSilver ? 0.9 : 0.82}
          roughness={isSilver ? 0.3 : 0.28}
          envMapIntensity={isSilver ? 0.8 : 1}
        />
      </RoundedBox>

      <RoundedBox
        args={[0.12, 0.36, 0.16]}
        radius={0.03}
        smoothness={4}
        position={[-1.36, 1.12, 0]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={(e) => {
          e.stopPropagation();
          onVolumeDown();
        }}
      >
        <meshStandardMaterial
          key={isSilver ? 'silver-button' : 'anodized-button'}
          color={colorPreset.bodyColor}
          metalness={isSilver ? 0.9 : 0.82}
          roughness={isSilver ? 0.3 : 0.28}
          envMapIntensity={isSilver ? 0.8 : 1}
        />
      </RoundedBox>

      <RoundedBox
        ref={chassisMeshRef}
        args={[2.7, 4.5, 0.28]}
        radius={0.18}
        smoothness={6}
        position={[0, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          key={isSilver ? 'silver-chassis' : 'anodized-chassis'}
          color={colorPreset.bodyColor}
          metalness={isSilver ? 0.9 : 0.82}
          roughness={isSilver ? 1 : 0.26}
          roughnessMap={isSilver ? brushedMetal : null}
          envMapIntensity={isSilver ? 0.8 : 1}
        />
      </RoundedBox>

      <mesh
        position={[0, 0, -0.141]}
        rotation={[0, Math.PI, 0]}
        renderOrder={5}
      >
        <planeGeometry args={[2.3, 3.8]} />
        <meshStandardMaterial
          map={backplateRelief.map}
          bumpMap={backplateRelief.bumpMap}
          bumpScale={0.006}
          roughnessMap={backplateRelief.roughnessMap}
          metalness={0.9}
          roughness={1}
          envMapIntensity={isSilver ? 0.8 : 1}
          transparent
          depthWrite={false}
          polygonOffset
          polygonOffsetFactor={-1}
          polygonOffsetUnits={-1}
        />
      </mesh>

      <RoundedBox
        ref={bezelMeshRef}
        args={[2.32, 1.76, 0.04]}
        radius={0.06}
        smoothness={4}
        position={[0, 1.12, 0.14]}
      >
        <meshStandardMaterial
          color="#121417"
          metalness={0.5}
          roughness={0.4}
        />
      </RoundedBox>

      <HeadphoneJack />
      <Headphones3D
        state={headphonesState}
        onPlugged={onHeadphonesPlugged}
      />

      {layeredStickers.map(({ placed, layer }) => {
        const preset = homeContent.stickers.find(
          (item) => item.id === placed.stickerId
        );
        if (!preset) return null;

        return (
          <FoldedStickerMesh
            key={placed.instanceId}
            placed={placed}
            preset={preset}
            layer={layer}
          />
        );
      })}

      <Html
        center
        transform
        distanceFactor={0.825}
        position={[0, 1.12, 0.166]}
        style={{
          display: isFrontFacing ? 'block' : 'none',
          pointerEvents: isInspectMode ? 'none' : 'auto',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        <ThemeProvider theme={theme}>
          <ScreenArea
            isMobile={isMobile}
            powerStatus={powerStatus}
            currentScreen={currentScreen}
            selectedIndex={selectedIndex}
            activeProjectIndex={activeProjectIndex}
            headphonesState={headphonesState}
            volume={volume}
            showVolumeHud={showVolumeHud}
            statusFeedback={statusFeedback}
            onTogglePower={onTogglePower}
            onSelect={onSelect}
            onOpenPlaylist={onOpenPlaylist}
            onHoverIndex={onHoverIndex}
            onNavigateScreen={onNavigateScreen}
            onOpenProjectDetail={onOpenProjectDetail}
            onExecuteProjectAction={onExecuteProjectAction}
          />
        </ThemeProvider>
      </Html>

      <mesh position={[0, -0.98, 0.135]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.82, 0.82, 0.03, 64]} />
        <meshPhysicalMaterial
          color={colorPreset.wheelColor}
          metalness={0}
          roughness={1}
          roughnessMap={rubberNoise}
          bumpMap={rubberNoise}
          bumpScale={0.0015}
          clearcoat={0}
          envMapIntensity={0.22}
          sheen={0.2}
          sheenRoughness={0.9}
          sheenColor={colorPreset.wheelColor}
        />
      </mesh>

      <mesh position={[0, -0.98, 0.145]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.29, 0.29, 0.035, 48]} />
        <meshStandardMaterial
          color={colorPreset.centerButtonColor}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      <Html
        center
        transform
        distanceFactor={1.65}
        position={[0, -0.98, 0.17]}
        style={{
          display: isFrontFacing ? 'block' : 'none',
          pointerEvents: isInspectMode ? 'none' : 'auto',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        <ThemeProvider theme={theme}>
          <S.WheelOverlay
            ref={wheelElementRef}
            $isLocked={isInspectMode}
            $labelColor={colorPreset.wheelLabelColor}
            $hoverColor={colorPreset.wheelHoverColor}
            onWheel={handleWheelScroll}
            onPointerDown={handleWheelPointerDown}
            onPointerMove={handleWheelPointerMove}
            onPointerUp={handleWheelPointerUp}
            onPointerLeave={handleWheelPointerUp}
          >
            <S.WheelButton
              type="button"
              $position="top"
              onClick={wheelAction(onMenuBack)}
            >
              MENU
            </S.WheelButton>

            <S.WheelButton
              type="button"
              $position="left"
              onClick={wheelAction(onPrev)}
            >
              <BsFillSkipBackwardFill size={28} />
            </S.WheelButton>

            <S.WheelButton
              type="button"
              $position="right"
              onClick={wheelAction(onNext)}
            >
              <BsFillSkipForwardFill size={28} />
            </S.WheelButton>

            <S.WheelButton
              type="button"
              $position="bottom"
              onClick={wheelAction(onPlayPause)}
            >
              <BsFillPlayFill size={25} />
              <BsPauseFill size={25} />
            </S.WheelButton>

            <S.CenterSelectButton
              type="button"
              onClick={wheelAction(onSelect)}
              aria-label="Selecionar no iPPod"
            />
          </S.WheelOverlay>
        </ThemeProvider>
      </Html>
    </group>
  );
}
