const TIMEOUT = 10000

export class ZohoError extends Error {
  constructor(stage, httpStatus, code) {
    super(`Zoho ${stage} failed`)
    this.stage = stage
    this.httpStatus = httpStatus
    this.code = code
  }
}

function configuredUrl(value, host) {
  const url = new URL(value)
  if (url.protocol !== 'https:' || url.hostname !== host || url.port || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw new Error('Invalid Zoho domain')
  return url.origin
}

async function requestJson(url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(TIMEOUT), redirect: 'manual' })
  if (response.status >= 300 && response.status < 400) throw new Error('Zoho redirect rejected')
  const body = await response.json()
  return { response, body }
}

export async function getAccessToken(env) {
  const origin = configuredUrl(env.ZOHO_ACCOUNTS_DOMAIN, 'accounts.zoho.com')
  const { response, body } = await requestJson(`${origin}/oauth/v2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: env.ZOHO_CLIENT_ID,
      client_secret: env.ZOHO_CLIENT_SECRET,
      refresh_token: env.ZOHO_REFRESH_TOKEN,
      grant_type: 'refresh_token',
    }),
  })
  if (!response.ok || typeof body.access_token !== 'string' || !body.access_token) {
    const known = ['invalid_client', 'invalid_client_secret', 'invalid_code', 'invalid_grant', 'invalid_scope']
    throw new ZohoError('authentication', response.status, known.includes(body.error) ? body.error : 'unknown')
  }
  return body.access_token
}

export async function sendMail(env, token, { fromAddress, toAddress, subject, content }) {
  const origin = configuredUrl(env.ZOHO_API_DOMAIN, 'mail.zoho.com')
  if (!/^\d+$/.test(env.ZOHO_ACCOUNT_ID)) throw new Error('Invalid Zoho account')
  const { response, body } = await requestJson(`${origin}/api/accounts/${env.ZOHO_ACCOUNT_ID}/messages`, {
    method: 'POST',
    headers: { Authorization: `Zoho-oauthtoken ${token}`, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ fromAddress, toAddress, subject, content, mailFormat: 'html' }),
  })
  const serviceCode = Number(body?.status?.code)
  if (!response.ok || ![200, 201].includes(serviceCode)) throw new ZohoError('delivery', response.status, Number.isInteger(serviceCode) ? serviceCode : 'unknown')
}
