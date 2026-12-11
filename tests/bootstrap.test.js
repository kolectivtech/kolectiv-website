import test from 'node:test'
import assert from 'node:assert/strict'
import worker from '../scripts/zoho-bootstrap-worker.mjs'
import { findAccounts, receiveCode } from '../scripts/get-refresh-token.mjs'

const state = 'a'.repeat(43)
const env = { ASSETS: { fetch: async () => new Response('asset') } }
test('bootstrap redirects only a well-formed callback to loopback', async () => {
  const response = await worker.fetch(new Request(`https://kolectiv.com.do/api/zoho/callback?state=${state}&code=example`), env)
  assert.equal(response.status, 302)
  const location = new URL(response.headers.get('location'))
  assert.equal(location.origin, 'http://127.0.0.1:8765')
  assert.equal(location.pathname, '/callback')
  assert.equal(location.searchParams.get('state'), state)
  assert.equal(response.headers.get('cache-control'), 'no-store')
})
test('bootstrap rejects malformed or duplicated callback parameters and other hosts', async () => {
  for (const url of [
    'https://kolectiv.com.do/api/zoho/callback?state=bad&code=x',
    `https://kolectiv.com.do/api/zoho/callback?state=${state}&state=${state}&code=x`,
    `https://www.kolectiv.com.do/api/zoho/callback?state=${state}&code=x`,
  ]) assert.equal((await worker.fetch(new Request(url), env)).status, 400)
  assert.equal(await (await worker.fetch(new Request('https://kolectiv.com.do/'), env)).text(), 'asset')
})

test('local receiver rejects incorrect state before accepting the matching code', async () => {
  const pending = receiveCode(state, new URL('https://accounts.zoho.com/oauth/v2/auth'))
  await new Promise((resolve) => setTimeout(resolve, 100))
  const bad = await fetch(`http://127.0.0.1:8765/callback?state=${'b'.repeat(43)}&code=example`)
  assert.equal(bad.status, 400)
  const good = await fetch(`http://127.0.0.1:8765/callback?state=${state}&code=example`)
  assert.equal(good.status, 200)
  assert.equal(await pending, 'example')
})

test('account discovery returns only numeric IDs matching a confirmed address', () => {
  const accounts = [
    { accountId: '123', emailAddress: [{ mailId: 'INFO@kolectiv.com.do', isConfirmed: true }] },
    { accountId: '456', emailAddress: [{ mailId: 'info@kolectiv.com.do', isConfirmed: false }] },
    { accountId: 'not-numeric', primaryEmailAddress: 'info@kolectiv.com.do' },
  ]
  assert.deepEqual(findAccounts(accounts, 'info@kolectiv.com.do'), ['123'])
})
