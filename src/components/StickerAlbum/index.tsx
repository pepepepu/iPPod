import gsap from 'gsap';
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  homeContent,
  type PendingStickerDrop,
  type PlacedSticker,
} from '../../content/homeContent';
import { getStickerDataUrl } from '../../utils/stickerArtwork';
import { PeelSticker } from './PeelSticker';
import * as S from './styles';

export interface StickerAlbumProps {
  placedStickers: PlacedSticker[];
  onDropSticker: (drop: PendingStickerDrop) => void;
}

interface GhostState {
  id: string;
  startX: number;
  startY: number;
  pointerX: number;
  pointerY: number;
}

interface PeelPhysics {
  x: number;
  y: number;
  rotX: number;
  rotY: number;
  skew: number;
  peel: number;
  angle: number;
  sheen: number;
  lift: number;
  opacity: number;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function StickerAlbum({
  placedStickers,
  onDropSticker,
}: StickerAlbumProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [ghost, setGhost] = useState<GhostState | null>(null);
  const ghostRootRef = useRef<HTMLDivElement>(null);
  const ghostTiltRef = useRef<HTMLDivElement>(null);
  const ghostShadowRef = useRef<HTMLImageElement>(null);
  const slotRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const placedRef = useRef(placedStickers);
  const dropRef = useRef(onDropSticker);

  useEffect(() => {
    placedRef.current = placedStickers;
    dropRef.current = onDropSticker;
  }, [placedStickers, onDropSticker]);

  useLayoutEffect(() => {
    if (!ghost) return;
    const root = ghostRootRef.current;
    const tilt = ghostTiltRef.current;
    const shadow = ghostShadowRef.current;
    if (!root || !tilt || !shadow) return;

    const physics: PeelPhysics = {
      x: ghost.startX,
      y: ghost.startY,
      rotX: 0,
      rotY: 0,
      skew: 0,
      peel: 0.5,
      angle: 132,
      sheen: 50,
      lift: 0,
      opacity: 1,
    };
    const pointer = { x: ghost.pointerX, y: ghost.pointerY };
    const lastSample = { x: ghost.pointerX, y: ghost.pointerY };
    const velocity = { x: 0, y: 0 };
    let isDragging = true;
    let settleTimeline: gsap.core.Timeline | null = null;

    const render = () => {
      const lift = physics.lift;
      const liftClamped = Math.max(0, lift);
      root.style.opacity = String(physics.opacity);
      root.style.transform = `translate3d(${physics.x}px, ${physics.y}px, 0)`;
      tilt.style.transform = `perspective(520px) rotateX(${physics.rotX}deg) rotateY(${physics.rotY}deg) skewX(${physics.skew}deg) scale(${1 + 0.12 * lift})`;
      tilt.style.setProperty('--peel', physics.peel.toFixed(3));
      tilt.style.setProperty('--peel-angle', `${physics.angle.toFixed(2)}deg`);
      tilt.style.setProperty('--sheen', `${physics.sheen.toFixed(2)}%`);
      const shadowX = 3 + 7 * liftClamped + physics.rotY * 0.3;
      const shadowY = 2 + 18 * liftClamped - physics.rotX * 0.3;
      shadow.style.transform = `translate3d(${shadowX}px, ${shadowY}px, 0) scale(${0.97 + 0.08 * liftClamped})`;
      shadow.style.filter = `brightness(0) blur(${(1 + 7 * liftClamped).toFixed(2)}px)`;
      shadow.style.opacity = String(
        (0.42 - 0.12 * liftClamped) * physics.opacity,
      );
    };

    const step = (_time: number, deltaMs: number) => {
      if (!isDragging) return;
      const dt = clamp(deltaMs / 1000, 1 / 240, 1 / 20);
      const rawVx = (pointer.x - lastSample.x) / dt;
      const rawVy = (pointer.y - lastSample.y) / dt;
      lastSample.x = pointer.x;
      lastSample.y = pointer.y;
      const velocityBlend = 1 - Math.exp(-dt * 10);
      velocity.x += (rawVx - velocity.x) * velocityBlend;
      velocity.y += (rawVy - velocity.y) * velocityBlend;

      const speed = Math.hypot(velocity.x, velocity.y);
      const target = {
        rotX: clamp(-velocity.y * 0.024, -30, 30),
        rotY: clamp(velocity.x * 0.024, -30, 30),
        skew: clamp(-velocity.x * 0.0035, -6, 6),
        peel: 0.42 + clamp(speed / 2600, 0, 0.38),
        angle: 120 + clamp(speed / 45, 0, 42),
        lift: 1,
      };
      const follow = 1 - Math.exp(-dt * 16);
      const ease = 1 - Math.exp(-dt * 9);
      physics.x += (pointer.x - physics.x) * follow;
      physics.y += (pointer.y - physics.y) * follow;
      physics.rotX += (target.rotX - physics.rotX) * ease;
      physics.rotY += (target.rotY - physics.rotY) * ease;
      physics.skew += (target.skew - physics.skew) * ease;
      physics.peel += (target.peel - physics.peel) * ease;
      physics.angle += (target.angle - physics.angle) * ease;
      physics.lift += (target.lift - physics.lift) * (1 - Math.exp(-dt * 12));
      physics.sheen = 50 + physics.rotY * 1.7 - physics.rotX * 0.9;
      render();
    };

    const finish = () => {
      setGhost(null);
    };

    const flyBackToSlot = () => {
      const slot = slotRefs.current[ghost.id];
      const rect = slot?.getBoundingClientRect();
      const timeline = gsap.timeline({ onUpdate: render, onComplete: finish });
      if (!rect) {
        timeline.to(physics, { opacity: 0, duration: 0.18 });
        return timeline;
      }
      timeline
        .to(physics, {
          lift: 0.7,
          peel: 0.3,
          angle: 110,
          duration: 0.14,
          ease: 'power2.out',
        })
        .to(
          physics,
          {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
            duration: 0.42,
            ease: 'power3.inOut',
          },
          0,
        )
        .to(
          physics,
          {
            lift: 0,
            peel: 0,
            angle: 0,
            rotX: 0,
            rotY: 0,
            skew: 0,
            duration: 0.24,
            ease: 'back.out(2.2)',
          },
          0.3,
        )
        .to(physics, { opacity: 0, duration: 0.08 }, '>-0.02');
      return timeline;
    };

    const settle = () => {
      settleTimeline = gsap
        .timeline({ onUpdate: render })
        .to(
          physics,
          {
            rotX: 0,
            rotY: 0,
            skew: 0,
            sheen: 50,
            duration: 0.34,
            ease: 'back.out(2.6)',
          },
          0,
        )
        .to(
          physics,
          { peel: 0, angle: 0, duration: 0.24, ease: 'power3.out' },
          0,
        )
        .to(physics, { lift: -0.06, duration: 0.14, ease: 'power2.in' }, 0)
        .to(physics, { lift: 0, duration: 0.2, ease: 'back.out(3)' })
        .add(() => {
          const wasPlaced = placedRef.current.some(
            (item) => item.stickerId === ghost.id && !item.autoGenerated,
          );
          if (wasPlaced) {
            settleTimeline = gsap.timeline({
              onUpdate: render,
              onComplete: finish,
            });
            settleTimeline.to(physics, {
              opacity: 0,
              duration: 0.18,
              ease: 'power1.out',
            });
          } else {
            settleTimeline = flyBackToSlot();
          }
        });
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      gsap.ticker.remove(step);
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      physics.x = event.clientX;
      physics.y = event.clientY;
      render();
      dropRef.current({
        stickerId: ghost.id,
        clientX: event.clientX,
        clientY: event.clientY,
      });
      settle();
    };

    render();
    gsap.ticker.add(step);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      isDragging = false;
      gsap.ticker.remove(step);
      settleTimeline?.kill();
      gsap.killTweensOf(physics);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [ghost]);

  const handleStartPeel = (
    stickerId: string,
    isUsed: boolean,
    event: ReactPointerEvent<HTMLButtonElement>,
  ) => {
    if (isUsed || ghost) return;
    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    setGhost({
      id: stickerId,
      startX: rect.left + rect.width / 2,
      startY: rect.top + rect.height / 2,
      pointerX: event.clientX,
      pointerY: event.clientY,
    });
  };

  return (
    <>
      <S.StickerPackDock $isOpen={isOpen}>
        <S.PackHeaderTopper
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <S.HeaderMainArea>
            <S.OutlinedWatermark>STICKERS</S.OutlinedWatermark>
            <S.HangerPunchHole />
            <S.BarcodeColumn>
              <S.BarcodeWhiteBox>
                <svg viewBox="0 0 60 22" fill="none">
                  <rect x="2" y="1" width="1.5" height="20" fill="#000" />
                  <rect x="5" y="1" width="1" height="20" fill="#000" />
                  <rect x="8" y="1" width="2.5" height="18" fill="#000" />
                  <rect x="12" y="1" width="1" height="18" fill="#000" />
                  <rect x="15" y="1" width="2" height="18" fill="#000" />
                  <rect x="19" y="1" width="1" height="18" fill="#000" />
                  <rect x="22" y="1" width="3" height="18" fill="#000" />
                  <rect x="27" y="1" width="1" height="20" fill="#000" />
                  <rect x="30" y="1" width="1" height="20" fill="#000" />
                  <rect x="33" y="1" width="2.5" height="18" fill="#000" />
                  <rect x="37" y="1" width="1" height="18" fill="#000" />
                  <rect x="40" y="1" width="2" height="18" fill="#000" />
                  <rect x="44" y="1" width="3" height="18" fill="#000" />
                  <rect x="49" y="1" width="1" height="18" fill="#000" />
                  <rect x="52" y="1" width="2" height="18" fill="#000" />
                  <rect x="55" y="1" width="1" height="20" fill="#000" />
                  <rect x="57.5" y="1" width="1.5" height="20" fill="#000" />
                </svg>
                <span>0 51000 01251 7</span>
              </S.BarcodeWhiteBox>
              <S.CartelaRedText>CARTELA 23X28CM</S.CartelaRedText>
            </S.BarcodeColumn>
          </S.HeaderMainArea>

          <S.RainbowColorStrip>
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </S.RainbowColorStrip>
        </S.PackHeaderTopper>

        <S.StickerSheetBody>
          {homeContent.stickers.map((sticker) => {
            const manuallyPlaced = placedStickers.some(
              (item) => item.stickerId === sticker.id && !item.autoGenerated,
            );
            const isBeingDragged = ghost?.id === sticker.id;
            const isUsed = manuallyPlaced || isBeingDragged;

            return (
              <S.StickerSlot
                key={sticker.id}
                ref={(node) => {
                  slotRefs.current[sticker.id] = node;
                }}
                type="button"
                aria-label={`Descolar ${sticker.name}`}
                $isUsed={isUsed}
                onPointerDown={(event) =>
                  handleStartPeel(sticker.id, isUsed, event)
                }
              >
                <PeelSticker
                  src={getStickerDataUrl(sticker.id)}
                  alt={sticker.name}
                  size={68}
                  hidden={isUsed}
                  animated
                />
              </S.StickerSlot>
            );
          })}
        </S.StickerSheetBody>
      </S.StickerPackDock>

      {ghost && (
        <S.DraggingStickerGhost ref={ghostRootRef} aria-hidden="true">
          <S.GhostShadow
            ref={ghostShadowRef}
            src={getStickerDataUrl(ghost.id)}
            alt=""
            draggable={false}
          />
          <S.GhostTilt ref={ghostTiltRef}>
            <PeelSticker
              src={getStickerDataUrl(ghost.id)}
              alt=""
              size={84}
              withSheen
            />
          </S.GhostTilt>
        </S.DraggingStickerGhost>
      )}
    </>
  );
}
