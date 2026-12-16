import styled, { css } from 'styled-components';
import { theme } from '../../styles/theme';

const brushedGrain = `repeating-linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0,
    rgba(255, 255, 255, 0.18) 1px,
    rgba(0, 0, 0, 0.025) 2px,
    rgba(255, 255, 255, 0) 3px
  )`;

export const aluminumSurface = css`
  background: ${brushedGrain}, ${theme.gradients.brushedAluminum};
  border: 1px solid #9c9b95;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 -1px 0 rgba(0, 0, 0, 0.06),
    0 1px 1px rgba(30, 32, 36, 0.2),
    0 4px 10px rgba(30, 32, 36, 0.08);
`;

export const aluminumPressed = css`
  background: ${brushedGrain}, ${theme.gradients.brushedAluminumPressed};
  box-shadow:
    inset 0 1px 3px rgba(30, 32, 36, 0.32),
    0 1px 0 rgba(255, 255, 255, 0.7);
`;

export const Led = styled.span<{ $on: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${({ $on }) =>
    $on
      ? 'radial-gradient(circle at 38% 32%, #e9ffd9 0%, #7ef25a 28%, #2fae22 62%, #1a6b14 100%)'
      : 'radial-gradient(circle at 38% 32%, #ffd8cf 0%, #ff5a3d 28%, #c21d12 64%, #6e0f09 100%)'};
  box-shadow:
    0 0 0 1px rgba(30, 32, 36, 0.28),
    0 1px 0 1px rgba(255, 255, 255, 0.7),
    0 0
      ${({ $on }) =>
        $on ? '6px 1px rgba(95, 230, 70, 0.5)' : '4px 0 rgba(230, 60, 40, 0.35)'};
  transition: background 0.25s ease, box-shadow 0.25s ease;
`;

export const Keycap = styled.kbd<{ $wide?: boolean }>`
  min-width: ${({ $wide }) => ($wide ? '30px' : '20px')};
  height: 20px;
  padding: 0 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  font-family: ${theme.fonts.hud};
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
  color: #3c3d40;
  background: linear-gradient(180deg, #fdfdfd 0%, #f1f1f0 70%, #e4e5e6 100%);
  border: 1px solid #c3c4c6;
  box-shadow:
    inset 0 1px 0 #ffffff,
    0 1px 0 #a6a8ab;
`;
