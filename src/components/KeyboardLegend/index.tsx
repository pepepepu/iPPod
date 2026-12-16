import type { ScreenId } from '../../content/homeContent';
import { Keycap, SpecText } from '../HudPrimitives/styles';
import type { PowerStatus } from '../ScreenArea';
import * as S from './styles';

export interface KeyboardLegendProps {
  powerStatus: PowerStatus;
  currentScreen: ScreenId;
}

interface LegendItem {
  keys: { label: string; wide?: boolean; aria: string }[];
  action: string;
}

const getLegend = (currentScreen: ScreenId): LegendItem[] => {
  const navigation: LegendItem =
    currentScreen === 'projects'
      ? {
          keys: [
            { label: '←', aria: 'Seta para a esquerda' },
            { label: '→', aria: 'Seta para a direita' },
          ],
          action: 'Cover Flow',
        }
      : {
          keys: [
            { label: '↑', aria: 'Seta para cima' },
            { label: '↓', aria: 'Seta para baixo' },
          ],
          action: 'Navegar',
        };

  return [
    navigation,
    { keys: [{ label: '↵', aria: 'Enter' }], action: 'Selecionar' },
    { keys: [{ label: 'esc', wide: true, aria: 'Esc' }], action: 'Voltar' },
    { keys: [{ label: 'P', aria: 'Tecla P' }], action: 'Desligar' },
  ];
};

export function KeyboardLegend({
  powerStatus,
  currentScreen,
}: KeyboardLegendProps) {
  const isVisible = powerStatus === 'on';

  return (
    <S.LegendDock $visible={isVisible} aria-hidden={!isVisible}>
      <SpecText>CONTROLES</SpecText>
      <S.LegendDivider />
      {getLegend(currentScreen).map((item) => (
        <S.LegendItem key={item.action}>
          <S.KeyGroup>
            {item.keys.map((key) => (
              <Keycap key={key.label} $wide={key.wide} aria-label={key.aria}>
                {key.label}
              </Keycap>
            ))}
          </S.KeyGroup>
          <span>{item.action}</span>
        </S.LegendItem>
      ))}
    </S.LegendDock>
  );
}
