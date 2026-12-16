import { BsArrowUpRight } from 'react-icons/bs';
import { Keycap, Led, PrintRed, SpecText } from '../HudPrimitives/styles';
import type { PowerStatus } from '../ScreenArea';
import * as S from './styles';

export interface StatusHeaderProps {
  powerStatus: PowerStatus;
}

const statusCopy: Record<PowerStatus, string> = {
  off: 'para ligar',
  booting: 'Inicializando o sistema…',
  on: 'Ligado. Navegue pelas setas ou pela Click Wheel.',
};

export function StatusHeader({ powerStatus }: StatusHeaderProps) {
  const isOn = powerStatus === 'on';

  return (
    <>
      <S.ModelLabel>
        <S.LabelBand aria-hidden="true" />
        <S.LabelContent>
          <S.LabelTopRow>
            <Led $on={isOn} aria-hidden="true" />
            <S.ModelName>iPPod</S.ModelName>
            <SpecText>MOD. IPPOD-01 // REV 2.0</SpecText>
          </S.LabelTopRow>
          <S.LabelRule />
          <S.LabelStatus aria-live="polite">
            {powerStatus === 'off' && (
              <>
                Pressione <Keycap>P</Keycap>
              </>
            )}
            <span>{statusCopy[powerStatus]}</span>
          </S.LabelStatus>
          <PrintRed>Portfólio interativo · 127 GB</PrintRed>
        </S.LabelContent>
      </S.ModelLabel>

      <S.TopRightGroup>
        <S.QuickViewLink href="/rapido">
          <span>Versão rápida</span>
          <BsArrowUpRight size={10} aria-hidden="true" />
        </S.QuickViewLink>
        <S.CreditSpec>
          <SpecText>POWERED BY</SpecText>
          <S.CreditName>Pedro Paulo</S.CreditName>
          <SpecText>SE · BR</SpecText>
        </S.CreditSpec>
      </S.TopRightGroup>
    </>
  );
}
