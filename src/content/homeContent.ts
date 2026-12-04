import { aboutContent } from './sections/aboutContent';
import { contactContent } from './sections/contactContent';
import {
  SPOTIFY_PLAYLIST_URL,
  colorPresetsContent,
  deviceInfoContent,
  mainMenuContent,
} from './sections/deviceContent';
import {
  getProjectDetailActions,
  projectsContent,
} from './sections/projectsContent';
import { stickersContent } from './sections/stickersContent';
import { whatIDoContent } from './sections/whatIDoContent';

export type {
  ContactLinkItem,
  HeadphonesState,
  IPPodColorPreset,
  MainMenuItem,
  PendingStickerDrop,
  PlacedSticker,
  ProjectItem,
  ScreenId,
  SkillHighlightItem,
  StickerPreset,
  TrackItem
} from './types';

export { SPOTIFY_PLAYLIST_URL, getProjectDetailActions };

export const homeContent = {
  ...deviceInfoContent,
  colorPresets: colorPresetsContent,
  stickers: stickersContent,
  mainMenu: mainMenuContent,
  about: aboutContent,
  whatIDo: whatIDoContent,
  projects: projectsContent,
  contact: contactContent,
};