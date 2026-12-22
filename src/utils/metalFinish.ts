import type { CSSProperties } from 'react';
import type { IPPodColorPreset } from '../content/homeContent';

type Rgb = [number, number, number];

function parseHex(hex: string): Rgb {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function mix(from: string, to: string, amount: number): string {
  const start = parseHex(from);
  const end = parseHex(to);
  const channels = start.map((channel, index) =>
    Math.round(channel + (end[index] - channel) * amount)
  );
  return `rgb(${channels.join(', ')})`;
}

function getLuminance(hex: string): number {
  const [r, g, b] = parseHex(hex);
  return (r * 0.299 + g * 0.587 + b * 0.114) / 255;
}

export const metalGrain = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.7' numOctaves='3' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix values='3.4 0 0 0 -1.2 3.4 0 0 0 -1.2 3.4 0 0 0 -1.2 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23g)'/%3E%3C/svg%3E")`;

export function getChassisColor(preset: IPPodColorPreset): string {
  return preset.swatchHex;
}

export function getMetalFinishVars(preset: IPPodColorPreset): CSSProperties {
  const isLight = getLuminance(preset.swatchHex) > 0.7;
  const isDarkWheel = getLuminance(preset.wheelColor) < 0.5;
  const { swatchHex, anodized } = preset;

  return {
    '--metal-high': mix(swatchHex, anodized.light, isLight ? 0.7 : 0.2),
    '--metal-base': swatchHex,
    '--metal-low': isLight
      ? mix(swatchHex, anodized.shade, 0.5)
      : mix(swatchHex, '#000000', 0.1),
    '--metal-glow': isLight
      ? 'rgba(255, 255, 255, 0.5)'
      : 'rgba(255, 255, 255, 0.1)',
    '--cut-shade': isLight ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.42)',
    '--cut-light': isLight
      ? 'rgba(255, 255, 255, 0.95)'
      : 'rgba(255, 255, 255, 0.42)',
    '--wheel': preset.wheelColor,
    '--wheel-label': preset.wheelLabelColor,
    '--wheel-press': preset.wheelHoverColor,
    '--wheel-sheen': isDarkWheel
      ? 'rgba(255, 255, 255, 0.05)'
      : 'rgba(255, 255, 255, 0.7)',
    '--wheel-edge': isDarkWheel
      ? 'rgba(255, 255, 255, 0.12)'
      : 'rgba(255, 255, 255, 0.95)',
  } as CSSProperties;
}
