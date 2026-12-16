import type { CoverPaletteId } from '../../content/homeContent';

export interface CoverPalette {
  ground: string;
  ink: string;
  accent: string;
  gridOpacity: number;
  dotOpacity: number;
}

export const COVER_PALETTES: Record<CoverPaletteId, CoverPalette> = {
  signal: {
    ground: '#f2561d',
    ink: '#1b1c1e',
    accent: '#f4f1e8',
    gridOpacity: 0.14,
    dotOpacity: 0.22,
  },
  cobalt: {
    ground: '#2348d8',
    ink: '#f4f1e8',
    accent: '#ff7a3d',
    gridOpacity: 0.16,
    dotOpacity: 0.2,
  },
  lime: {
    ground: '#d3e021',
    ink: '#1b1c1e',
    accent: '#2348d8',
    gridOpacity: 0.14,
    dotOpacity: 0.2,
  },
  silver: {
    ground: '#d7d8d4',
    ink: '#1b1c1e',
    accent: '#f2561d',
    gridOpacity: 0.12,
    dotOpacity: 0.16,
  },
  graphite: {
    ground: '#252629',
    ink: '#ecebe5',
    accent: '#d3e021',
    gridOpacity: 0.14,
    dotOpacity: 0.18,
  },
  paper: {
    ground: '#efebe0',
    ink: '#1b1c1e',
    accent: '#2348d8',
    gridOpacity: 0.12,
    dotOpacity: 0.16,
  },
  red: {
    ground: '#d91b1b',
    ink: '#f4f1e8',
    accent: '#1b1c1e',
    gridOpacity: 0.16,
    dotOpacity: 0.2,
  },
};
