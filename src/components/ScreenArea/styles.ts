import styled, { keyframes } from 'styled-components';
import { theme } from '../../styles/theme';

const bootPopIn = keyframes`
  0% {
    opacity: 0;
    transform: rotate(90deg) scale(0.85);
  }
  100% {
    opacity: 1;
    transform: rotate(90deg) scale(1);
  }
`;

const bootProgressAnim = keyframes`
  0% {
    width: 0%;
  }
  100% {
    width: 100%;
  }
`;

export const ScreenWrapper = styled.div<{ $isMobile?: boolean }>`
  width: ${({ $isMobile }) => ($isMobile ? '100%' : '540px')};
  height: ${({ $isMobile }) => ($isMobile ? '100%' : '405px')};
  background-color: ${theme.colors.lcdWhite};
  border-radius: ${({ $isMobile }) => ($isMobile ? '12px' : '10px')};
  border: 4px solid ${theme.colors.lcdBorder};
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
  width: 100%;
  height: 100%;
  background: #050506;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 28px;
  z-index: 2;
`;

export const BootTagEmoticon = styled.div`
  font-family: ${theme.fonts.display};
  font-size: 62px;
  font-weight: 900;
  letter-spacing: 2px;
  color: #f4f4f2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  transform: rotate(90deg);
  animation: ${bootPopIn} 0.35s ease-out forwards;

  @media (max-width: 768px) {
    font-size: 48px;
  }
`;

export const BootLoadingTrack = styled.div`
  width: 150px;
  height: 5px;
  background: rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  overflow: hidden;
`;

export const BootLoadingFill = styled.div`
  height: 100%;
  background: #f4f4f2;
  border-radius: 999px;
  animation: ${bootProgressAnim} 1.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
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
