import * as S from './styles';

export interface StageLoaderProps {
  isReady: boolean;
}

export function StageLoader({ isReady }: StageLoaderProps) {
  return (
    <S.Overlay $isReady={isReady} role="status" aria-hidden={isReady}>
      <S.Signal>
        <S.Track aria-hidden="true" />
        <S.Caption>Carregando</S.Caption>
      </S.Signal>
    </S.Overlay>
  );
}
