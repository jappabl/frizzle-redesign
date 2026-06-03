import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import Dashboard from './pages/Dashboard.jsx';
import './styles/tokens.css';
import './styles/global.css';

// Mark that JS is running so reveal-on-scroll can hide-then-animate. Without
// this class the .reveal content stays visible (JS-off, crawlers, prerender).
document.documentElement.classList.add('js');

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      {/* Everything else keeps rendering the marketing landing (matches the
          pre-router behavior where any path showed the landing). */}
      <Route path="*" element={<App />} />
    </Routes>
  </BrowserRouter>
);
