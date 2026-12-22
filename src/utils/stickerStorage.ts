import { homeContent, type PlacedSticker } from '../content/homeContent';
import { sanitizePlacedStickers } from './stickerPlacement';

const DESKTOP_STICKER_STORAGE_KEY = '@ippod:desktop-placed-stickers';

function keepClearOfScreen(
  stickers: PlacedSticker[],
  storageKey: string
): PlacedSticker[] {
  const { stickers: sanitized, changed } = sanitizePlacedStickers(
    stickers,
    homeContent.stickers
  );
  if (changed) {
    window.localStorage.setItem(storageKey, JSON.stringify(sanitized));
  }
  return sanitized;
}

export function getSavedStickers(): PlacedSticker[] {
  try {
    const rawDesktop = window.localStorage.getItem(DESKTOP_STICKER_STORAGE_KEY);
    if (!rawDesktop) return [];
    const parsedDesktop = JSON.parse(rawDesktop) as PlacedSticker[];
    return Array.isArray(parsedDesktop)
      ? keepClearOfScreen(parsedDesktop, DESKTOP_STICKER_STORAGE_KEY)
      : [];
  } catch {
    return [];
  }
}

export function savePlacedStickers(stickers: PlacedSticker[]): void {
  try {
    window.localStorage.setItem(
      DESKTOP_STICKER_STORAGE_KEY,
      JSON.stringify(stickers)
    );
  } catch {
    return;
  }
}
