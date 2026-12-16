import {
  homeContent,
  type IPPodColorPreset,
} from '../../content/homeContent';
import { PrintRed, SpecText } from '../HudPrimitives/styles';
import * as S from './styles';

export interface ColorPickerProps {
  activeColorId: string;
  onSelectColor: (preset: IPPodColorPreset) => void;
}

export function ColorPicker({
  activeColorId,
  onSelectColor,
}: ColorPickerProps) {
  const presets = homeContent.colorPresets;
  const activeIndex = Math.max(
    0,
    presets.findIndex((preset) => preset.id === activeColorId)
  );
  const activePreset = presets[activeIndex];

  return (
    <S.BottomRightPanel>
      <S.FinishCard>
        <S.FinishHeader>
          <PrintRed>Acabamento anodizado</PrintRed>
          <SpecText>
            {String(activeIndex + 1).padStart(2, '0')}/
            {String(presets.length).padStart(2, '0')}
          </SpecText>
        </S.FinishHeader>
        <S.SwatchList role="radiogroup" aria-label="Cor do iPPod">
          {presets.map((preset) => {
            const isActive = preset.id === activeColorId;
            return (
              <S.ColorSwatchButton
                key={preset.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                aria-label={preset.name}
                title={preset.name}
                $hex={preset.swatchHex}
                $active={isActive}
                onClick={() => onSelectColor(preset)}
              />
            );
          })}
        </S.SwatchList>
        <S.FinishFooter>
          <S.FinishName>{activePreset.finishCode}</S.FinishName>
          <SpecText>{activePreset.name}</SpecText>
        </S.FinishFooter>
      </S.FinishCard>
    </S.BottomRightPanel>
  );
}
