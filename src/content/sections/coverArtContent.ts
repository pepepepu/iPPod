import type { CoverArtSpec } from '../types';

const covers: CoverArtSpec[] = [
  { id: 'about', palette: 'signal', motif: 'portrait' },
  { id: 'skills', palette: 'graphite', motif: 'quad' },
  { id: 'projects', palette: 'silver', motif: 'disc' },
  { id: 'playlist', palette: 'lime', motif: 'jack' },
  { id: 'contact', palette: 'cobalt', motif: 'sync' },
  { id: 'bio-01', palette: 'paper', motif: 'fingerprint' },
  { id: 'bio-02', palette: 'signal', motif: 'blocks' },
  { id: 'bio-03', palette: 'cobalt', motif: 'protractor' },
  { id: 'topic-uiux', palette: 'paper', motif: 'bezier' },
  { id: 'topic-frontend', palette: 'cobalt', motif: 'layers' },
  { id: 'topic-backend', palette: 'graphite', motif: 'nodes' },
  { id: 'topic-motion', palette: 'signal', motif: 'keyframes' },
  { id: 'cnt-email', palette: 'silver', motif: 'envelope' },
  { id: 'cnt-github', palette: 'graphite', motif: 'branch' },
  { id: 'cnt-linkedin', palette: 'cobalt', motif: 'link' },
  { id: 'autorais', palette: 'red', motif: 'halftone' },
  { id: 'campus-sessions', palette: 'graphite', motif: 'beams' },
  { id: 'expediente', palette: 'paper', motif: 'clock' },
];

export const coverArtContent: Record<string, CoverArtSpec> = Object.fromEntries(
  covers.map((cover) => [cover.id, cover])
);

export function getCoverArtSpec(coverId: string): CoverArtSpec | undefined {
  return coverArtContent[coverId];
}
