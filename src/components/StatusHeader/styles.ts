import styled from 'styled-components';
import { theme } from '../../styles/theme';
import { paperLabel } from '../HudPrimitives/styles';

export const ModelLabel = styled.header`
  ${paperLabel}
  position: absolute;
  top: 24px;
  left: 32px;
  z-index: 10;
  display: flex;
  align-items: stretch;
  overflow: hidden;
  user-select: none;
`;

export const LabelBand = styled.span`
  width: 7px;
  flex-shrink: 0;
  background: linear-gradient(
    180deg,
    ${theme.colors.stickerYellow} 0%,
    #c6ce00 100%
  );
  border-right: 1px solid #b5bc00;
`;

export const LabelContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 12px 9px 11px;
`;

export const LabelTopRow = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
`;

export const ModelName = styled.span`
  font-family: ${theme.fonts.hud};
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.2px;
  line-height: 1;
  color: ${theme.colors.inkBlack};
`;

export const LabelRule = styled.span`
  display: block;
  height: 1px;
  background: repeating-linear-gradient(
    90deg,
    #b9b3a2 0,
    #b9b3a2 3px,
    transparent 3px,
    transparent 5px
  );
`;

export const LabelStatus = styled.p`
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 20px;
  font-family: ${theme.fonts.hud};
  font-size: 11.5px;
  font-weight: 500;
  color: #2f3033;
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

export const QuickViewLink = styled.a`
  height: 28px;
  padding: 0 13px 0 14px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  border-radius: 5px;
  font-family: ${theme.fonts.hud};
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1px;
  color: #26272a;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85);
  background:
    repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0) 0,
      rgba(255, 255, 255, 0.18) 1px,
      rgba(0, 0, 0, 0.025) 2px,
      rgba(255, 255, 255, 0) 3px
    ),
    ${theme.gradients.brushedAluminum};
  border: 1px solid #9c9b95;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 -1px 0 rgba(0, 0, 0, 0.06),
    0 1px 1px rgba(40, 36, 28, 0.22),
    0 4px 10px rgba(40, 36, 28, 0.1);
  transition: transform 0.08s ease, box-shadow 0.08s ease;

  svg {
    color: #55575c;
  }

  &:hover {
    border-color: #85847e;
    color: #111214;
  }

  &:active {
    transform: translateY(1px);
    background:
      repeating-linear-gradient(
        90deg,
        rgba(255, 255, 255, 0) 0,
        rgba(255, 255, 255, 0.14) 1px,
        rgba(0, 0, 0, 0.03) 2px,
        rgba(255, 255, 255, 0) 3px
      ),
      ${theme.gradients.brushedAluminumPressed};
    box-shadow:
      inset 0 1px 3px rgba(40, 36, 28, 0.32),
      0 1px 0 rgba(255, 255, 255, 0.7);
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.selectionBlueBottom};
    outline-offset: 2px;
  }
`;

export const CreditSpec = styled.p`
  display: flex;
  align-items: baseline;
  gap: 6px;
  padding-top: 5px;
  border-top: 1px solid rgba(80, 76, 66, 0.28);
  pointer-events: none;
  user-select: none;
`;

export const CreditName = styled.span`
  font-family: ${theme.fonts.hud};
  font-size: 11px;
  font-weight: 700;
  color: #2f3033;
  line-height: 1;
`;
