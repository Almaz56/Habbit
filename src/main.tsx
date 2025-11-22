import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { registerServiceWorker } from './utils/serviceWorkerRegistration'
import { ErrorBoundary } from './components/ErrorBoundary'

// Story 1.9: Register service worker for PWA offline support
// Register after app loads to avoid blocking initial render
if (typeof window !== 'undefined') {
  registerServiceWorker()
}

// StrictMode только в development для лучшей производительности в production
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found');
}

const root = ReactDOM.createRoot(rootElement);

// Error boundary for initial render
try {
  if (import.meta.env.DEV) {
    root.render(
      <React.StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </React.StrictMode>
    );
  } else {
    root.render(
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    );
  }
} catch (error) {
  console.error('Error rendering app:', error);
  root.render(
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Ошибка загрузки приложения</h1>
      <p>Пожалуйста, обновите страницу или проверьте консоль браузера (F12)</p>
      <pre style={{ textAlign: 'left', background: '#f0f0f0', padding: '10px', borderRadius: '4px' }}>
        {String(error)}
      </pre>
    </div>
  );
}
