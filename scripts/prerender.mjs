import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({
  appType: 'custom',
  server: { middlewareMode: true },
})

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx')
  const renderedApp = renderToString(createElement(App))
  const outputPath = resolve('dist/index.html')
  const html = await readFile(outputPath, 'utf8')
  const root = /<div id="root">[\s\S]*?<\/div>/

  if (!root.test(html)) {
    throw new Error('Could not find the expected application root in dist/index.html.')
  }

  await writeFile(outputPath, html.replace(root, `<div id="root">${renderedApp}</div>`))
} finally {
  await vite.close()
}
