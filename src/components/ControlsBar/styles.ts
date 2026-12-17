import styled, { keyframes } from 'styled-components';
import { theme } from '../../styles/theme';
import { aluminumSurface } from '../HudPrimitives/styles';

export const Bar = styled.nav<{ $visible: boolean }>`
  position: absolute;
  left: 50%;
  bottom: 28px;
  z-index: 12;
  display: flex;
  align-items: center;
  gap: 14px;
  height: 36px;
  padding: 0 16px 0 9px;
  border-radius: 18px;
  ${aluminumSurface}
  white-space: nowrap;
  user-select: none;
  pointer-events: none;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translate(-50%, ${({ $visible }) => ($visible ? '0' : '10px')});
  transition: ${({ $visible }) =>
    $visible
      ? 'opacity 0.45s ease 0.55s, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.55s'
      : 'opacity 0.2s ease, transform 0.2s ease'};

  @media (max-width: 1180px) {
    gap: 10px;
    padding: 0 12px 0 8px;
  }

  @media (max-width: 1040px) {
    bottom: 92px;
  }
`;

const hintsFadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(3px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const HintList = styled.div`
  display: flex;
  align-items: center;
  gap: inherit;
  animation: ${hintsFadeIn} 0.3s ease;
`;

export const Hint = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
`;

export const KeyGroup = styled.span`
  display: inline-flex;
  gap: 3px;
`;

export const MetalKey = styled.kbd<{ $wide?: boolean }>`
  ${aluminumSurface}
  min-width: ${({ $wide }) => ($wide ? '30px' : '21px')};
  height: 21px;
  padding: 0 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  font-family: ${theme.fonts.hud};
  font-size: ${({ $wide }) => ($wide ? '9px' : '11px')};
  font-weight: 700;
  letter-spacing: ${({ $wide }) => ($wide ? '0.4px' : '0')};
  line-height: 1;
  color: #2a2b2e;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 -1px 0 rgba(0, 0, 0, 0.06),
    0 1px 0 #a3a29c,
    0 2px 4px rgba(30, 32, 36, 0.1);
`;

export const HintLabel = styled.span`
  font-family: ${theme.fonts.hud};
  font-size: 12px;
  font-weight: 500;
  color: #2f3134;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.7);

  @media (max-width: 1180px) {
    font-size: 11px;
  }
`;

export const Divider = styled.span`
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #8f9196;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.9);
`;
