export interface CoverProps {
  uid: string;
}

export function Sparkle({
  x,
  y,
  r,
  fill = '#ffffff',
  opacity = 1,
}: {
  x: number;
  y: number;
  r: number;
  fill?: string;
  opacity?: number;
}) {
  const k = r * 0.16;
  return (
    <path
      d={`M${x} ${y - r} C${x + k} ${y - k} ${x + k} ${y - k} ${x + r} ${y} C${x + k} ${y + k} ${x + k} ${y + k} ${x} ${y + r} C${x - k} ${y + k} ${x - k} ${y + k} ${x - r} ${y} C${x - k} ${y - k} ${x - k} ${y - k} ${x} ${y - r} Z`}
      fill={fill}
      opacity={opacity}
    />
  );
}

interface CoverTextProps {
  children: string;
  font: string;
  size: number;
  color?: string;
  x: number;
  y: number;
  anchor?: 'start' | 'middle' | 'end';
  spacing?: number;
  rotate?: number;
  weight?: number;
  italic?: boolean;
  opacity?: number;
  outline?: string;
  outlineWidth?: number;
  glow?: string;
}

export function CoverText({
  children,
  font,
  size,
  color = '#ffffff',
  x,
  y,
  anchor = 'start',
  spacing,
  rotate,
  weight = 400,
  italic,
  opacity,
  outline,
  outlineWidth = 3,
  glow,
}: CoverTextProps) {
  return (
    <text
      x={x}
      y={y}
      fontFamily={font}
      fontSize={size}
      fontWeight={weight}
      fontStyle={italic ? 'italic' : undefined}
      letterSpacing={spacing}
      fill={color}
      opacity={opacity}
      textAnchor={anchor}
      stroke={outline}
      strokeWidth={outline ? outlineWidth : undefined}
      strokeLinejoin="round"
      paintOrder="stroke"
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
      style={glow ? { filter: `drop-shadow(0 0 3px ${glow})` } : undefined}
    >
      {children}
    </text>
  );
}
