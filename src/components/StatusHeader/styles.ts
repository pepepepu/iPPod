import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const TopHeaderBadge = styled.header`
  position: absolute;
  top: 28px;
  left: 36px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: ${theme.fonts.display};
  font-size: 0.76rem;
  letter-spacing: 2px;
  color: #3a4250;
  z-index: 10;
`;

export const StatusDot = styled.span<{ $isOn: boolean }>`
  width: 9px;
  height: 9px;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${({ $isOn }) => ($isOn ? '#39ff14' : '#ef4444')};
  box-shadow: 0 0 8px
    ${({ $isOn }) =>
    $isOn ? 'rgba(57, 255, 20, 0.8)' : 'rgba(239, 68, 68, 0.6)'};
`;
export const TopRightGroup = styled.div`
  position: absolute;
  top: 22px;
  right: 36px;
  display: flex;
  align-items: center;
  gap: 18px;
  z-index: 10;
`;

export const QuickViewLink = styled.a`
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid #9aa6b8;
  box-shadow: inset 0 1px 0 #fff, 0 4px 10px rgba(20, 24, 31, 0.1);
  font-family: ${theme.fonts.display};
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #14181f;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: ${theme.gradients.activeSelection};
    border-color: #1258c4;
    color: #ffffff;
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.selectionBlueBottom};
    outline-offset: 3px;
  }
`;

export const TopRightCredit = styled.span`
  font-family: ${theme.fonts.display};
  font-size: 0.76rem;
  letter-spacing: 2px;
  color: #3a4250;
  z-index: 10;
  pointer-events: none;
  user-select: none;
`;
