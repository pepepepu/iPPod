import styled, { createGlobalStyle } from 'styled-components';
import { metalGrain } from '../../utils/metalFinish';

export const MobileGlobalStyle = createGlobalStyle<{ $chassisColor: string }>`
  html,
  body,
  #root {
    overscroll-behavior: none;
    background-color: ${({ $chassisColor }) => $chassisColor};
  }
`;

export const Chassis = styled.main`
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100dvh;
  --frame-side: clamp(18px, 5vw, 22px);
  padding-top: max(18px, calc(env(safe-area-inset-top) + 12px));
  padding-right: max(var(--frame-side), env(safe-area-inset-right));
  padding-bottom: max(16px, env(safe-area-inset-bottom));
  padding-left: max(var(--frame-side), env(safe-area-inset-left));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  overscroll-behavior: none;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  background:
    radial-gradient(
      ellipse 130% 62% at 26% 8%,
      var(--metal-glow) 0%,
      rgba(255, 255, 255, 0) 100%
    ),
    linear-gradient(
      158deg,
      var(--metal-high) 0%,
      var(--metal-base) 46%,
      var(--metal-low) 100%
    );

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${metalGrain};
    background-size: 180px 180px;
    opacity: 0.05;
    mix-blend-mode: overlay;
    pointer-events: none;
  }
`;

export const Body = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;

  @media (orientation: landscape) and (max-height: 500px) {
    flex-direction: row;
    gap: 16px;
  }
`;

export const VisorSlot = styled.div`
  position: relative;
  flex-shrink: 0;
  display: flex;

  @media (orientation: landscape) and (max-height: 500px) {
    flex: 1;
    min-width: 0;
  }
`;
