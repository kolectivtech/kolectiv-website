import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import Site from './Site'
import Motion from './Motion'
import './index.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('The application root element was not found.')
}

const app = (
  <React.StrictMode>
    <Site path={location.pathname} />
    <Motion />
  </React.StrictMode>
)

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
