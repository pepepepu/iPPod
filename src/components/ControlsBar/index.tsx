import { Fragment } from 'react';
import type { PowerStatus } from '../ScreenArea';
import * as S from './styles';

export interface ControlsBarProps {
  powerStatus: PowerStatus;
}

interface ControlHint {
  keys: { label: string; name: string; wide?: boolean }[];
  action: string;
}

const controlHints: ControlHint[] = [
  { keys: [{ label: 'P', name: 'P' }], action: 'Desligar' },
  {
    keys: [
      { label: '↑', name: 'Seta para cima' },
      { label: '↓', name: 'Seta para baixo' },
    ],
    action: 'Navegar',
  },
  {
    keys: [
      { label: '←', name: 'Seta para a esquerda' },
      { label: '→', name: 'Seta para a direita' },
    ],
    action: 'Cover Flow',
  },
  { keys: [{ label: '↵', name: 'Enter' }], action: 'Abrir' },
  { keys: [{ label: 'ESC', name: 'Esc', wide: true }], action: 'Voltar' },
];

export function ControlsBar({ powerStatus }: ControlsBarProps) {
  const isVisible = powerStatus !== 'off';

  return (
    <S.Bar
      $visible={isVisible}
      aria-label="Controles do teclado"
      aria-hidden={!isVisible}
    >
      {controlHints.map((hint, index) => (
        <Fragment key={hint.action}>
          {index > 0 && <S.Divider aria-hidden="true" />}
          <S.Hint>
            <S.KeyGroup>
              {hint.keys.map((key) => (
                <S.MetalKey key={key.label} $wide={key.wide} title={key.name}>
                  {key.label}
                </S.MetalKey>
              ))}
            </S.KeyGroup>
            <S.HintLabel>{hint.action}</S.HintLabel>
          </S.Hint>
        </Fragment>
      ))}
    </S.Bar>
  );
}
