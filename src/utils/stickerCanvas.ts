import {
  CanvasTexture,
  LinearFilter,
  RepeatWrapping,
  SRGBColorSpace,
} from 'three';
import { drawRoundedRect, renderStickerArtwork } from './stickerArtwork';

const textureCache = new Map<
  string,
  { map: CanvasTexture; bumpMap: CanvasTexture; iridescenceMap: CanvasTexture }
>();

export function getSticker3DTextures(stickerId: string): {
  map: CanvasTexture;
  bumpMap: CanvasTexture;
  iridescenceMap: CanvasTexture;
} {
  const cached = textureCache.get(stickerId);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    renderStickerArtwork(ctx, stickerId);
  }

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bCtx = bumpCanvas.getContext('2d');
  if (bCtx) {
    bCtx.fillStyle = '#000000';
    bCtx.fillRect(0, 0, 512, 512);
    bCtx.drawImage(canvas, 0, 0);
  }

  const iridCanvas = document.createElement('canvas');
  iridCanvas.width = 512;
  iridCanvas.height = 512;
  const iCtx = iridCanvas.getContext('2d');
  if (iCtx) {
    const grad = iCtx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.5, '#d4d4d8');
    grad.addColorStop(1, '#ffffff');
    iCtx.fillStyle = grad;
    iCtx.fillRect(0, 0, 512, 512);
  }

  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.minFilter = LinearFilter;
  map.magFilter = LinearFilter;
  map.needsUpdate = true;

  const bumpMap = new CanvasTexture(bumpCanvas);
  bumpMap.minFilter = LinearFilter;
  bumpMap.magFilter = LinearFilter;
  bumpMap.needsUpdate = true;

  const iridescenceMap = new CanvasTexture(iridCanvas);
  iridescenceMap.minFilter = LinearFilter;
  iridescenceMap.magFilter = LinearFilter;
  iridescenceMap.needsUpdate = true;

  const result = { map, bumpMap, iridescenceMap };
  textureCache.set(stickerId, result);
  return result;
}

const ENGRAVING_WIDTH = 1024;
const ENGRAVING_HEIGHT = 1680;
const ENGRAVING_SCALE = 2;
const ENGRAVING_BASE_ROUGHNESS = 0.27;
const ENGRAVING_ROUGHNESS_LIFT = 0.18;

interface EngravingFinish {
  id: string;
  backplateColor: string;
}

interface EngravingPalette {
  main: string;
  footer: string;
}

const engravingMapCache = new Map<string, CanvasTexture>();
let engravingReliefCache: {
  bumpMap: CanvasTexture;
  roughnessMap: CanvasTexture;
} | null = null;
let brushedMetalCache: CanvasTexture | null = null;
let rubberNoiseCache: CanvasTexture | null = null;

function parseHex(hex: string): [number, number, number] {
  const value = hex.replace('#', '');
  const full =
    value.length === 3
      ? value
          .split('')
          .map((char) => char + char)
          .join('')
      : value;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function mixRgba(from: string, to: string, amount: number, alpha: number) {
  const a = parseHex(from);
  const b = parseHex(to);
  const [r, g, bl] = a.map((channel, index) =>
    Math.round(channel + (b[index] - channel) * amount)
  );
  return `rgba(${r}, ${g}, ${bl}, ${alpha})`;
}

function hexToRgba(hex: string, alpha: number) {
  return mixRgba(hex, hex, 0, alpha);
}

function getEngravingPalette(finish: EngravingFinish): EngravingPalette {
  if (finish.id === 'silver-classic') {
    return {
      main: hexToRgba('#878d96', 0.84),
      footer: 'rgba(74, 78, 85, 0.48)',
    };
  }
  if (finish.id === 'space-gray') {
    return {
      main: hexToRgba('#9aa0aa', 0.8),
      footer: mixRgba(finish.backplateColor, '#000000', 0.32, 0.8),
    };
  }
  return {
    main: mixRgba(finish.backplateColor, '#f2f2ee', 0.42, 0.8),
    footer: mixRgba(finish.backplateColor, '#000000', 0.32, 0.8),
  };
}

function createCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function drawEngravingLayout(
  c: CanvasRenderingContext2D,
  mainFill: string,
  footerFill: string
) {
  const width = ENGRAVING_WIDTH;

  c.save();
  c.translate(width / 2, 460);
  c.rotate(Math.PI / 2);
  c.font = '900 220px Orbitron, Arial, sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = mainFill;
  c.fillText(':P', 0, 0);
  c.restore();

  c.save();
  c.font = '900 92px Orbitron, Arial, sans-serif';
  c.textAlign = 'center';
  c.fillStyle = mainFill;
  c.fillText('iPPod', width / 2, 1080);
  c.restore();

  c.save();
  drawRoundedRect(c, width / 2 - 150, 1170, 300, 88, 18);
  c.lineWidth = 6;
  c.strokeStyle = mainFill;
  c.stroke();
  c.font = '800 46px Orbitron, Arial, sans-serif';
  c.textAlign = 'center';
  c.fillStyle = mainFill;
  c.fillText('127GB', width / 2, 1230);
  c.restore();

  c.save();
  c.font = '600 26px Tahoma, Arial, sans-serif';
  c.textAlign = 'center';
  c.fillStyle = footerFill;
  c.fillText('Designed by Pepe in Sergipe • Model A127', width / 2, 1360);
  c.fillText('Serial No. Y2K-PEPE-127GB • CE FC', width / 2, 1405);
  c.restore();
}

function getEngravingRelief() {
  if (engravingReliefCache) return engravingReliefCache;

  const width = ENGRAVING_WIDTH * ENGRAVING_SCALE;
  const height = ENGRAVING_HEIGHT * ENGRAVING_SCALE;
  const bumpCanvas = createCanvas(width, height);
  const roughCanvas = createCanvas(width, height);
  const bCtx = bumpCanvas.getContext('2d');
  const rCtx = roughCanvas.getContext('2d');

  if (bCtx && rCtx) {
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, width, height);
    bCtx.scale(ENGRAVING_SCALE, ENGRAVING_SCALE);
    drawEngravingLayout(bCtx, '#6e6e6e', '#767676');

    const baseLevel = Math.round(ENGRAVING_BASE_ROUGHNESS * 255);
    const engravedLevel = Math.round(
      (ENGRAVING_BASE_ROUGHNESS + ENGRAVING_ROUGHNESS_LIFT) * 255
    );
    rCtx.fillStyle = `rgb(${baseLevel}, ${baseLevel}, ${baseLevel})`;
    rCtx.fillRect(0, 0, width, height);
    rCtx.scale(ENGRAVING_SCALE, ENGRAVING_SCALE);
    const engravedFill = `rgb(${engravedLevel}, ${engravedLevel}, ${engravedLevel})`;
    drawEngravingLayout(rCtx, engravedFill, engravedFill);
  }

  const bumpMap = new CanvasTexture(bumpCanvas);
  bumpMap.needsUpdate = true;
  const roughnessMap = new CanvasTexture(roughCanvas);
  roughnessMap.needsUpdate = true;

  engravingReliefCache = { bumpMap, roughnessMap };
  return engravingReliefCache;
}

export function getBackplateEngravingTextures(finish: EngravingFinish): {
  map: CanvasTexture;
  bumpMap: CanvasTexture;
  roughnessMap: CanvasTexture;
} {
  const relief = getEngravingRelief();
  const cacheKey = `${finish.id}:${finish.backplateColor}`;
  const cached = engravingMapCache.get(cacheKey);
  if (cached) return { map: cached, ...relief };

  engravingMapCache.forEach((texture) => texture.dispose());
  engravingMapCache.clear();

  const width = ENGRAVING_WIDTH * ENGRAVING_SCALE;
  const height = ENGRAVING_HEIGHT * ENGRAVING_SCALE;
  const colorCanvas = createCanvas(width, height);
  const ctx = colorCanvas.getContext('2d');

  if (ctx) {
    const palette = getEngravingPalette(finish);
    ctx.clearRect(0, 0, width, height);
    ctx.scale(ENGRAVING_SCALE, ENGRAVING_SCALE);
    drawEngravingLayout(ctx, palette.main, palette.footer);
  }

  const map = new CanvasTexture(colorCanvas);
  map.colorSpace = SRGBColorSpace;
  map.needsUpdate = true;

  engravingMapCache.set(cacheKey, map);
  return { map, ...relief };
}

export function getBrushedMetalTexture(): CanvasTexture {
  if (brushedMetalCache) return brushedMetalCache;

  const size = 256;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const image = ctx.createImageData(size, size);
    const rowLevels = Array.from({ length: size }, () => Math.random());
    for (let y = 0; y < size; y++) {
      const row = rowLevels[y];
      const neighbor = rowLevels[(y + 1) % size];
      const streak = (row * 0.6 + neighbor * 0.4 - 0.5) * 0.06;
      for (let x = 0; x < size; x++) {
        const grain = (Math.random() - 0.5) * 0.04;
        const value = Math.round(
          Math.min(1, Math.max(0, 0.29 + streak + grain)) * 255
        );
        const index = (y * size + x) * 4;
        image.data[index] = value;
        image.data[index + 1] = value;
        image.data[index + 2] = value;
        image.data[index + 3] = 255;
      }
    }
    ctx.putImageData(image, 0, 0);
  }

  const texture = new CanvasTexture(canvas);
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(2, 10);
  texture.needsUpdate = true;

  brushedMetalCache = texture;
  return texture;
}

export function getRubberNoiseTexture(): CanvasTexture {
  if (rubberNoiseCache) return rubberNoiseCache;

  const size = 128;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const image = ctx.createImageData(size, size);
    for (let i = 0; i < size * size; i++) {
      const value = Math.round((0.86 + (Math.random() - 0.5) * 0.12) * 255);
      image.data[i * 4] = value;
      image.data[i * 4 + 1] = value;
      image.data[i * 4 + 2] = value;
      image.data[i * 4 + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
  }

  const texture = new CanvasTexture(canvas);
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(6, 6);
  texture.needsUpdate = true;

  rubberNoiseCache = texture;
  return texture;
}
