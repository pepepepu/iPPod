import styled, { createGlobalStyle, css } from 'styled-components';
import { theme } from '../styles/theme';

const focusRing = css`
  &:focus-visible {
    outline: 3px solid ${theme.colors.selectionBlueBottom};
    outline-offset: 3px;
  }
`;

const scanlines = css`
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: repeating-linear-gradient(
      0deg,
      rgba(0, 0, 0, 0.045) 0px,
      rgba(0, 0, 0, 0.045) 1px,
      transparent 1px,
      transparent 3px
    );
    pointer-events: none;
    border-radius: inherit;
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
    scroll-behavior: smooth;
    scroll-padding-top: 88px;
  }

  body {
    background: ${theme.gradients.studioBackdrop};
    background-attachment: fixed;
  }

  *,
  *::before,
  *::after {
    user-select: text;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      transition: none !important;
      animation: none !important;
    }
  }
`;

export const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

export const Page = styled.div`
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  font-family: 'Plus Jakarta Sans', ${theme.fonts.ui};
  color: ${theme.colors.textDark};
`;

export const SkipLink = styled.a`
  position: absolute;
  left: 16px;
  top: -60px;
  z-index: 100;
  padding: 10px 16px;
  border-radius: 8px;
  background: ${theme.gradients.activeSelection};
  color: #fff;
  font-weight: 700;

  &:focus {
    top: 12px;
  }
`;

/* ---------- Barra superior (cabeçalho do LCD) ---------- */

export const TopBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;
  background: ${theme.gradients.lcdHeader};
  border-bottom: 1px solid #8c98ac;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    0 6px 18px rgba(20, 24, 31, 0.12);
`;

export const TopBarInner = styled.div`
  max-width: 1080px;
  margin: 0 auto;
  padding: 10px 20px;
  display: flex;
  align-items: center;
  gap: 20px;

  @media (max-width: 720px) {
    flex-wrap: wrap;
    gap: 8px 12px;
    padding: 8px 14px;
  }
`;

export const Brand = styled.a`
  display: flex;
  align-items: baseline;
  gap: 10px;
  font-size: 1.25rem;
  font-weight: 700;
  color: #3a4250;
  white-space: nowrap;
  border-radius: 6px;
  ${focusRing}
`;

export const BrandStatus = styled.span`
  font-family: ${theme.fonts.lcd};
  font-size: 1.05rem;
  font-weight: 400;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: ${theme.colors.textMuted};

  @media (max-width: 420px) {
    display: none;
  }
`;

export const Nav = styled.nav`
  display: flex;
  gap: 4px;
  margin-left: auto;

  @media (max-width: 720px) {
    order: 3;
    width: 100%;
    margin-left: 0;
    overflow-x: auto;
    scrollbar-width: none;
  }
`;

export const NavLink = styled.a`
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  color: ${theme.colors.textDark};
  white-space: nowrap;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: ${theme.gradients.activeSelection};
    color: #fff;
  }

  ${focusRing}
`;

export const TopBarRight = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;

  @media (max-width: 720px) {
    margin-left: auto;
  }
`;

export const Battery = styled.span`
  width: 30px;
  height: 14px;
  border: 1.5px solid #2c2f33;
  border-radius: 3px;
  padding: 1.5px;
  position: relative;
  display: block;

  &::after {
    content: '';
    position: absolute;
    right: -4px;
    top: 3px;
    width: 2px;
    height: 5px;
    background: #2c2f33;
    border-radius: 0 1px 1px 0;
  }

  span {
    display: block;
    height: 100%;
    width: 100%;
    background: linear-gradient(180deg, #6ef07a 0%, ${theme.colors.batteryGreen} 100%);
    border-radius: 1px;
  }

  @media (max-width: 420px) {
    display: none;
  }
`;

export const PowerLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  background: ${theme.colors.wheelBlack};
  color: #fff;
  font-family: ${theme.fonts.display};
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  white-space: nowrap;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.25),
    0 0 0 2px rgba(57, 255, 20, 0.35);
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.25),
      0 0 0 2px rgba(57, 255, 20, 0.9),
      0 0 14px rgba(57, 255, 20, 0.5);
  }

  ${focusRing}
`;

/* ---------- Estrutura ---------- */

export const Main = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: 36px 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 64px;

  &:focus {
    outline: none;
  }

  @media (max-width: 720px) {
    padding: 22px 14px 16px;
    gap: 48px;
  }
`;

export const Section = styled.section``;

export const SectionHeader = styled.div`
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 18px;
`;

export const SectionNumber = styled.span`
  font-family: ${theme.fonts.lcd};
  font-size: 1.4rem;
  color: ${theme.colors.selectionBlueBottom};
`;

export const SectionTitle = styled.h2`
  font-family: ${theme.fonts.display};
  font-size: clamp(1.3rem, 3vw, 1.75rem);
  font-weight: 900;
  letter-spacing: 1px;
  text-transform: uppercase;
`;

export const SectionIntro = styled.p`
  max-width: 60ch;
  margin: -6px 0 24px;
  color: ${theme.colors.textMuted};
  line-height: 1.55;
`;

export const Tag = styled.span`
  display: inline-block;
  font-family: ${theme.fonts.lcd};
  font-size: 1.1rem;
  letter-spacing: 1.5px;
  color: ${theme.colors.textMuted};
`;

export const Lead = styled.p`
  max-width: 60ch;
  font-size: 1.05rem;
  line-height: 1.6;
  color: #2b3341;

  & + & {
    margin-top: 10px;
  }
`;

/* ---------- Hero (a "tela" do iPod) ---------- */

export const Hero = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const LcdScreen = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 260px;
  gap: 32px;
  align-items: center;
  padding: 36px 40px;
  background: linear-gradient(180deg, #ffffff 0%, ${theme.colors.lcdWhite} 60%, #e9eef5 100%);
  border: 4px solid ${theme.colors.lcdBorder};
  border-radius: 18px;
  box-shadow:
    ${theme.shadows.lcdInnerShadow},
    0 0 0 10px #fff,
    0 0 0 11px #b4becc,
    0 24px 50px rgba(20, 24, 31, 0.22);
  ${scanlines}

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
    padding: 26px 22px;
    gap: 22px;
  }
`;

export const HeroText = styled.div`
  position: relative;
  z-index: 1;
`;

export const HeroTitle = styled.h1`
  margin-top: 6px;
  font-family: ${theme.fonts.display};
  font-size: clamp(2rem, 6vw, 3.4rem);
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: 1px;
`;

export const HeroRole = styled.span`
  display: block;
  margin-top: 10px;
  font-family: 'Plus Jakarta Sans', ${theme.fonts.ui};
  font-size: clamp(1rem, 2.4vw, 1.3rem);
  font-weight: 700;
  letter-spacing: 0;
  background: linear-gradient(90deg, #1362d6 0%, #7928ca 55%, #ff007f 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

export const HeroLocation = styled.p`
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 14px 0 18px;
  font-size: 0.92rem;
  font-weight: 600;
  color: ${theme.colors.textMuted};
`;

export const LiveDot = styled.span`
  flex-shrink: 0;
  align-self: center;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #39ff14;
  box-shadow: 0 0 8px rgba(57, 255, 20, 0.8);
`;

export const CtaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
`;

const buttonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 10px 20px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.95rem;
  transition: transform 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-1px);
  }

  ${focusRing}
`;

export const PrimaryButton = styled.a`
  ${buttonBase}
  background: ${theme.gradients.activeSelection};
  color: #fff;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.5),
    0 6px 14px rgba(19, 98, 214, 0.35);
`;

export const SecondaryButton = styled.a`
  ${buttonBase}
  background: linear-gradient(180deg, #ffffff 0%, #e4ebf5 100%);
  color: ${theme.colors.textDark};
  border: 1px solid #9aa6b8;
  box-shadow: inset 0 1px 0 #fff;
`;

export const HeroCover = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;

  @media (max-width: 820px) {
    flex-direction: row;
    justify-content: flex-start;
  }
`;

export const CoverFrame = styled.div`
  width: 220px;
  aspect-ratio: 1;
  border-radius: 10px;
  overflow: hidden;
  border: 1.5px solid rgba(255, 255, 255, 0.8);
  box-shadow:
    0 14px 26px rgba(0, 0, 0, 0.3),
    inset 0 2px 3px rgba(255, 255, 255, 0.75);
  transform: rotate(-3deg);

  @media (max-width: 820px) {
    width: 96px;
  }
`;

export const NowPlaying = styled.p`
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: ${theme.fonts.lcd};
  font-size: 1.15rem;
  color: ${theme.colors.textDark};

  @media (max-width: 820px) {
    align-items: flex-start;
  }
`;

export const NowPlayingLabel = styled.span`
  font-size: 0.95rem;
  letter-spacing: 2px;
  color: ${theme.colors.textMuted};
`;

export const FactList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  li {
    padding: 4px 12px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.7);
    border: 1px solid #b4becc;
    font-family: ${theme.fonts.lcd};
    font-size: 1.1rem;
    color: #2b3341;
  }
`;

/* ---------- Serviços ---------- */

export const ServiceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

const panel = css`
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid #c1cad8;
  border-radius: 14px;
  box-shadow:
    inset 0 1px 0 #fff,
    0 10px 24px rgba(20, 24, 31, 0.08);
`;

export const ServiceCard = styled.article<{ $gradient: string }>`
  ${panel}
  position: relative;
  overflow: hidden;
  padding: 22px 22px 20px 28px;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 6px;
    background: ${({ $gradient }) => $gradient};
  }
`;

export const ServiceTop = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
`;

export const ServiceTitle = styled.h3`
  font-family: ${theme.fonts.display};
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: 0.5px;
`;

export const Equalizer = styled.span`
  display: flex;
  align-items: flex-end;
  gap: 2px;
  height: 22px;

  span {
    width: 4px;
    background: ${theme.gradients.activeSelection};
    border-radius: 1px;
    opacity: 0.8;
  }
`;

export const ServiceSubtitle = styled.p`
  margin: 4px 0 10px;
  font-size: 0.9rem;
  font-weight: 700;
  color: ${theme.colors.selectionBlueBottom};
`;

export const ServiceText = styled.p`
  line-height: 1.55;
  color: #2b3341;
`;

export const ServiceTools = styled.p`
  margin-top: 12px;
  font-family: ${theme.fonts.lcd};
  font-size: 1.05rem;
  color: ${theme.colors.textMuted};
`;

/* ---------- Projetos (álbuns) ---------- */

export const Album = styled.section`
  & + & {
    margin-top: 40px;
  }
`;

export const AlbumHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 16px;
`;

export const AlbumCoverBox = styled.div`
  flex-shrink: 0;
  width: 104px;
  aspect-ratio: 1;
  border-radius: 8px;
  overflow: hidden;
  box-shadow:
    0 10px 20px rgba(0, 0, 0, 0.28),
    inset 0 2px 3px rgba(255, 255, 255, 0.7);

  @media (max-width: 480px) {
    width: 80px;
  }
`;

export const AlbumYear = styled.p`
  font-family: ${theme.fonts.lcd};
  font-size: 1.05rem;
  letter-spacing: 2px;
  color: ${theme.colors.selectionBlueBottom};
`;

export const AlbumTitle = styled.h3`
  font-family: ${theme.fonts.display};
  font-size: 1.35rem;
  font-weight: 900;
  letter-spacing: 0.5px;
`;

export const AlbumMeta = styled.p`
  font-size: 0.9rem;
  color: ${theme.colors.textMuted};
  line-height: 1.4;
`;

export const TrackGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 14px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const Track = styled.li<{ $gradient: string }>`
  ${panel}
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 20px 18px 16px;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 5px;
    background: ${({ $gradient }) => $gradient};
  }
`;

export const TrackContext = styled.p`
  display: flex;
  gap: 8px;
  font-family: ${theme.fonts.lcd};
  font-size: 1.02rem;
  color: ${theme.colors.textMuted};

  span {
    color: ${theme.colors.selectionBlueBottom};
  }
`;

export const TrackTitle = styled.h4`
  margin: 4px 0 8px;
  font-size: 1.2rem;
  font-weight: 700;
`;

export const TrackText = styled.p`
  flex: 1;
  font-size: 0.95rem;
  line-height: 1.55;
  color: #2b3341;
`;

export const TagList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 14px 0 12px;

  li {
    padding: 2px 8px;
    border-radius: 4px;
    background: #eef2f7;
    border: 1px solid #c1cad8;
    font-size: 0.75rem;
    font-weight: 600;
    color: #3a4250;
  }
`;

export const TrackLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const TrackLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 0.88rem;
  font-weight: 700;
  color: ${theme.colors.selectionBlueBottom};
  border: 1px solid #9ec5ff;
  background: #f3f8ff;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: ${theme.gradients.activeSelection};
    color: #fff;
  }

  ${focusRing}
`;

/* ---------- Trajetória ---------- */

export const PathList = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  li {
    ${panel}
    padding: 20px 22px;
  }

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

export const PathTitle = styled.h3`
  margin: 2px 0 8px;
  font-size: 1.1rem;
  font-weight: 700;
`;

/* ---------- Contato ---------- */

export const ContactPanel = styled.div`
  position: relative;
  padding: 32px 36px;
  border-radius: 18px;
  background: linear-gradient(160deg, #2c2f33 0%, #18191c 100%);
  color: #fff;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.18),
    0 24px 50px rgba(20, 24, 31, 0.3);

  ${SectionNumber} {
    color: #5ca9ff;
  }

  ${Lead} {
    color: #d9dfe8;
  }

  @media (max-width: 720px) {
    padding: 26px 20px;
  }
`;

export const ContactList = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 22px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

export const ContactLink = styled.a<{ $gradient: string }>`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 16px 18px;
  border-radius: 12px;
  background: ${({ $gradient }) => $gradient};
  border: 1.5px solid rgba(255, 255, 255, 0.35);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.4);
  transition: transform 0.15s ease;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.55);

  &:hover {
    transform: translateY(-2px);
  }

  ${focusRing}

  &:focus-visible {
    outline-color: #fff;
  }
`;

export const ContactProtocol = styled.span`
  font-family: ${theme.fonts.lcd};
  font-size: 1rem;
  letter-spacing: 1.5px;
  opacity: 0.9;
`;

export const ContactLabel = styled.span`
  font-family: ${theme.fonts.display};
  font-weight: 700;
  font-size: 1.05rem;
`;

export const ContactValue = styled.span`
  font-size: 0.85rem;
  font-weight: 600;
  word-break: break-all;
`;

/* ---------- Rodapé (legenda do LCD) ---------- */

export const Footer = styled.footer`
  margin-top: 40px;
  background: linear-gradient(180deg, #b8c2d1 0%, #eef2f7 100%);
  border-top: 1px solid #8c98ac;
`;

export const FooterInner = styled.div`
  max-width: 1080px;
  margin: 0 auto;
  padding: 16px 20px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 20px;
`;

export const LegendLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  border-radius: 6px;
  ${focusRing}
`;

export const Key = styled.span`
  padding: 1px 6px;
  border: 1.5px solid #3a4250;
  border-radius: 4px;
  background: #fff;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.5px;
`;

export const FooterText = styled.p`
  font-size: 0.85rem;
  color: #3a4250;
`;
