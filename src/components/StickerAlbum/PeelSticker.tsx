import type { CSSProperties } from 'react';
import * as S from './styles';

export interface PeelStickerProps {
  src: string;
  alt: string;
  size: number;
  hidden?: boolean;
  animated?: boolean;
  withSheen?: boolean;
}

export function PeelSticker({
  src,
  alt,
  size,
  hidden = false,
  animated = false,
  withSheen = false,
}: PeelStickerProps) {
  const style = {
    '--sticker-size': `${size}px`,
    '--sticker-art': `url("${src}")`,
  } as CSSProperties;

  return (
    <S.PeelFrame style={style} $hidden={hidden} $animated={animated}>
      <S.PeelFace src={src} alt={alt} draggable={false} />
      <S.PeelFoldShade aria-hidden="true" />
      {withSheen && <S.PeelSheen aria-hidden="true" />}
      <S.PeelFlapShadow aria-hidden="true">
        <S.PeelFlap />
      </S.PeelFlapShadow>
    </S.PeelFrame>
  );
}
