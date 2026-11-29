
import React from 'react';
import ReactDOM from 'react-dom/client';
import './src/index.css';
import App from './App';

// Registra o Service Worker oficial do PWA para suporte 100% offline
if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    // Desregistra automaticamente workers legados de build anterior que causavam reload
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      for (const reg of registrations) {
        if (reg.active && reg.active.scriptURL.includes('sw.js')) {
          reg.unregister();
        }
      }
    }).catch(() => {});

    // Registra o service-worker.js principal
    navigator.serviceWorker
      .register('./service-worker.js')
      .then((registration) => {
        console.log('PWA Service Worker ativo:', registration.scope);
      })
      .catch((error) => {
        console.warn('Registro do Service Worker:', error);
      });
  });
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
