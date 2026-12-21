import type { CoverArtSpec } from '../types';

const covers: CoverArtSpec[] = [
  { id: 'about' },
  { id: 'skills' },
  { id: 'projects' },
  { id: 'playlist' },
  { id: 'contact' },
  { id: 'bio-01' },
  { id: 'bio-02' },
  { id: 'bio-03' },
  { id: 'topic-uiux' },
  { id: 'topic-frontend' },
  { id: 'topic-backend' },
  { id: 'topic-motion' },
  { id: 'cnt-email' },
  { id: 'cnt-github' },
  { id: 'cnt-linkedin' },
  { id: 'autorais' },
  { id: 'campus-sessions' },
  { id: 'expediente' },
  { id: 'bills' },
  { id: 'aura' },
  { id: 'gap' },
  { id: 'media' },
  { id: 'landing-ppage' },
  { id: 'zine' },
  { id: 'cafe-com-case-13' },
  { id: 'sgd-ebserh' },
  { id: 'portal-do-servidor' },
  { id: 'servidor-se-mobile' },
  { id: 'agenda-facil' },
  { id: 'agenda-facil-admin' },
];

export const coverArtContent: Record<string, CoverArtSpec> = Object.fromEntries(
  covers.map((cover) => [cover.id, cover])
);

export function getCoverArtSpec(coverId: string): CoverArtSpec | undefined {
  return coverArtContent[coverId];
}
