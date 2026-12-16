import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const LegendDock = styled.div<{ $visible: boolean }>`
  position: absolute;
  right: 32px;
  top: 50%;
  z-index: 9;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 9px;
  padding: 11px 13px 12px;
  min-width: 150px;
  border-radius: 6px;
  background: rgba(244, 241, 232, 0.82);
  border: 1px solid rgba(160, 154, 138, 0.55);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.75),
    0 4px 14px rgba(40, 36, 28, 0.1);
  backdrop-filter: blur(6px);
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translate(${({ $visible }) => ($visible ? '0' : '8px')}, -50%);
  transition:
    opacity 0.35s ease 0.25s,
    transform 0.35s ease 0.25s;
  pointer-events: none;
  user-select: none;
  white-space: nowrap;

  @media (max-width: 1100px) {
    display: none;
  }
`;

export const LegendDivider = styled.span`
  align-self: stretch;
  height: 1px;
  background: rgba(120, 114, 98, 0.35);
`;

export const LegendItem = styled.span`
  display: grid;
  grid-template-columns: 48px auto;
  align-items: center;
  gap: 6px;
  font-family: ${theme.fonts.hud};
  font-size: 11px;
  font-weight: 500;
  color: #3c3d40;
`;

export const KeyGroup = styled.span`
  display: inline-flex;
  gap: 3px;
`;
