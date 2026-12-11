import { createServer } from 'node:http'
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import { spawn } from 'node:child_process'
import { emitKeypressEvents } from 'node:readline'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const redirect = 'https://kolectiv.com.do/api/zoho/callback'

class BootstrapError extends Error {}

export function findAccounts(data, email) {
  if (!Array.isArray(data)) return []
  const target = email.toLowerCase()
  return data.filter((account) => {
    if (!account || typeof account.accountId !== 'string' || !/^\d+$/.test(account.accountId)) return false
    const addresses = Array.isArray(account.emailAddress) ? account.emailAddress : []
    const senders = Array.isArray(account.sendMailDetails) ? account.sendMailDetails : []
    return account.primaryEmailAddress?.toLowerCase() === target ||
      addresses.some((address) => address.mailId?.toLowerCase() === target && address.isConfirmed === true) ||
      senders.some((sender) => sender.fromAddress?.toLowerCase() === target && sender.status === true)
  }).map((account) => account.accountId)
}

export async function promptSecret(label) {
  if (!process.stdin.isTTY) throw new BootstrapError('Ejecuta este script en una terminal interactiva.')
  process.stdout.write(label)
  emitKeypressEvents(process.stdin)
  process.stdin.setRawMode(true)
  process.stdin.resume()
  return new Promise((resolveInput, reject) => {
    let value = ''
    const onKey = (character, key) => {
      if (key?.ctrl && key.name === 'c') {
        finish()
        reject(new BootstrapError('Autorización cancelada.'))
      } else if (key?.name === 'return') {
        finish()
        resolveInput(value)
      } else if (key?.name === 'backspace') {
        value = value.slice(0, -1)
      } else if (character && !key?.ctrl && !key?.meta && character >= ' ') {
        value += character
      }
    }
    function finish() {
      process.stdin.off('keypress', onKey)
      process.stdin.setRawMode(false)
      process.stdin.pause()
      process.stdout.write('\n')
    }
    process.stdin.on('keypress', onKey)
  })
}

function storeSecret(name, value) {
  return new Promise((resolveStore, reject) => {
    const cli = resolve('node_modules', 'wrangler', 'bin', 'wrangler.js')
    const child = spawn(process.execPath, [cli, 'secret', 'put', name, '--name', 'kolectiv-website'], {
      stdio: ['pipe', 'ignore', 'ignore'],
    })
    child.on('error', () => reject(new BootstrapError(`No se pudo iniciar Wrangler para ${name}.`)))
    child.on('exit', (code) => code === 0 ? resolveStore() : reject(new BootstrapError(`No se pudo configurar ${name}.`)))
    child.stdin.on('error', () => {})
    child.stdin.end(value)
  })
}

export async function receiveCode(state, authorization) {
  const expected = Buffer.from(state)
  return new Promise((resolveCode, reject) => {
    let completed = false
    const server = createServer((request, response) => {
      const url = new URL(request.url || '/', 'http://127.0.0.1:8765')
      if (!completed && request.method === 'GET' && request.headers.host === '127.0.0.1:8765' && url.pathname === '/') {
        response.writeHead(302, { Location: authorization.toString(), 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' }).end()
        return
      }
      const states = url.searchParams.getAll('state')
      const codes = url.searchParams.getAll('code')
      const candidate = Buffer.from(states[0] || '')
      if (completed || request.method !== 'GET' || request.headers.host !== '127.0.0.1:8765' || url.pathname !== '/callback' ||
          states.length !== 1 || candidate.length !== expected.length || !timingSafeEqual(candidate, expected) ||
          codes.length !== 1 || !/^[A-Za-z0-9._-]{1,2048}$/.test(codes[0])) {
        response.writeHead(400, { 'Cache-Control': 'no-store' }).end('Autorización no válida.')
        return
      }
      completed = true
      response.writeHead(200, { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'Content-Type': 'text/plain; charset=utf-8' })
      response.end('Autorización recibida. Puedes cerrar esta página.')
      clearTimeout(timer)
      server.close(() => resolveCode(codes[0]))
    })
    server.on('error', () => { clearTimeout(timer); reject(new BootstrapError('No se pudo iniciar el servidor local de autorización; verifica que el puerto 8765 esté disponible.')) })
    const timer = setTimeout(() => {
      server.close()
      reject(new BootstrapError('La autorización expiró sin un callback válido.'))
    }, 5 * 60 * 1000)
    server.listen({ host: '127.0.0.1', port: 8765, exclusive: true }, () => {
      console.log('Servidor local listo en 127.0.0.1:8765.')
    })
  })
}

async function main() {
  const discover = process.argv.includes('--discover-account')
  console.log('Introduce las credenciales de Zoho en esta terminal; no se mostrarán.')
  const clientId = await promptSecret('Client ID: ')
  const clientSecret = await promptSecret('Client secret: ')
  if (!clientId || !clientSecret) throw new BootstrapError('Faltan credenciales de Zoho.')
  const state = randomBytes(32).toString('base64url')
  const verifier = randomBytes(32).toString('base64url')
  const challenge = createHash('sha256').update(verifier).digest('base64url')
  const authorization = new URL('https://accounts.zoho.com/oauth/v2/auth')
  for (const [key, value] of Object.entries({
    client_id: clientId, response_type: 'code', redirect_uri: redirect,
    scope: discover ? 'ZohoMail.accounts.READ' : 'ZohoMail.messages.CREATE',
    access_type: discover ? 'online' : 'offline', prompt: 'consent',
    state, code_challenge: challenge, code_challenge_method: 'S256',
  })) authorization.searchParams.set(key, value)
  const codePromise = receiveCode(state, authorization)
  console.log('Abre http://127.0.0.1:8765/ en tu navegador y autoriza Zoho.')
  const code = await codePromise
  const result = await fetch('https://accounts.zoho.com/oauth/v2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, code, redirect_uri: redirect, grant_type: 'authorization_code', code_verifier: verifier }),
    signal: AbortSignal.timeout(10000),
    redirect: 'error',
  })
  const data = await result.json()
  if (!result.ok || data.error) {
    const errors = {
      invalid_client: 'Zoho rechazó el Client ID o el centro de datos.',
      invalid_client_secret: 'Zoho rechazó el Client Secret.',
      invalid_redirect_uri: 'Zoho rechazó el Redirect URI configurado.',
      invalid_code: 'Zoho rechazó el código de autorización; puede haber expirado.',
      invalid_scope: 'Zoho rechazó los permisos solicitados.',
      access_denied: 'La autorización de Zoho fue rechazada.',
    }
    throw new BootstrapError(errors[data.error] || 'Zoho rechazó el intercambio de autorización.')
  }
  if (discover) {
    if (typeof data.access_token !== 'string' || !data.access_token) throw new BootstrapError('Zoho no devolvió acceso para consultar cuentas.')
    const response = await fetch('https://mail.zoho.com/api/accounts', {
      headers: { Authorization: `Zoho-oauthtoken ${data.access_token}`, Accept: 'application/json' },
      signal: AbortSignal.timeout(10000),
      redirect: 'error',
    })
    const accounts = await response.json()
    if (!response.ok || Number(accounts?.status?.code) !== 200) throw new BootstrapError(`Zoho rechazó la consulta de cuentas (HTTP ${response.status}).`)
    const ids = findAccounts(accounts.data, 'info@kolectiv.com.do')
    if (ids.length !== 1) throw new BootstrapError('No se identificó una única cuenta para info@kolectiv.com.do.')
    console.log(`Zoho Account ID: ${ids[0]}`)
    console.log('La coincidencia no sustituye la verificación de envío del remitente.')
    return
  }
  if (typeof data.refresh_token !== 'string' || !data.refresh_token) throw new BootstrapError('Zoho no devolvió un refresh token. Revisa la autorización e inténtalo nuevamente.')
  for (const [name, value] of [['ZOHO_REFRESH_TOKEN', data.refresh_token], ['ZOHO_CLIENT_ID', clientId], ['ZOHO_CLIENT_SECRET', clientSecret]]) {
    await storeSecret(name, value)
    console.log(`${name}: configurado.`)
  }
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  main().catch((error) => {
    console.error(error instanceof BootstrapError ? error.message : 'No se completó el bootstrap por un error de conexión o de respuesta.')
    process.exitCode = 1
  })
}
