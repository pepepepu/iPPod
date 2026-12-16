import styled, { css } from 'styled-components';
import { theme } from '../../styles/theme';

export const paperLabel = css`
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0) 38%),
    ${theme.colors.paperStock};
  border: 1px solid #cdc7b6;
  border-radius: 3px;
  box-shadow: ${theme.shadows.hudLabel};
  color: ${theme.colors.inkBlack};
`;

export const PrintRed = styled.span`
  font-family: ${theme.fonts.hudCondensed};
  font-stretch: condensed;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: ${theme.colors.signalRed};
  line-height: 1;
`;

export const SpecText = styled.span`
  font-family: ${theme.fonts.hudMono};
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.4px;
  color: ${theme.colors.inkMuted};
  line-height: 1;
  font-variant-numeric: tabular-nums;
`;

export const Led = styled.span<{ $on: boolean }>`
  width: 9px;
  height: 9px;
  border-radius: 50%;
  flex-shrink: 0;
  position: relative;
  background: ${({ $on }) =>
    $on
      ? 'radial-gradient(circle at 38% 32%, #e9ffd9 0%, #7ef25a 28%, #2fae22 62%, #1a6b14 100%)'
      : 'radial-gradient(circle at 38% 32%, #ffd8cf 0%, #ff5a3d 28%, #c21d12 64%, #6e0f09 100%)'};
  box-shadow:
    0 0 0 1.5px #b9b3a2,
    0 0 0 2.5px #f8f6f0,
    0 1px 0 2.5px rgba(40, 36, 28, 0.25),
    0 0 ${({ $on }) => ($on ? '7px 1px rgba(95, 230, 70, 0.55)' : '5px 0 rgba(230, 60, 40, 0.4)')};
  transition: background 0.25s ease, box-shadow 0.25s ease;
`;

export const Keycap = styled.kbd<{ $wide?: boolean }>`
  min-width: ${({ $wide }) => ($wide ? '34px' : '20px')};
  height: 20px;
  padding: 0 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  font-family: ${theme.fonts.hud};
  font-size: 10px;
  font-weight: 500;
  line-height: 1;
  color: #3c3d40;
  background: linear-gradient(180deg, #fdfdfc 0%, #f1f1ee 70%, #e4e4e0 100%);
  border: 1px solid #c4c2bb;
  box-shadow:
    inset 0 1px 0 #ffffff,
    0 1px 0 #a9a69d,
    0 2px 3px rgba(40, 36, 28, 0.16);
`;
