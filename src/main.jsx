import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const root = document.getElementById('root');

// Production HTML is prerendered (scripts/prerender.ts), so attach to it
// instead of rebuilding the page; the dev server starts from an empty root.
if (root.hasChildNodes()) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
