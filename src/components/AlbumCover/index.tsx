import { useId, type ComponentType } from 'react';
import type { ProjectAlbumId } from '../../content/homeContent';
import { AcademyCover, IdentityCover, WorkCover } from './aboutCovers';
import {
  AutoraisCover,
  CampusSessionsCover,
  ExpedienteCover,
} from './albumCovers';
import { EmailCover, GithubCover, LinkedinCover } from './contactCovers';
import {
  AboutMenuCover,
  ContactMenuCover,
  DiscographyMenuCover,
  PlaylistMenuCover,
  SkillsMenuCover,
} from './menuCovers';
import type { CoverProps } from './shared';
import './coverFonts.css';

const COVERS: Record<string, ComponentType<CoverProps>> = {
  autorais: AutoraisCover,
  'campus-sessions': CampusSessionsCover,
  expediente: ExpedienteCover,
  about: AboutMenuCover,
  skills: SkillsMenuCover,
  projects: DiscographyMenuCover,
  playlist: PlaylistMenuCover,
  contact: ContactMenuCover,
  'bio-01': IdentityCover,
  'bio-02': WorkCover,
  'bio-03': AcademyCover,
  'cnt-email': EmailCover,
  'cnt-github': GithubCover,
  'cnt-linkedin': LinkedinCover,
};

interface CoverArtProps {
  coverId: string;
  title?: string;
}

export function CoverArt({ coverId, title }: CoverArtProps) {
  const uid = useId().replace(/:/g, '');
  const Cover = COVERS[coverId];

  if (!Cover) return null;

  return (
    <svg
      viewBox="0 0 200 200"
      width="100%"
      height="100%"
      role="img"
      aria-label={title ? `Capa: ${title}` : undefined}
      style={{ display: 'block' }}
    >
      <Cover uid={uid} />
    </svg>
  );
}

interface AlbumCoverProps {
  albumId: ProjectAlbumId;
  title?: string;
}

export function AlbumCover({ albumId, title }: AlbumCoverProps) {
  return <CoverArt coverId={albumId} title={title} />;
}
