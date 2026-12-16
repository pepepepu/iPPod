import { BsArrowUpRight } from 'react-icons/bs';
import { Keycap, Led } from '../HudPrimitives/styles';
import type { PowerStatus } from '../ScreenArea';
import * as S from './styles';

export interface StatusHeaderProps {
  powerStatus: PowerStatus;
}

export function StatusHeader({ powerStatus }: StatusHeaderProps) {
  const isOff = powerStatus === 'off';

  return (
    <>
      <S.DeviceMark>
        <S.MarkRow>
          <Led $on={powerStatus === 'on'} aria-hidden="true" />
          <S.DeviceName>iPPod</S.DeviceName>
          <S.PowerHint $visible={isOff} aria-hidden={!isOff}>
            Pressione <Keycap>P</Keycap> para ligar
          </S.PowerHint>
        </S.MarkRow>
        <S.RotateHint $visible={isOff} aria-hidden={!isOff}>
          Arraste para girar o aparelho
        </S.RotateHint>
      </S.DeviceMark>

      <S.TopRightGroup>
        <S.QuickViewLink href="/rapido">
          <span>Versão rápida</span>
          <BsArrowUpRight size={10} aria-hidden="true" />
        </S.QuickViewLink>
        <S.Credit>Powered by Pedro Paulo</S.Credit>
      </S.TopRightGroup>
    </>
  );
}
