import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

try {
  console.log(renderToString(<App />));
} catch (err) {
  console.error("RENDER ERROR:", err);
}