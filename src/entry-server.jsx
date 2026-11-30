import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'

// Used only at build time by scripts/prerender.mjs: one page as HTML, plus its <head> tags
export function render(url) {
  const helmetContext = {}
  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  )
  const { helmet } = helmetContext
  const head = helmet
    ? [helmet.title, helmet.meta, helmet.link, helmet.script].map(t => t.toString()).filter(Boolean).join('\n    ')
    : ''
  return { html, head }
}
