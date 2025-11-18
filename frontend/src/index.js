import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Keep a minimal index.css if needed, or remove if not
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);