import {
  homeContent,
  type IPPodColorPreset,
} from '../../content/homeContent';
import * as S from './styles';

export interface ColorPickerProps {
  activeColorId: string;
  onSelectColor: (preset: IPPodColorPreset) => void;
}

export function ColorPicker({
  activeColorId,
  onSelectColor,
}: ColorPickerProps) {
  return (
    <S.BottomRightPanel>
      <S.SwatchCapsule role="radiogroup" aria-label="Cor do iPPod">
        {homeContent.colorPresets.map((preset) => {
          const isActive = preset.id === activeColorId;
          return (
            <S.ColorSwatchButton
              key={preset.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              aria-label={preset.name}
              data-label={preset.name}
              $hex={preset.swatchHex}
              $active={isActive}
              onClick={(event) => {
                event.currentTarget.blur();
                onSelectColor(preset);
              }}
            />
          );
        })}
      </S.SwatchCapsule>
    </S.BottomRightPanel>
  );
}
