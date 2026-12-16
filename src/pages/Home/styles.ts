import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const ViewportContainer = styled.main`
  width: 100vw;
  height: 100dvh;
  background: ${theme.gradients.studioBackdrop};
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  touch-action: none;
`;

const grainSvg = encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.16  0 0 0 0 0.14  0 0 0 0 0.11  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>"
);

export const StudioGrain = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(
      ellipse 46% 9% at 50% 86%,
      rgba(60, 54, 44, 0.14) 0%,
      rgba(60, 54, 44, 0) 100%
    ),
    radial-gradient(
      ellipse 120% 90% at 50% 40%,
      rgba(0, 0, 0, 0) 55%,
      rgba(40, 36, 28, 0.14) 100%
    );

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,${grainSvg}");
    background-size: 220px 220px;
    opacity: 0.05;
    mix-blend-mode: multiply;
  }
`;

export const MobileVirtualIPPod = styled.section<{
  $bodyColor: string;
  $backplateColor: string;
}>`
  width: 100vw;
  height: 100dvh;
  background: linear-gradient(
    160deg,
    ${({ $backplateColor }) => $backplateColor} 0%,
    ${({ $bodyColor }) => $bodyColor} 38%,
    #22262b 100%
  );
  box-shadow:
    inset 0 0 0 3px rgba(255, 255, 255, 0.35),
    inset 0 12px 28px rgba(255, 255, 255, 0.22),
    inset 0 -18px 32px rgba(0, 0, 0, 0.65);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 16px 14px 20px;
  overflow: hidden;
  position: relative;
`;

export const MobileScreenBezel = styled.div`
  width: 100%;
  height: 48dvh;
  min-height: 250px;
  max-height: 430px;
  background: #121417;
  border-radius: 16px;
  padding: 8px;
  box-shadow:
    inset 0 2px 6px rgba(0, 0, 0, 0.85),
    0 2px 0 rgba(255, 255, 255, 0.28);
  flex-shrink: 0;
  position: relative;
`;

export const MobileBezelStickerBadge = styled.img<{
  $leftPercent: number;
  $topPercent: number;
  $rotateDeg: number;
}>`
  position: absolute;
  left: ${({ $leftPercent }) => $leftPercent}%;
  top: ${({ $topPercent }) => $topPercent}%;
  width: 52px;
  height: 52px;
  object-fit: contain;
  transform: translate(-50%, -50%)
    rotate(${({ $rotateDeg }) => $rotateDeg}deg);
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.42));
  pointer-events: none;
  user-select: none;
  z-index: 1;
`;

export const MobileScreenInnerWrap = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 3;
`;
export const MobileQuickViewLink = styled.a`
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 6;
  height: 24px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border-radius: 4px;
  font-family: ${theme.fonts.hud};
  font-size: 0.68rem;
  font-weight: 600;
  color: #26272a;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85);
  background: ${theme.gradients.brushedAluminum};
  border: 1px solid #8f8e88;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    0 1px 2px rgba(0, 0, 0, 0.35);
  touch-action: manipulation;

  &:active {
    background: ${theme.gradients.brushedAluminumPressed};
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.3);
  }

  &:focus-visible {
    outline: 3px solid #5ca9ff;
    outline-offset: 2px;
  }
`;
