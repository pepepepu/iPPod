import styled, { keyframes } from 'styled-components';
import { theme } from '../../styles/theme';

const backlightOn = keyframes`
  0% {
    opacity: 0;
    filter: brightness(0.4) saturate(0.6);
  }
  30% {
    opacity: 0.85;
    filter: brightness(1.18) saturate(0.8);
  }
  55% {
    opacity: 1;
    filter: brightness(0.96) saturate(1);
  }
  100% {
    opacity: 1;
    filter: brightness(1) saturate(1);
  }
`;

const backlightBloom = keyframes`
  0% {
    opacity: 0;
  }
  25% {
    opacity: 0.75;
  }
  100% {
    opacity: 0;
  }
`;

const logoReveal = keyframes`
  0% {
    opacity: 0;
    transform: rotate(90deg) scale(0.96);
  }
  100% {
    opacity: 1;
    transform: rotate(90deg) scale(1);
  }
`;

const progressFill = keyframes`
  0% {
    width: 0%;
  }
  18% {
    width: 14%;
  }
  42% {
    width: 38%;
  }
  60% {
    width: 61%;
  }
  82% {
    width: 86%;
  }
  100% {
    width: 100%;
  }
`;

const progressStripes = keyframes`
  0% {
    background-position: 0 0, 0 0, 0 0;
  }
  100% {
    background-position: 0 0, 14.14px 0, 0 0;
  }
`;

const fadeIn = keyframes`
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
`;

const veilOut = keyframes`
  0% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    visibility: hidden;
  }
`;

const bootSilver = `radial-gradient(
    ellipse 85% 75% at 50% 44%,
    #fbfcfd 0%,
    #eef0f3 34%,
    #d9dde2 68%,
    #b9bec6 100%
  )`;

export const ScreenWrapper = styled.div<{ $isMobile?: boolean }>`
  width: ${({ $isMobile }) => ($isMobile ? '100%' : '556px')};
  height: ${({ $isMobile }) => ($isMobile ? '100%' : '421px')};
  padding: ${({ $isMobile }) => ($isMobile ? '4px' : '6px')};
  border-radius: ${({ $isMobile }) => ($isMobile ? '12px' : '11px')};
  zoom: ${({ $isMobile }) => ($isMobile ? 1 : 2)};
  background-color: #0a0a0a;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  box-sizing: border-box;
`;

export const ScreenSurface = styled.div<{ $isMobile?: boolean }>`
  width: 100%;
  height: 100%;
  background-color: ${theme.colors.lcdWhite};
  border-radius: ${({ $isMobile }) => ($isMobile ? '8px' : '5px')};
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  contain: paint;
  color: ${theme.colors.textDark};
  font-family: ${theme.fonts.os};
  font-size: 14px;
  font-weight: 400;
  font-style: normal;
  font-synthesis: none;
  font-kerning: normal;
  font-optical-sizing: auto;
  letter-spacing: 0;
  line-height: 1.25;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: geometricPrecision;
  -webkit-text-size-adjust: 100%;

  & :where(button, a, input, li, p, h1, h2, h3, h4, span, strong, small, dl, dt, dd, ol, ul) {
    font-family: inherit;
    font-synthesis: none;
  }
`;

export const GlassOverlay = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 20;
  border-radius: inherit;
  background: ${theme.gradients.glassGlare};
  box-shadow:
    inset 0 0 0 1px rgba(0, 0, 0, 0.55),
    inset 0 3px 6px rgba(0, 0, 0, 0.28),
    inset 0 -1px 3px rgba(0, 0, 0, 0.18),
    inset 3px 0 5px rgba(0, 0, 0, 0.12),
    inset -3px 0 5px rgba(0, 0, 0, 0.12);
`;

export const BlankOffScreen = styled.div`
  width: 100%;
  height: 100%;
  background: radial-gradient(
    ellipse 120% 90% at 30% 20%,
    #1c1e22 0%,
    #0c0d0f 60%,
    #070809 100%
  );
  z-index: 2;
  cursor: pointer;
`;

export const BootScreen = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  background: #050506;
  overflow: hidden;
  z-index: 2;
`;

export const BootBacklight = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 34px;
  background:
    linear-gradient(180deg, rgba(220, 232, 246, 0.35) 0%, rgba(220, 232, 246, 0) 40%),
    ${bootSilver};
  box-shadow:
    inset 0 0 60px rgba(70, 82, 100, 0.28),
    inset 0 0 14px rgba(70, 82, 100, 0.22);
  opacity: 0;
  animation: ${backlightOn} 0.42s cubic-bezier(0.3, 0, 0.2, 1) forwards;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(
      ellipse 70% 60% at 50% 45%,
      rgba(196, 220, 255, 0.7) 0%,
      rgba(196, 220, 255, 0) 70%
    );
    mix-blend-mode: screen;
    opacity: 0;
    animation: ${backlightBloom} 0.6s ease-out 0.05s forwards;
  }

  @media (max-width: 768px) {
    gap: 24px;
  }
`;

export const BootLogo = styled.div`
  position: relative;
  font-family: ${theme.fonts.display};
  font-size: 96px;
  font-weight: 900;
  letter-spacing: 4px;
  line-height: 1;
  color: transparent;
  background:
    repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0) 0px,
      rgba(255, 255, 255, 0.14) 1px,
      rgba(0, 0, 0, 0.04) 2px,
      rgba(255, 255, 255, 0) 3px
    ),
    linear-gradient(
      90deg,
      #d9dce1 0%,
      #9ea3ab 26%,
      #6b7079 48%,
      #4e535b 52%,
      #868b93 74%,
      #c3c7cd 100%
    );
  -webkit-background-clip: text;
  background-clip: text;
  filter:
    drop-shadow(0 -1px 0 rgba(255, 255, 255, 0.95))
    drop-shadow(0 1px 0 rgba(40, 46, 56, 0.45))
    drop-shadow(0 2px 3px rgba(40, 46, 56, 0.18));
  transform: rotate(90deg);
  opacity: 0;
  animation: ${logoReveal} 0.45s ease-out 0.18s forwards;

  @media (max-width: 768px) {
    font-size: 64px;
  }
`;

export const BootProgressTrack = styled.div`
  position: relative;
  width: 168px;
  height: 12px;
  padding: 1px;
  border-radius: 7px;
  background: linear-gradient(180deg, #a9b0ba 0%, #d3d8de 40%, #f2f4f6 100%);
  border: 1px solid #7d8593;
  box-shadow:
    inset 0 1px 2px rgba(20, 28, 40, 0.35),
    0 1px 0 rgba(255, 255, 255, 0.85);
  overflow: hidden;
  opacity: 0;
  animation: ${fadeIn} 0.25s ease-out 0.28s forwards;

  @media (max-width: 768px) {
    width: 126px;
    height: 10px;
  }
`;

export const BootProgressFill = styled.div`
  position: relative;
  height: 100%;
  width: 0%;
  border-radius: 6px;
  background:
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.85) 0%,
      rgba(255, 255, 255, 0.35) 45%,
      rgba(255, 255, 255, 0) 50%,
      rgba(255, 255, 255, 0.18) 100%
    ),
    repeating-linear-gradient(
      -45deg,
      rgba(255, 255, 255, 0) 0px,
      rgba(255, 255, 255, 0) 5px,
      rgba(255, 255, 255, 0.22) 5px,
      rgba(255, 255, 255, 0.22) 10px
    ),
    linear-gradient(180deg, #8fc4ff 0%, #2f86f0 48%, #0f5ed8 52%, #4aa6ff 100%);
  box-shadow:
    inset 0 0 0 1px rgba(10, 60, 150, 0.45),
    0 0 4px rgba(60, 140, 255, 0.35);
  animation:
    ${progressFill} 0.86s cubic-bezier(0.45, 0, 0.3, 1) 0.36s forwards,
    ${progressStripes} 0.5s linear infinite;
`;

export const BootVeil = styled.div`
  position: absolute;
  inset: 0;
  z-index: 30;
  pointer-events: none;
  background: ${bootSilver};
  animation: ${veilOut} 0.32s ease-out forwards;
`;

export const StatusBar = styled.header`
  height: 30px;
  background: ${theme.gradients.lcdHeader};
  border-bottom: 1px solid #7c889b;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.6);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 0 12px;
  font-size: 14px;
  font-weight: 700;
  color: #1f2633;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.75);
  z-index: 2;
  flex-shrink: 0;

  @media (max-width: 768px) {
    height: 26px;
    padding: 0 9px;
    font-size: 12px;
  }
`;

export const StatusTitle = styled.span`
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const StatusRight = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  color: #2b3340;
`;

export const StatusGlyph = styled.svg`
  display: block;
  flex-shrink: 0;
  filter: drop-shadow(0 1px 0 rgba(255, 255, 255, 0.75));
`;

export const BatteryIcon = styled.div`
  width: 26px;
  height: 12px;
  border: 1.5px solid #2b3340;
  border-radius: 2.5px;
  padding: 1px;
  position: relative;
  flex-shrink: 0;
  margin-right: 3px;
  background: linear-gradient(180deg, #fbfcfd 0%, #dfe5ec 100%);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.75);

  &::after {
    content: '';
    position: absolute;
    right: -4.5px;
    top: 2.5px;
    width: 3px;
    height: 4px;
    background: #2b3340;
    border-radius: 0 1px 1px 0;
  }
`;

export const BatteryFill = styled.div`
  width: 86%;
  height: 100%;
  border-radius: 1px;
  background: linear-gradient(
    180deg,
    #a6f5a0 0%,
    #4fd04a 45%,
    #2aa82a 55%,
    #37c235 100%
  );
`;

export const VolumeHudOverlay = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 44px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #2b3340;
  background: linear-gradient(180deg, #f3f6fa 0%, #d6dde7 100%);
  border-top: 1px solid #8c98ac;
  box-shadow: 0 -1px 0 rgba(255, 255, 255, 0.7) inset;
  z-index: 7;
`;

export const VolumeTrack = styled.div`
  flex: 1;
  height: 10px;
  border-radius: 999px;
  background: linear-gradient(180deg, #b8c2d1 0%, #eef2f7 100%);
  border: 1px solid #7c889b;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.25);
  overflow: hidden;
`;

export const VolumeFill = styled.div<{ $level: number }>`
  width: ${({ $level }) => $level}%;
  height: 100%;
  background: ${theme.gradients.activeSelection};
  transition: width 0.18s ease;
`;
