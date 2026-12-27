import styled from 'styled-components';

export const CanvasStage = styled.div<{
  $isInteractive: boolean;
  $isReady: boolean;
}>`
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  opacity: ${({ $isReady }) => ($isReady ? 1 : 0)};
  transition: opacity 0.5s ease 0.1s;
  cursor: ${({ $isInteractive }) => ($isInteractive ? 'grab' : 'default')};

  &:active {
    cursor: ${({ $isInteractive }) =>
    $isInteractive ? 'grabbing' : 'default'};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;