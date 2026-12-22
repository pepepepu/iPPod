import gsap from 'gsap';
import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { homeContent, getAlbumProjects } from '../../content/homeContent';
import { subscribeCoverFlowEdge } from '../../utils/coverFlowEdge';
import { JewelCase } from '../AlbumCover';
import * as S from './styles';

export interface ProjectsScreenProps {
  coverSize?: number;
  selectedIndex: number;
  onHoverIndex: (index: number) => void;
  onSelect: () => void;
}

const DEFAULT_COVER_SIZE = 156;
const SPREAD_RATIO = 132 / DEFAULT_COVER_SIZE;
const STACK_GAP_RATIO = 42 / DEFAULT_COVER_SIZE;
const SIDE_ANGLE = 62;
const SIDE_DEPTH = 90;
const STACK_DEPTH = 60;
const EDGE_NUDGE = 0.14;

interface CoverFlowMetrics {
  spread: number;
  stackGap: number;
}

function easeOutSine(value: number) {
  return Math.sin((value * Math.PI) / 2);
}

function getCoverPose(offset: number, { spread, stackGap }: CoverFlowMetrics) {
  const direction = Math.sign(offset);
  const distance = Math.abs(offset);
  const near = Math.min(distance, 1);
  const far = Math.max(distance - 1, 0);

  const x = direction * (easeOutSine(near) * spread + far * stackGap);
  const z = -(near * SIDE_DEPTH + far * STACK_DEPTH);
  const rotate = -direction * near * SIDE_ANGLE;

  return {
    transform: `translateX(calc(-50% + ${x.toFixed(2)}px)) translateZ(${z.toFixed(
      2
    )}px) rotateY(${rotate.toFixed(2)}deg)`,
    zIndex: String(1000 - Math.round(distance * 100)),
    opacity: String(Math.max(0, Math.min(1, 3 - distance))),
    filter: `brightness(${(1 - 0.14 * near).toFixed(3)})`,
  };
}

export function ProjectsScreen({
  coverSize = DEFAULT_COVER_SIZE,
  selectedIndex,
  onHoverIndex,
  onSelect,
}: ProjectsScreenProps) {
  const { albums } = homeContent;
  const activeAlbum = albums[selectedIndex] || albums[0];
  const trackCount = getAlbumProjects(activeAlbum).length;
  const spread = coverSize * SPREAD_RATIO;
  const stackGap = coverSize * STACK_GAP_RATIO;

  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const motion = useRef({ position: selectedIndex, nudge: 0 });

  const applyPoses = useCallback(() => {
    const current = motion.current.position + motion.current.nudge;
    itemRefs.current.forEach((item, idx) => {
      if (!item) return;
      const pose = getCoverPose(idx - current, { spread, stackGap });
      item.style.transform = pose.transform;
      item.style.zIndex = pose.zIndex;
      item.style.opacity = pose.opacity;
      item.style.filter = pose.filter;
    });
  }, [spread, stackGap]);

  useLayoutEffect(() => {
    applyPoses();
  }, [applyPoses]);

  useEffect(() => {
    const state = motion.current;
    const tween = gsap.to(state, {
      position: selectedIndex,
      duration: 0.62,
      ease: 'power3.out',
      overwrite: 'auto',
      onUpdate: applyPoses,
    });
    return () => {
      tween.kill();
    };
  }, [selectedIndex, applyPoses]);

  useEffect(() => {
    const state = motion.current;
    const unsubscribe = subscribeCoverFlowEdge((direction) => {
      gsap.killTweensOf(state, 'nudge');
      gsap
        .timeline()
        .to(state, {
          nudge: direction * EDGE_NUDGE,
          duration: 0.12,
          ease: 'power2.out',
          onUpdate: applyPoses,
        })
        .to(state, {
          nudge: 0,
          duration: 0.5,
          ease: 'back.out(2.2)',
          onUpdate: applyPoses,
        });
    });
    return () => {
      unsubscribe();
      gsap.killTweensOf(state);
    };
  }, [applyPoses]);

  return (
    <S.CoverFlowBody>
      <S.CoverFlowStage $size={coverSize}>
        {albums.map((album, idx) => {
          const isActive = idx === selectedIndex;

          return (
            <S.CoverFlowItem
              key={album.id}
              ref={(node) => {
                itemRefs.current[idx] = node;
              }}
              type="button"
              $size={coverSize}
              title={album.title}
              aria-current={isActive ? 'true' : undefined}
              onClick={() => (isActive ? onSelect() : onHoverIndex(idx))}
            >
              <JewelCase
                coverId={album.id}
                imageUrl={album.imageSrc}
                title={album.title}
                size={coverSize}
              />
            </S.CoverFlowItem>
          );
        })}
      </S.CoverFlowStage>

      <S.CoverFlowCaption>
        <h2>{activeAlbum.title}</h2>
        <p>{activeAlbum.artist}</p>
        <span>
          {trackCount} {trackCount === 1 ? 'faixa' : 'faixas'} ·{' '}
          {activeAlbum.year}
        </span>
      </S.CoverFlowCaption>
    </S.CoverFlowBody>
  );
}
