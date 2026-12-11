import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({
  appType: 'custom',
  server: { middlewareMode: true },
})

try {
  const { default: Site } = await vite.ssrLoadModule('/src/Site.tsx')
  const outputPath = resolve('dist/index.html')
  const html = await readFile(outputPath, 'utf8')
  const root = /<div id="root">[\s\S]*?<\/div>/

  if (!root.test(html)) {
    throw new Error('Could not find the expected application root in dist/index.html.')
  }

  const pages = [
    { path: '/', file: 'dist/index.html', title: 'Desarrollo de software | KOLECTIV', description: 'Desarrollo de software a medida, automatización e integración de sistemas para empresas.' },
    { path: '/en/', file: 'dist/en/index.html', title: 'Software engineering for businesses | KOLECTIV', description: 'Custom software engineering, business automation and systems integration for organizations.' },
    { path: '/politica-de-privacidad', file: 'dist/politica-de-privacidad.html', title: 'Política de privacidad | KOLECTIV', description: 'Borrador de política de privacidad de KOLECTIV pendiente de revisión.', legal: true },
    { path: '/terminos-y-condiciones', file: 'dist/terminos-y-condiciones.html', title: 'Términos y condiciones | KOLECTIV', description: 'Borrador de términos y condiciones de KOLECTIV pendiente de revisión.', legal: true },
    { path: '/en/politica-de-privacidad', file: 'dist/en/politica-de-privacidad.html', title: 'Privacy policy | KOLECTIV', description: 'Draft KOLECTIV privacy policy pending legal review.', legal: true },
    { path: '/en/terminos-y-condiciones', file: 'dist/en/terminos-y-condiciones.html', title: 'Terms and conditions | KOLECTIV', description: 'Draft KOLECTIV terms and conditions pending legal review.', legal: true },
  ]
  for (const page of pages) {
    const english = page.path.startsWith('/en/')
    const canonical = `https://kolectiv.com.do${page.path}`
    const rendered = renderToString(createElement(Site, { path: page.path }))
    let output = html.replace(root, `<div id="root">${rendered}</div>`)
      .replace('<html lang="es">', `<html lang="${english ? 'en' : 'es'}">`)
      .replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
      .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${page.description}$2`)
      .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${page.title}$2`)
      .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${page.description}$2`)
      .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${canonical}$2`)
      .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`)
      .replace('</head>', `  <meta name="twitter:title" content="${page.title}" />\n  <meta name="twitter:description" content="${page.description}" />\n  </head>`)
    if (english) {
      output = output.replace('property="og:locale" content="es_DO"', 'property="og:locale" content="en"')
      output = output.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (_, source) => {
        const data = JSON.parse(source)
        if (data['@type'] === 'WebSite') {
          data.inLanguage = 'en'
          data.url = 'https://kolectiv.com.do/en/'
        }
        if (data['@type'] === 'Organization') {
          data.description = 'Software engineering and technology company based in the Dominican Republic.'
          data.knowsAbout = ['Software engineering', 'Technology architecture', 'SaaS platforms', 'Integration and automation', 'Technology consulting']
        }
        if (data['@type'] === 'Service') {
          data.name = 'Custom enterprise software development'
          data.url = 'https://kolectiv.com.do/en/#servicios'
        }
        return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
      })
    }
    if (page.legal) {
      output = output.replace('content="index, follow, max-image-preview:large"', 'content="noindex, nofollow"')
      output = output.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
    } else {
      const webPage = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: page.title,
        description: page.description,
        url: canonical,
        inLanguage: english ? 'en' : 'es',
      }
      output = output.replace('</head>', `  <link rel="alternate" hreflang="es" href="https://kolectiv.com.do/" />\n  <link rel="alternate" hreflang="en" href="https://kolectiv.com.do/en/" />\n  <link rel="alternate" hreflang="x-default" href="https://kolectiv.com.do/" />\n  <script type="application/ld+json">${JSON.stringify(webPage).replace(/</g, '\\u003c')}</script>\n  </head>`)
    }
    const destination = resolve(page.file)
    await mkdir(resolve(destination, '..'), { recursive: true })
    await writeFile(destination, output)
  }
} finally {
  await vite.close()
}
