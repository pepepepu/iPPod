import styled, { createGlobalStyle, css } from 'styled-components';
import {
  aluminumPressed,
  aluminumSurface,
} from '../components/HudPrimitives/styles';

const desk = '#e6e6e3';
const paper = '#f4f2ec';
const ink = '#171715';
const inkSoft = '#615f59';
const hairline = 'rgba(23, 23, 21, 0.14)';
const accent = '#1b57c9';
const accentWash = 'rgba(27, 87, 201, 0.07)';

const grotesk = "'Helvetica Neue', Helvetica, 'Inter', Arial, sans-serif";
const mono =
  "'SF Mono', ui-monospace, 'IBM Plex Mono', Menlo, Consolas, monospace";

const topBarHeight = 60;

const paperGrain = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.09 0 0 0 0 0.09 0 0 0 0 0.08 0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>",
)}")`;

const deskGrain = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='d'><feTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.1 0 0 0 0 0.1 0 0 0 0 0.09 0 0 0 0.4 0'/></filter><rect width='100%' height='100%' filter='url(#d)'/></svg>",
)}")`;

const focusRing = css`
  &:focus-visible {
    outline: 2px solid ${accent};
    outline-offset: 3px;
  }
`;

export const QuickGlobalStyle = createGlobalStyle`
  html,
  body,
  #root {
    height: auto;
    min-height: 100%;
    overflow: visible;
  }

  html {
    scroll-padding-top: ${topBarHeight + 24}px;
  }

  body {
    background-color: ${desk};
    color: ${ink};
  }

  *,
  *::before,
  *::after {
    user-select: text;
  }

  ::selection {
    background: rgba(27, 87, 201, 0.18);
    color: ${ink};
  }

  @media (prefers-reduced-motion: no-preference) {
    html {
      scroll-behavior: smooth;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
    }
  }
`;

export const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
`;

export const Desk = styled.div`
  position: relative;
  min-height: 100dvh;
  padding-bottom: 96px;
  font-family: ${grotesk};
  font-size: 15px;
  line-height: 1.55;
  color: ${ink};
  font-synthesis: none;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  &::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background-image: ${deskGrain};
    opacity: 0.18;
  }

  @media (max-width: 720px) {
    padding-bottom: 48px;
  }
`;

export const SkipLink = styled.a`
  position: absolute;
  left: 12px;
  top: -60px;
  z-index: 40;
  padding: 8px 14px;
  background: ${ink};
  color: ${paper};
  font-weight: 600;

  &:focus {
    top: 10px;
  }
`;

export const TopBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 30;
  height: ${topBarHeight}px;
  background: rgba(230, 230, 227, 0.88);
  backdrop-filter: saturate(1.1) blur(10px);
  -webkit-backdrop-filter: saturate(1.1) blur(10px);
  border-bottom: 1px solid ${hairline};
`;

export const TopBarInner = styled.div`
  height: 100%;
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 20px;

  @media (max-width: 720px) {
    padding: 0 14px;
    gap: 10px;
  }
`;

export const BackButton = styled.a`
  ${aluminumSurface}
  height: 32px;
  padding: 0 14px 0 12px;
  border-radius: 5px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  justify-self: start;
  font-size: 12.5px;
  font-weight: 600;
  color: ${ink};
  text-decoration: none;
  white-space: nowrap;
  transition:
    transform 0.08s ease,
    border-color 0.15s ease;

  &:hover {
    border-color: #85847e;
  }

  &:active {
    transform: translateY(1px);
    ${aluminumPressed}
  }

  ${focusRing}
`;

export const BackPrefix = styled.span`
  @media (max-width: 520px) {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
  }
`;

export const SectionNav = styled.nav`
  display: flex;
  justify-content: center;
  gap: 22px;
  min-width: 0;

  a {
    position: relative;
    padding: 6px 0;
    font-size: 12.5px;
    font-weight: 500;
    color: ${inkSoft};
    text-decoration: none;
    white-space: nowrap;
    transition: color 0.15s ease;

    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 2px;
      height: 1px;
      background: ${accent};
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.2s ease;
    }

    &:hover {
      color: ${accent};
    }

    &:hover::after {
      transform: scaleX(1);
    }

    ${focusRing}
  }

  @media (max-width: 1080px) {
    gap: 12px;
  }

  @media (max-width: 940px) {
    display: none;
  }
`;

export const QuickLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;
  justify-self: end;

  @media (max-width: 940px) {
    grid-column: 3;
  }
`;

export const BarLink = styled.a`
  height: 32px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border-radius: 4px;
  font-size: 12.5px;
  font-weight: 600;
  color: ${ink};
  text-decoration: none;
  white-space: nowrap;
  transition:
    color 0.15s ease,
    background-color 0.15s ease;

  &:hover {
    color: ${accent};
    background: ${accentWash};
  }

  ${focusRing}

  @media (max-width: 520px) {
    padding: 0 6px;
    font-size: 12px;
  }

  @media (max-width: 380px) {
    padding: 0 3px;
  }
`;

export const Booklet = styled.main`
  max-width: 1120px;
  margin: 0 auto;
  padding: 48px 24px 0;
  display: flex;
  flex-direction: column;
  gap: 56px;
  outline: none;

  @media (max-width: 720px) {
    padding: 20px 12px 0;
    gap: 28px;
  }
`;

const paperSheet = css`
  position: relative;
  background-color: ${paper};
  border: 1px solid rgba(23, 23, 21, 0.1);
  box-shadow:
    0 1px 1px rgba(23, 23, 21, 0.05),
    0 6px 14px -6px rgba(23, 23, 21, 0.14),
    0 26px 48px -24px rgba(23, 23, 21, 0.22);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    background-image: ${paperGrain};
    opacity: 0.07;
    mix-blend-mode: multiply;
  }
`;

export const Spread = styled.section`
  ${paperSheet}
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 640px;
  scroll-margin-top: ${topBarHeight + 24}px;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 64px;
    transform: translateX(-50%);
    pointer-events: none;
    background: linear-gradient(
      90deg,
      rgba(23, 23, 21, 0) 0%,
      rgba(23, 23, 21, 0.035) 38%,
      rgba(23, 23, 21, 0.11) 49.4%,
      rgba(244, 242, 236, 0.7) 50.2%,
      rgba(23, 23, 21, 0.05) 52%,
      rgba(23, 23, 21, 0.02) 64%,
      rgba(23, 23, 21, 0) 100%
    );
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    min-height: 0;
    background: transparent;
    border: 0;
    box-shadow: none;
    gap: 20px;

    &::before,
    &::after {
      display: none;
    }
  }
`;

export const Page = styled.div<{ $side: 'left' | 'right' }>`
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: ${({ $side }) =>
    $side === 'left' ? '52px 64px 40px 56px' : '52px 56px 40px 64px'};

  @media (max-width: 1040px) {
    padding: ${({ $side }) =>
      $side === 'left' ? '44px 44px 34px 40px' : '44px 40px 34px 44px'};
  }

  @media (max-width: 900px) {
    ${paperSheet}
    padding: 36px 28px 28px;
  }

  @media (max-width: 480px) {
    padding: 28px 20px 22px;
  }
`;

export const Mono = styled.span`
  font-family: ${mono};
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  font-variant-numeric: tabular-nums;
  color: ${inkSoft};
`;

export const Label = styled.span`
  display: block;
  font-family: ${mono};
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${inkSoft};
`;

export const Meta = styled.span`
  display: block;
  margin-top: 6px;
  font-size: 12.5px;
  color: ${inkSoft};
`;

export const CoverTop = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding-bottom: 14px;
  border-bottom: 1px solid ${hairline};
`;

export const CoverMark = styled.span`
  display: inline-block;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1;
  color: ${ink};
  transform: rotate(90deg) translateX(4px);
`;

export const CoverMain = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 120px 0 56px;

  @media (max-width: 900px) {
    padding: 88px 0 40px;
  }
`;

export const CoverName = styled.h1`
  font-size: clamp(56px, 8.4vw, 104px);
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: -0.045em;
  color: ${ink};
  max-width: 6.5ch;
`;

export const CoverRole = styled.p`
  margin-top: 22px;
  font-size: clamp(17px, 1.6vw, 20px);
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: ${ink};
  max-width: 26ch;
`;

export const CoverRule = styled.hr`
  width: 56px;
  margin: 24px 0 18px;
  border: 0;
  border-top: 1px solid ${ink};
`;

export const CoverStatement = styled.p`
  max-width: 38ch;
  font-size: 15px;
  line-height: 1.55;
  color: ${inkSoft};
`;

export const CoverFoot = styled.div`
  display: flex;
  flex-direction: column;
`;

export const CoverFootGrid = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 0.6fr 1.6fr;
  gap: 16px;
  padding-top: 14px;
  border-top: 1px solid ${hairline};
  font-size: 13px;

  > div {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  ${Mono} {
    color: ${ink};
    font-size: 11.5px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr 1fr;

    > div:last-child {
      grid-column: 1 / -1;
    }
  }
`;

export const PageFoot = styled.footer`
  margin-top: auto;
  padding-top: 28px;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  font-size: 11.5px;
  color: ${inkSoft};

  > span:first-child {
    min-width: 0;
  }
`;

export const Folio = styled.span`
  flex-shrink: 0;
  font-family: ${mono};
  font-size: 10.5px;
  letter-spacing: 0.08em;
  font-variant-numeric: tabular-nums;
  color: ${inkSoft};
`;

export const PageKicker = styled.h2`
  padding-bottom: 12px;
  border-bottom: 1px solid ${ink};
  font-family: ${mono};
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${ink};
`;

export const NoteList = styled.dl`
  display: flex;
  flex-direction: column;
`;

export const NoteRow = styled.div`
  display: grid;
  grid-template-columns: 112px 1fr;
  gap: 20px;
  padding: 16px 0;
  border-bottom: 1px solid ${hairline};

  dt {
    padding-top: 3px;
  }

  p {
    font-size: 15px;
    line-height: 1.55;
    color: ${ink};
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 6px;
  }
`;

export const BlockTitle = styled.h3`
  margin-top: 34px;
  padding-bottom: 10px;
  border-bottom: 1px solid ${ink};
  font-family: ${mono};
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${ink};
`;

export const CreditsList = styled.dl`
  display: flex;
  flex-direction: column;
`;

export const CreditRow = styled.div`
  display: grid;
  grid-template-columns: 132px 1fr;
  gap: 20px;
  padding: 11px 0;
  border-bottom: 1px solid ${hairline};
  font-size: 13.5px;
  line-height: 1.45;

  dt {
    font-weight: 700;
    color: ${ink};
  }

  dd {
    text-align: right;
    color: ${inkSoft};
  }

  dd span {
    white-space: nowrap;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 2px;

    dd {
      text-align: left;
    }
  }
`;

export const ContactBlock = styled.div`
  padding-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const EmailLine = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
`;

export const EmailText = styled.a`
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${ink};
  text-decoration: none;
  overflow-wrap: anywhere;
  border-bottom: 1px solid ${hairline};
  transition:
    color 0.15s ease,
    border-color 0.15s ease;

  &:hover {
    color: ${accent};
    border-color: ${accent};
  }

  ${focusRing}
`;

export const InlineLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 22px;
`;

export const InlineLink = styled.a`
  font-size: 13.5px;
  font-weight: 600;
  color: ${ink};
  text-decoration: underline;
  text-decoration-color: rgba(23, 23, 21, 0.3);
  text-underline-offset: 4px;
  text-decoration-thickness: 1px;
  transition:
    color 0.15s ease,
    text-decoration-color 0.15s ease;

  &:hover {
    color: ${accent};
    text-decoration-color: ${accent};
  }

  ${focusRing}
`;

const actionBase = css`
  min-height: 36px;
  padding: 0 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border: 1px solid rgba(23, 23, 21, 0.5);
  border-radius: 3px;
  background: transparent;
  font-family: ${grotesk};
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  color: ${ink};
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    color 0.15s ease,
    border-color 0.15s ease,
    background-color 0.15s ease;

  &:hover {
    color: ${accent};
    border-color: ${accent};
    background: ${accentWash};
  }

  &:active {
    background: rgba(27, 87, 201, 0.12);
  }

  ${focusRing}
`;

export const ActionLink = styled.a`
  ${actionBase}
`;

export const ActionButton = styled.button<{
  $compact?: boolean;
  $done?: boolean;
}>`
  ${actionBase}
  min-height: ${({ $compact }) => ($compact ? '32px' : '36px')};
  padding: ${({ $compact }) => ($compact ? '0 12px' : '0 14px')};
  font-size: ${({ $compact }) => ($compact ? '12.5px' : '13px')};
  color: ${({ $done }) => ($done ? accent : ink)};
  border-color: ${({ $done }) => ($done ? accent : 'rgba(23, 23, 21, 0.5)')};
`;

export const SectionOpening = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

export const SectionIndex = styled.span`
  display: block;
  margin-left: -0.06em;
  font-size: clamp(120px, 17vw, 210px);
  font-weight: 700;
  line-height: 0.8;
  letter-spacing: -0.06em;
  font-variant-numeric: tabular-nums;
  color: ${ink};
`;

export const SectionTitle = styled.h2`
  margin-top: 40px;
  padding: 14px 0 0;
  border-top: 1px solid ${ink};
  font-size: clamp(30px, 3.4vw, 42px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.025em;
  text-transform: uppercase;
  color: ${ink};
`;

export const SectionLede = styled.p`
  margin-top: 20px;
  max-width: 36ch;
  font-size: 16px;
  line-height: 1.55;
  color: ${inkSoft};
`;

export const SpecTable = styled.dl`
  margin-top: 48px;
  border-top: 1px solid ${ink};

  > div {
    display: grid;
    grid-template-columns: 96px 1fr;
    gap: 16px;
    padding: 9px 0;
    border-bottom: 1px solid ${hairline};
  }

  dt {
    font-family: ${mono};
    font-size: 10.5px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${inkSoft};
    padding-top: 2px;
  }

  dd {
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: ${ink};
  }
`;

export const TrackList = styled.ol`
  list-style: none;
  display: flex;
  flex-direction: column;
`;

export const Track = styled.li<{ $highlighted: boolean }>`
  position: relative;
  padding: 22px 0 24px;
  border-bottom: 1px solid ${hairline};
  scroll-margin-top: ${topBarHeight + 28}px;

  &::before {
    content: '';
    position: absolute;
    inset: 0 -14px;
    pointer-events: none;
    background: ${accentWash};
    border-left: 2px solid ${accent};
    opacity: ${({ $highlighted }) => ($highlighted ? 1 : 0)};
    transition: opacity ${({ $highlighted }) => ($highlighted ? '0.2s' : '0.9s')}
      ease;
  }

  @media (max-width: 480px) {
    &::before {
      inset: 0 -10px;
    }
  }
`;

export const TrackHead = styled.div`
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 12px;
`;

export const TrackNumber = styled.span`
  font-family: ${mono};
  font-size: 12px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
  color: ${inkSoft};
`;

export const TrackTitle = styled.h3`
  font-size: 21px;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: ${ink};
  overflow-wrap: anywhere;
`;

export const TrackPartner = styled.span`
  font-size: 12px;
  font-weight: 500;
  text-align: right;
  color: ${inkSoft};
  white-space: nowrap;

  @media (max-width: 480px) {
    grid-column: 2 / -1;
    text-align: left;
    white-space: normal;
  }
`;

export const TrackBody = styled.div`
  padding-left: 46px;

  @media (max-width: 480px) {
    padding-left: 0;
  }
`;

export const TrackKind = styled.p`
  margin-top: 4px;
  font-size: 12.5px;
  font-weight: 600;
  color: ${inkSoft};
`;

export const TrackText = styled.p`
  margin-top: 8px;
  max-width: 52ch;
  font-size: 14.5px;
  line-height: 1.55;
  color: ${ink};
`;

export const TrackHighlights = styled.dl`
  margin-top: 12px;
  max-width: 52ch;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13.5px;
  line-height: 1.5;

  > div {
    display: grid;
    grid-template-columns: 84px 1fr;
    gap: 12px;
  }

  dt {
    font-weight: 600;
    color: ${inkSoft};
  }

  dd {
    min-width: 0;
    color: ${ink};
  }
`;

export const TrackStack = styled.p`
  margin-top: 10px;
  font-family: ${mono};
  font-size: 11px;
  letter-spacing: 0.02em;
  color: ${inkSoft};
`;

export const TrackActions = styled.div`
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const TrayCard = styled.section`
  ${paperSheet}
  display: grid;
  grid-template-columns: 34px 1fr 34px;
  scroll-margin-top: ${topBarHeight + 24}px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr auto;
  }
`;

export const Spine = styled.div<{ $side: 'left' | 'right' }>`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px 0;
  writing-mode: vertical-rl;
  transform: ${({ $side }) => ($side === 'left' ? 'rotate(180deg)' : 'none')};
  font-family: ${mono};
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${ink};
  background: linear-gradient(
    90deg,
    rgba(23, 23, 21, 0.035) 0%,
    rgba(23, 23, 21, 0) 40%,
    rgba(23, 23, 21, 0) 60%,
    rgba(23, 23, 21, 0.035) 100%
  );
  border-left: 1px solid ${hairline};
  border-right: 1px solid ${hairline};
  box-shadow: ${({ $side }) =>
    $side === 'left'
      ? 'inset 1px 0 0 rgba(244, 242, 236, 0.8)'
      : 'inset -1px 0 0 rgba(244, 242, 236, 0.8)'};

  @media (max-width: 720px) {
    writing-mode: horizontal-tb;
    transform: none;
    padding: 10px 20px;
    border-left: 0;
    border-right: 0;
    border-top: ${({ $side }) =>
      $side === 'right' ? `1px solid ${hairline}` : '0'};
    border-bottom: ${({ $side }) =>
      $side === 'left' ? `1px solid ${hairline}` : '0'};
    background: linear-gradient(
      180deg,
      rgba(23, 23, 21, 0.03) 0%,
      rgba(23, 23, 21, 0) 50%,
      rgba(23, 23, 21, 0.03) 100%
    );
    box-shadow: none;
  }
`;

export const TrayBody = styled.div`
  min-width: 0;
  padding: 44px 52px 32px;
  display: flex;
  flex-direction: column;

  @media (max-width: 720px) {
    padding: 28px 20px 24px;
  }
`;

export const TrayHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 14px;
  border-bottom: 1px solid ${ink};
`;

export const TrayTitle = styled.h2`
  font-size: clamp(30px, 3.4vw, 42px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.025em;
  text-transform: uppercase;
  color: ${ink};
`;

export const TrayColumns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 56px;
  padding-top: 8px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 36px;
  }
`;

export const TrayTracks = styled.ol`
  list-style: none;
  display: flex;
  flex-direction: column;
`;

export const TrayTrackLink = styled.a`
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 12px;
  padding: 10px 6px 10px 0;
  border-bottom: 1px solid ${hairline};
  color: ${ink};
  text-decoration: none;
  transition:
    color 0.15s ease,
    background-color 0.15s ease;

  .title {
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  .section {
    font-size: 12px;
    color: ${inkSoft};
    white-space: nowrap;
  }

  &:hover {
    color: ${accent};
    background: ${accentWash};
  }

  &:hover .section,
  &:hover ${TrackNumber} {
    color: ${accent};
  }

  ${focusRing}
`;

export const TrayContact = styled.section`
  display: flex;
  flex-direction: column;
  padding-top: 18px;

  ${PageKicker} {
    margin-bottom: 16px;
  }
`;

export const TrayMessage = styled.p`
  font-size: 15px;
  line-height: 1.55;
  color: ${inkSoft};
`;

export const TrayEmail = styled.a`
  margin-top: 22px;
  font-size: clamp(18px, 2vw, 22px);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.2;
  color: ${ink};
  text-decoration: none;
  overflow-wrap: anywhere;
  padding-bottom: 10px;
  border-bottom: 1px solid ${ink};
  transition:
    color 0.15s ease,
    border-color 0.15s ease;

  &:hover {
    color: ${accent};
    border-color: ${accent};
  }

  ${focusRing}
`;

export const TrayActions = styled.div`
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const TrayFooter = styled.footer`
  margin-top: 48px;
  padding-top: 20px;
  border-top: 1px solid ${hairline};
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: end;
  gap: 32px;

  ${BackButton} {
    justify-self: end;
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 20px;

    ${BackButton} {
      justify-self: start;
    }
  }
`;

export const Barcode = styled.div`
  justify-self: start;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 10px 6px;
  background: #faf9f5;
  border: 1px solid ${hairline};

  svg {
    display: block;
    fill: ${ink};
    shape-rendering: crispEdges;
  }

  ${Mono} {
    font-size: 10px;
    letter-spacing: 0.14em;
    color: ${ink};
  }
`;

export const Legal = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  line-height: 1.5;
  color: ${inkSoft};
`;
