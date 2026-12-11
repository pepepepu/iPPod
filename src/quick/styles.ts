import styled, { createGlobalStyle, css, keyframes } from 'styled-components';

const ink = '#141414';
const inkSoft = '#4a4844';
const blue = '#1362d6';

const bebas = "'Cover Bebas Neue', Impact, sans-serif";
const michroma = "'Cover Michroma', sans-serif";
const orbitron = "'Cover Orbitron', sans-serif";
const body = "'Plus Jakarta Sans', Tahoma, sans-serif";

const focus = css`
  &:focus-visible {
    outline: 2px solid ${blue};
    outline-offset: 3px;
  }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const QuickGlobalStyle = createGlobalStyle`
  @font-face { font-family: 'Cover Bebas Neue'; src: url('/fonts/covers/BebasNeue.woff2') format('woff2'); font-display: swap; }
  @font-face { font-family: 'Cover Michroma'; src: url('/fonts/covers/Michroma.woff2') format('woff2'); font-display: swap; }
  @font-face { font-family: 'Cover Orbitron'; src: url('/fonts/covers/Orbitron.woff2') format('woff2'); font-weight: 400 900; font-display: swap; }
  @font-face { font-family: 'Cover Monoton'; src: url('/fonts/covers/Monoton.woff2') format('woff2'); font-display: swap; }

  html,
  body,
  #root {
    height: auto;
    min-height: 100%;
    overflow: visible;
  }

  body {
    background:
      radial-gradient(ellipse at 50% 0%, #f4f6f9 0%, #d9dfe8 45%, #b4becc 100%) fixed;
  }

  *,
  *::before,
  *::after {
    user-select: text;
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

export const Table = styled.div`
  min-height: 100dvh;
  padding: 0 20px 80px;
  font-family: ${body};
  color: ${ink};

  @media (max-width: 600px) {
    padding: 0 12px 48px;
  }
`;

export const SkipLink = styled.a`
  position: absolute;
  left: 12px;
  top: -60px;
  z-index: 10;
  padding: 8px 14px;
  background: ${ink};
  color: #fff;

  &:focus {
    top: 10px;
  }
`;

export const TopStrip = styled.div`
  max-width: 980px;
  margin: 0 auto;
  padding: 18px 0;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 0.85rem;
`;

export const BackLink = styled.a`
  font-weight: 700;
  color: ${ink};

  &:hover {
    color: ${blue};
  }

  ${focus}
`;

export const TopNote = styled.span`
  font-family: ${orbitron};
  font-size: 0.7rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #4a5160;
`;

/* ---------- Caixa de acrílico ---------- */

export const Hero = styled.header`
  max-width: 980px;
  margin: 12px auto 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  align-items: center;
  gap: 40px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

export const CaseArea = styled.div`
  position: relative;
  width: min(100%, 560px);
  padding-right: 18%;

  @media (max-width: 860px) {
    margin: 0 auto;
  }
`;

export const Disc = styled.div`
  position: absolute;
  top: 6%;
  right: 0;
  width: 78%;
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(circle, transparent 0 7%, #e8ecf2 7% 8.5%, transparent 8.5% 15%, rgba(255, 255, 255, 0.5) 15% 15.6%, transparent 15.6%),
    conic-gradient(from 30deg, #d7dde6, #f9fbff, #b9f3ff, #f4d0ff, #fff7c2, #d7dde6, #f9fbff, #c8d0dc, #d7dde6);
  box-shadow:
    inset 0 0 0 1px rgba(0, 0, 0, 0.15),
    0 10px 24px rgba(0, 0, 0, 0.25);
  display: grid;
  place-items: center;
  transition: transform 0.6s ease;

  ${CaseArea}:hover & {
    animation: ${spin} 6s linear infinite;
  }
`;

export const DiscLabel = styled.div`
  position: absolute;
  inset: 22%;
  border-radius: 50%;
  background:
    radial-gradient(circle, transparent 0 21%, rgba(255, 255, 255, 0.85) 21% 23%, transparent 23%),
    radial-gradient(circle at 35% 30%, #00f0ff 0%, #1d4ed8 45%, #090d16 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: 14%;
  color: #fff;

  span {
    font-family: 'Cover Monoton', sans-serif;
    font-size: clamp(0.9rem, 3vw, 1.5rem);
    color: #bdf7ff;
  }

  small {
    font-family: ${orbitron};
    font-size: 0.55rem;
    letter-spacing: 2px;
  }

  &::before {
    content: 'PEDRO PAULO';
    position: absolute;
    top: 16%;
    font-family: ${bebas};
    font-size: clamp(0.9rem, 2.6vw, 1.35rem);
    letter-spacing: 2px;
  }
`;

export const JewelCase = styled.div`
  position: relative;
  z-index: 1;
  aspect-ratio: 142 / 125;
  display: grid;
  grid-template-columns: 7% 1fr;
  padding: 2.2% 2.2% 2.2% 0;
  border-radius: 6px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.35), rgba(210, 220, 235, 0.25));
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow:
    inset 0 0 0 1px rgba(0, 0, 0, 0.12),
    inset 0 0 18px rgba(255, 255, 255, 0.5),
    0 30px 40px -18px rgba(10, 14, 22, 0.55),
    0 4px 10px rgba(10, 14, 22, 0.2);
`;

export const Hinge = styled.div`
  border-radius: 5px 0 0 5px;
  background:
    repeating-linear-gradient(180deg, rgba(255, 255, 255, 0.45) 0 2px, transparent 2px 6px),
    linear-gradient(90deg, #6b7380 0%, #c8ced8 40%, #8a929e 75%, #4b525d 100%);
  opacity: 0.85;
`;

export const CoverSlot = styled.div`
  overflow: hidden;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.25);
`;

export const Plastic = styled.div`
  position: absolute;
  inset: 0;
  border-radius: 6px;
  pointer-events: none;
  background:
    linear-gradient(115deg, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0.12) 22%, transparent 23%, transparent 62%, rgba(255, 255, 255, 0.18) 63%, rgba(255, 255, 255, 0) 80%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.25), transparent 6%);
`;

export const ShopSticker = styled.div`
  position: absolute;
  z-index: 2;
  right: 5%;
  top: 6%;
  width: 22%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #ffe14d;
  border: 2px solid #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.25);
  transform: rotate(14deg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #c4001d;
  line-height: 1;
  text-align: center;

  strong {
    font-family: ${bebas};
    font-size: clamp(1rem, 3.4vw, 1.7rem);
    font-weight: 400;
  }

  span {
    font-family: ${body};
    font-size: clamp(0.55rem, 1.6vw, 0.78rem);
    font-weight: 800;
    text-transform: uppercase;
  }
`;

/* Etiqueta de prateleira com o título real (h1) */
export const ShelfTag = styled.div`
  position: relative;
  padding: 22px 22px 20px;
  background: #fff;
  border-top: 6px solid ${blue};
  box-shadow: 0 10px 24px rgba(10, 14, 22, 0.15);

  &::before {
    content: '';
    position: absolute;
    top: 10px;
    right: 14px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #d9dfe8;
    box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.3);
  }
`;

export const ShelfKicker = styled.p`
  font-family: ${orbitron};
  font-size: 0.68rem;
  letter-spacing: 2px;
  color: #5a6578;
`;

export const ShelfTitle = styled.h1`
  margin-top: 6px;
  font-family: ${bebas};
  font-weight: 400;
  font-size: 2.8rem;
  line-height: 0.95;

  span {
    display: block;
    margin-top: 6px;
    font-family: ${body};
    font-size: 0.95rem;
    font-weight: 700;
    line-height: 1.3;
    color: ${blue};
  }
`;

export const ShelfMeta = styled.p`
  margin-top: 10px;
  font-size: 0.85rem;
  color: ${inkSoft};
`;

export const ShelfLinks = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  margin-top: 14px;
  font-size: 0.9rem;
  font-weight: 700;
`;

export const PrintLink = styled.a`
  color: inherit;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;

  &:hover {
    color: ${blue};
  }

  ${focus}
`;

/* ---------- Encarte ---------- */

export const Booklet = styled.main`
  max-width: 980px;
  margin: 72px auto 0;
  display: flex;
  flex-direction: column;
  gap: 56px;

  &:focus {
    outline: none;
  }
`;

export const Spread = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  box-shadow:
    0 2px 3px rgba(0, 0, 0, 0.12),
    0 26px 40px -20px rgba(10, 14, 22, 0.5);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

export const Page = styled.div<{ $paper?: string; $bleed?: boolean }>`
  position: relative;
  /* páginas quadradas: a altura mínima é a largura da página */
  min-height: calc(min(980px, 100vw - 40px) / 2);
  min-width: 0;
  padding: ${({ $bleed }) => ($bleed ? '8%' : '9% 9% 12%')};
  background: ${({ $paper }) => $paper ?? '#111'};
  display: ${({ $bleed }) => ($bleed ? 'grid' : 'block')};
  place-items: ${({ $bleed }) => ($bleed ? 'center' : 'normal')};

  /* sombra da dobra do encarte */
  &:first-child::after,
  &:last-child::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 28px;
    pointer-events: none;
  }

  &:first-child::after {
    right: 0;
    background: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.14));
  }

  &:last-child::before {
    left: 0;
    background: linear-gradient(90deg, rgba(0, 0, 0, 0.12), transparent);
  }

  @media (max-width: 760px) {
    min-height: 0;
    padding: ${({ $bleed }) => ($bleed ? '10% 10% 14%' : '32px 22px 44px')};

    &:first-child::after,
    &:last-child::before {
      display: none;
    }
  }
`;

export const PageKicker = styled.p`
  font-family: ${michroma};
  font-size: 0.62rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #6b6760;
`;

export const PageTitle = styled.h2`
  margin: 4px 0 14px;
  font-family: ${bebas};
  font-weight: 400;
  font-size: 2.4rem;
  line-height: 1;
`;

export const Note = styled.p`
  margin-top: 12px;
  font-size: 0.92rem;
  line-height: 1.6;
  color: ${inkSoft};
`;

export const NoteLabel = styled.strong`
  display: block;
  font-size: 0.78rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: ${ink};
`;

export const CreditList = styled.ul`
  li + li {
    margin-top: 12px;
  }

  h3 {
    font-size: 0.95rem;
    font-weight: 800;
  }

  p {
    font-size: 0.86rem;
    line-height: 1.5;
    color: ${inkSoft};
  }
`;

export const Small = styled.span`
  display: block;
  margin-top: 2px;
  font-size: 0.74rem;
  line-height: 1.45;
  color: #6b6760;
`;

export const PageNumber = styled.span<{ $light?: boolean }>`
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.7rem;
  color: ${({ $light }) => ($light ? 'rgba(255,255,255,0.75)' : '#8a857c')};
`;

export const TrackList = styled.ol`
  margin-top: 14px;
  border-top: 1px solid ${ink};

  li {
    padding: 10px 0;
    border-bottom: 1px solid rgba(20, 20, 20, 0.15);
  }
`;

export const TrackHead = styled.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 8px;

  h3 {
    font-size: 0.98rem;
    font-weight: 800;
  }
`;

export const TrackNo = styled.span`
  font-weight: 800;
  color: ${blue};
`;

export const TrackWhere = styled.span`
  font-size: 0.74rem;
  color: #6b6760;
`;

export const TrackText = styled.p`
  margin-top: 2px;
  font-size: 0.85rem;
  line-height: 1.5;
  color: ${inkSoft};
`;

export const TrackFoot = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 12px;
  margin-top: 4px;
  font-size: 0.8rem;
  font-weight: 700;

  ${Small} {
    flex: 1 1 100%;
  }
`;

export const PrintedArt = styled.div`
  width: 100%;
  max-width: 400px;
  aspect-ratio: 1;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
`;

/* ---------- Contracapa / bandeja ---------- */

export const TrayCard = styled.section`
  display: grid;
  grid-template-columns: 34px 1fr 34px;
  background: #f6f3ec;
  box-shadow:
    0 2px 3px rgba(0, 0, 0, 0.12),
    0 26px 40px -20px rgba(10, 14, 22, 0.5);

  @media (max-width: 600px) {
    grid-template-columns: 22px 1fr 22px;
  }
`;

export const Spine = styled.div<{ $right?: boolean }>`
  display: flex;
  justify-content: space-between;
  padding: 18px 0;
  writing-mode: vertical-rl;
  transform: ${({ $right }) => ($right ? 'none' : 'rotate(180deg)')};
  background: linear-gradient(90deg, #090d16, #1d4ed8);
  color: #fff;
  font-family: ${bebas};
  font-size: 1.05rem;
  letter-spacing: 3px;

  @media (max-width: 600px) {
    font-size: 0.8rem;
  }
`;

export const TrayBody = styled.div`
  padding: 32px 36px 24px;
  border-left: 1px dashed rgba(0, 0, 0, 0.18);
  border-right: 1px dashed rgba(0, 0, 0, 0.18);

  @media (max-width: 600px) {
    padding: 24px 16px 18px;
  }
`;

export const TrayColumns = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 32px;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

export const TrayTracks = styled.ol`
  columns: 1;
  font-size: 0.9rem;

  li {
    display: flex;
    gap: 10px;
    padding: 3px 0;
  }

  li span {
    min-width: 22px;
    font-weight: 800;
    color: ${blue};
  }
`;

export const TrayContact = styled.div`
  p {
    font-size: 0.92rem;
    line-height: 1.55;
    color: ${inkSoft};
  }
`;

export const MailLink = styled.a`
  display: inline-block;
  margin-top: 14px;
  font-size: clamp(1rem, 3.6vw, 1.35rem);
  font-weight: 800;
  color: ${ink};
  word-break: break-all;
  background: linear-gradient(transparent 60%, #ffe14d 60%);

  &:hover {
    color: ${blue};
  }

  ${focus}
`;

export const TrayFooter = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 20px;
  margin-top: 28px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const BarcodeBox = styled.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6px 8px 2px;
  background: #fff;
  font-size: 0.62rem;
  letter-spacing: 1.5px;
`;

export const Legal = styled.div`
  font-size: 0.72rem;
  line-height: 1.5;
  color: #6b6760;

  p + p {
    margin-top: 4px;
  }
`;
