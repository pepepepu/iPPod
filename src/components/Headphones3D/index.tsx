import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import {
  CatmullRomCurve3,
  TubeGeometry,
  Vector3,
  type Group,
  type Mesh,
} from 'three';
import type { HeadphonesState } from '../../content/homeContent';
import { PRESENTATION_LAYER } from '../../utils/renderLayers';

const JACK_POSITION: [number, number, number] = [0.95, -2.25, 0];

const SHAFT_LENGTH = 0.61;
const HOUSING_LENGTH = 0.5;
const RELIEF_LENGTH = 0.3;
const PLUG_CABLE_EXIT = SHAFT_LENGTH + HOUSING_LENGTH + RELIEF_LENGTH;

const PLUG_INSERTED_Y = JACK_POSITION[1] + SHAFT_LENGTH;
const PLUG_ALIGNED_Y = JACK_POSITION[1] - 0.4;
const PLUG_START_Y = JACK_POSITION[1] - 4.5;

const PLUG_SHADOW_ANCHOR: [number, number, number] = [
  JACK_POSITION[0],
  PLUG_INSERTED_Y - PLUG_CABLE_EXIT,
  JACK_POSITION[2],
];

const CABLE_PATH: [number, number, number][] = [
  [0, -0.12, 0.02],
  [0.01, -0.24, 0.16],
  [0.03, -0.33, 0.42],
  [0.07, -0.44, 0.82],
  [0.14, -0.64, 1.5],
  [0.24, -1.12, 2.5],
  [0.36, -2.6, 4],
  [0.46, -6, 6.6],
  [0.55, -15, 10],
];
const CABLE_SEGMENTS = 180;

const ZOOM_OUT_DELAY = 0.85;

const WHITE = '#f7f8fa';
const CHROME = '#d9dee6';
const CABLE_RADIUS = 0.026;

interface Headphones3DProps {
  state: HeadphonesState;
  onPlugged: () => void;
}

function GlossyWhite() {
  return (
    <meshPhysicalMaterial
      color={WHITE}
      roughness={0.16}
      metalness={0}
      clearcoat={1}
      clearcoatRoughness={0.05}
    />
  );
}

function P2Plug() {
  const shaftCenter = -0.06 - (SHAFT_LENGTH - 0.06) / 2;
  const housingCenter = -SHAFT_LENGTH - HOUSING_LENGTH / 2;
  const reliefCenter = -SHAFT_LENGTH - HOUSING_LENGTH - RELIEF_LENGTH / 2;
  const chrome = (
    <meshStandardMaterial color={CHROME} metalness={1} roughness={0.08} />
  );

  return (
    <group>
      <mesh position={[0, -0.03, 0]}>
        <cylinderGeometry args={[0.026, 0.058, 0.06, 24]} />
        {chrome}
      </mesh>
      <mesh position={[0, shaftCenter, 0]}>
        <cylinderGeometry args={[0.058, 0.058, SHAFT_LENGTH - 0.06, 24]} />
        {chrome}
      </mesh>
      {[-0.13, -0.27, -0.41].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.028, 24]} />
          <meshStandardMaterial color="#15171b" roughness={0.6} />
        </mesh>
      ))}
      <mesh position={[0, housingCenter, 0]} castShadow>
        <cylinderGeometry args={[0.088, 0.082, HOUSING_LENGTH, 32]} />
        <GlossyWhite />
      </mesh>
      <mesh position={[0, -SHAFT_LENGTH, 0]}>
        <cylinderGeometry args={[0.07, 0.088, 0.03, 32]} />
        <GlossyWhite />
      </mesh>
      <mesh position={[0, reliefCenter, 0]}>
        <cylinderGeometry args={[0.05, 0.032, RELIEF_LENGTH, 20]} />
        <meshStandardMaterial color={WHITE} roughness={0.35} />
      </mesh>
    </group>
  );
}

export function Headphones3D({ state, onPlugged }: Headphones3DProps) {
  const rootRef = useRef<Group>(null);
  const plugRef = useRef<Group>(null);
  const cableRef = useRef<Mesh>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const onPluggedRef = useRef(onPlugged);
  const camera = useThree((state) => state.camera);

  useEffect(() => {
    camera.layers.enable(PRESENTATION_LAYER);
  }, [camera]);

  useEffect(() => {
    cableRef.current?.layers.set(PRESENTATION_LAYER);
  }, []);

  useEffect(() => {
    onPluggedRef.current = onPlugged;
  }, [onPlugged]);

  useEffect(() => {
    const root = rootRef.current;
    const plug = plugRef.current;
    if (!root || !plug) return;

    timelineRef.current?.kill();
    timelineRef.current = null;

    if (state === 'idle') {
      root.visible = false;
      return;
    }

    root.visible = true;

    if (state === 'plugged') {
      plug.position.set(JACK_POSITION[0], PLUG_INSERTED_Y, JACK_POSITION[2]);
      return;
    }

    plug.position.set(JACK_POSITION[0], PLUG_START_Y, JACK_POSITION[2]);
    const tl = gsap.timeline({
      delay: ZOOM_OUT_DELAY,
      onComplete: () => onPluggedRef.current(),
    });
    tl.to(plug.position, { y: PLUG_ALIGNED_Y, duration: 0.65, ease: 'power3.out' })
      .to(plug.position, {
        y: PLUG_INSERTED_Y + 0.03,
        duration: 0.25,
        ease: 'power2.in',
        delay: 0.12,
      })
      .to(plug.position, { y: PLUG_INSERTED_Y, duration: 0.08, ease: 'power1.out' })
      .to({}, { duration: 0.35 });

    timelineRef.current = tl;
  }, [state]);

  useEffect(
    () => () => {
      timelineRef.current?.kill();
      cableRef.current?.geometry.dispose();
    },
    []
  );

  const lastPlugY = useRef<number | null>(null);
  useFrame(() => {
    const root = rootRef.current;
    const plug = plugRef.current;
    const cable = cableRef.current;
    if (!root || !plug || !cable || !root.visible) return;
    if (lastPlugY.current === plug.position.y) return;
    lastPlugY.current = plug.position.y;

    plug.updateMatrix();
    const exit = new Vector3(0, -PLUG_CABLE_EXIT + 0.02, 0).applyMatrix4(
      plug.matrix
    );
    const points = [
      exit,
      ...CABLE_PATH.map(
        ([dx, dy, dz]) => new Vector3(exit.x + dx, exit.y + dy, exit.z + dz)
      ),
    ];

    const old = cable.geometry;
    cable.geometry = new TubeGeometry(
      new CatmullRomCurve3(points, false, 'centripetal'),
      CABLE_SEGMENTS,
      CABLE_RADIUS,
      10
    );
    old.dispose();
  });

  return (
    <group
      ref={rootRef}
      visible={false}
      userData={{ shadowAnchor: PLUG_SHADOW_ANCHOR }}
    >
      <group ref={plugRef}>
        <P2Plug />
      </group>

      <mesh ref={cableRef} renderOrder={10}>
        <bufferGeometry />
        <meshStandardMaterial color={WHITE} roughness={0.4} transparent />
      </mesh>
    </group>
  );
}

export function HeadphoneJack() {
  const [x, y, z] = JACK_POSITION;
  return (
    <group position={[x, y, z]}>
      <mesh position={[0, 0.004, 0]}>
        <cylinderGeometry args={[0.072, 0.072, 0.03, 32]} />
        <meshStandardMaterial color="#050607" roughness={0.9} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <torusGeometry args={[0.085, 0.014, 12, 40]} />
        <meshStandardMaterial color={CHROME} metalness={1} roughness={0.15} />
      </mesh>
    </group>
  );
}
