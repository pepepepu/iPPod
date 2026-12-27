import 'styled-components';
import { ThemeType } from './theme';

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: ThemeType['colors'];
    gradients: ThemeType['gradients'];
    shadows: ThemeType['shadows'];
    fonts: ThemeType['fonts'];
  }
}
