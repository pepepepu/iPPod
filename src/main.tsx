import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/reset.css';

const rootElement = document.getElementById('root')!;
const pathname = window.location.pathname.replace(/\/$/, '');
const isQuickView = pathname === '/rapido' || pathname === '/en';

if (isQuickView) {
  Promise.all([import('./quick/QuickApp'), import('./quick/meta')]).then(
    ([{ QuickApp }, { quickLocales }]) => {
      const locale =
        quickLocales.find((item) => item.path === pathname) ?? quickLocales[0];
      const app = (
        <StrictMode>
          <QuickApp locale={locale} />
        </StrictMode>
      );

      document.documentElement.lang = locale.lang;

      if (rootElement.hasChildNodes()) {
        hydrateRoot(rootElement, app);
      } else {
        createRoot(rootElement).render(app);
      }
    },
  );
} else {
  import('./App.tsx').then(({ default: App }) => {
    createRoot(rootElement).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  });
}
