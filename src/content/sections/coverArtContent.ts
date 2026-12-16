import type { CoverArtSpec } from '../types';

const covers: CoverArtSpec[] = [
  { id: 'about', catalog: 'PP-M01', palette: 'signal', motif: 'portrait' },
  { id: 'skills', catalog: 'PP-M02', palette: 'graphite', motif: 'quad' },
  { id: 'projects', catalog: 'PP-M03', palette: 'silver', motif: 'disc' },
  { id: 'playlist', catalog: 'PP-M04', palette: 'lime', motif: 'jack' },
  { id: 'contact', catalog: 'PP-M05', palette: 'cobalt', motif: 'sync' },
  { id: 'bio-01', catalog: 'PP-B01', palette: 'paper', motif: 'fingerprint' },
  { id: 'bio-02', catalog: 'PP-B02', palette: 'signal', motif: 'blocks' },
  { id: 'bio-03', catalog: 'PP-B03', palette: 'cobalt', motif: 'protractor' },
  { id: 'topic-uiux', catalog: 'PP-S01', palette: 'paper', motif: 'bezier' },
  { id: 'topic-frontend', catalog: 'PP-S02', palette: 'cobalt', motif: 'layers' },
  { id: 'topic-backend', catalog: 'PP-S03', palette: 'graphite', motif: 'nodes' },
  { id: 'topic-motion', catalog: 'PP-S04', palette: 'signal', motif: 'keyframes' },
  { id: 'cnt-email', catalog: 'PP-C01', palette: 'silver', motif: 'envelope' },
  { id: 'cnt-github', catalog: 'PP-C02', palette: 'graphite', motif: 'branch' },
  { id: 'cnt-linkedin', catalog: 'PP-C03', palette: 'cobalt', motif: 'link' },
  { id: 'autorais', catalog: 'PP-A01', palette: 'red', motif: 'halftone' },
  { id: 'campus-sessions', catalog: 'PP-A02', palette: 'graphite', motif: 'beams' },
  { id: 'expediente', catalog: 'PP-A03', palette: 'paper', motif: 'clock' },
];

export const coverArtContent: Record<string, CoverArtSpec> = Object.fromEntries(
  covers.map((cover) => [cover.id, cover])
);

export function getCoverArtSpec(coverId: string): CoverArtSpec | undefined {
  return coverArtContent[coverId];
}
