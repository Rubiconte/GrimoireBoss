import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/fonts';
import './styles/grimoire.css';

// In the desktop app the window is frameless and transparent: only the book
// is drawn (see electron/main.cjs). In a browser the desk background stays.
if (window.grimoireWindow) document.documentElement.classList.add('is-desktop');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
