import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/reset.css';

const rootElement = document.getElementById('root')!;
const isQuickView = /^\/rapido\/?$/.test(window.location.pathname);

// A Visualização rápida (/rapido) é uma página leve: não carrega Three.js.
// Em produção ela chega pré-renderizada no HTML, então é hidratada.
if (isQuickView) {
  import('./quick/QuickApp').then(({ QuickApp }) => {
    const app = (
      <StrictMode>
        <QuickApp />
      </StrictMode>
    );

    if (rootElement.hasChildNodes()) {
      hydrateRoot(rootElement, app);
    } else {
      createRoot(rootElement).render(app);
    }
  });
} else {
  import('./App.tsx').then(({ default: App }) => {
    createRoot(rootElement).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  });
}
