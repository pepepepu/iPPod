import { aboutContent } from './sections/aboutContent';
import { contactContent } from './sections/contactContent';
import { coverArtContent, getCoverArtSpec } from './sections/coverArtContent';
import {
  SPOTIFY_PLAYLIST_URL,
  colorPresetsContent,
  deviceInfoContent,
  mainMenuContent,
  spotifyPlaylistContent,
} from './sections/deviceContent';
import {
  getAlbumIndexForProject,
  getAlbumProjects,
  getHighlightRows,
  getProjectDetailActions,
  highlightLabels,
  projectAlbumsContent,
  projectsContent,
} from './sections/projectsContent';
import { stickersContent } from './sections/stickersContent';
import { whatIDoContent } from './sections/whatIDoContent';

export type {
  ContactLinkItem,
  CoverArtSpec,
  HeadphonesState,
  IPPodColorPreset,
  MainMenuItem,
  PendingStickerDrop,
  PlacedSticker,
  ProjectAlbum,
  ProjectAlbumId,
  ProjectItem,
  ScreenId,
  SkillHighlightItem,
  StickerPreset,
  TrackItem
} from './types';

export {
  SPOTIFY_PLAYLIST_URL,
  coverArtContent,
  getCoverArtSpec,
  getAlbumIndexForProject,
  getAlbumProjects,
  getHighlightRows,
  getProjectDetailActions,
  highlightLabels,
  spotifyPlaylistContent,
};

export const homeContent = {
  ...deviceInfoContent,
  colorPresets: colorPresetsContent,
  stickers: stickersContent,
  mainMenu: mainMenuContent,
  about: aboutContent,
  whatIDo: whatIDoContent,
  projects: projectsContent,
  albums: projectAlbumsContent,
  contact: contactContent,
};