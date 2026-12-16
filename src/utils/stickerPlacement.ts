import type { PlacedSticker, StickerPreset } from '../content/homeContent';

const LCD_KEEP_OUT = {
  minX: -1.04,
  maxX: 1.04,
  minY: 0.3,
  maxY: 1.94,
};

const BODY_LIMIT = {
  x: 1.42,
  y: 2.32,
};

const WHEEL_CENTER_Y = -0.98;
const WHEEL_KEEP_OUT_RADIUS = 0.86;
const EDGE_SCALE = 0.82;

interface PlacementCandidate {
  x: number;
  y: number;
  scale: number;
  cost: number;
}

function getHalfExtents(
  preset: StickerPreset,
  scale: number,
  tilt: number
): [number, number] {
  const w = preset.width3D * scale;
  const h = preset.height3D * scale;
  const cos = Math.abs(Math.cos(tilt));
  const sin = Math.abs(Math.sin(tilt));
  return [(w * cos + h * sin) / 2, (w * sin + h * cos) / 2];
}

function overlapsLcd(x: number, y: number, hx: number, hy: number) {
  return (
    x + hx > LCD_KEEP_OUT.minX &&
    x - hx < LCD_KEEP_OUT.maxX &&
    y + hy > LCD_KEEP_OUT.minY &&
    y - hy < LCD_KEEP_OUT.maxY
  );
}

function overlapsWheel(x: number, y: number, hx: number, hy: number) {
  const nearestX = Math.max(x - hx, Math.min(0, x + hx));
  const nearestY = Math.max(
    y - hy,
    Math.min(WHEEL_CENTER_Y, y + hy)
  );
  return (
    Math.hypot(nearestX, nearestY - WHEEL_CENTER_Y) < WHEEL_KEEP_OUT_RADIUS
  );
}

function insideBody(x: number, y: number) {
  return Math.abs(x) <= BODY_LIMIT.x && Math.abs(y) <= BODY_LIMIT.y;
}

export function resolveFrontStickerPlacement(
  x: number,
  y: number,
  tilt: number,
  preset: StickerPreset,
  baseScale = 1
): { x: number; y: number; scale: number } {
  const [baseHx, baseHy] = getHalfExtents(preset, baseScale, tilt);
  if (!overlapsLcd(x, y, baseHx, baseHy)) {
    return { x, y, scale: baseScale };
  }

  const candidates: PlacementCandidate[] = [];

  [baseScale, baseScale * EDGE_SCALE].forEach((scale, scaleIndex) => {
    const [hx, hy] = getHalfExtents(preset, scale, tilt);
    const options: [number, number][] = [
      [LCD_KEEP_OUT.maxX + hx, y],
      [LCD_KEEP_OUT.minX - hx, y],
      [x, LCD_KEEP_OUT.maxY + hy],
      [x, LCD_KEEP_OUT.minY - hy],
      [LCD_KEEP_OUT.maxX + hx, LCD_KEEP_OUT.maxY + hy],
      [LCD_KEEP_OUT.minX - hx, LCD_KEEP_OUT.maxY + hy],
    ];

    options.forEach(([cx, cy]) => {
      if (!insideBody(cx, cy)) return;
      if (overlapsLcd(cx, cy, hx, hy)) return;
      if (overlapsWheel(cx, cy, hx, hy)) return;
      candidates.push({
        x: cx,
        y: cy,
        scale,
        cost: Math.hypot(cx - x, cy - y) + scaleIndex * 0.05,
      });
    });
  });

  if (candidates.length === 0) {
    const scale = baseScale * EDGE_SCALE;
    const [hx] = getHalfExtents(preset, scale, tilt);
    return {
      x: Math.sign(x || 1) * Math.min(BODY_LIMIT.x, LCD_KEEP_OUT.maxX + hx),
      y,
      scale,
    };
  }

  candidates.sort((a, b) => a.cost - b.cost);
  const best = candidates[0];
  return {
    x: Number(best.x.toFixed(3)),
    y: Number(best.y.toFixed(3)),
    scale: Number(best.scale.toFixed(3)),
  };
}

export function sanitizePlacedStickers(
  stickers: PlacedSticker[],
  presets: StickerPreset[]
): { stickers: PlacedSticker[]; changed: boolean } {
  let changed = false;

  const next = stickers.map((sticker) => {
    const isFront = sticker.position[2] >= 0;
    const preset = presets.find((item) => item.id === sticker.stickerId);
    if (!isFront || !preset) return sticker;

    const tilt = sticker.rotation[2] || 0;
    const resolved = resolveFrontStickerPlacement(
      sticker.position[0],
      sticker.position[1],
      tilt,
      preset,
      sticker.scale || 1
    );

    if (
      resolved.x === sticker.position[0] &&
      resolved.y === sticker.position[1] &&
      resolved.scale === (sticker.scale || 1)
    ) {
      return sticker;
    }

    changed = true;
    return {
      ...sticker,
      position: [resolved.x, resolved.y, sticker.position[2]] as [
        number,
        number,
        number,
      ],
      scale: resolved.scale,
    };
  });

  return { stickers: next, changed };
}
