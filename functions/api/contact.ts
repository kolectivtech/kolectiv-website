interface Env {
  ZOHO_CLIENT_ID?: string
  ZOHO_CLIENT_SECRET?: string
  ZOHO_REFRESH_TOKEN?: string
  ZOHO_MAIL_ACCOUNT_ID?: string
  ZOHO_ACCOUNTS_HOST?: string
  ZOHO_MAIL_HOST?: string
  CONTACT_RECIPIENT?: string
}

interface ContactPayload {
  name?: string
  email?: string
  company?: string
  phone?: string
  sector?: string
  service?: string
  message?: string
  website?: string
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

export async function onRequestPost(context: EventContext<unknown, string, Env>) {
  try {
    const payload = await context.request.json() as ContactPayload

    if (payload.website) {
      return Response.json({ message: 'Solicitud recibida.' }, { status: 200 })
    }

    const required: Array<[keyof ContactPayload, string]> = [
      ['name', 'El nombre es obligatorio.'],
      ['email', 'El correo electrónico es obligatorio.'],
      ['company', 'La empresa es obligatoria.'],
      ['phone', 'El teléfono o WhatsApp es obligatorio.'],
      ['sector', 'Selecciona un sector empresarial.'],
      ['service', 'Selecciona el tipo de servicio requerido.'],
      ['message', 'Describe la necesidad de tu empresa.'],
    ]

    for (const [key, message] of required) {
      if (!payload[key]?.trim()) {
        return Response.json({ message }, { status: 400 })
      }
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email!)) {
      return Response.json({ message: 'Ingresa un correo electrónico válido.' }, { status: 400 })
    }

    const env = context.env
    const missing = [
      ['ZOHO_CLIENT_ID', env.ZOHO_CLIENT_ID],
      ['ZOHO_CLIENT_SECRET', env.ZOHO_CLIENT_SECRET],
      ['ZOHO_REFRESH_TOKEN', env.ZOHO_REFRESH_TOKEN],
      ['ZOHO_MAIL_ACCOUNT_ID', env.ZOHO_MAIL_ACCOUNT_ID],
    ].filter(([, value]) => !value)

    if (missing.length) {
      return Response.json(
        { message: 'El envío de correo aún no está configurado en el servidor.' },
        { status: 503 },
      )
    }

    const accountsHost = env.ZOHO_ACCOUNTS_HOST || 'https://accounts.zoho.com'
    const tokenResponse = await fetch(`${accountsHost}/oauth/v2/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        refresh_token: env.ZOHO_REFRESH_TOKEN!,
        client_id: env.ZOHO_CLIENT_ID!,
        client_secret: env.ZOHO_CLIENT_SECRET!,
        grant_type: 'refresh_token',
      }),
    })
    const token = await tokenResponse.json() as { access_token?: string; error?: string }

    if (!tokenResponse.ok || !token.access_token) {
      return Response.json({ message: 'No fue posible autenticar el envío de correo.' }, { status: 502 })
    }

    const recipient = env.CONTACT_RECIPIENT || 'info@kolectiv.com.do'
    const mailHost = env.ZOHO_MAIL_HOST || 'https://mail.zoho.com'
    const endpoint = `${mailHost}/api/accounts/${encodeURIComponent(env.ZOHO_MAIL_ACCOUNT_ID!)}/messages`

    async function sendMail(toAddress: string, subject: string, content: string) {
      const body = new FormData()
      body.set('fromAddress', recipient)
      body.set('toAddress', toAddress)
      body.set('subject', subject)
      body.set('content', content)
      body.set('mailFormat', 'html')

      return fetch(endpoint, {
        method: 'POST',
        headers: { Authorization: `Zoho-oauthtoken ${token.access_token}` },
        body,
      })
    }

    const safe = (value?: string) => escapeHtml(value?.trim() || 'No indicado')
    const internalHtml = `
      <h2>Nueva solicitud tecnológica</h2>
      <p><strong>Nombre:</strong> ${safe(payload.name)}</p>
      <p><strong>Correo:</strong> ${safe(payload.email)}</p>
      <p><strong>Empresa:</strong> ${safe(payload.company)}</p>
      <p><strong>Teléfono:</strong> ${safe(payload.phone)}</p>
      <p><strong>Sector:</strong> ${safe(payload.sector)}</p>
      <p><strong>Servicio:</strong> ${safe(payload.service)}</p>
      <p><strong>Necesidad:</strong><br>${safe(payload.message).replaceAll('\n', '<br>')}</p>
    `

    const internalResponse = await sendMail(
      recipient,
      `Solicitud tecnológica - ${payload.company}`,
      internalHtml,
    )
    if (!internalResponse.ok) {
      return Response.json({ message: 'Zoho Mail no pudo recibir la solicitud.' }, { status: 502 })
    }

    const confirmationHtml = `
      <p>Hola ${safe(payload.name)},</p>
      <p>Hemos recibido tu solicitud para una evaluación tecnológica.</p>
      <p>El equipo de KOLECTIV revisará tu necesidad y te responderá al correo proporcionado.</p>
      <p>— KOLECTIV</p>
    `
    const confirmationResponse = await sendMail(
      payload.email!,
      'Hemos recibido tu solicitud - KOLECTIV',
      confirmationHtml,
    )

    if (!confirmationResponse.ok) {
      return Response.json(
        { message: 'La solicitud llegó a KOLECTIV, pero no se pudo enviar el correo de confirmación.' },
        { status: 502 },
      )
    }

    return Response.json({ message: 'Solicitud enviada correctamente.' }, { status: 200 })
  } catch {
    return Response.json(
      { message: 'Ocurrió un error inesperado al procesar la solicitud.' },
      { status: 500 },
    )
  }
}
