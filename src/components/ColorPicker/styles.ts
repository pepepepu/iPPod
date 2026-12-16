import styled from 'styled-components';
import { theme } from '../../styles/theme';
import { paperLabel } from '../HudPrimitives/styles';

export const BottomRightPanel = styled.footer`
  position: absolute;
  bottom: 24px;
  right: 32px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  z-index: 10;
`;

export const FinishCard = styled.div`
  ${paperLabel}
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 9px 12px 10px;
  min-width: 228px;
`;

export const FinishHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 7px;
  border-bottom: 1px solid #d6d0bf;
`;

export const SwatchList = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 3px 2px;
`;

export const ColorSwatchButton = styled.button<{
  $hex: string;
  $active: boolean;
}>`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  flex-shrink: 0;
  position: relative;
  cursor: pointer;
  background:
    radial-gradient(
      circle at 34% 28%,
      rgba(255, 255, 255, 0.85) 0%,
      rgba(255, 255, 255, 0.25) 22%,
      rgba(255, 255, 255, 0) 46%
    ),
    linear-gradient(
      155deg,
      color-mix(in srgb, ${({ $hex }) => $hex} 62%, #ffffff) 0%,
      ${({ $hex }) => $hex} 46%,
      color-mix(in srgb, ${({ $hex }) => $hex} 58%, #000000) 100%
    );
  box-shadow: ${({ $active }) =>
    $active
      ? `inset 0 -1px 2px rgba(0, 0, 0, 0.35),
         inset 0 1px 1px rgba(255, 255, 255, 0.5),
         0 0 0 2px ${theme.colors.paperStock},
         0 0 0 3.5px #a3a6ab,
         0 0 0 4.5px #5d6066,
         0 2px 5px 4px rgba(40, 36, 28, 0.16)`
      : `inset 0 -1px 2px rgba(0, 0, 0, 0.35),
         inset 0 1px 1px rgba(255, 255, 255, 0.5),
         0 0 0 1px rgba(40, 36, 28, 0.35),
         0 1px 2px rgba(40, 36, 28, 0.3)`};
  transition: transform 0.12s ease, box-shadow 0.12s ease;

  &:hover {
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0.5px);
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.selectionBlueBottom};
    outline-offset: 5px;
  }
`;

export const FinishFooter = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding-top: 7px;
  border-top: 1px solid #d6d0bf;
`;

export const FinishName = styled.span`
  font-family: ${theme.fonts.hud};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1.2px;
  color: ${theme.colors.inkBlack};
  line-height: 1;
`;
