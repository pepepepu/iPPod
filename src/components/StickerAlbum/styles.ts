import styled from 'styled-components';
import { theme } from '../../styles/theme';

export const StickerPackDock = styled.aside<{ $isOpen: boolean }>`
  position: absolute;
  bottom: 0;
  left: ${({ $isOpen }) => ($isOpen ? '36px' : '-50px')};
  width: 320px;
  z-index: 15;
  transform: ${({ $isOpen }) =>
    $isOpen ? 'translateY(0)' : 'translateY(calc(100% - 76px))'};
  transition:
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    left 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  filter: drop-shadow(0 -6px 20px rgba(15, 23, 42, 0.22));
  user-select: none;
`;

export const PackHeaderTopper = styled.button`
  width: 100%;
  height: 76px;
  background: linear-gradient(180deg, #d8df00 0%, #c6ce00 100%);
  border-radius: 6px 6px 0 0;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 0;
  cursor: pointer;
  overflow: hidden;
  border: 1px solid #b5bc00;
  border-bottom: none;
`;

export const HeaderMainArea = styled.div`
  position: relative;
  width: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 10px 4px;
  overflow: hidden;
`;

export const OutlinedWatermark = styled.span`
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%) scaleY(1.35);
  font-family: 'Arial Narrow', Impact, ${theme.fonts.display}, sans-serif;
  font-size: 2.35rem;
  font-weight: 900;
  letter-spacing: 2px;
  color: transparent;
  -webkit-text-stroke: 1.4px rgba(150, 158, 0, 0.65);
  pointer-events: none;
  white-space: nowrap;
  z-index: 1;
`;

export const HangerPunchHole = styled.div`
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  width: 56px;
  height: 15px;
  background: #d9dfe8;
  border-radius: 999px;
  box-shadow:
    inset 0 2px 4px rgba(0, 0, 0, 0.35),
    0 1px 0 rgba(255, 255, 255, 0.45);
  z-index: 3;

  &::before {
    content: '';
    position: absolute;
    top: -7px;
    left: 50%;
    transform: translateX(-50%);
    width: 18px;
    height: 14px;
    background: #d9dfe8;
    border-radius: 50%;
    box-shadow: inset 0 2px 3px rgba(0, 0, 0, 0.32);
  }
`;

export const BarcodeColumn = styled.div`
  margin-left: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  z-index: 3;
`;

export const BarcodeWhiteBox = styled.div`
  background: #ffffff;
  padding: 3px 5px 1px;
  border-radius: 1px;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);

  svg {
    width: 56px;
    height: 22px;
  }

  span {
    font-family: monospace;
    font-size: 6.5px;
    font-weight: 700;
    letter-spacing: 0.4px;
    color: #111827;
    line-height: 1;
    margin-top: 1px;
  }
`;

export const CartelaRedText = styled.span`
  font-family: 'Arial Narrow', ${theme.fonts.ui}, sans-serif;
  font-size: 8.5px;
  font-weight: 900;
  letter-spacing: 0.3px;
  color: #d91b1b;
  line-height: 1;
`;

export const RainbowColorStrip = styled.div`
  width: 100%;
  height: 9px;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  flex-shrink: 0;
  z-index: 3;

  span:nth-child(1) {
    background: #5bc8f7;
  }
  span:nth-child(2) {
    background: #4f8df5;
  }
  span:nth-child(3) {
    background: #3238e8;
  }
  span:nth-child(4) {
    background: #8238ec;
  }
  span:nth-child(5) {
    background: #c13584;
  }
  span:nth-child(6) {
    background: #d94e4e;
  }
  span:nth-child(7) {
    background: #e06d44;
  }
  span:nth-child(8) {
    background: #e69145;
  }
  span:nth-child(9) {
    background: #ebad4d;
  }
  span:nth-child(10) {
    background: #f2d665;
  }
  span:nth-child(11) {
    background: #eae26b;
  }
  span:nth-child(12) {
    background: #b5d665;
  }
`;

export const StickerSheetBody = styled.div`
  width: 100%;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.97) 0%,
    rgba(241, 245, 249, 0.95) 100%
  );
  border-left: 1px solid #cbd5e1;
  border-right: 1px solid #cbd5e1;
  padding: 14px 12px 18px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      115deg,
      rgba(255, 255, 255, 0) 30%,
      rgba(255, 255, 255, 0.55) 48%,
      rgba(255, 255, 255, 0) 65%
    );
    pointer-events: none;
  }
`;

export const StickerSlot = styled.button<{ $isUsed: boolean }>`
  height: 74px;
  border-radius: 12px;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1.5px dashed
    ${({ $isUsed }) => ($isUsed ? 'rgba(203, 213, 225, 0.5)' : 'transparent')};
  cursor: ${({ $isUsed }) => ($isUsed ? 'default' : 'grab')};
  touch-action: none;

  &:active {
    cursor: ${({ $isUsed }) => ($isUsed ? 'default' : 'grabbing')};
  }
`;

const silhouetteMask = `
  -webkit-mask-image: var(--sticker-art);
  mask-image: var(--sticker-art);
  -webkit-mask-size: contain;
  mask-size: contain;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
`;

export const PeelFrame = styled.span<{ $hidden?: boolean; $animated?: boolean }>`
  --cut: calc((0.86 - 0.18 * var(--peel)) * 100%);
  position: relative;
  display: block;
  width: var(--sticker-size);
  height: var(--sticker-size);
  flex-shrink: 0;
  pointer-events: none;
  opacity: ${({ $hidden }) => ($hidden ? 0 : 1)};
  transition: ${({ $animated }) =>
    $animated
      ? '--peel 0.36s cubic-bezier(0.22, 1, 0.36, 1), --peel-angle 0.36s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease'
      : 'opacity 0.2s ease'};

  ${StickerSlot}:hover &,
  ${StickerSlot}:focus-visible & {
    --peel: ${({ $hidden, $animated }) => ($animated && !$hidden ? 0.5 : 0)};
    --peel-angle: ${({ $hidden, $animated }) =>
      $animated && !$hidden ? '132deg' : '0deg'};
  }
`;

export const PeelFace = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: drop-shadow(0 1px 1.5px rgba(15, 23, 42, 0.22));
  -webkit-mask-image: linear-gradient(135deg, #000 var(--cut), transparent var(--cut));
  mask-image: linear-gradient(135deg, #000 var(--cut), transparent var(--cut));
`;

export const PeelFoldShade = styled.span`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(18, 22, 30, 0) calc(var(--cut) - 22%),
    rgba(18, 22, 30, calc(0.34 * var(--peel))) calc(var(--cut) - 0.5%),
    rgba(18, 22, 30, 0) var(--cut)
  );
  ${silhouetteMask}
`;

export const PeelSheen = styled.span`
  position: absolute;
  inset: 0;
  mix-blend-mode: screen;
  background: linear-gradient(
    115deg,
    rgba(255, 255, 255, 0) calc(var(--sheen) - 22%),
    rgba(214, 236, 255, 0.28) calc(var(--sheen) - 7%),
    rgba(255, 255, 255, 0.62) var(--sheen),
    rgba(255, 226, 246, 0.24) calc(var(--sheen) + 7%),
    rgba(255, 255, 255, 0) calc(var(--sheen) + 22%)
  );
  -webkit-mask-image: var(--sticker-art),
    linear-gradient(135deg, #000 var(--cut), transparent var(--cut));
  mask-image: var(--sticker-art),
    linear-gradient(135deg, #000 var(--cut), transparent var(--cut));
  -webkit-mask-size: contain, 100% 100%;
  mask-size: contain, 100% 100%;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
`;

export const PeelFlapShadow = styled.span`
  position: absolute;
  inset: 0;
  filter: drop-shadow(
    calc(-2px * var(--peel)) calc(3px * var(--peel)) calc(4px * var(--peel))
      rgba(15, 23, 42, 0.38)
  );
`;

export const PeelFlap = styled.span`
  position: absolute;
  inset: 0;
  opacity: min(1, calc(var(--peel) * 8));
  background:
    linear-gradient(
      135deg,
      rgba(255, 255, 255, 0) 55%,
      rgba(255, 255, 255, 0.85) 78%,
      rgba(255, 255, 255, 0) 92%
    ),
    linear-gradient(135deg, #e9ebee 0%, #d9dce1 60%, #c4c8ce 100%);
  transform-origin: var(--cut) var(--cut);
  transform: perspective(260px) rotate3d(1, -1, 0, var(--peel-angle));
  -webkit-mask-image: var(--sticker-art),
    linear-gradient(135deg, transparent var(--cut), #000 var(--cut));
  mask-image: var(--sticker-art),
    linear-gradient(135deg, transparent var(--cut), #000 var(--cut));
  -webkit-mask-size: contain, 100% 100%;
  mask-size: contain, 100% 100%;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
`;

export const DraggingStickerGhost = styled.div`
  position: fixed;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  pointer-events: none;
  z-index: 9999;
  will-change: transform, opacity;
`;

export const GhostShadow = styled.img`
  position: absolute;
  left: -42px;
  top: -42px;
  width: 84px;
  height: 84px;
  object-fit: contain;
  filter: brightness(0) blur(2px);
  opacity: 0.35;
  will-change: transform, filter, opacity;
`;

export const GhostTilt = styled.div`
  position: absolute;
  left: -42px;
  top: -42px;
  width: 84px;
  height: 84px;
  transform-style: preserve-3d;
  will-change: transform;
`;
