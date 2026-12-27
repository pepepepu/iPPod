import { ThemeProvider } from 'styled-components';
import type { QuickLocale } from '../content/sections/quickContent';
import { theme } from '../styles/theme';
import { QuickView } from './QuickView';
import { QuickGlobalStyle } from './styles';

export function QuickApp({ locale }: { locale: QuickLocale }) {
  return (
    <ThemeProvider theme={theme}>
      <QuickGlobalStyle />
      <QuickView locale={locale} />
    </ThemeProvider>
  );
}
