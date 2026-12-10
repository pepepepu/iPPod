import { ThemeProvider } from 'styled-components';
import { theme } from '../styles/theme';
import { QuickView } from './QuickView';
import { QuickGlobalStyle } from './styles';

export function QuickApp() {
  return (
    <ThemeProvider theme={theme}>
      <QuickGlobalStyle />
      <QuickView />
    </ThemeProvider>
  );
}
