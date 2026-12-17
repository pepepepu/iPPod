import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  type WheelEvent,
} from 'react';
import {
  MathUtils,
  PerspectiveCamera,
  Raycaster,
  Spherical,
  Vector2,
  type Camera,
  type Group,
  type Mesh,
} from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type { PowerStatus } from '../components/ScreenArea';
import {
  homeContent,
  type HeadphonesState,
  type PendingStickerDrop,
  type PlacedSticker,
} from '../content/homeContent';
import { resolveFrontStickerPlacement } from '../utils/stickerPlacement';

export interface UseDeviceBodyParams {
  powerStatus: PowerStatus;
  headphonesState: HeadphonesState;
  isInspectMode: boolean;
  controlsRef: RefObject<OrbitControlsImpl | null>;
  pendingDrop: PendingStickerDrop | null;
  onPlaceSticker: (sticker: PlacedSticker) => void;
  onConsumeDrop: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const CAMERA_DISTANCE = 7.6;
const DEVICE_HALF_WIDTH = 1.35;
const DEVICE_HALF_HEIGHT = 2.25;
const DEVICE_FRONT_DEPTH = 0.14;
const READING_DEPTH = 1.0;
const READING_MAX_SCALE = 1.78;
const READING_MIN_SCALE = 1.1;
const READING_MAX_WIDTH_RATIO = 0.6;

function getReadingFraming(
  camera: Camera,
  viewportWidth: number,
  viewportHeight: number
) {
  const fov = camera instanceof PerspectiveCamera ? camera.fov : 40;
  const width = Math.max(viewportWidth, 1);
  const height = Math.max(viewportHeight, 1);
  const focal = height / 2 / Math.tan(MathUtils.degToRad(fov) / 2);

  const estimatedDistance = CAMERA_DISTANCE - READING_DEPTH - 0.25;
  const widthLimitedScale =
    (READING_MAX_WIDTH_RATIO * width * estimatedDistance) /
    (2 * DEVICE_HALF_WIDTH * focal);
  const scale = MathUtils.clamp(
    widthLimitedScale,
    READING_MIN_SCALE,
    READING_MAX_SCALE
  );

  const topMargin = MathUtils.clamp(height * 0.06, 34, 64);
  const frontDistance =
    CAMERA_DISTANCE - READING_DEPTH - DEVICE_FRONT_DEPTH * scale;
  const topWorldY = ((height / 2 - topMargin) / focal) * frontDistance;
  const y = topWorldY - DEVICE_HALF_HEIGHT * scale;

  return { scale, y, z: READING_DEPTH };
}

export function useDeviceBody({
  powerStatus,
  headphonesState,
  isInspectMode,
  controlsRef,
  pendingDrop,
  onPlaceSticker,
  onConsumeDrop,
  onNext,
  onPrev,
}: UseDeviceBodyParams) {
  const ipodGroupRef = useRef<Group>(null);
  const chassisMeshRef = useRef<Mesh>(null);
  const bezelMeshRef = useRef<Mesh>(null);
  const wheelElementRef = useRef<HTMLDivElement>(null);
  const lastWheelAngleRef = useRef<number | null>(null);
  const cameraOrbitRef = useRef(new Spherical());
  const [isFrontFacing, setIsFrontFacing] = useState(true);
  const { camera, gl, size } = useThree();
  const isActive = powerStatus !== 'off';
  const isShowcase = isActive && headphonesState === 'plugging';
  const isWheelLocked = powerStatus !== 'on' || isInspectMode;

  useFrame(() => {
    if (!ipodGroupRef.current) return;
    const localCam = ipodGroupRef.current.worldToLocal(
      camera.position.clone()
    );
    const facingFront = localCam.z > 0.05;
    if (facingFront !== isFrontFacing) {
      setIsFrontFacing(facingFront);
    }
  });

  useEffect(() => {
    if (!pendingDrop) return;

    if (
      ipodGroupRef.current &&
      chassisMeshRef.current &&
      bezelMeshRef.current
    ) {
      const rect = gl.domElement.getBoundingClientRect();
      const ndcX =
        ((pendingDrop.clientX - rect.left) / rect.width) * 2 - 1;
      const ndcY =
        -((pendingDrop.clientY - rect.top) / rect.height) * 2 + 1;

      const raycaster = new Raycaster();
      raycaster.setFromCamera(new Vector2(ndcX, ndcY), camera);

      const targets: Mesh[] = [
        bezelMeshRef.current,
        chassisMeshRef.current,
      ];
      const intersects = raycaster.intersectObjects(targets, false);

      if (intersects.length > 0) {
        const hit = intersects[0];
        const localPoint = ipodGroupRef.current.worldToLocal(
          hit.point.clone()
        );
        const localCam = ipodGroupRef.current.worldToLocal(
          camera.position.clone()
        );

        const isFrontSide = localCam.z >= 0 && localPoint.z >= -0.02;

        let blocked = false;
        if (isFrontSide) {
          const insideLcdGlass =
            Math.abs(localPoint.x) < 1.01 &&
            localPoint.y > 0.33 &&
            localPoint.y < 1.91;
          const distFromWheel = Math.hypot(
            localPoint.x,
            localPoint.y + 0.98
          );
          const insideWheel = distFromWheel < 0.84;

          if (insideLcdGlass || insideWheel) {
            blocked = true;
          }
        }

        if (!blocked) {
          const randomTilt = (Math.random() - 0.5) * 0.24;
          const preset = homeContent.stickers.find(
            (item) => item.id === pendingDrop.stickerId
          );
          const placement =
            isFrontSide && preset
              ? resolveFrontStickerPlacement(
                  localPoint.x,
                  localPoint.y,
                  randomTilt,
                  preset
                )
              : { x: localPoint.x, y: localPoint.y, scale: 1 };

          onPlaceSticker({
            instanceId: `stk-${Date.now()}-${Math.random()
              .toString(36)
              .slice(2, 6)}`,
            stickerId: pendingDrop.stickerId,
            position: [
              placement.x,
              placement.y,
              isFrontSide ? 0.142 : -0.144,
            ],
            rotation: [0, isFrontSide ? 0 : Math.PI, randomTilt],
            scale: placement.scale,
          });
        }
      }
    }

    onConsumeDrop();
  }, [pendingDrop, camera, gl, onPlaceSticker, onConsumeDrop]);

  useEffect(() => {
    if (!ipodGroupRef.current) return;

    gsap.killTweensOf([
      ipodGroupRef.current.scale,
      ipodGroupRef.current.position,
      ipodGroupRef.current.rotation,
      camera.position,
    ]);

    if (controlsRef.current) {
      controlsRef.current.enabled = !isActive || isInspectMode;
    }

    const orbit = cameraOrbitRef.current;
    gsap.killTweensOf(orbit);
    orbit.setFromVector3(camera.position);
    gsap.to(orbit, {
      radius: CAMERA_DISTANCE,
      phi: Math.PI / 2,
      theta: 0,
      duration: 0.85,
      ease: 'power3.inOut',
      onUpdate: () => {
        camera.position.setFromSpherical(orbit);
        camera.lookAt(0, 0, 0);
        if (controlsRef.current) {
          controlsRef.current.target.set(0, 0, 0);
          controlsRef.current.update();
        }
      },
    });

    if (isShowcase || isInspectMode) {
      gsap.to(ipodGroupRef.current.scale, {
        x: 0.76,
        y: 0.76,
        z: 0.76,
        duration: 0.85,
        ease: 'power3.inOut',
      });
      gsap.to(ipodGroupRef.current.position, {
        x: 0,
        y: 0,
        z: 0,
        duration: 0.85,
        ease: 'power3.inOut',
      });
      gsap.to(ipodGroupRef.current.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 0.85,
        ease: 'power3.inOut',
      });
    } else if (isActive) {
      const framing = getReadingFraming(camera, size.width, size.height);
      gsap.to(ipodGroupRef.current.scale, {
        x: framing.scale,
        y: framing.scale,
        z: framing.scale,
        duration: 0.85,
        ease: 'power3.inOut',
      });
      gsap.to(ipodGroupRef.current.position, {
        x: 0,
        y: framing.y,
        z: framing.z,
        duration: 0.85,
        ease: 'power3.inOut',
      });
      gsap.to(ipodGroupRef.current.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 0.85,
        ease: 'power3.inOut',
      });
    } else {
      gsap.to(ipodGroupRef.current.scale, {
        x: 0.76,
        y: 0.76,
        z: 0.76,
        duration: 0.85,
        ease: 'power3.inOut',
      });
      gsap.to(ipodGroupRef.current.position, {
        x: 0,
        y: 0,
        z: 0,
        duration: 0.85,
        ease: 'power3.inOut',
      });
      gsap.to(ipodGroupRef.current.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 0.85,
        ease: 'power3.inOut',
      });
    }
  }, [
    isActive,
    isShowcase,
    isInspectMode,
    camera,
    controlsRef,
    size.width,
    size.height,
  ]);

  const handleWheelScroll = (event: WheelEvent<HTMLDivElement>) => {
    if (isWheelLocked) return;
    if (event.deltaY > 0) {
      onNext();
    } else if (event.deltaY < 0) {
      onPrev();
    }
  };

  const computeWheelAngle = (clientX: number, clientY: number) => {
    if (!wheelElementRef.current) return null;
    const rect = wheelElementRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    return Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI);
  };

  const handleWheelPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (isWheelLocked) return;
    lastWheelAngleRef.current = computeWheelAngle(e.clientX, e.clientY);
  };

  const handleWheelPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (isWheelLocked || lastWheelAngleRef.current === null) return;
    if (e.buttons === 0 && e.pointerType === 'mouse') return;

    const currentAngle = computeWheelAngle(e.clientX, e.clientY);
    if (currentAngle === null) return;

    let delta = currentAngle - lastWheelAngleRef.current;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;

    if (Math.abs(delta) >= 24) {
      if (delta > 0) {
        onNext();
      } else {
        onPrev();
      }
      lastWheelAngleRef.current = currentAngle;
    }
  };

  const handleWheelPointerUp = () => {
    lastWheelAngleRef.current = null;
  };

  const handlePointerOver = () => {
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    document.body.style.cursor = 'default';
  };

  return {
    ipodGroupRef,
    chassisMeshRef,
    bezelMeshRef,
    wheelElementRef,
    isActive,
    isFrontFacing,
    handleWheelScroll,
    handleWheelPointerDown,
    handleWheelPointerMove,
    handleWheelPointerUp,
    handlePointerOver,
    handlePointerOut,
  };
}
