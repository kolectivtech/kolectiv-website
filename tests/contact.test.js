import test from 'node:test'
import assert from 'node:assert/strict'
import worker from '../src/index.js'
import { confirmation, notification } from '../src/templates.js'

const env = {
  ZOHO_ACCOUNTS_DOMAIN: 'https://accounts.zoho.com',
  ZOHO_API_DOMAIN: 'https://mail.zoho.com',
  ZOHO_ACCOUNT_ID: '123',
  ZOHO_CLIENT_ID: 'test',
  ZOHO_CLIENT_SECRET: 'test',
  ZOHO_REFRESH_TOKEN: 'test',
  CONTACT_EMAIL: 'team@example.test',
  CONTACT_FROM_EMAIL: 'team@example.test',
  CONTACT_CONFIRMATION_FROM_EMAIL: 'noreply@kolectiv.com.do',
  ALLOWED_ORIGINS: 'https://kolectiv.com.do,https://www.kolectiv.com.do',
  CONTACT_LIMITER: { limit: async () => ({ success: true }) },
  ASSETS: { fetch: async () => new Response('asset') },
}
const contact = { name: '<Test>', email: 'visitor@example.test', company: 'Example', phone: '1234567890', sector: 'Servicios', projectType: 'Software', message: 'Hello' }
function request(body = contact, options = {}) {
  return new Request('https://kolectiv.com.do/api/contact', {
    method: 'POST',
    headers: { Origin: 'https://kolectiv.com.do', 'Content-Type': 'application/json', 'CF-Connecting-IP': '192.0.2.1' },
    body: JSON.stringify(body),
    ...options,
  })
}
function mockZoho(t, mailResponses = [200, 200], token = { access_token: 'test' }) {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({ url, options })
    if (url.includes('/oauth/')) return Response.json(token)
    const code = mailResponses.shift()
    return Response.json({ status: { code } }, { status: code >= 400 ? code : 200 })
  })
  return calls
}

test('sends two messages only after validation, with escaped HTML', async (t) => {
  const calls = mockZoho(t)
  const result = await worker.fetch(request(), env)
  assert.equal(result.status, 200)
  assert.equal((await result.json()).confirmation, true)
  assert.equal(calls.length, 3)
  const first = JSON.parse(calls[1].options.body)
  assert.equal(first.fromAddress, env.CONTACT_FROM_EMAIL)
  assert.match(first.content, /&lt;Test&gt;/)
  assert.equal(first.subject, 'Nueva solicitud de proyecto | <Test>')
  const second = JSON.parse(calls[2].options.body)
  assert.equal(second.toAddress, contact.email)
  assert.equal(second.fromAddress, 'noreply@kolectiv.com.do')
  assert.match(second.content, /Gracias por contactar con KOLECTIV/)
})

test('renders accented input safely in HTML and retains plain-text templates', () => {
  const data = { ...contact, name: 'María <López>', message: 'Automatización & datos\nSegunda línea' }
  const internal = notification(data, '2026-12-11T00:00:00.000Z')
  const visitor = confirmation(data)
  assert.match(internal.html, /María &lt;López&gt;/)
  assert.match(internal.html, /Automatización &amp; datos<br>Segunda línea/)
  assert.match(internal.text, /Automatización & datos\nSegunda línea/)
  assert.match(visitor.html, /María &lt;López&gt;/)
  assert.match(visitor.text, /María <López>/)
  assert.match(visitor.html, /src="https:\/\/kolectiv\.com\.do\/firma_kolectiv\.png"/)
  assert.match(visitor.text, /https:\/\/kolectiv\.com\.do/)
})

test('ignores removed fields in incoming legacy payloads', async (t) => {
  const calls = mockZoho(t)
  const result = await worker.fetch(request({ ...contact, budget: 'old-budget-marker', start_date: 'old-date-marker' }), env)
  assert.equal(result.status, 200)
  for (const call of calls.slice(1)) {
    assert.doesNotMatch(call.options.body, /old-budget-marker|old-date-marker/)
  }
})

test('rejects invalid input without calling Zoho', async (t) => {
  const calls = mockZoho(t)
  for (const body of [
    { ...contact, email: 'invalid' },
    { ...contact, name: '' },
    { ...contact, name: 'Name\r\nBcc: other@example.test' },
    { ...contact, company: '' },
    { ...contact, phone: '' },
    { ...contact, sector: '' },
    { ...contact, projectType: '' },
    { ...contact, message: 'x'.repeat(4001) },
    { ...contact, website: 'bot' },
  ]) assert.equal((await worker.fetch(request(body), env)).status, 400)
  assert.equal(calls.length, 0)
})

test('rejects abusive requests and unexpected origins', async (t) => {
  const calls = mockZoho(t)
  const limited = { ...env, CONTACT_LIMITER: { limit: async () => ({ success: false }) } }
  assert.equal((await worker.fetch(request(), limited)).status, 429)
  assert.equal((await worker.fetch(request(contact, { headers: { Origin: 'https://evil.example', 'Content-Type': 'application/json' } }), env)).status, 403)
  assert.equal((await worker.fetch(request({ ...contact, message: 'x'.repeat(17000) }), env)).status, 413)
  assert.equal(calls.length, 0)
})

test('does not send mail when refresh fails', async (t) => {
  const calls = mockZoho(t, [], { error: 'invalid_code' })
  assert.equal((await worker.fetch(request(), env)).status, 502)
  assert.equal(calls.length, 1)
})

test('rejects Zoho redirects without forwarding credentials', async (t) => {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({ url, options })
    return new Response(null, { status: 302, headers: { Location: 'https://other.example/' } })
  })
  assert.equal((await worker.fetch(request(), env)).status, 502)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].options.redirect, 'manual')
})

test('rejects redirects during mail delivery without sending confirmation', async (t) => {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({ url, options })
    return url.includes('/oauth/') ? Response.json({ access_token: 'test' }) :
      new Response(null, { status: 302, headers: { Location: 'https://other.example/' } })
  })
  assert.equal((await worker.fetch(request(), env)).status, 502)
  assert.equal(calls.length, 2)
  assert.equal(calls[1].options.redirect, 'manual')
})

test('does not send confirmation when notification fails', async (t) => {
  const calls = mockZoho(t, [500])
  assert.equal((await worker.fetch(request(), env)).status, 502)
  assert.equal(calls.length, 2)
})

test('rejects a Zoho error even if the HTTP status is successful', async (t) => {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url) => {
    calls.push(url)
    return Response.json(url.includes('/oauth/') ? { access_token: 'test' } : { status: { code: 400 } })
  })
  assert.equal((await worker.fetch(request(), env)).status, 502)
  assert.equal(calls.length, 2)
})

test('reports partial success when confirmation fails', async (t) => {
  const calls = mockZoho(t, [200, 500])
  const result = await worker.fetch(request(), env)
  assert.equal(result.status, 202)
  assert.equal((await result.json()).confirmation, false)
  assert.equal(calls.length, 3)
})

test('fails closed without configuration and preserves asset routing', async () => {
  assert.equal((await worker.fetch(request(), { ...env, CONTACT_LIMITER: undefined })).status, 503)
  assert.equal((await worker.fetch(new Request('https://kolectiv.com.do/api/contact'), env)).status, 405)
  assert.equal((await worker.fetch(new Request('https://kolectiv.com.do/api/zoho/callback'), env)).status, 404)
  assert.equal(await (await worker.fetch(new Request('https://kolectiv.com.do/servicios'), env)).text(), 'asset')
})
