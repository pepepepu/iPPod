import styled from 'styled-components';

export const CanvasStage = styled.div<{ $isInteractive: boolean }>`
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  cursor: ${({ $isInteractive }) => ($isInteractive ? 'grab' : 'default')};

  &:active {
    cursor: ${({ $isInteractive }) =>
    $isInteractive ? 'grabbing' : 'default'};
  }
`;