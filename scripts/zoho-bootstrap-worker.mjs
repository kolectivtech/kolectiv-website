export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname !== '/api/zoho/callback') return env.ASSETS.fetch(request)
    const headers = { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff' }
    if (request.method !== 'GET' || url.hostname !== 'kolectiv.com.do') return new Response('Solicitud no válida.', { status: 400, headers })
    const states = url.searchParams.getAll('state')
    const codes = url.searchParams.getAll('code')
    if (states.length !== 1 || codes.length !== 1 || !/^[A-Za-z0-9_-]{43}$/.test(states[0]) || !/^[A-Za-z0-9._-]{1,2048}$/.test(codes[0])) {
      return new Response('Autorización no válida.', { status: 400, headers })
    }
    const local = new URL('http://127.0.0.1:8765/callback')
    local.searchParams.set('code', codes[0])
    local.searchParams.set('state', states[0])
    headers.Location = local.toString()
    return new Response(null, { status: 302, headers })
  },
}
