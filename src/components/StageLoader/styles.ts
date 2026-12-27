import styled, { keyframes } from 'styled-components';
import { theme } from '../../styles/theme';

const appear = keyframes`
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
`;

const glide = keyframes`
  from {
    transform: translateX(-100%);
  }

  to {
    transform: translateX(300%);
  }
`;

export const Overlay = styled.div<{ $isReady: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 2;
  display: grid;
  place-items: center;
  pointer-events: none;
  opacity: ${({ $isReady }) => ($isReady ? 0 : 1)};
  visibility: ${({ $isReady }) => ($isReady ? 'hidden' : 'visible')};
  transition:
    opacity 0.25s ease,
    visibility 0s linear ${({ $isReady }) => ($isReady ? '0.25s' : '0s')};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const Signal = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  animation: ${appear} 0.3s ease 0.25s both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Track = styled.span`
  position: relative;
  width: 112px;
  height: 4px;
  overflow: hidden;
  border-radius: 2px;
  background: linear-gradient(180deg, #c3c3be 0%, #dcdcd7 100%);
  box-shadow:
    inset 0 1px 1px rgba(20, 24, 31, 0.2),
    0 1px 0 rgba(255, 255, 255, 0.85);

  &::after {
    content: '';
    position: absolute;
    inset: 0 auto 0 0;
    width: 34%;
    border-radius: 2px;
    background: linear-gradient(180deg, #6e737b 0%, #4a4e54 100%);
    animation: ${glide} 1.4s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      left: 33%;
      animation: none;
    }
  }
`;

export const Caption = styled.span`
  font-family: ${theme.fonts.hud};
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  color: #6a6d72;
`;
