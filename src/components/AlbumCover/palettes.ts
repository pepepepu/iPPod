export interface TechnicalPalette {
  ground: string;
  ink: string;
  accent: string;
  dotOpacity: number;
}

export const PLAYLIST_PALETTE: TechnicalPalette = {
  ground: '#d3e021',
  ink: '#1b1c1e',
  accent: '#1b1c1e',
  dotOpacity: 0.2,
};

const DARK_INK = '#1b1c1e';
const LIGHT_INK = '#ecebe5';

export const TECHNICAL_PALETTES = {
  signal: { ground: '#e2582b', ink: DARK_INK, accent: '#f2efe9', dotOpacity: 0.2 },
  paper: { ground: '#eceae4', ink: DARK_INK, accent: '#d23a2a', dotOpacity: 0.16 },
  cobalt: { ground: '#2f50cf', ink: LIGHT_INK, accent: '#d3e021', dotOpacity: 0.2 },
  silver: { ground: '#d3d4d0', ink: DARK_INK, accent: '#e2582b', dotOpacity: 0.16 },
  red: { ground: '#c8342b', ink: DARK_INK, accent: '#f2efe9', dotOpacity: 0.2 },
  sage: { ground: '#a9b89b', ink: DARK_INK, accent: '#f2efe9', dotOpacity: 0.18 },
  graphite: { ground: '#24262a', ink: LIGHT_INK, accent: '#d3e021', dotOpacity: 0.18 },
  coral: { ground: '#e79b8c', ink: DARK_INK, accent: '#2f50cf', dotOpacity: 0.18 },
  sky: { ground: '#8fb8d8', ink: DARK_INK, accent: '#f2efe9', dotOpacity: 0.18 },
  olive: { ground: '#6e7a36', ink: LIGHT_INK, accent: '#e9d84a', dotOpacity: 0.2 },
  lilac: { ground: '#b5a7d8', ink: DARK_INK, accent: '#e2582b', dotOpacity: 0.18 },
  kraft: { ground: '#d6c09a', ink: DARK_INK, accent: '#c8342b', dotOpacity: 0.18 },
  charcoal: { ground: '#1c1e22', ink: LIGHT_INK, accent: '#c8e636', dotOpacity: 0.16 },
  teal: { ground: '#2e7d84', ink: LIGHT_INK, accent: '#e9d84a', dotOpacity: 0.2 },
} satisfies Record<string, TechnicalPalette>;
