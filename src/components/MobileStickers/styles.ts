import styled, { css } from 'styled-components';
import type { MobileSticker } from '../../content/sections/mobileStickersContent';

const SCALE_REFERENCE_HEIGHT = 700;

const placementStyles = ({ $placement }: { $placement: MobileSticker }) => {
  const {
    zone,
    width,
    maxWidth,
    side,
    centerX,
    edge,
    centerY,
    drift,
    tilt,
    layer,
  } = $placement;
  const fluidWidth = ((width / SCALE_REFERENCE_HEIGHT) * 100).toFixed(2);
  const isOnVisor = zone === 'visor';
  const driftOffset = isOnVisor
    ? `${drift * 100}%`
    : `max(0px, (100cqh - 270px) * ${drift})`;
  const sideOffset = isOnVisor
    ? `${centerX}px - var(--size) / 2`
    : `${centerX - width / 2}px`;

  return css`
    --size: clamp(${width}px, ${fluidWidth}dvh, ${maxWidth}px);
    z-index: ${layer};
    ${side}: calc(${sideOffset} - var(--frame-side));
    ${edge}: calc(${centerY}px + ${driftOffset} - var(--size) / 2);
    transform: rotate(${tilt}deg);
  `;
};

export const VinylSticker = styled.img<{ $placement: MobileSticker }>`
  ${placementStyles}
  position: absolute;
  width: var(--size);
  max-width: none;
  height: auto;
  aspect-ratio: 1;
  object-fit: contain;
  filter: drop-shadow(0 1.5px 2px rgba(0, 0, 0, 0.28));
  pointer-events: none;
`;
