import type { ComponentType } from 'react';
import {
  BezierMotif,
  BranchMotif,
  CaseStackMotif,
  ChipMotif,
  FinishesMotif,
  FoldMotif,
  JackMotif,
  JackSocketMotif,
  LeafletMotif,
  LinkedModulesMotif,
  PocketPlayerMotif,
  PlanesMotif,
  RackMotif,
  SelectionMotif,
  SetSquareMotif,
  ToggleMotif,
  ViewfinderMotif,
  type MotifProps,
} from '../motifs';
import {
  PLAYLIST_PALETTE,
  TECHNICAL_PALETTES,
  type TechnicalPalette,
} from '../palettes';

export interface TechnicalCoverSpec {
  palette: TechnicalPalette;
  Motif: ComponentType<MotifProps>;
}

export const TECHNICAL_COVERS: Record<string, TechnicalCoverSpec> = {
  playlist: { palette: PLAYLIST_PALETTE, Motif: JackMotif },
  about: { palette: TECHNICAL_PALETTES.signal, Motif: PocketPlayerMotif },
  skills: { palette: TECHNICAL_PALETTES.cobalt, Motif: SetSquareMotif },
  projects: { palette: TECHNICAL_PALETTES.silver, Motif: CaseStackMotif },
  contact: { palette: TECHNICAL_PALETTES.red, Motif: JackSocketMotif },
  colors: { palette: TECHNICAL_PALETTES.paper, Motif: FinishesMotif },
  quick: { palette: TECHNICAL_PALETTES.sky, Motif: LeafletMotif },
  'bio-01': { palette: TECHNICAL_PALETTES.paper, Motif: ViewfinderMotif },
  'bio-02': { palette: TECHNICAL_PALETTES.sage, Motif: ToggleMotif },
  'bio-03': { palette: TECHNICAL_PALETTES.graphite, Motif: ChipMotif },
  'topic-uiux': { palette: TECHNICAL_PALETTES.coral, Motif: SelectionMotif },
  'topic-frontend': { palette: TECHNICAL_PALETTES.sky, Motif: PlanesMotif },
  'topic-backend': { palette: TECHNICAL_PALETTES.olive, Motif: RackMotif },
  'topic-motion': { palette: TECHNICAL_PALETTES.lilac, Motif: BezierMotif },
  'cnt-email': { palette: TECHNICAL_PALETTES.kraft, Motif: FoldMotif },
  'cnt-github': { palette: TECHNICAL_PALETTES.charcoal, Motif: BranchMotif },
  'cnt-linkedin': { palette: TECHNICAL_PALETTES.teal, Motif: LinkedModulesMotif },
};
