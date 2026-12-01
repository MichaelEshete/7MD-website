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
