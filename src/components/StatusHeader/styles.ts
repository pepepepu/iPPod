import styled from 'styled-components';
import { theme } from '../../styles/theme';
import { aluminumPressed, aluminumSurface } from '../HudPrimitives/styles';

export const DeviceMark = styled.header`
  position: absolute;
  top: 30px;
  left: 36px;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  user-select: none;
`;

export const MarkRow = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
`;

export const DeviceName = styled.span`
  font-family: ${theme.fonts.hud};
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.2px;
  line-height: 1;
  color: #26282b;
`;

export const PowerHint = styled.span<{ $visible: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: 6px;
  padding-left: 12px;
  border-left: 1px solid rgba(38, 40, 43, 0.18);
  font-family: ${theme.fonts.hud};
  font-size: 12px;
  font-weight: 500;
  color: #4a4d52;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translateX(${({ $visible }) => ($visible ? '0' : '-4px')});
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
`;

export const RotateHint = styled.span<{ $visible: boolean }>`
  padding-left: 17px;
  font-family: ${theme.fonts.hud};
  font-size: 11px;
  font-weight: 500;
  color: #7a7d82;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity 0.3s ease;
`;

export const TopRightGroup = styled.div`
  position: absolute;
  top: 24px;
  right: 32px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  z-index: 10;
`;

const buttonBase = `
  height: 28px;
  border-radius: 5px;
  font-family: ${theme.fonts.hud};
  font-weight: 600;
  color: #26272a;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85);
  transition: transform 0.08s ease;
`;

export const QuickViewLink = styled.a`
  ${buttonBase}
  ${aluminumSurface}
  padding: 0 13px 0 14px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  letter-spacing: 0.1px;

  svg {
    color: #55575c;
  }

  &:hover {
    border-color: #85847e;
    color: #111214;
  }

  &:active {
    transform: translateY(1px);
    ${aluminumPressed}
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.selectionBlueBottom};
    outline-offset: 2px;
  }
`;

export const Credit = styled.span`
  font-family: ${theme.fonts.hud};
  font-size: 11px;
  font-weight: 500;
  color: #6a6d72;
  pointer-events: none;
  user-select: none;
`;
