import {StrictMode, lazy, Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import './index.css';
import './styles/workbench.css';
import './styles/sentinel-aurora.css';
import './styles/sentinel-nexus.css';
import './styles/sentinel-refined.css';
import './styles/sentinel-clarity.css';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { ErrorBoundary } from './components/common/ErrorBoundary.tsx';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { isPublicWebsite } from './lib/publicWebsite';
import './styles/sentinel-next.css';

const PublicWebsite = lazy(() => import('./components/marketing/PublicWebsite').then(module => ({ default: module.PublicWebsite })));
const App = lazy(() => import('./App.tsx'));
const V8WorkerConsentPage = lazy(() => import('./components/simulation/V8WorkerConsentPage.tsx').then(module => ({ default: module.V8WorkerConsentPage })));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <ThemeProvider>
        <Suspense fallback={<p role="status">Carregando Sentinel Consig…</p>}>
          {window.location.pathname === '/consentimento-v8' ? <V8WorkerConsentPage /> : isPublicWebsite(window.location.hostname, window.location.pathname) ? <PublicWebsite /> : <App />}
        </Suspense>
        <SpeedInsights />
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>,
);


