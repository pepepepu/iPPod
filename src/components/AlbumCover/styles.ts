import styled from 'styled-components';

const REFLECTION_RATIO = 0.3;

export const CoverImage = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const CoverBlank = styled.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(160deg, #eceef1 0%, #d4d8de 100%);
`;

export const CaseRoot = styled.div<{ $size: number; $mobileSize: number }>`
  --case-size: ${({ $size }) => `${$size}px`};
  width: var(--case-size);
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  position: relative;

  @media (max-width: 768px) {
    --case-size: ${({ $mobileSize }) => `${$mobileSize}px`};
  }
`;

export const CaseBody = styled.div`
  position: relative;
  width: var(--case-size);
  height: var(--case-size);
  border-radius: 1.5px;
  background: #16171a;
  box-shadow:
    0 0 0 1px rgba(18, 20, 24, 0.42),
    0 1px 1.5px rgba(18, 20, 24, 0.3),
    0 7px 14px -4px rgba(18, 20, 24, 0.34);
  overflow: hidden;
  isolation: isolate;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.55),
      inset 0 0 0 1px rgba(255, 255, 255, 0.16),
      inset 0 -1px 0 rgba(0, 0, 0, 0.25);
    pointer-events: none;
    z-index: 4;
  }
`;

export const ArtWindow = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 7%;
  overflow: hidden;
  z-index: 1;
`;

export const Spine = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 7%;
  z-index: 2;
  background:
    repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.22) 0,
      rgba(255, 255, 255, 0.22) 0.5px,
      rgba(0, 0, 0, 0.12) 0.5px,
      rgba(0, 0, 0, 0.12) 1.5px
    ),
    linear-gradient(
      90deg,
      rgba(206, 211, 218, 0.94) 0%,
      rgba(150, 156, 165, 0.92) 42%,
      rgba(226, 229, 234, 0.95) 72%,
      rgba(120, 126, 136, 0.95) 100%
    );
  box-shadow:
    inset -1px 0 0 rgba(20, 22, 26, 0.45),
    1px 0 0 rgba(255, 255, 255, 0.35);
`;

export const PlasticGlare = styled.div`
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  background:
    linear-gradient(
      118deg,
      rgba(255, 255, 255, 0.34) 0%,
      rgba(255, 255, 255, 0.12) 30%,
      rgba(255, 255, 255, 0) 31%,
      rgba(255, 255, 255, 0) 100%
    ),
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.08) 0%,
      rgba(255, 255, 255, 0) 40%,
      rgba(0, 0, 0, 0.06) 100%
    );
`;

export const Reflection = styled.div`
  position: relative;
  width: var(--case-size);
  height: calc(var(--case-size) * ${REFLECTION_RATIO});
  margin-top: 2px;
  overflow: hidden;
  pointer-events: none;
  opacity: 0.34;
  -webkit-mask-image: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.9) 0%,
    rgba(0, 0, 0, 0) 100%
  );
  mask-image: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.9) 0%,
    rgba(0, 0, 0, 0) 100%
  );
`;

export const ReflectionInner = styled.div`
  width: var(--case-size);
  height: var(--case-size);
  transform: scaleY(-1);
  transform-origin: 50% 50%;
`;
