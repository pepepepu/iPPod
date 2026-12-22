export type MobileStickerZone = 'visor' | 'wheel';

export interface MobileSticker {
  id: string;
  zone: MobileStickerZone;
  width: number;
  maxWidth: number;
  side: 'left' | 'right';
  centerX: number;
  edge: 'top' | 'bottom';
  centerY: number;
  drift: number;
  tilt: number;
  layer: number;
}

export const mobileStickersContent: MobileSticker[] = [
  {
    id: 'stk-eq-bars',
    zone: 'visor',
    width: 62,
    maxWidth: 68,
    side: 'left',
    centerX: 38,
    edge: 'top',
    centerY: -6,
    drift: 0,
    tilt: -9,
    layer: 1,
  },
  {
    id: 'stk-cd-disc',
    zone: 'visor',
    width: 58,
    maxWidth: 68,
    side: 'right',
    centerX: 5,
    edge: 'top',
    centerY: 0,
    drift: 0.2,
    tilt: 16,
    layer: 1,
  },
  {
    id: 'stk-music-notes',
    zone: 'visor',
    width: 57,
    maxWidth: 68,
    side: 'left',
    centerX: 4,
    edge: 'top',
    centerY: 0,
    drift: 0.68,
    tilt: 14,
    layer: 1,
  },
  {
    id: 'stk-i-love-music',
    zone: 'wheel',
    width: 80,
    maxWidth: 88,
    side: 'left',
    centerX: 43,
    edge: 'top',
    centerY: 41,
    drift: 0.2,
    tilt: -14,
    layer: 1,
  },
  {
    id: 'stk-i-love-code',
    zone: 'wheel',
    width: 78,
    maxWidth: 90,
    side: 'right',
    centerX: 36,
    edge: 'top',
    centerY: 78,
    drift: 0.12,
    tilt: 12,
    layer: 1,
  },
  {
    id: 'stk-dj-deck',
    zone: 'wheel',
    width: 68,
    maxWidth: 80,
    side: 'left',
    centerX: 27,
    edge: 'bottom',
    centerY: 27,
    drift: 0.32,
    tilt: -16,
    layer: 1,
  },
  {
    id: 'stk-lets-code-star',
    zone: 'wheel',
    width: 86,
    maxWidth: 86,
    side: 'right',
    centerX: 46,
    edge: 'bottom',
    centerY: 31,
    drift: 0.2,
    tilt: 9,
    layer: 1,
  },
  {
    id: 'stk-smiley-pepe',
    zone: 'wheel',
    width: 68,
    maxWidth: 68,
    side: 'right',
    centerX: 98,
    edge: 'bottom',
    centerY: 19,
    drift: 0.2,
    tilt: -18,
    layer: 2,
  },
];
