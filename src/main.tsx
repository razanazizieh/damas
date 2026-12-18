import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootEl = document.documentElement;
const mountNode = document.getElementById('root')!;
let fontsCleared = false;

const clearFontsLoading = () => {
  if (fontsCleared) return;
  fontsCleared = true;
  rootEl.classList.remove('fonts-loading');
};

const fallbackTimer = window.setTimeout(clearFontsLoading, 1500);

createRoot(mountNode).render(<App />);

const waitForFonts = () => {
  if (typeof document === 'undefined' || !document.fonts?.ready) {
    window.clearTimeout(fallbackTimer);
    clearFontsLoading();
    return;
  }
  document.fonts.ready.then(
    () => {
      window.clearTimeout(fallbackTimer);
      clearFontsLoading();
    },
    () => {
      window.clearTimeout(fallbackTimer);
      clearFontsLoading();
    }
  );
};

const waitForMountAndFonts = () => {
  if (mountNode.childElementCount > 0) {
    waitForFonts();
  } else {
    window.requestAnimationFrame(waitForMountAndFonts);
  }
};

window.requestAnimationFrame(waitForMountAndFonts);
