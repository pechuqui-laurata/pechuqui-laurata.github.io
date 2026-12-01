import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
// Fonts are bundled with the site (no Google Fonts request).
import '@fontsource/big-shoulders-display/900';
import '@fontsource/inter-tight/300';
import '@fontsource/inter-tight/400';
import '@fontsource/inter-tight/500';
import '@fontsource/inter-tight/600';
import '@fontsource/inter-tight/700';
import './styles.css';

// BASE_URL is "/" locally and "/repo-name/" on GitHub Pages.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
