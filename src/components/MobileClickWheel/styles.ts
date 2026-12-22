import styled, { css } from 'styled-components';
import { theme } from '../../styles/theme';
import { metalGrain } from '../../utils/metalFinish';

export type WheelPosition = 'top' | 'bottom' | 'left' | 'right';

const rubberNoise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0.08 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const matteSurface = css`
  border: 1px solid transparent;
  background:
    ${rubberNoise} padding-box,
    linear-gradient(
        180deg,
        var(--wheel-sheen) 0%,
        rgba(255, 255, 255, 0) 60%
      )
      padding-box,
    linear-gradient(var(--wheel), var(--wheel)) padding-box,
    linear-gradient(180deg, var(--cut-shade) 0%, var(--cut-light) 100%)
      border-box;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.07);
`;

export const Dock = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  container-type: size;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;

  @media (orientation: landscape) and (max-height: 500px) {
    flex: 0 0 min(42vw, 280px);
  }
`;

const pressTilt: Record<WheelPosition, string> = {
  top: 'rotateX(3.5deg)',
  bottom: 'rotateX(-3.5deg)',
  left: 'rotateY(-3.5deg)',
  right: 'rotateY(3.5deg)',
};

export const Disk = styled.div<{ $pressed: WheelPosition | null }>`
  ${matteSurface}
  --disk: min(62vw, 32dvh);
  width: var(--disk);
  height: var(--disk);
  border-radius: 50%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;
  transform: perspective(600px)
    ${({ $pressed }) => ($pressed ? pressTilt[$pressed] : 'rotateX(0deg)')};
  transition: transform 0.12s ease-out;

  @supports (width: 1cqh) {
    --disk: min((100cqh - 32px) * 0.945, 70cqw, 274px);
  }

  @media (prefers-reduced-motion: reduce) {
    transform: none;
  }
`;

const positionStyles: Record<WheelPosition, string> = {
  top: 'top: 2%; left: 50%; transform: translateX(-50%);',
  bottom: 'bottom: 2%; left: 50%; transform: translateX(-50%);',
  left: 'left: 2%; top: 50%; transform: translateY(-50%);',
  right: 'right: 2%; top: 50%; transform: translateY(-50%);',
};

const wheelLabel = css`
  color: var(--wheel-label);
  font-family: ${theme.fonts.ui};
  font-weight: 700;
  letter-spacing: 1.2px;
`;

export const WheelButton = styled.button<{ $position: WheelPosition }>`
  ${wheelLabel}
  ${({ $position }) => positionStyles[$position]}
  position: absolute;
  width: 30%;
  height: 30%;
  font-size: clamp(14px, calc(var(--disk) * 0.062), 17px);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  touch-action: none;

  svg {
    width: 1.55em;
    height: 1.55em;
  }

  svg + svg {
    margin-left: -0.2em;
  }

  &:active {
    background: radial-gradient(
      circle,
      var(--wheel-press) 0%,
      var(--wheel-press) 45%,
      transparent 72%
    );
  }

  &:focus-visible {
    outline: 2px solid #5ca9ff;
    outline-offset: -4px;
  }
`;

export const CenterButton = styled.button`
  width: 35.5%;
  height: 35.5%;
  border-radius: 50%;
  touch-action: none;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border: 1px solid transparent;
  background:
    linear-gradient(
        158deg,
        var(--metal-base) 0%,
        var(--metal-base) 40%,
        var(--metal-high) 100%
      )
      padding-box,
    linear-gradient(180deg, rgba(0, 0, 0, 0.42) 0%, rgba(0, 0, 0, 0.16) 100%)
      border-box;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.16);
  transition: transform 0.1s ease-out;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: ${metalGrain};
    background-size: 180px 180px;
    opacity: 0.05;
    mix-blend-mode: overlay;
    pointer-events: none;
  }

  &:active {
    transform: scale(0.975);
    box-shadow: inset 0 1px 4px rgba(0, 0, 0, 0.32);
  }

  &:focus-visible {
    outline: 2px solid #5ca9ff;
    outline-offset: 3px;
  }
`;
