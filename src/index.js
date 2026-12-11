import { validateContact } from './validate.js'
import { confirmation, notification } from './templates.js'
import { getAccessToken, sendMail, ZohoError } from './zoho.js'

const MAX_BODY_BYTES = 16384
const required = ['ZOHO_ACCOUNTS_DOMAIN', 'ZOHO_API_DOMAIN', 'ZOHO_ACCOUNT_ID', 'ZOHO_CLIENT_ID', 'ZOHO_CLIENT_SECRET', 'ZOHO_REFRESH_TOKEN', 'CONTACT_EMAIL', 'CONTACT_FROM_EMAIL', 'CONTACT_CONFIRMATION_FROM_EMAIL', 'ALLOWED_ORIGINS']
const json = (body, status) => Response.json(body, {
  status,
  headers: {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
    'X-Frame-Options': 'DENY',
  },
})

async function readBody(request) {
  if (!request.body) return null
  const reader = request.body.getReader()
  let size = 0
  const chunks = []
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > MAX_BODY_BYTES) {
      await reader.cancel()
      return null
    }
    chunks.push(value)
  }
  const bytes = new Uint8Array(size)
  let offset = 0
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength }
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
}

async function contact(request, env) {
  if (request.method !== 'POST') return json({ message: 'Método no permitido.' }, 405)
  if (required.some((key) => !env[key]) || !env.CONTACT_LIMITER) return json({ message: 'El servicio de contacto no está disponible.' }, 503)
  const origin = request.headers.get('Origin')
  const allowedOrigins = env.ALLOWED_ORIGINS.split(',').map((item) => item.trim())
  if (!origin || !allowedOrigins.includes(origin)) return json({ message: 'Solicitud no permitida.' }, 403)
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('Content-Type') || '')) return json({ message: 'Tipo de contenido no válido.' }, 415)
  const ip = request.headers.get('CF-Connecting-IP')
  if (!ip) return json({ message: 'Solicitud no permitida.' }, 403)
  const { success } = await env.CONTACT_LIMITER.limit({ key: ip })
  if (!success) return json({ message: 'Demasiadas solicitudes. Inténtalo más tarde.' }, 429)
  let payload
  try {
    const body = await readBody(request)
    if (body === null) return json({ message: 'Solicitud demasiado grande o vacía.' }, 413)
    payload = validateContact(JSON.parse(body))
  } catch {
    return json({ message: 'Datos de solicitud no válidos.' }, 400)
  }
  if (!payload || payload.website) return json({ message: 'Revisa los datos de tu solicitud.' }, 400)
  let token
  try {
    token = await getAccessToken(env)
    await sendMail(env, token, {
      fromAddress: env.CONTACT_FROM_EMAIL,
      toAddress: env.CONTACT_EMAIL,
      subject: `Nueva solicitud de proyecto | ${payload.name}`,
      content: notification(payload, new Date().toISOString()).html,
    })
  } catch (error) {
    console.error('Contact notification failed', error instanceof ZohoError ? `${error.stage}:${error.httpStatus}:${error.code}` : 'network-or-configuration')
    return json({ message: 'No se pudo confirmar la entrega. Antes de volver a enviar, contacta a KOLECTIV directamente.' }, 502)
  }
  try {
    await sendMail(env, token, {
      fromAddress: env.CONTACT_CONFIRMATION_FROM_EMAIL,
      toAddress: payload.email,
      subject: 'Hemos recibido tu solicitud | KOLECTIV',
      content: confirmation(payload).html,
    })
  } catch (error) {
    console.error('Contact confirmation failed', error instanceof ZohoError ? `${error.stage}:${error.httpStatus}:${error.code}` : 'network-or-configuration')
    return json({ message: 'KOLECTIV recibió tu solicitud, pero no se pudo enviar la confirmación. No necesitas enviarla de nuevo.', confirmation: false }, 202)
  }
  return json({ message: 'Solicitud enviada correctamente.', confirmation: true }, 200)
}

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname
    if (path === '/api/contact') {
      try { return await contact(request, env) }
      catch { console.error('Contact service failed'); return json({ message: 'El servicio de contacto no está disponible.' }, 503) }
    }
    if (path.startsWith('/api/')) return json({ message: 'Recurso no encontrado.' }, 404)
    return env.ASSETS.fetch(request)
  },
}
