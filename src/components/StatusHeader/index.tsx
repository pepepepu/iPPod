import * as S from './styles';

export interface StatusHeaderProps {
  isDeviceActive: boolean;
}

export function StatusHeader({ isDeviceActive }: StatusHeaderProps) {
  return (
    <>
      <S.TopHeaderBadge>
        <S.StatusDot $isOn={isDeviceActive} />
        <span>
          iPPod •{' '}
          {isDeviceActive
            ? 'USE AS SETAS PARA NAVEGAR'
            : 'CLIQUE EM [P] PARA LIGAR'}
        </span>
      </S.TopHeaderBadge>

      <S.TopRightCredit>Powered by Pedro Paulo</S.TopRightCredit>
    </>
  );
}
