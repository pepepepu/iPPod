import styled from 'styled-components';
import { theme } from '../../styles/theme';
import { aluminumSurface } from '../HudPrimitives/styles';

export const BottomRightPanel = styled.footer`
  position: absolute;
  bottom: 28px;
  right: 32px;
  z-index: 10;
`;

export const SwatchCapsule = styled.div`
  ${aluminumSurface}
  display: flex;
  align-items: center;
  gap: 9px;
  height: 36px;
  padding: 0 11px;
  border-radius: 18px;
`;

export const ColorSwatchButton = styled.button<{
  $hex: string;
  $active: boolean;
}>`
  width: 20px;
  height: 20px;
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
         0 0 0 2px #f2f2f0,
         0 0 0 3px #8b8e93`
      : `inset 0 -1px 2px rgba(0, 0, 0, 0.35),
         inset 0 1px 1px rgba(255, 255, 255, 0.5),
         0 0 0 1px rgba(30, 32, 36, 0.3),
         0 1px 1px rgba(30, 32, 36, 0.25)`};
  transition: transform 0.12s ease;

  &::after {
    content: attr(data-label);
    position: absolute;
    bottom: calc(100% + 12px);
    left: 50%;
    transform: translate(-50%, 3px);
    padding: 3px 7px;
    border-radius: 4px;
    font-family: ${theme.fonts.hud};
    font-size: 10.5px;
    font-weight: 600;
    white-space: nowrap;
    color: #f4f4f2;
    background: rgba(38, 40, 44, 0.88);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.12s ease, transform 0.12s ease;
  }

  &:hover {
    transform: translateY(-1px);
  }

  &:hover::after {
    opacity: 1;
    transform: translate(-50%, 0);
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.selectionBlueBottom};
    outline-offset: 3px;
  }
`;
