import styled, { css } from 'styled-components';
import { theme } from '../../styles/theme';

const thinScrollbar = css`
  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #9aa6b8;
    border-radius: 3px;
  }
`;

const hairline = css`
  height: 1px;
  border: none;
  background: linear-gradient(
    90deg,
    rgba(124, 136, 155, 0) 0%,
    rgba(124, 136, 155, 0.55) 6%,
    rgba(124, 136, 155, 0.55) 94%,
    rgba(124, 136, 155, 0) 100%
  );
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.7);
  flex-shrink: 0;
`;

export const SplitBody = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: 50% 50%;
  min-height: 0;
  z-index: 2;

  @media (max-width: 768px) {
    grid-template-columns: 46% 54%;
  }
`;

export const LeftPane = styled.div`
  position: relative;
  background: #fbfcfd;
  border-right: 1px solid #b8c2d1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-y;
  ${thinScrollbar}
`;

export const MenuList = styled.ul`
  display: flex;
  flex-direction: column;
`;

export const MenuItemRow = styled.li<{ $active: boolean }>`
  min-height: 38px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.2;
  cursor: pointer;
  color: ${({ $active }) =>
    $active ? theme.colors.textLight : theme.colors.textDark};
  background: ${({ $active }) =>
    $active ? theme.gradients.activeSelection : 'transparent'};
  border-top: 1px solid
    ${({ $active }) => ($active ? '#5aa2f7' : 'transparent')};
  border-bottom: 1px solid
    ${({ $active }) => ($active ? '#0f4da8' : '#edf0f4')};
  text-shadow: ${({ $active }) =>
    $active ? '0 -1px 0 rgba(8, 40, 96, 0.55)' : '0 1px 0 rgba(255, 255, 255, 0)'};
  transition: none;

  span.truncate {
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  svg {
    flex-shrink: 0;
    opacity: ${({ $active }) => ($active ? 1 : 0.55)};
  }

  @media (max-width: 768px) {
    min-height: 33px;
    padding: 0 10px;
    font-size: 12px;
  }
`;

export const RightPane = styled.div`
  background: linear-gradient(180deg, #eef2f7 0%, #dbe2ec 100%);
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 12px 14px;
  position: relative;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-y;
  ${thinScrollbar}

  @media (max-width: 768px) {
    padding: 8px 8px;
  }
`;

export const RightPaneCentered = styled.div`
  width: 100%;
  margin: auto 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

export const PreviewTitle = styled.h2`
  margin-top: 4px;
  font-size: 15px;
  font-weight: 700;
  color: #14181f;
  flex-shrink: 0;

  @media (max-width: 768px) {
    font-size: 12px;
    margin-top: 2px;
  }
`;

export const PreviewSubtitle = styled.p`
  margin-top: 3px;
  font-size: 11.5px;
  color: #4a5566;
  line-height: 1.35;
  max-width: 235px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    font-size: 10px;
    line-height: 1.25;
    max-width: 100%;
  }
`;

export const InfoSheet = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 7px;
  text-align: left;
  margin: auto 0;

  @media (max-width: 768px) {
    gap: 5px;
  }
`;

export const InfoHead = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 12px;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
    gap: 6px;
  }
`;

export const InfoTitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  padding-top: 2px;

  h2 {
    font-size: 15px;
    font-weight: 700;
    line-height: 1.15;
    color: #14181f;
  }

  p {
    font-size: 11px;
    line-height: 1.3;
    color: #4a5566;
  }

  @media (max-width: 768px) {
    h2 {
      font-size: 12px;
    }

    p {
      font-size: 9.5px;
    }
  }
`;

export const InfoRule = styled.hr`
  ${hairline}
`;

export const InfoMetaLine = styled.p`
  font-size: 10.5px;
  line-height: 1.35;
  color: #3b4556;
  font-variant-numeric: tabular-nums;

  @media (max-width: 768px) {
    font-size: 9px;
  }
`;

export const InfoBody = styled.p`
  font-size: 11.5px;
  line-height: 1.42;
  color: #1f2633;

  @media (max-width: 768px) {
    font-size: 10px;
    line-height: 1.32;
  }
`;

export const InfoList = styled.dl`
  display: flex;
  flex-direction: column;
`;

export const InfoRow = styled.div`
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 8px;
  align-items: baseline;
  padding: 4px 0;
  border-bottom: 1px solid rgba(124, 136, 155, 0.35);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.6);

  dt {
    font-size: 10px;
    color: #5a6578;
  }

  dd {
    font-size: 11px;
    font-weight: 700;
    color: #14181f;
    min-width: 0;
    overflow-wrap: anywhere;
    font-variant-numeric: tabular-nums;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1px;

    dt {
      font-size: 8.5px;
    }

    dd {
      font-size: 9.5px;
    }
  }
`;

export const ActionBar = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`;

export const ActionStatus = styled.span`
  font-size: 10px;
  color: #4a5566;
  font-variant-numeric: tabular-nums;
`;

export const AquaButton = styled.button<{ $primary?: boolean }>`
  height: 22px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  color: ${({ $primary }) => ($primary ? '#fdfdfb' : '#1f2633')};
  text-shadow: ${({ $primary }) =>
    $primary
      ? '0 -1px 0 rgba(10, 40, 92, 0.55)'
      : '0 1px 0 rgba(255, 255, 255, 0.85)'};
  border: 1px solid ${({ $primary }) => ($primary ? '#1c4f99' : '#7d8796')};
  background: ${({ $primary }) =>
    $primary
      ? 'linear-gradient(180deg, #8ec2fa 0%, #4a93e8 48%, #2169d3 52%, #3a86e2 100%)'
      : 'linear-gradient(180deg, #fdfdfd 0%, #eef1f5 48%, #dbe1e9 52%, #e8ecf1 100%)'};
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.75),
    0 1px 1px rgba(20, 28, 40, 0.18);
  transition: none;

  svg {
    flex-shrink: 0;
  }

  &:hover {
    filter: brightness(1.04);
  }

  &:active {
    background: ${({ $primary }) =>
      $primary
        ? 'linear-gradient(180deg, #1c5cbd 0%, #2f78d8 50%, #4a92e6 100%)'
        : 'linear-gradient(180deg, #cdd4de 0%, #dde3ea 50%, #e9edf2 100%)'};
    box-shadow:
      inset 0 1px 3px rgba(10, 20, 40, 0.35),
      0 1px 0 rgba(255, 255, 255, 0.6);
  }

  &:focus-visible {
    outline: 2px solid #5ca9ff;
    outline-offset: 1px;
  }

  @media (max-width: 768px) {
    height: 20px;
    padding: 0 8px;
    font-size: 9.5px;
  }
`;

export const FullScreenBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  background: linear-gradient(180deg, #f6f8fb 0%, #e3e9f1 100%);
  z-index: 2;
  padding: 12px 16px 10px;
  gap: 8px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-y;
  ${thinScrollbar}

  @media (max-width: 768px) {
    padding: 8px 10px;
    gap: 6px;
  }
`;

export const DetailHeader = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 12px;
`;

export const ActionButtonsList = styled.ul`
  display: flex;
  flex-direction: column;
  border-top: 1px solid #c5cfdd;
`;

export const PlaylistHeader = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 14px;
  align-items: start;

  @media (max-width: 768px) {
    gap: 10px;
  }
`;

export const PlaylistMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding-top: 2px;

  h2 {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.1;
    color: #14181f;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  p {
    font-size: 11.5px;
    line-height: 1.3;
    color: #3b4556;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  p.muted {
    color: #5a6578;
    font-size: 11px;
  }

  @media (max-width: 768px) {
    gap: 2px;

    h2 {
      font-size: 14px;
    }

    p {
      font-size: 10px;
    }

    p.muted {
      font-size: 9.5px;
    }
  }
`;

export const TrackTable = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: 1;
  border: 1px solid #a7b2c2;
  border-radius: 2px;
  background: #fbfcfd;
  overflow: hidden;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.7);
`;

const trackColumns = css`
  display: grid;
  grid-template-columns: 22px 22px minmax(0, 1fr) 38px;
  align-items: center;
  gap: 8px;
  padding: 0 8px;

  @media (max-width: 768px) {
    grid-template-columns: 16px 18px minmax(0, 1fr) 30px;
    gap: 6px;
    padding: 0 6px;
  }
`;

export const TrackTableHeader = styled.div`
  ${trackColumns}
  height: 18px;
  flex-shrink: 0;
  font-size: 9.5px;
  font-weight: 700;
  color: #3b4556;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.8);
  background: linear-gradient(180deg, #f7f8fa 0%, #e2e7ee 50%, #d6dce5 51%, #e0e5ec 100%);
  border-bottom: 1px solid #a7b2c2;

  span:last-child {
    text-align: right;
  }

  @media (max-width: 768px) {
    height: 15px;
    font-size: 8px;
  }
`;

export const TrackList = styled.ol`
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  min-height: 0;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-y;
  ${thinScrollbar}
`;

export const TrackRow = styled.a`
  ${trackColumns}
  min-height: 28px;
  color: #14181f;
  text-decoration: none;
  font-variant-numeric: tabular-nums;
  border-top: 1px solid transparent;
  border-bottom: 1px solid transparent;

  li:nth-child(even) > & {
    background: #edf2f8;
  }

  .num,
  .time {
    font-size: 10.5px;
    color: #5a6578;
  }

  .num {
    text-align: right;
  }

  .time {
    text-align: right;
  }

  img {
    width: 22px;
    height: 22px;
    object-fit: cover;
    box-shadow: 0 0 0 1px rgba(20, 24, 31, 0.25);
  }

  .title {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .title strong,
  .title small {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .title strong {
    font-size: 11.5px;
    font-weight: 700;
    line-height: 1.2;
  }

  .title small {
    font-size: 10px;
    line-height: 1.2;
    color: #4a5566;
  }

  &:hover,
  li:nth-child(even) > &:hover {
    background: ${theme.gradients.activeSelection};
    border-top-color: #5aa2f7;
    border-bottom-color: #0f4da8;
    color: ${theme.colors.textLight};
    text-shadow: 0 -1px 0 rgba(8, 40, 96, 0.55);
  }

  &:hover .num,
  &:hover .time,
  &:hover .title small {
    color: ${theme.colors.textLight};
  }

  @media (max-width: 768px) {
    min-height: 24px;

    img {
      width: 18px;
      height: 18px;
    }

    .title strong {
      font-size: 10px;
    }

    .title small,
    .num,
    .time {
      font-size: 8.5px;
    }
  }
`;

export const CoverFlowBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 0;
  overflow: hidden;
  background: linear-gradient(180deg, #fbfcfd 0%, #eef2f7 55%, #d7dee8 100%);
  z-index: 2;
  padding: 8px 0 12px;
`;

export const CoverFlowStage = styled.div<{ $size: number }>`
  position: relative;
  width: 100%;
  height: ${({ $size }) => `${Math.round($size * 1.34)}px`};
  perspective: 720px;
  transform-style: preserve-3d;
  margin-top: 4px;
`;

export const CoverFlowItem = styled.button<{ $size: number }>`
  position: absolute;
  top: 0;
  left: 50%;
  width: ${({ $size }) => `${$size}px`};
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  transition:
    transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1),
    opacity 0.35s ease,
    filter 0.35s ease;
`;

export const CoverFlowCaption = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  text-align: center;
  padding: 0 16px;

  h2 {
    font-size: 16px;
    font-weight: 700;
    color: #14181f;
  }

  p {
    font-size: 12px;
    color: #3b4556;
  }

  span {
    font-size: 10.5px;
    color: #5a6578;
    font-variant-numeric: tabular-nums;
  }

  @media (max-width: 768px) {
    h2 {
      font-size: 13px;
    }

    p {
      font-size: 10.5px;
    }

    span {
      font-size: 9px;
    }
  }
`;
