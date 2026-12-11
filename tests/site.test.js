import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({ appType: 'custom', server: { middlewareMode: true } })
const { default: Site } = await vite.ssrLoadModule('/src/Site.tsx')
test.after(() => vite.close())

test('English form preserves the existing option values and field names', () => {
  const html = renderToStaticMarkup(createElement(Site, { path: '/en/' }))
  assert.match(html, /We turn ideas into technology/)
  assert.match(html, /name="projectType"/)
  assert.match(html, /value="Desarrollo de software">Software development/)
  assert.match(html, /value="Construcción e ingeniería">Construction and engineering/)
  assert.doesNotMatch(html, /name="budget"|name="start_date"/)
})

test('legal routes render drafts rather than the homepage', () => {
  for (const [path, title] of [
    ['/politica-de-privacidad', 'Política de privacidad'],
    ['/terminos-y-condiciones', 'Términos y condiciones'],
  ]) {
    const html = renderToStaticMarkup(createElement(Site, { path }))
    assert.match(html, new RegExp(`<h1>${title}</h1>`))
    assert.match(html, /Borrador para revisión jurídica/)
  }
})

test('English legal routes render translated drafts', () => {
  for (const [path, title] of [
    ['/en/politica-de-privacidad', 'Privacy policy'],
    ['/en/terminos-y-condiciones', 'Terms and conditions'],
  ]) {
    const html = renderToStaticMarkup(createElement(Site, { path }))
    assert.match(html, new RegExp(`<h1>${title}</h1>`))
    assert.match(html, /Draft for legal review/)
  }
})
