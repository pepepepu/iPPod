import type { ReactNode } from 'react';
import { COVER_FONTS } from './fonts';

export const COVER_W = 186;
export const COVER_H = 200;

export interface ArtworkProps {
  uid: string;
}

interface TypeProps {
  children: ReactNode;
  x: number;
  y: number;
  size: number;
  fill: string;
  weight?: number;
  stretch?: number;
  anchor?: 'start' | 'middle' | 'end';
  tracking?: number;
  fit?: number;
}

export function Type({
  children,
  x,
  y,
  size,
  fill,
  weight = 800,
  stretch = 100,
  anchor = 'start',
  tracking,
  fit,
}: TypeProps) {
  return (
    <text
      x={x}
      y={y}
      fontFamily={COVER_FONTS.sans}
      fontSize={size}
      fontWeight={weight}
      letterSpacing={tracking}
      textAnchor={anchor}
      fill={fill}
      textLength={fit}
      lengthAdjust={fit ? 'spacingAndGlyphs' : undefined}
      textRendering="geometricPrecision"
      style={{ fontStretch: `${stretch}%` }}
    >
      {children}
    </text>
  );
}

export function Ground({ fill }: { fill: string }) {
  return <rect width={COVER_W} height={COVER_H} fill={fill} />;
}
