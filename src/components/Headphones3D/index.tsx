import { useFrame } from '@react-three/fiber';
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

/**
 * Plugue P2 (estilo EarPods) + cabo pendurado, modelados proceduralmente.
 * Os fones em si não aparecem: a ideia é que já estão no ouvido.
 *
 * Coordenadas locais ao grupo do iPPod (componente filho do DeviceBody).
 *
 * Fluxo:
 *  - plugging: espera o zoom out do iPPod, o plugue sobe de baixo da tela e
 *    encaixa na entrada P2 → onPlugged() (o iPPod volta com zoom in).
 *  - plugged: plugue encaixado e cabo pendurado para baixo.
 *  - idle: nada aparece.
 */

// Entrada P2 no fundo do iPPod, perto do canto inferior direito.
const JACK_POSITION: [number, number, number] = [0.95, -2.25, 0];

// Medidas do plugue (origem do grupo = ponta do plugue, eixo +Y).
const SHAFT_LENGTH = 0.61;
const HOUSING_LENGTH = 0.5;
const RELIEF_LENGTH = 0.3;
const PLUG_CABLE_EXIT = SHAFT_LENGTH + HOUSING_LENGTH + RELIEF_LENGTH;

const PLUG_INSERTED_Y = JACK_POSITION[1] + SHAFT_LENGTH;
const PLUG_ALIGNED_Y = JACK_POSITION[1] - 0.4;
const PLUG_START_Y = JACK_POSITION[1] - 4.5;

// Ponto bem abaixo da tela onde o cabo "termina" (vai até o ouvido).
const CABLE_END = new Vector3(JACK_POSITION[0] + 0.25, -22, 0.1);

// Tempo do zoom out do iPPod antes de o plugue aparecer.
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
      {/* Ponta */}
      <mesh position={[0, -0.03, 0]}>
        <cylinderGeometry args={[0.026, 0.058, 0.06, 24]} />
        {chrome}
      </mesh>
      {/* Haste metálica */}
      <mesh position={[0, shaftCenter, 0]}>
        <cylinderGeometry args={[0.058, 0.058, SHAFT_LENGTH - 0.06, 24]} />
        {chrome}
      </mesh>
      {/* Anéis isolantes (TRRS, como no EarPods) */}
      {[-0.13, -0.27, -0.41].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.028, 24]} />
          <meshStandardMaterial color="#15171b" roughness={0.6} />
        </mesh>
      ))}
      {/* Corpo branco */}
      <mesh position={[0, housingCenter, 0]} castShadow>
        <cylinderGeometry args={[0.088, 0.082, HOUSING_LENGTH, 32]} />
        <GlossyWhite />
      </mesh>
      <mesh position={[0, -SHAFT_LENGTH, 0]}>
        <cylinderGeometry args={[0.07, 0.088, 0.03, 32]} />
        <GlossyWhite />
      </mesh>
      {/* Alívio de tensão */}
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

    // plugging
    plug.position.set(JACK_POSITION[0], PLUG_START_Y, JACK_POSITION[2]);
    const tl = gsap.timeline({
      delay: ZOOM_OUT_DELAY,
      onComplete: () => onPluggedRef.current(),
    });
    // Sobe de baixo da tela até alinhar com a entrada…
    tl.to(plug.position, { y: PLUG_ALIGNED_Y, duration: 0.65, ease: 'power3.out' })
      // …e encaixa
      .to(plug.position, {
        y: PLUG_INSERTED_Y + 0.03,
        duration: 0.25,
        ease: 'power2.in',
        delay: 0.12,
      })
      // "clique" do encaixe + pausa curta antes do zoom in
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

  // Recalcula o cabo (plugue → abaixo da tela) enquanto o plugue se move.
  const lastPlugY = useRef<number | null>(null);
  useFrame(() => {
    const root = rootRef.current;
    const plug = plugRef.current;
    const cable = cableRef.current;
    if (!root || !plug || !cable || !root.visible) return;
    if (lastPlugY.current === plug.position.y) return;
    lastPlugY.current = plug.position.y;

    plug.updateMatrix();
    const a = new Vector3(0, -PLUG_CABLE_EXIT + 0.02, 0).applyMatrix4(plug.matrix);
    const b = new Vector3(0, -PLUG_CABLE_EXIT - 0.6, 0).applyMatrix4(plug.matrix);
    const mid = new Vector3(
      (b.x + CABLE_END.x) / 2,
      (b.y + CABLE_END.y) / 2,
      0.06
    );

    const old = cable.geometry;
    cable.geometry = new TubeGeometry(
      new CatmullRomCurve3([a, b, mid, CABLE_END]),
      120,
      CABLE_RADIUS,
      10
    );
    old.dispose();
  });

  return (
    <group ref={rootRef} visible={false}>
      <group ref={plugRef}>
        <P2Plug />
      </group>

      <mesh ref={cableRef}>
        <bufferGeometry />
        <meshStandardMaterial color={WHITE} roughness={0.4} />
      </mesh>
    </group>
  );
}

/** Entrada P2 (furo + anel cromado) no fundo do iPPod. */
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
