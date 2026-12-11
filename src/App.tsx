import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const esNav = [
  ['Inicio', 'inicio'],
  ['Nosotros', 'nosotros'],
  ['Capacidades', 'servicios'],
  ['Productos', 'productos'],
  ['Contacto', 'contacto'],
]

const esServices = [
  ['Ingeniería de software', 'Diseño y desarrollo de aplicaciones modernas, robustas y escalables.'],
  ['Arquitectura tecnológica', 'Diseño de sistemas, microservicios, infraestructura y soluciones empresariales.'],
  ['Plataformas SaaS', 'Construcción y evolución de productos digitales bajo modelos de software como servicio.'],
  ['Integración y automatización', 'Conectamos sistemas, optimizamos procesos y automatizamos operaciones.'],
  ['Cloud & Infrastructure', 'Diseño e implementación de infraestructura tecnológica moderna.'],
  ['Consultoría tecnológica', 'Acompañamiento estratégico para modernizar y transformar tu operación.'],
]

const esProducts = [
  ['KOTAILOR', 'Confección · SaaS', 'Plataforma SaaS para la gestión integral de sastrerías y negocios de confección.', 'Operativo'],
  ['MAPREKO', 'Mantenimiento', 'Gestión del mantenimiento preventivo de propiedades, viviendas y empresas.', 'Disponibilidad por confirmar'],
  ['INEKO', 'Ingeniería económica', 'Análisis financiero, evaluación de proyectos y decisiones de inversión.', 'Disponibilidad por confirmar'],
  ['INVAHUB', 'Inversiones', 'Gestión de inversiones, aportaciones de capital y distribución de beneficios.', 'Disponibilidad por confirmar'],
  ['KOCHEF', 'Educación culinaria', 'Educación culinaria y gestión de recetas, con proyección hacia experiencias personalizadas.', 'Disponibilidad por confirmar'],
  ['KOPAY', 'Pagos digitales', 'Propuesta de plataforma para pagos digitales y aceptación de pagos móviles.', 'Concepto'],
]

const esStages = [
  ['Comprender', 'Identificamos necesidades, oportunidades y objetivos.'],
  ['Diseñar', 'Definimos experiencias, arquitectura y soluciones.'],
  ['Construir', 'Desarrollamos, integramos y validamos tecnología.'],
  ['Evolucionar', 'Medimos, optimizamos y mejoramos continuamente.'],
]

function Brand({ home }: { home: string }) {
  return (
    <a className="brand" href={home} aria-label="KOLECTIV">
      <span><img src="/kolectiv.png" alt="" /></span><strong>KOLEC<b>TIV</b></strong>
    </a>
  )
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <div className="tag">
      <i />
      {children}
    </div>
  )
}

function Blueprint({ en }: { en: boolean }) {
  const paths = [
    'M34 142H124L177 195H254', 'M72 75H193L245 127H310',
    'M31 255H130L178 207H241', 'M64 352H160L221 291H287',
    'M198 385V341L240 299', 'M536 96H460L399 157H343',
    'M583 169H512L460 221H382', 'M571 290H480L437 247H365',
    'M532 363H440L375 298H333', 'M312 395V329', 'M318 46V111',
  ]
  return (
    <div className="blueprint" aria-hidden="true">
      <div className="diagram-label"><span>FIG. 01</span><span>{en ? 'DIGITAL ARCHITECTURE' : 'ARQUITECTURA DIGITAL'}</span></div>
      <svg viewBox="0 0 620 435" fill="none">
        <defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="#d6e5e8" strokeWidth="1" /></pattern></defs>
        <rect width="620" height="435" fill="url(#grid)" />
        <circle cx="310" cy="218" r="158" stroke="#b3ced4" strokeDasharray="4 7" />
        <circle cx="310" cy="218" r="185" stroke="#d6e5e8" />
        {paths.map((path, index) => {
          const point = path.match(/^M(\d+) (\d+)/)!
          return <g key={path} stroke={index % 3 === 0 ? '#008597' : '#83aeb8'}><path d={path} /><rect x={Number(point[1]) - 3} y={Number(point[2]) - 3} width="6" height="6" fill="#f4f9fa" /></g>
        })}
        {[76, 50, 24].map((y, index) => (
          <g key={y} transform={`translate(0 ${y})`} stroke="#397b8a" strokeLinejoin="round">
            <path d="M310 107 437 171 437 189 310 253 183 189 183 171Z" fill={index === 2 ? '#d1f0f2' : '#e4f1f3'} />
            <path d="M183 171 310 235 437 171M310 235V253" /><path d="m230 193 80 40 78-39" stroke="#00a4b4" strokeWidth="2" />
          </g>
        ))}
        <path d="m310 153 76 39-76 39-76-39z" fill="#f0fbfb" stroke="#0094a4" />
        <path d="m310 170 43 22-43 22-43-22z" fill="#005d74" /><path d="m310 181 21 11-21 11-21-11z" fill="#55c8d0" />
        <path d="M310 181v-29m43 40h28m-114 0h-28m71 22v15" stroke="#008a99" />
      </svg>
      <div className="diagram-label"><span>KOLECTIV / SYSTEMS</span><span>01 — 03</span></div>
    </div>
  )
}

export default function App({ locale = 'es' }: { locale?: 'es' | 'en' }) {
  const en = locale === 'en'
  const t = (es: string, english: string) => en ? english : es
  const nav = en ? [['Home', 'inicio'], ['About', 'nosotros'], ['Capabilities', 'servicios'], ['Products', 'productos'], ['Contact', 'contacto']] : esNav
  const services = en ? [
    ['Software engineering', 'Design and development of modern, robust and scalable applications.'],
    ['Technology architecture', 'Systems design, microservices, infrastructure and enterprise solutions.'],
    ['SaaS platforms', 'Building and evolving digital products offered as software as a service.'],
    ['Integration and automation', 'Connecting systems, optimizing processes and automating operations.'],
    ['Cloud & infrastructure', 'Design and implementation of modern technology infrastructure.'],
    ['Technology consulting', 'Strategic guidance to modernize and transform your operations.'],
  ] : esServices
  const products = en ? [
    ['KOTAILOR', 'Tailoring · SaaS', 'A SaaS platform for managing tailoring and garment-making businesses.', 'Operational'],
    ['MAPREKO', 'Maintenance', 'Preventive maintenance management for properties, homes and businesses.', 'Availability to be confirmed'],
    ['INEKO', 'Economic engineering', 'Financial analysis, project evaluation and investment decisions.', 'Availability to be confirmed'],
    ['INVAHUB', 'Investments', 'Management of investments, capital contributions and profit sharing.', 'Availability to be confirmed'],
    ['KOCHEF', 'Culinary education', 'Culinary education and recipe management, with potential for personalized experiences.', 'Availability to be confirmed'],
    ['KOPAY', 'Digital payments', 'A proposed digital and mobile payments platform.', 'Concept'],
  ] : esProducts
  const stages = en ? [
    ['Understand', 'We identify needs, opportunities and objectives.'],
    ['Design', 'We define experiences, architecture and solutions.'],
    ['Build', 'We develop, integrate and validate technology.'],
    ['Evolve', 'We measure, optimize and improve continuously.'],
  ] : esStages
  const [menu, setMenu] = useState(false)
  const [selected, setSelected] = useState(0)
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'partial' | 'error'>('idle')
  const [formError, setFormError] = useState('')
  const product = products[selected]

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormStatus('sending')
    setFormError('')

    const form = event.currentTarget
    const payload = Object.fromEntries(new FormData(form).entries())

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => null)

      if (!response.ok) {
        throw new Error(result?.message || 'No pudimos enviar tu solicitud. Inténtalo nuevamente.')
      }

      if (result?.confirmation === false && response.status === 202) {
        form.reset()
        setFormError(result.message)
        setFormStatus('partial')
      } else if (result?.confirmation === true && response.status === 200) {
        form.reset()
        setFormStatus('success')
      } else {
        throw new Error('No se pudo confirmar el estado de la solicitud.')
      }
    } catch (error) {
      setFormStatus('error')
      setFormError(error instanceof Error ? error.message : 'No pudimos enviar tu solicitud.')
    }
  }

  return (
    <>
      <header className="site-header">
        <div className="shell head">
          <Brand home={en ? '/en/#inicio' : '/#inicio'} />
          <nav aria-label={t('Navegación principal', 'Main navigation')} data-open={menu}>
            {nav.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>
            ))}
          </nav>
          <a className="button primary header-cta" href="#contacto">{t('Hablemos', 'Let’s talk')} <span>↗</span></a>
          <a className="language" href={en ? '/' : '/en/'} hrefLang={en ? 'es' : 'en'} aria-label={en ? 'ES — Cambiar a español' : 'EN — Switch to English'}>{en ? 'ES' : 'EN'}</a>
          <button
            className="menu"
            aria-expanded={menu}
            aria-label={menu ? t('Cerrar menú', 'Close menu') : t('Abrir menú', 'Open menu')}
            onClick={() => setMenu(!menu)}
          >
            {menu ? '×' : '☰'}
          </button>
        </div>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="shell hero-grid">
            <div>
              <Tag>ENGINEERING · TECHNOLOGY · INNOVATION</Tag>
              <h1>{t('Transformamos ideas en tecnología que', 'We turn ideas into technology that')} <em>{t('impulsa el futuro.', 'moves the future forward.')}</em></h1>
              <p>{t('En KOLECTIV diseñamos, desarrollamos y construimos soluciones tecnológicas que resuelven problemas reales, optimizan procesos y crean nuevas oportunidades de crecimiento.', 'At KOLECTIV, we design and build technology solutions that solve real problems, optimize processes and create new opportunities for growth.')}</p>
              <div className="actions">
                <a className="button primary" href="#productos">{t('Conoce nuestros productos', 'Explore our products')} <span>↗</span></a>
                <a className="button outline" href="#contacto">{t('Hablemos de tu proyecto', 'Discuss your project')} <span>→</span></a>
              </div>
            </div>
            <Blueprint en={en} />
          </div>
          <div className="shell hero-foot">
            <span>{t('REPÚBLICA DOMINICANA · VISIÓN GLOBAL', 'DOMINICAN REPUBLIC · GLOBAL VISION')}</span>
            <a href="#nosotros">{t('EXPLORAR', 'EXPLORE')} <b>↓</b></a>
          </div>
        </section>

        <section id="nosotros" className="shell section">
          <Tag>{t('01 / NOSOTROS', '01 / ABOUT')}</Tag>
          <div className="split">
            <h2>{t('Ingeniería con visión.', 'Engineering with vision.')}<br /><em>{t('Tecnología con propósito.', 'Technology with purpose.')}</em></h2>
            <div className="copy">
              <p>{t('KOLECTIV es una compañía tecnológica enfocada en diseñar, desarrollar y evolucionar soluciones digitales.', 'KOLECTIV is a technology company focused on designing, developing and evolving digital solutions.')}</p>
              <p>{t('Combinamos ingeniería de software, pensamiento estratégico y conocimiento tecnológico para construir productos que generen valor real. Buscamos crear tecnología capaz de transformar industrias, simplificar operaciones y conectar oportunidades.', 'We combine software engineering, strategic thinking and technology expertise to build products that deliver real value. We create technology that can transform industries, simplify operations and connect opportunities.')}</p>
            </div>
          </div>
          <div className="principles">
            {(en ? [
              ['Engineering', 'Architecture, quality and technical excellence.'],
              ['Innovation', 'Technology solutions for real problems.'],
              ['Evolution', 'Scalable products ready to grow.'],
            ] : [
              ['Ingeniería', 'Arquitectura, calidad y excelencia técnica.'],
              ['Innovación', 'Soluciones tecnológicas para problemas reales.'],
              ['Evolución', 'Productos escalables preparados para crecer.'],
            ]).map(([title, text], index) => (
              <article key={title}><small>0{index + 1}</small><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </section>

        <section id="servicios" className="surface">
          <div id="capacidades" className="shell section">
            <Tag>{t('02 / CAPACIDADES', '02 / CAPABILITIES')}</Tag>
            <h2>{t('Construimos soluciones', 'We build solutions')}<br />{t('de principio a fin.', 'from start to finish.')}</h2>
            <div className="capabilities">
              {services.map(([title, text], index) => (
                <article key={title}><small>0{index + 1}</small><div><h3>{title}</h3><p>{text}</p></div></article>
              ))}
            </div>
          </div>
        </section>

        <section id="productos" className="dark">
          <div className="shell section">
            <Tag>{t('03 / ECOSISTEMA DE PRODUCTOS', '03 / PRODUCT ECOSYSTEM')}</Tag>
            <div className="split">
              <h2>{t('Tecnología que se', 'Technology that becomes')}<br />{t('convierte en soluciones.', 'solutions.')}</h2>
              <p>{t('Desarrollamos productos digitales especializados para resolver necesidades concretas en diferentes industrias.', 'We develop specialized digital products to address specific needs across industries.')}</p>
            </div>
            <div className="catalog">
              <div className="catalog-list" aria-label={t('Seleccionar producto', 'Select a product')}>
                {products.map(([name, category], index) => (
                  <button key={name} aria-pressed={selected === index} onClick={() => setSelected(index)}>
                    <strong>{name}</strong><span>{category}</span><span aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
              <article className="feature" aria-live="polite">
                <div className="feature-top"><span>{product[1]}</span><span className="status">{product[3]}</span></div>
                <div className="product-glyph" aria-hidden="true">◇</div>
                <h3>{product[0]}</h3>
                <p>{product[2]}</p>
                <a href="#contacto" onClick={() => setTimeout(() => {
                  const input = document.querySelector<HTMLTextAreaElement>('#message')
                  if (input) input.value = `Me interesa conocer más sobre ${product[0]}.`
                })}>{t('Consultar sobre este producto', 'Ask about this product')} ↗</a>
              </article>
            </div>
          </div>
        </section>

        <section className="shell section">
          <Tag>{t('04 / FILOSOFÍA', '04 / PHILOSOPHY')}</Tag>
          <div className="split">
            <h2>{t('No desarrollamos tecnología por desarrollar.', 'We do not build technology for its own sake.')}</h2>
            <div className="copy">
              <p>{t('Creemos que la tecnología debe tener un propósito claro. Cada solución parte de comprender un problema, diseñar una estrategia y desarrollar una herramienta capaz de generar resultados.', 'We believe technology should have a clear purpose. Every solution starts with understanding a problem, designing a strategy and building a tool capable of delivering results.')}</p>
              <ul className="values">
                {(en ? ['Strategic thinking', 'Quality engineering', 'People-centered design', 'Scalable architecture', 'Continuous innovation'] : ['Pensamiento estratégico', 'Ingeniería de calidad', 'Diseño centrado en las personas', 'Arquitectura escalable', 'Innovación continua']).map((value) => <li key={value}>{value}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="metodologia" className="surface">
          <div className="shell section">
            <Tag>{t('05 / PROCESO', '05 / PROCESS')}</Tag>
            <h2>{t('De la idea a la evolución.', 'From idea to evolution.')}</h2>
            <div className="principles stages">
              {stages.map(([title, text], index) => (
                <article key={title}><small>0{index + 1} —</small><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="shell section">
          <Tag>{t('06 / CONTACTO', '06 / CONTACT')}</Tag>
          <div className="split">
            <div>
              <h2>{t('Construyamos', 'Let’s build')}<br /><em>{t('lo que sigue.', 'what comes next.')}</em></h2>
              <p className="mt-5">{t('¿Tienes una idea, un desafío tecnológico o una oportunidad de innovación? Conversemos sobre cómo podemos convertirla en una solución.', 'Have an idea, a technology challenge or an opportunity to innovate? Let’s discuss how we can turn it into a solution.')}</p>
            </div>
            <form onSubmit={submitContact} onInput={() => formStatus !== 'sending' && setFormStatus('idle')}>
              <label>{t('Nombre', 'Name')}<input required maxLength={120} autoComplete="name" name="name" /></label>
              <label>{t('Correo electrónico', 'Email address')}<input required maxLength={254} type="email" autoComplete="email" name="email" /></label>
              <label>{t('Empresa', 'Company')}<input required maxLength={160} autoComplete="organization" name="company" /></label>
              <label>{t('Teléfono o WhatsApp', 'Phone or WhatsApp')}<input required maxLength={50} type="tel" autoComplete="tel" name="phone" /></label>
              <label>{t('Sector empresarial', 'Industry')}
                <select required defaultValue="" name="sector">
                  <option value="" disabled>{t('Selecciona una opción', 'Select an option')}</option>
                  <option value="Construcción e ingeniería">{t('Construcción e ingeniería', 'Construction and engineering')}</option><option value="Inmobiliaria y propiedades">{t('Inmobiliaria y propiedades', 'Real estate and property')}</option>
                  <option value="Comercio y distribución">{t('Comercio y distribución', 'Commerce and distribution')}</option><option value="Logística y transporte">{t('Logística y transporte', 'Logistics and transport')}</option>
                  <option value="Servicios profesionales">{t('Servicios profesionales', 'Professional services')}</option><option value="Otro">{t('Otro', 'Other')}</option>
                </select>
              </label>
              <label>{t('Tipo de servicio requerido', 'Service required')}
                <select required defaultValue="" name="projectType">
                  <option value="" disabled>{t('Selecciona una opción', 'Select an option')}</option>
                  <option value="Desarrollo de software">{t('Desarrollo de software', 'Software development')}</option><option value="Aplicación empresarial">{t('Aplicación empresarial', 'Enterprise application')}</option>
                  <option value="Automatización de procesos">{t('Automatización de procesos', 'Process automation')}</option><option value="Integración de sistemas">{t('Integración de sistemas', 'Systems integration')}</option>
                  <option value="Consultoría tecnológica">{t('Consultoría tecnológica', 'Technology consulting')}</option><option value="Infraestructura cloud">{t('Infraestructura cloud', 'Cloud infrastructure')}</option>
                  <option value="Soporte y mantenimiento">{t('Soporte y mantenimiento', 'Support and maintenance')}</option><option value="Producto digital">{t('Producto digital', 'Digital product')}</option><option value="Otro">{t('Otro', 'Other')}</option>
                </select>
              </label>
              <label className="full">{t('Descripción de la necesidad', 'Describe your needs')}<textarea required maxLength={4000} id="message" name="message" rows={5} /></label>
              <label className="honeypot" aria-hidden="true">{t('No completar', 'Leave empty')}<input tabIndex={-1} autoComplete="off" name="website" /></label>
              <button className="button primary full" disabled={formStatus === 'sending'}>{formStatus === 'sending' ? t('Enviando…', 'Sending…') : t('Enviar solicitud ↗', 'Send inquiry ↗')}</button>
              <div className="full form-status" role="status" aria-live="polite">
                {formStatus === 'success' && t('Solicitud enviada correctamente. Te responderemos por el correo proporcionado.', 'Your inquiry was sent. We will respond to the email address provided.')}
                {(formStatus === 'error' || formStatus === 'partial') && formError}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="dark">
        <div className="shell footer">
          <div><Brand home={en ? '/en/#inicio' : '/#inicio'} /><p>{t('Compañía de ingeniería de software, tecnología e innovación digital.', 'A software engineering, technology and digital innovation company.')}</p></div>
          <nav aria-label={t('Navegación del pie', 'Footer navigation')}>
            {nav.slice(1).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <strong>Engineering what comes next.</strong>
          <div className="footer-end">
            <span>{t('© 2026 KOLECTIV | Derechos Reservados.', '© 2026 KOLECTIV | All rights reserved.')}</span>
            <a href={en ? '/en/politica-de-privacidad' : '/politica-de-privacidad'}>{t('Política de privacidad', 'Privacy policy')}</a>
            <a href={en ? '/en/terminos-y-condiciones' : '/terminos-y-condiciones'}>{t('Términos y condiciones', 'Terms and conditions')}</a>
            <a href={en ? '/' : '/en/'} hrefLang={en ? 'es' : 'en'}>{en ? 'Español' : 'English'}</a>
          </div>
        </div>
      </footer>
    </>
  )
}
