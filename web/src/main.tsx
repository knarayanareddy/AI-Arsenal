import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { EntryPage } from './components/EntryPage';
import { parsePath } from './router';
// Self-hosted fonts (review finding: Google CDN = privacy + performance
// dependency). Fontsource ships the exact woff2 files locally.
import '@fontsource/funnel-display/400.css';
import '@fontsource/funnel-display/500.css';
import '@fontsource/funnel-display/600.css';
import '@fontsource/funnel-display/700.css';
import '@fontsource/funnel-display/800.css';
import '@fontsource/funnel-sans/300.css';
import '@fontsource/funnel-sans/400.css';
import '@fontsource/funnel-sans/500.css';
import '@fontsource/funnel-sans/600.css';
import '@fontsource/funnel-sans/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import './styles/globals.css';

const initialRoute = parsePath(window.location.pathname).route;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {initialRoute ? (
      <EntryPage collection={initialRoute.collection} id={initialRoute.id} />
    ) : (
      <App />
    )}
  </React.StrictMode>
);
