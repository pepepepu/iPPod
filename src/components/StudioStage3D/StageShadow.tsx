import { ContactShadows } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef, type RefObject } from 'react';
import {
  Box3,
  MathUtils,
  Vector3,
  type Group,
  type Mesh,
  type Object3D,
} from 'three';
import { PRESENTATION_LAYER } from '../../utils/renderLayers';

const REST_FLOOR_Y = -2.05;
const FLOOR_CLEARANCE = 0.2;
const FOLLOW_DAMPING = 7;
const SHADOW_COLOR = '#1d1f23';

const bounds = new Box3();
const meshBounds = new Box3();
const anchorPoint = new Vector3();

function collectBounds(object: Object3D) {
  if (!object.visible) return;

  const anchor = object.userData.shadowAnchor as
    | [number, number, number]
    | undefined;
  if (anchor) {
    anchorPoint.fromArray(anchor).applyMatrix4(object.matrixWorld);
    bounds.expandByPoint(anchorPoint);
    return;
  }

  const mesh = object as Mesh;
  if (mesh.isMesh && mesh.layers.isEnabled(0)) {
    const geometry = mesh.geometry;
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    if (geometry.boundingBox) {
      meshBounds.copy(geometry.boundingBox).applyMatrix4(mesh.matrixWorld);
      bounds.union(meshBounds);
    }
  }

  object.children.forEach(collectBounds);
}

interface StageShadowProps {
  targetRef: RefObject<Group | null>;
  isDeviceActive: boolean;
}

export function StageShadow({ targetRef, isDeviceActive }: StageShadowProps) {
  const rootRef = useRef<Group>(null);
  const camera = useThree((state) => state.camera);

  useEffect(() => {
    camera.layers.enable(PRESENTATION_LAYER);
    rootRef.current?.traverse((child) => {
      if ((child as Mesh).isMesh) child.layers.set(PRESENTATION_LAYER);
    });
  }, [camera]);

  useFrame((_, delta) => {
    const root = rootRef.current;
    const target = targetRef.current;
    if (!root || !target) return;

    bounds.makeEmpty();
    collectBounds(target);
    if (bounds.isEmpty()) return;

    const floorY = Math.min(REST_FLOOR_Y, bounds.min.y - FLOOR_CLEARANCE);
    const centerX = (bounds.min.x + bounds.max.x) / 2;
    const centerZ = (bounds.min.z + bounds.max.z) / 2;
    const step = Math.min(delta, 0.1);

    root.position.set(
      MathUtils.damp(root.position.x, centerX, FOLLOW_DAMPING, step),
      MathUtils.damp(root.position.y, floorY, FOLLOW_DAMPING, step),
      MathUtils.damp(root.position.z, centerZ, FOLLOW_DAMPING, step)
    );
  });

  return (
    <group ref={rootRef} position={[0, REST_FLOOR_Y, 0]}>
      <ContactShadows
        opacity={isDeviceActive ? 0.07 : 0.3}
        scale={4.6}
        blur={1.9}
        far={4.2}
        resolution={256}
        color={SHADOW_COLOR}
      />
      <ContactShadows
        opacity={isDeviceActive ? 0.08 : 0.5}
        scale={3.6}
        blur={0.9}
        far={0.9}
        resolution={256}
        color={SHADOW_COLOR}
      />
    </group>
  );
}
