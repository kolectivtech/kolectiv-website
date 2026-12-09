import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import Motion from './Motion'
import './index.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('The application root element was not found.')
}

const app = (
  <React.StrictMode>
    <App />
    <Motion />
  </React.StrictMode>
)

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
