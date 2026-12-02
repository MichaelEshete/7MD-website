import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import { reduceMotion } from './lib/motion.js';
import './index.css';

// Motion (woven reveals, the loom, the rising logo) only when the visitor welcomes it.
if (!reduceMotion) document.documentElement.classList.add('motion');

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);

// Fade out the loading screen in index.html once the site has drawn and its fonts are in
// (held for at least 2s so the logo has a moment on screen).
const boot = document.getElementById('boot');
if (boot) {
  const fonts = Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1500))]);
  const minimum = new Promise((r) => setTimeout(r, Math.max(0, 2000 - performance.now())));
  Promise.all([fonts, minimum]).then(() => requestAnimationFrame(() => {
    boot.classList.add('done');
    setTimeout(() => boot.remove(), 450);
  }));
}
