export const theme = {
  colors: {
    studioCenter: '#f3f1ec',
    studioMid: '#dcdad4',
    studioEdge: '#b9b8b3',
    frameWhite: '#fbfaf7',
    spaceGrayLight: '#6e737b',
    spaceGrayMid: '#4a4e54',
    spaceGrayDark: '#2c2f33',
    wheelBlack: '#18191c',
    lcdWhite: '#f7f9fc',
    lcdBorder: '#0d0f12',
    selectionBlueTop: '#5ca9ff',
    selectionBlueBottom: '#1362d6',
    textDark: '#14181f',
    textLight: '#fdfdfb',
    textMuted: '#5a6578',
    batteryGreen: '#35d441',
    paperStock: '#f4f1e8',
    paperShade: '#e6e1d3',
    inkBlack: '#1b1c1e',
    inkMuted: '#5d5f63',
    signalRed: '#d91b1b',
    stickerYellow: '#d8df00',
  },
  gradients: {
    studioBackdrop:
      'radial-gradient(ellipse 70% 62% at 50% 42%, #fbfaf6 0%, #eceae4 34%, #d8d6cf 68%, #b9b7b0 100%)',
    lcdHeader: 'linear-gradient(180deg, #f1f4f8 0%, #d3dae4 48%, #b9c3d1 52%, #c7cfdb 100%)',
    activeSelection:
      'linear-gradient(180deg, #6ab2ff 0%, #3a8bf0 48%, #1a6ad9 52%, #1258c4 100%)',
    brushedAluminum:
      'linear-gradient(180deg, #f7f7f5 0%, #e3e3df 46%, #d2d2cd 54%, #e1e1dc 100%)',
    brushedAluminumPressed:
      'linear-gradient(180deg, #cfcfca 0%, #dcdcd7 50%, #e6e6e2 100%)',
    glassGlare:
      'linear-gradient(128deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.05) 34%, rgba(255, 255, 255, 0) 35%, rgba(255, 255, 255, 0) 100%)',
  },
  shadows: {
    frameInset:
      'inset 0 0 0 14px #fbfaf7, inset 0 0 36px rgba(20, 24, 31, 0.18)',
    lcdInnerShadow:
      'inset 0 2px 8px rgba(0, 0, 0, 0.45), inset 0 0 2px rgba(0, 0, 0, 0.8)',
    hudLabel:
      '0 1px 0 rgba(255, 255, 255, 0.7) inset, 0 1px 2px rgba(40, 36, 28, 0.18), 0 6px 14px rgba(40, 36, 28, 0.08)',
  },
  fonts: {
    display: 'var(--font-display)',
    lcd: 'var(--font-lcd)',
    ui: 'var(--font-ui)',
    os: 'var(--font-os)',
    hud: 'var(--font-hud)',
    hudCondensed: 'var(--font-hud-condensed)',
    hudMono: 'var(--font-hud-mono)',
  },
} as const;

export type ThemeType = typeof theme;
