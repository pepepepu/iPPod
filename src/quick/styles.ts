import styled, { createGlobalStyle, css } from 'styled-components';

// Paleta do encarte: papel, tinta e o azul de seleção do LCD do iPPod.
const ink = '#151515';
const inkSoft = '#4b4a47';
const paper = '#f3f0e8';
const blue = '#1362d6';
const pink = '#e4007c';

const display = "'Encarte Bebas', Impact, 'Arial Narrow', sans-serif";
const typewriter = "'Encarte Typewriter', 'Courier New', monospace";
const lcd = "'Encarte VT323', monospace";
const body = "'Plus Jakarta Sans', 'Tahoma', sans-serif";

const focus = css`
  &:focus-visible {
    outline: 2px solid ${blue};
    outline-offset: 3px;
  }
`;

export const QuickGlobalStyle = createGlobalStyle`
  @font-face {
    font-family: 'Encarte Bebas';
    src: url('/fonts/covers/BebasNeue.woff2') format('woff2');
    font-display: swap;
  }

  @font-face {
    font-family: 'Encarte Typewriter';
    src: url('/fonts/covers/SpecialElite.woff2') format('woff2');
    font-display: swap;
  }

  @font-face {
    font-family: 'Encarte VT323';
    src: url('/fonts/covers/VT323.woff2') format('woff2');
    font-display: swap;
  }

  html,
  body,
  #root {
    height: auto;
    min-height: 100%;
    overflow: visible;
  }

  body {
    background: #c9ccd1;
  }

  *,
  *::before,
  *::after {
    user-select: text;
  }

  ::selection {
    background: ${blue};
    color: #fff;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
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

export const Page = styled.div`
  min-height: 100dvh;
  padding: 0 16px 56px;
  font-family: ${body};
  color: ${ink};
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
  max-width: 900px;
  margin: 0 auto;
  padding: 18px 4px 14px;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
`;

export const BackLink = styled.a`
  font-family: ${typewriter};
  font-size: 0.95rem;
  color: ${ink};

  &:hover {
    text-decoration: underline;
  }

  ${focus}
`;

export const Catalog = styled.span`
  font-family: ${lcd};
  font-size: 1.05rem;
  letter-spacing: 1px;
  color: #55585e;
`;

/* A folha do encarte */
export const Sheet = styled.main`
  position: relative;
  max-width: 900px;
  margin: 0 auto;
  padding: 56px 64px 40px;
  background: ${paper};
  box-shadow:
    0 1px 0 #fff inset,
    0 2px 2px rgba(0, 0, 0, 0.06),
    0 18px 40px -12px rgba(0, 0, 0, 0.35);


  &:focus {
    outline: none;
  }

  @media (max-width: 700px) {
    padding: 36px 22px 28px;
  }
`;

/* ---------- Capa ---------- */

export const Cover = styled.header`
  position: relative;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  column-gap: 48px;
  padding-bottom: 48px;
  border-bottom: 2px solid ${ink};

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

export const Name = styled.h1`
  grid-row: span 2;
  font-family: ${display};
  font-weight: 400;
  font-size: clamp(5.2rem, 17vw, 10.5rem);
  line-height: 0.82;
  letter-spacing: -1px;

  span {
    display: block;
  }

  span:last-of-type {
    padding-left: 0.5em;
  }

  @media (max-width: 760px) {
    grid-row: auto;
  }
`;

export const Role = styled.p`
  grid-column: 1;
  margin-top: 18px;
  font-family: ${typewriter};
  font-size: 1.05rem;

  em {
    font-style: normal;
    color: ${blue};
  }
`;

export const Notes = styled.div`
  grid-column: 2;
  grid-row: 1 / span 3;
  align-self: end;
  font-size: 1rem;
  line-height: 1.65;
  color: ${inkSoft};

  p + p {
    margin-top: 12px;
  }

  @media (max-width: 760px) {
    grid-column: 1;
    grid-row: auto;
    margin-top: 28px;
  }
`;

export const Hello = styled.p`
  font-family: ${typewriter};
  font-size: 1.35rem;
  color: ${ink};
`;

export const QuickContact = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 18px;
  margin-top: 18px !important;
`;

export const Marker = styled.a`
  font-weight: 700;
  color: ${ink};
  background: linear-gradient(transparent 55%, rgba(19, 98, 214, 0.28) 55%, rgba(19, 98, 214, 0.28) 92%, transparent 92%);
  word-break: break-all;

  &:hover {
    background: linear-gradient(transparent 0%, rgba(19, 98, 214, 0.28) 0%);
  }

  ${focus}
`;

export const PlainLink = styled.a`
  color: ${ink};
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;

  &:hover {
    color: ${blue};
    text-decoration-thickness: 2px;
  }

  ${focus}
`;

export const Stamp = styled.p`
  position: absolute;
  top: -30px;
  right: -18px;
  padding: 4px 10px 2px;
  border: 2px solid ${blue};
  border-radius: 3px;
  font-family: ${display};
  font-size: 1.4rem;
  letter-spacing: 2px;
  color: ${blue};
  transform: rotate(6deg);
  opacity: 0.8;

  @media (max-width: 700px) {
    top: -22px;
    right: -6px;
    font-size: 1.1rem;
  }
`;

export const Sticker = styled.p`
  position: absolute;
  left: 38%;
  bottom: -46px;
  width: 96px;
  height: 96px;
  display: grid;
  place-items: center;
  padding: 14px;
  border-radius: 50%;
  background: ${pink};
  color: #fff;
  font-family: ${display};
  font-size: 1.3rem;
  line-height: 0.95;
  text-align: center;
  letter-spacing: 0.5px;
  transform: rotate(-12deg);
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.2);

  @media (max-width: 760px) {
    left: auto;
    right: 0;
    bottom: -44px;
    width: 84px;
    height: 84px;
    font-size: 1.15rem;
  }
`;

/* ---------- Blocos ---------- */

export const Block = styled.section`
  margin-top: 56px;
`;

export const BlockTitle = styled.h2`
  font-family: ${display};
  font-weight: 400;
  font-size: 2.6rem;
  line-height: 1;
  letter-spacing: 0.5px;
`;

export const Aside = styled.p`
  margin-top: 4px;
  font-family: ${typewriter};
  font-size: 0.95rem;
  color: ${inkSoft};
`;

export const Disc = styled.section`
  margin-top: 36px;
`;

export const DiscHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${ink};
`;

export const DiscCover = styled.div<{ $tilt: number }>`
  flex-shrink: 0;
  width: 72px;
  aspect-ratio: 1;
  transform: rotate(${({ $tilt }) => $tilt}deg);
  box-shadow: 2px 3px 0 rgba(0, 0, 0, 0.18);
`;

export const DiscKicker = styled.p`
  font-family: ${lcd};
  font-size: 1.05rem;
  color: ${inkSoft};
`;

export const DiscTitle = styled.h3`
  font-family: ${display};
  font-weight: 400;
  font-size: 1.9rem;
  line-height: 1;
`;

export const DiscCredits = styled.p`
  font-size: 0.88rem;
  font-style: italic;
  color: ${inkSoft};
`;

export const Tracklist = styled.ol``;

export const TrackRow = styled.li`
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr) auto;
  gap: 4px 16px;
  padding: 16px 0;
  border-bottom: 1px dashed rgba(21, 21, 21, 0.3);

  @media (max-width: 600px) {
    grid-template-columns: 28px minmax(0, 1fr);
  }
`;

export const TrackNo = styled.span`
  font-family: ${lcd};
  font-size: 1.3rem;
  line-height: 1.1;
  color: ${blue};
`;

export const TrackName = styled.h4`
  display: inline;
  font-size: 1.08rem;
  font-weight: 700;
`;

export const TrackWhere = styled.span`
  margin-left: 10px;
  font-size: 0.82rem;
  color: ${inkSoft};

  &::before {
    content: '— ';
  }
`;

export const TrackDesc = styled.p`
  margin-top: 4px;
  max-width: 58ch;
  font-size: 0.95rem;
  line-height: 1.55;
  color: ${inkSoft};
`;

export const TrackTags = styled.p`
  margin-top: 6px;
  font-family: ${lcd};
  font-size: 1rem;
  color: #6b6a66;
`;

export const TrackLinks = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  font-size: 0.9rem;
  white-space: nowrap;

  @media (max-width: 600px) {
    grid-column: 2;
    flex-direction: row;
    gap: 16px;
    margin-top: 6px;
  }
`;

/* ---------- Créditos ---------- */

export const CreditsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 48px;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

export const CreditsLead = styled.p`
  margin-top: 10px;
  font-family: ${typewriter};
`;

export const CreditList = styled.ul`
  margin-top: 10px;

  li {
    padding: 10px 0;
    border-bottom: 1px dashed rgba(21, 21, 21, 0.3);
    font-size: 0.95rem;
    line-height: 1.5;
    color: ${inkSoft};
  }

  strong {
    display: block;
    color: ${ink};
  }
`;

/* ---------- Contato ---------- */

export const ContactLine = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 18px;
  margin-top: 12px;
`;

export const BigMail = styled.a`
  font-size: clamp(1.15rem, 4.2vw, 2.1rem);
  font-weight: 700;
  letter-spacing: -0.5px;
  line-height: 1.2;
  color: ${ink};
  word-break: break-all;
  background: linear-gradient(transparent 62%, rgba(228, 0, 124, 0.25) 62%, rgba(228, 0, 124, 0.25) 90%, transparent 90%);

  &:hover {
    color: ${pink};
  }

  ${focus}
`;

/* ---------- Rodapé ---------- */

export const Colophon = styled.footer`
  display: flex;
  gap: 28px;
  align-items: flex-start;
  margin-top: 64px;
  padding-top: 20px;
  border-top: 2px solid ${ink};
  font-size: 0.88rem;
  line-height: 1.6;
  color: ${inkSoft};

  @media (max-width: 600px) {
    flex-direction: column-reverse;
    gap: 18px;
  }
`;

export const Barcode = styled.div`
  flex-shrink: 0;
  align-self: flex-start;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 8px 10px 4px;
  background: #fff;
  color: ${ink};
  font-family: ${lcd};
  font-size: 0.95rem;
  letter-spacing: 2px;
`;

export const Fine = styled.p`
  margin-top: 8px;
  font-size: 0.78rem;
  color: #6b6a66;
`;
