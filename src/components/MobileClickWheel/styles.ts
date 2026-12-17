import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const MobileWheelSection = styled.div`
  --wheel-radius: clamp(107.5px, min(38vw, 20dvh), 150px);
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 0;
  padding: 8px 0;
  position: relative;
`;

const rubberNoise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0.14 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export const MobileClickWheel = styled.div<{
  $wheelColor: string;
  $labelColor: string;
  $hoverColor: string;
  $isDark: boolean;
}>`
  --wheel-label: ${({ $labelColor }) => $labelColor};
  --wheel-hover: ${({ $hoverColor }) => $hoverColor};
  --wheel-label-shadow: ${({ $isDark }) =>
    $isDark ? 'rgba(0, 0, 0, 0.45)' : 'rgba(255, 255, 255, 0.85)'};
  width: min(76vw, 40dvh);
  height: min(76vw, 40dvh);
  max-width: 300px;
  max-height: 300px;
  min-width: 215px;
  min-height: 215px;
  border-radius: 50%;
  background:
    ${rubberNoise},
    radial-gradient(
      circle at 50% 32%,
      rgba(255, 255, 255, ${({ $isDark }) => ($isDark ? 0.08 : 0.45)}) 0%,
      rgba(255, 255, 255, 0) 55%
    ),
    radial-gradient(
      circle at 50% 50%,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0) 62%,
      rgba(20, 22, 26, ${({ $isDark }) => ($isDark ? 0.28 : 0.09)}) 100%
    ),
    ${({ $wheelColor }) => $wheelColor};
  background-size: 140px 140px, auto, auto, auto;
  border: 1px solid rgba(40, 42, 48, 0.12);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.55),
    0 8px 18px rgba(40, 36, 44, 0.18),
    inset 0 2px 2px rgba(255, 255, 255, ${({ $isDark }) => ($isDark ? 0.14 : 0.9)}),
    inset 0 -3px 6px rgba(40, 42, 48, 0.1);
  position: relative;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
`;

export const MobileStickerBadge = styled.img<{
  $cos: number;
  $sin: number;
  $offsetPx: number;
  $rotateDeg: number;
}>`
  --badge-radius: calc(var(--wheel-radius) + ${({ $offsetPx }) => $offsetPx}px);
  position: absolute;
  left: calc(50% + var(--badge-radius) * ${({ $cos }) => $cos});
  top: calc(50% + var(--badge-radius) * ${({ $sin }) => $sin});
  width: 54px;
  height: 54px;
  object-fit: contain;
  transform: translate(-50%, -50%)
    rotate(${({ $rotateDeg }) => $rotateDeg}deg);
  filter: drop-shadow(0 3px 6px rgba(30, 32, 36, 0.3));
  pointer-events: none;
  user-select: none;
  z-index: 2;
`;

export const MobileWheelBtn = styled.button<{
  $position: 'top' | 'bottom' | 'left' | 'right';
}>`
  position: absolute;
  color: var(--wheel-label);
  text-shadow: 0 1px 0 var(--wheel-label-shadow);
  border-radius: 50%;
  transition: background-color 0.12s ease, box-shadow 0.12s ease;
  font-family: ${theme.fonts.display};
  font-weight: 700;
  font-size: clamp(14px, calc(var(--wheel-radius) * 0.105), 16px);
  letter-spacing: 1.5px;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: manipulation;

  ${({ $position }) =>
    $position === 'top' &&
    `
    top: 8px;
    left: 50%;
    transform: translateX(-50%);
  `}

  ${({ $position }) =>
    $position === 'bottom' &&
    `
    bottom: 8px;
    left: 50%;
    transform: translateX(-50%);
  `}

  ${({ $position }) =>
    $position === 'left' &&
    `
    left: 8px;
    top: 50%;
    transform: translateY(-50%);
  `}

  ${({ $position }) =>
    $position === 'right' &&
    `
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
  `}

  svg {
    width: 1.8em;
    height: 1.8em;
    filter: drop-shadow(0 1px 0 var(--wheel-label-shadow));
  }

  svg + svg {
    margin-left: -0.15em;
  }

  &:active {
    background-color: var(--wheel-hover);
    box-shadow: 0 0 8px 5px var(--wheel-hover);
  }
`;

export const MobileCenterSelectBtn = styled.button<{
  $light: string;
  $mid: string;
  $shade: string;
}>`
  width: 36%;
  height: 36%;
  border-radius: 50%;
  background:
    radial-gradient(
      circle at 50% 22%,
      rgba(255, 255, 255, 0.55) 0%,
      rgba(255, 255, 255, 0) 60%
    ),
    linear-gradient(
      180deg,
      ${({ $light }) => $light} 0%,
      ${({ $mid }) => $mid} 58%,
      ${({ $shade }) => $shade} 100%
    );
  border: none;
  box-shadow:
    0 0 0 1px rgba(40, 42, 48, 0.1),
    0 1px 0 1px rgba(255, 255, 255, 0.6),
    inset 0 1px 1px rgba(255, 255, 255, 0.75),
    inset 0 -2px 4px rgba(40, 36, 44, 0.16),
    0 2px 4px rgba(40, 36, 44, 0.16);
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(40, 42, 48, 0.55);
  touch-action: manipulation;
  transition: transform 0.12s ease, box-shadow 0.12s ease;

  &:active {
    transform: scale(0.97);
    box-shadow:
      0 0 0 1px rgba(40, 42, 48, 0.12),
      inset 0 2px 4px rgba(40, 36, 44, 0.22);
  }
`;
