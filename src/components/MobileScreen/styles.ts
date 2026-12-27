import styled, { css } from 'styled-components';
import { theme } from '../../styles/theme';
import { JewelCase } from '../AlbumCover';

const titleColor = '#14181f';
const textColor = '#1f2633';
const metaColor = '#4a5566';
const rowLine = '#e5e5e5';
const paneLine = '#a9b4c4';
const selectionBlue =
  'linear-gradient(180deg, #62a9f6 0%, #2f80e8 52%, #1b62cd 100%)';

const activeRow = css`
  color: ${theme.colors.textLight};
  background: ${selectionBlue};
  border-bottom-color: #164fa8;
  text-shadow: 0 -1px 0 rgba(8, 40, 96, 0.55);
`;

const rowBase = css`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  text-align: left;
  color: ${titleColor};
  background: #fbfcfd;
  border: 0;
  border-bottom: 1px solid ${rowLine};
  touch-action: manipulation;

  svg {
    flex-shrink: 0;
    opacity: 0.6;
  }

  &:focus-visible {
    outline: 2px solid #1362d6;
    outline-offset: -3px;
  }
`;

export const Visor = styled.div`
  flex-shrink: 0;
  width: 100%;
  height: min(54dvh, calc((100vw - 2 * var(--frame-side)) * 1.26));
  padding: 8px;
  position: relative;
  border-radius: 14px;
  border: 1px solid transparent;
  background:
    linear-gradient(160deg, #1a1c20 0%, #0d0e10 40%, #0a0b0c 100%) padding-box,
    linear-gradient(180deg, var(--cut-shade) 0%, var(--cut-light) 100%)
      border-box;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.6);

  @media (orientation: landscape) and (max-height: 500px) {
    flex: 1;
    width: auto;
    min-width: 0;
    height: auto;
  }
`;

export const Glass = styled.div`
  position: relative;
  z-index: 3;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  isolation: isolate;
  border-radius: 6px;
  background: #050506;
  color: ${titleColor};
  font-family: ${theme.fonts.os};
  font-size: 15px;
  line-height: 1.3;
  -webkit-text-size-adjust: 100%;
`;

export const OffGlass = styled.button`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
  text-align: center;
  text-wrap: balance;
  color: rgba(236, 240, 246, 0.72);
  background: radial-gradient(
    ellipse 120% 90% at 30% 15%,
    #1b1d21 0%,
    #0b0c0e 58%,
    #060708 100%
  );
  touch-action: manipulation;

  &:focus-visible {
    outline: 2px solid #5ca9ff;
    outline-offset: -6px;
  }
`;

export const PlayGlyph = styled.span`
  display: inline-flex;
  align-items: center;
  vertical-align: -0.2em;
  color: #ffffff;

  svg {
    width: 1.25em;
    height: 1.25em;
  }

  svg + svg {
    margin-left: -0.25em;
  }
`;

export const OffReflection = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  background: linear-gradient(
    122deg,
    rgba(255, 255, 255, 0.13) 0%,
    rgba(255, 255, 255, 0.045) 36%,
    rgba(255, 255, 255, 0) 36.3%
  );
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.05),
    inset 0 3px 8px rgba(0, 0, 0, 0.7);
`;

export const StatusBar = styled.div`
  position: relative;
  z-index: 3;
  flex-shrink: 0;
  height: 32px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-weight: 700;
  color: #1f2633;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.75);
  background: linear-gradient(180deg, #f4f6f9 0%, #d9dfe8 50%, #bcc5d2 100%);
  border-bottom: 1px solid #76839a;
`;

export const StatusTitle = styled.span`
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const BackButton = styled.button`
  flex: 1;
  min-width: 0;
  height: 44px;
  margin-left: -6px;
  display: flex;
  align-items: center;
  gap: 5px;
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  color: inherit;
  text-shadow: inherit;
  touch-action: manipulation;

  svg {
    flex-shrink: 0;
  }

  &:active {
    opacity: 0.55;
  }

  &:focus-visible {
    outline: 2px solid #1362d6;
    outline-offset: -6px;
  }
`;

export const Content = styled.div`
  position: relative;
  z-index: 2;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fbfcfd;
`;

const scrollArea = css`
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: none;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-y;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Pane = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const PaneHead = styled.header<{ $raised: boolean }>`
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 10px 12px;
  background: linear-gradient(180deg, #f6f8fb 0%, #e1e7ef 100%);
  border-bottom: 1px solid ${paneLine};
  box-shadow: ${({ $raised }) =>
    $raised ? '0 2px 5px rgba(20, 28, 40, 0.22)' : '0 0 0 transparent'};
  transition: box-shadow 0.15s ease-out;

  & > div:last-child {
    flex: 1;
    min-width: 0;
  }

  h1 {
    font-size: 17px;
    font-weight: 700;
    line-height: 1.2;
    color: ${titleColor};
    overflow-wrap: anywhere;
  }

  p {
    margin-top: 3px;
    font-size: 14px;
    line-height: 1.35;
    color: ${metaColor};
  }
`;

export const PaneBody = styled.div`
  ${scrollArea}
  flex: 1;
  padding-bottom: 16px;
`;

export const MenuRow = styled.button<{ $active: boolean }>`
  ${rowBase}
  min-height: 44px;
  padding: 0 12px;
  justify-content: space-between;
  font-family: inherit;
  font-size: 15px;
  font-weight: 700;

  ${({ $active }) => $active && activeRow}

  &:active {
    ${activeRow}
  }
`;

export const HomeLayout = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  container-type: size;
`;

export const HomeList = styled.div`
  ${scrollArea}
  flex: 0 1 auto;
  max-height: 59.5%;

  ${MenuRow} {
    min-height: 33px;
    font-size: 13.5px;
  }

  @container (max-height: 340px) {
    ${MenuRow} {
      min-height: 32px;
    }
  }

  @container (min-height: 410px) {
    ${MenuRow} {
      min-height: 34px;
    }
  }
`;

export const HomeItem = styled.li<{ $separated: boolean }>`
  ${({ $separated }) =>
    $separated &&
    css`
      border-top: 2px solid ${paneLine};
    `}

  &:last-child ${MenuRow} {
    border-bottom: 0;
  }
`;

export const HomePreview = styled.div`
  flex: 1 0 40.5%;
  min-height: 0;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  background: linear-gradient(180deg, #f1f4f8 0%, #dbe2eb 100%);
  border-top: 1px solid ${paneLine};

  & > div:last-child {
    flex: 1;
    min-width: 0;
    margin-bottom: 20px;
    text-wrap: pretty;
  }

  h2 {
    font-size: 16px;
    font-weight: 700;
    line-height: 1.25;
    color: ${titleColor};
  }

  p {
    margin-top: 4px;
    font-size: 14px;
    line-height: 1.4;
    color: ${metaColor};
  }
`;

export const PreviewCover = styled(JewelCase)`
  && {
    --case-size: 76px;
  }

  @container (max-height: 340px) {
    && {
      --case-size: 68px;
    }
  }
`;

export const Article = styled.div`
  padding: 12px 12px 4px;
`;

export const Entry = styled.section`
  padding: 12px 0;
  border-top: 1px solid ${rowLine};

  &:first-child {
    padding-top: 0;
    border-top: none;
  }

  h2 {
    font-size: 16px;
    font-weight: 700;
    line-height: 1.25;
    color: ${titleColor};
  }
`;

export const EntryMeta = styled.p`
  margin-top: 2px;
  font-size: 14px;
  line-height: 1.45;
  color: ${metaColor};
`;

export const EntryText = styled.p`
  font-size: 15px;
  line-height: 1.5;
  color: ${textColor};

  ${EntryMeta} + & {
    margin-top: 6px;
  }

  & + ${EntryMeta} {
    margin-top: 8px;
  }
`;

export const HighlightList = styled.dl`
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
  line-height: 1.4;

  dt {
    color: ${metaColor};
  }

  dd {
    color: ${textColor};
  }
`;

export const GroupBar = styled.h2`
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 4px 12px;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.35;
  color: #ffffff;
  text-shadow: 0 1px 1px rgba(20, 30, 48, 0.5);
  background: linear-gradient(180deg, #9aa8bb 0%, #7e8ea5 100%);
  border-top: 1px solid #b4bfce;
  border-bottom: 1px solid #6a7990;
`;

export const GroupBody = styled.div`
  padding: 12px 12px 16px;
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  column-gap: 12px;

  h3 {
    font-size: 15px;
    font-weight: 700;
    line-height: 1.3;
    color: ${titleColor};
  }

  p {
    grid-column: 1 / -1;
  }

  ${EntryText} {
    margin-top: 10px;
  }
`;

export const ColorDot = styled.i<{ $hex: string }>`
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  border-radius: 50%;
  background:
    radial-gradient(
      circle at 34% 28%,
      rgba(255, 255, 255, 0.8) 0%,
      rgba(255, 255, 255, 0.2) 24%,
      rgba(255, 255, 255, 0) 48%
    ),
    linear-gradient(
      155deg,
      rgba(255, 255, 255, 0.3) 0%,
      rgba(255, 255, 255, 0) 46%,
      rgba(0, 0, 0, 0.36) 100%
    ),
    ${({ $hex }) => $hex};
  box-shadow:
    0 0 0 1px rgba(20, 24, 31, 0.45),
    0 1px 0 1px rgba(255, 255, 255, 0.5);
`;

export const ColorName = styled.span`
  flex: 1;
`;

export const ActionList = styled.ul`
  margin-top: 8px;
  border-top: 1px solid ${rowLine};
`;

export const StatusNote = styled.p`
  padding: 10px 14px;
  font-size: 14px;
  color: ${metaColor};

  &:empty {
    display: none;
  }

`;

export const RowText = styled.span`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;

  strong,
  small {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  strong {
    font-size: 15px;
    font-weight: 700;
    line-height: 1.25;
  }

  small {
    font-size: 14px;
    line-height: 1.3;
    opacity: 0.78;
  }
`;

export const MediaRow = styled.button<{ $active: boolean }>`
  ${rowBase}
  min-height: 54px;
  padding: 0 12px;
  font-family: inherit;
  font-size: 15px;

  ${({ $active }) => $active && activeRow}

  &:active {
    ${activeRow}
  }
`;

export const TrackRow = styled.a`
  ${rowBase}
  min-height: 50px;
  padding: 0 12px 0 8px;
  font-variant-numeric: tabular-nums;

  li:nth-child(even) > & {
    background: #f1f5fa;
  }

  &&:active {
    ${activeRow}
  }
`;

export const TrackNumber = styled.span`
  width: 20px;
  flex-shrink: 0;
  text-align: right;
  font-size: 14px;
  opacity: 0.7;
`;

export const TrackTime = styled.span`
  flex-shrink: 0;
  font-size: 14px;
  opacity: 0.7;
`;

export const PlaylistMeta = styled.p`
  && {
    font-size: 13px;
    letter-spacing: -0.1px;
  }
`;

export const AquaButton = styled.a`
  position: relative;
  height: 26px;
  margin-top: 7px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  color: ${theme.colors.textLight};
  text-shadow: 0 -1px 0 rgba(10, 40, 92, 0.55);
  background: linear-gradient(
    180deg,
    #8ec2fa 0%,
    #4a93e8 48%,
    #2169d3 52%,
    #3a86e2 100%
  );
  border: 1px solid #1c4f99;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.75),
    0 1px 1px rgba(20, 28, 40, 0.18);
  touch-action: manipulation;

  &::before {
    content: '';
    position: absolute;
    inset: -9px -8px;
  }

  &:active {
    background: linear-gradient(180deg, #1c5cbd 0%, #2f78d8 50%, #4a92e6 100%);
    box-shadow: inset 0 1px 3px rgba(10, 20, 40, 0.35);
  }

  &:focus-visible {
    outline: 2px solid #1362d6;
    outline-offset: 2px;
  }
`;

export const ContactItem = styled.li<{ $active: boolean }>`
  ${rowBase}
  gap: 0;
  min-height: 54px;

  ${({ $active }) => $active && activeRow}

  a {
    flex: 1;
    min-width: 0;
    min-height: 53px;
    padding-left: 12px;
    display: flex;
    align-items: center;
    touch-action: manipulation;
  }

  button {
    width: 50px;
    height: 53px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: inherit;
    touch-action: manipulation;
  }

  svg {
    opacity: 0.85;
  }

  a:focus-visible,
  button:focus-visible {
    outline: 2px solid #5ca9ff;
    outline-offset: -4px;
  }
`;

export const CoverFlowPanel = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  touch-action: none;

  h2 {
    font-size: 19px;
  }

  h2 + p {
    margin-top: 2px;
    font-size: 15px;
  }

  h2 ~ span {
    margin-top: 2px;
    font-size: 14px;
  }
`;
