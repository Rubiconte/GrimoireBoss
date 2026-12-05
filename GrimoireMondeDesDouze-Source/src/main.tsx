import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/fonts';
import './styles/grimoire.css';

// In the desktop app the window is frameless and transparent: only the book
// is drawn (see electron/main.cjs). In a browser the desk background stays.
if (window.grimoireWindow) {
  document.documentElement.classList.add('is-desktop');
} else {
  // In a browser the book keeps the desktop layout (a 1240×800 stage) and is
  // scaled to fit the window, so nothing gets cut off on smaller screens.
  const root = document.documentElement;
  root.classList.add('is-web');
  const fit = () => {
    const zoom = Math.min(window.innerWidth / 1240, window.innerHeight / 800, 1.35);
    root.style.setProperty('--web-zoom', String(zoom));
  };
  fit();
  window.addEventListener('resize', fit);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
