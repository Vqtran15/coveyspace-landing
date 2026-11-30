// After `vite build` (the browser files) and `vite build --ssr` (entry-server.jsx), write each page out
// as finished HTML, so search engines and link previews see the words without running JavaScript.
// The browser then picks up from that HTML (hydrateRoot in main.jsx).

import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

// url → file. 404.html is what Vercel serves, with a 404 status, for any address that isn't a page.
const PAGES = [
  ['/', 'index.html'],
  ['/privacy', 'privacy/index.html'],
  ['/churches', 'churches/index.html'],
  ['/404', '404.html'],
]

const template = readFileSync(join(dist, 'index.html'), 'utf8')
const { render } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

for (const [url, file] of PAGES) {
  const { html, head } = render(url)
  if (!html.includes('<h1')) throw new Error(`Pre-render of ${url} has no <h1>; something went wrong`)
  const out = template
    .replace('<!--app-head-->', head)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
  mkdirSync(dirname(join(dist, file)), { recursive: true })
  writeFileSync(join(dist, file), out)
  console.log(`pre-rendered ${url} → dist/${file} (${Math.round(out.length / 1024)} KB)`)
}

rmSync(ssrDir, { recursive: true, force: true })
