import {
  mobileStickersContent,
  type MobileStickerZone,
} from '../../content/sections/mobileStickersContent';
import { getStickerDataUrl } from '../../utils/stickerArtwork';
import * as S from './styles';

export interface MobileStickersProps {
  zone: MobileStickerZone;
}

export function MobileStickers({ zone }: MobileStickersProps) {
  return mobileStickersContent
    .filter((sticker) => sticker.zone === zone)
    .map((sticker) => (
      <S.VinylSticker
        key={sticker.id}
        src={getStickerDataUrl(sticker.id)}
        alt=""
        draggable={false}
        $placement={sticker}
      />
    ));
}
