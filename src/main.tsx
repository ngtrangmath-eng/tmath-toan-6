import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/be-vietnam-pro/700.css';
import '@fontsource/be-vietnam-pro/800.css';
import '@fontsource/pangolin/vietnamese-400.css';
import '@fontsource/pangolin/latin-400.css';
// KaTeX chỉ cho ô bài làm của học sinh (src/lib/katex.ts); học liệu dùng MathJax.
import 'katex/dist/katex.min.css';
import './styles/global.css';
import './styles/pages.css';
import './styles/home.css';
import './styles/robot-t.css';
import './styles/quick.css';
import './styles/games.css';
import './styles/theme-pink.css';
import './styles/studio.css';
import './styles/tutor.css';
import { applyMotionPreference } from './lib/motion';
import { App } from './App';

applyMotionPreference();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
