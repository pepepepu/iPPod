import type { ComponentType } from 'react';
import type { ArtworkProps } from '../shared';
import { AutoraisCover, CampusSessionsCover, ExpedienteCover } from './albumCovers';
import {
  AgendaAdminCover,
  AgendaFacilCover,
  AuraCover,
  BillsCover,
  CafeComCaseCover,
  GapCover,
  LandingPPageCover,
  MediaCover,
  PortalServidorCover,
  ServidorSeCover,
  SgdCover,
  ZineCover,
} from './trackCovers';

export const COVER_ARTWORK: Record<string, ComponentType<ArtworkProps>> = {
  autorais: AutoraisCover,
  'campus-sessions': CampusSessionsCover,
  expediente: ExpedienteCover,
  bills: BillsCover,
  aura: AuraCover,
  gap: GapCover,
  media: MediaCover,
  'landing-ppage': LandingPPageCover,
  zine: ZineCover,
  'cafe-com-case-13': CafeComCaseCover,
  'sgd-ebserh': SgdCover,
  'portal-do-servidor': PortalServidorCover,
  'servidor-se-mobile': ServidorSeCover,
  'agenda-facil': AgendaFacilCover,
  'agenda-facil-admin': AgendaAdminCover,
};
