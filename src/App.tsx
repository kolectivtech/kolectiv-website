import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const esNav = [
  ['Inicio', 'inicio'],
  ['Servicios', 'servicios'],
  ['Industria', 'industria'],
  ['Productos', 'productos'],
  ['Metodología', 'metodologia'],
  ['Nosotros', 'nosotros'],
]

const esServices = [
  ['Software empresarial', 'Sistemas a la medida que centralizan operaciones, información y decisiones críticas.'],
  ['Aplicaciones y plataformas', 'Interfaces web y plataformas digitales diseñadas para escalar con tu operación.'],
  ['Automatización', 'Flujos y procesos que reducen trabajo manual, errores y tiempos de ejecución.'],
  ['Integraciones y APIs', 'Conectamos plataformas, servicios externos y bases de datos en ecosistemas consistentes.'],
  ['Consultoría y arquitectura', 'Diagnóstico, diseño de solución y hoja de ruta tecnológica para decisiones responsables.'],
  ['Cloud y modernización', 'Infraestructura moderna, migración y evolución de sistemas existentes.'],
  ['Soporte y mantenimiento', 'Acompañamiento continuo, documentación y mejoras para mantener la operación disponible.'],
]

const esIndustries = [
  ['Construcción e ingeniería', 'Control operativo, trazabilidad y coordinación de proyectos.'],
  ['Inmobiliaria y propiedades', 'Administración de activos, procesos comerciales y mantenimiento.'],
  ['Comercio y distribución', 'Catálogos, inventario, ventas y operaciones entre sistemas.'],
  ['Logística y transporte', 'Seguimiento, planificación, documentación y visibilidad operativa.'],
  ['Servicios profesionales', 'Gestión de solicitudes, clientes, entregables y facturación.'],
  ['Empresas de servicios', 'Automatización de procesos recurrentes y atención multicanal.'],
]

const esProducts = [
  ['KOTAILOR', 'Sastrería · SaaS', 'Plataforma SaaS para la gestión integral de sastrerías.', 'En producción'],
  ['KOMAPRE', 'Mantenimiento', 'Plataforma de gestión de mantenimiento preventivo.', 'Estado por confirmar'],
  ['INEKO', 'Evaluación', 'Plataforma de evaluación económica y financiera.', 'Estado por confirmar'],
  ['INVAHUB', 'Inversiones', 'Solución para el seguimiento de inversiones.', 'Estado por confirmar'],
  ['KOCHEF', 'Culinario', 'Concepto de plataforma para el sector culinario.', 'Concepto'],
  ['KOPAY', 'Pagos', 'Concepto de plataforma para pagos digitales.', 'Concepto'],
]

const esStages = [
  ['Descubrimiento', 'Necesidades, actores y objetivos.'],
  ['Diagnóstico', 'Procesos, riesgos y oportunidades.'],
  ['Planificación', 'Alcance, prioridades y propuesta.'],
  ['Diseño y arquitectura', 'Experiencia, datos y tecnología.'],
  ['Desarrollo', 'Construcción iterativa y validación.'],
  ['Implementación', 'Despliegue, capacitación y operación.'],
  ['Soporte y evolución', 'Monitoreo, mejoras y crecimiento.'],
]

function Brand({ home }: { home: string }) {
  return (
    <a className="brand" href={home} aria-label="KOLECTIV">
      <img src="/kolectiv.png" alt="KOLECTIV" />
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

function Blueprint() {
  return (
    <div className="blueprint" aria-hidden="true">
      <div className="diagram-label"><span>KOLECTIV / SYSTEMS</span><span>01 — 03</span></div>
      <div className="scene">
        <div className="scene-orbit orbit-one" /><div className="scene-orbit orbit-two" />
        <div className="scene-cube">
          <span className="cube-face cube-front" /><span className="cube-face cube-back" />
          <span className="cube-face cube-right" /><span className="cube-face cube-left" />
          <span className="cube-face cube-top" /><span className="cube-face cube-bottom" />
        </div>
      </div>
      <div className="diagram-label"><span>ENGINEERED TO EVOLVE</span><span>●</span></div>
    </div>
  )
}

export default function App({ locale = 'es' }: { locale?: 'es' | 'en' }) {
  const en = locale === 'en'
  const t = (es: string, english: string) => en ? english : es
  const nav = en ? [['Home', 'inicio'], ['Services', 'servicios'], ['Industries', 'industria'], ['Products', 'productos'], ['Process', 'metodologia'], ['About', 'nosotros']] : esNav
  const services = en ? [
    ['Enterprise software', 'Purpose-built systems that bring operations, information and decisions together.'],
    ['Applications and platforms', 'Web interfaces and digital platforms designed to evolve with your operations.'],
    ['Automation', 'Workflows that reduce manual work, errors and turnaround times.'],
    ['Integrations and APIs', 'Connecting platforms and data across existing systems.'],
    ['Consulting and architecture', 'Assessment, solution design and technology roadmaps for informed decisions.'],
    ['Cloud and modernization', 'Modern infrastructure, migration and evolution of existing systems.'],
    ['Support and maintenance', 'Ongoing support, documentation and improvements for reliable operations.'],
  ] : esServices
  const industries = en ? [
    ['Construction and engineering', 'Operational control, traceability and project coordination.'],
    ['Real estate and property', 'Asset management, commercial processes and maintenance.'],
    ['Commerce and distribution', 'Catalogs, inventory, sales and connected operations.'],
    ['Logistics and transport', 'Tracking, planning, documentation and operational visibility.'],
    ['Professional services', 'Managing inquiries, clients, deliverables and billing.'],
    ['Service businesses', 'Automation of recurring processes and customer service.'],
  ] : esIndustries
  const products = en ? [
    ['KOTAILOR', 'Tailoring · SaaS', 'A SaaS platform for end-to-end tailoring management.', 'In production'],
    ['KOMAPRE', 'Maintenance', 'A preventive maintenance management platform.', 'Status to be confirmed'],
    ['INEKO', 'Evaluation', 'An economic and financial evaluation platform.', 'Status to be confirmed'],
    ['INVAHUB', 'Investment', 'A solution for investment tracking.', 'Status to be confirmed'],
    ['KOCHEF', 'Culinary', 'A platform concept for the culinary sector.', 'Concept'],
    ['KOPAY', 'Payments', 'A digital payments platform concept.', 'Concept'],
  ] : esProducts
  const stages = en ? [
    ['Discovery', 'Needs, stakeholders and objectives.'], ['Assessment', 'Processes, risks and opportunities.'],
    ['Planning', 'Scope, priorities and proposal.'], ['Design and architecture', 'Experience, data and technology.'],
    ['Development', 'Iterative delivery and validation.'], ['Implementation', 'Deployment, training and operations.'],
    ['Support and evolution', 'Monitoring, improvements and growth.'],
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
          <a className="button primary header-cta" href="#contacto">{t('Solicitar evaluación', 'Discuss your project')} <span>↗</span></a>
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
              <Tag>{t('INGENIERÍA · TECNOLOGÍA · EVOLUCIÓN', 'ENGINEERING · TECHNOLOGY · EVOLUTION')}</Tag>
              <h1>{t('Tu empresa tiene desafíos.', 'Your business has challenges.')}<em> {t('Nosotros construimos las soluciones.', 'We engineer the solutions.')}</em></h1>
              <p>{t('Diseñamos y desarrollamos software empresarial, automatizamos procesos e integramos tecnología para ayudar a las empresas a operar mejor, crecer y competir.', 'We design and build enterprise software, automate processes and integrate technology to help organizations operate, grow and compete.')}</p>
              <div className="actions">
                <a className="button primary" href="#contacto">{t('Solicitar evaluación tecnológica', 'Discuss your project')} <span>↗</span></a>
                <a className="button outline" href="#servicios">{t('Explorar nuestros servicios', 'Explore our services')} <span>→</span></a>
              </div>
            </div>
            <Blueprint />
          </div>
          <div className="shell hero-foot">
            <span>{t('REPÚBLICA DOMINICANA · INGENIERÍA PARA EMPRESAS', 'DOMINICAN REPUBLIC · ENGINEERING FOR BUSINESS')}</span>
            <a href="#nosotros">{t('EXPLORAR', 'EXPLORE')} <b>↓</b></a>
          </div>
        </section>

        <section id="nosotros" className="shell section">
          <Tag>{t('01 / NOSOTROS', '01 / ABOUT')}</Tag>
          <div className="split">
            <h2>{t('Ingeniería con visión.', 'Engineering with vision.')}<br /><em>{t('Tecnología con propósito.', 'Technology with purpose.')}</em></h2>
            <div className="copy">
              <p>{t('KOLECTIV es una empresa dominicana de ingeniería tecnológica enfocada en desarrollar soluciones digitales para empresas, emprendedores y organizaciones.', 'KOLECTIV is a Dominican technology engineering company building digital solutions for businesses, entrepreneurs and organizations.')}</p>
              <p>{t('Combinamos ingeniería de software, arquitectura tecnológica, automatización e integración de sistemas para construir soluciones propias del problema que atienden.', 'We combine software engineering, technology architecture, automation and systems integration to build solutions shaped around each challenge.')}</p>
            </div>
          </div>
          <div className="principles">
            {(en ? [
              ['Engineering', 'Architecture, technical quality and responsibility.'],
              ['Trust', 'Clear decisions, verifiable scope and direct communication.'],
              ['Evolution', 'Technology prepared to grow, adapt and endure.'],
            ] : [
              ['Ingeniería', 'Arquitectura, calidad técnica y responsabilidad.'],
              ['Confianza', 'Decisiones claras, alcance verificable y comunicación directa.'],
              ['Evolución', 'Tecnología preparada para crecer, adaptarse y mantenerse.'],
            ]).map(([title, text], index) => (
              <article key={title}><small>0{index + 1}</small><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </section>

        <section id="servicios" className="surface">
          <div className="shell section">
            <Tag>{t('02 / SERVICIOS', '02 / SERVICES')}</Tag>
            <h2>{t('Construimos capacidades', 'We build capabilities')}<br />{t('para transformar la operación.', 'to transform operations.')}</h2>
            <div className="capabilities">
              {services.map(([title, text], index) => (
                <article key={title}><small>0{index + 1}</small><div><h3>{title}</h3><p>{text}</p></div></article>
              ))}
            </div>
            <a className="button outline service-cta" href="#contacto">{t('Consultar nuestros servicios', 'Discuss our services')} <span>→</span></a>
          </div>
        </section>

        <section id="industria" className="shell section">
          <Tag>{t('03 / INDUSTRIAS', '03 / INDUSTRIES')}</Tag>
          <div className="split">
            <h2>{t('Soluciones conectadas', 'Solutions grounded')}<br /><em>{t('a contextos reales.', 'in real-world needs.')}</em></h2>
            <p>{t('Analizamos la operación de cada sector para identificar procesos, integraciones y experiencias que pueden beneficiarse de una solución tecnológica propia.', 'We examine how each sector operates to identify processes, integrations and experiences that can benefit from a tailored technology solution.')}</p>
          </div>
          <div className="industry-grid">
            {industries.map(([title, text], index) => (
              <article key={title}><small>0{index + 1}</small><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </section>

        <section id="productos" className="dark">
          <div className="shell section">
            <Tag>{t('04 / ECOSISTEMA DE PRODUCTOS', '04 / PRODUCT ECOSYSTEM')}</Tag>
            <div className="split">
              <h2>{t('Evidencia de capacidad.', 'Capability in practice.')}<br />{t('Ingeniería en evolución.', 'Engineering in evolution.')}</h2>
              <p>{t('Presentamos el ecosistema de productos de KOLECTIV con su estado real, sin convertir proyectos conceptuales en ofertas disponibles.', 'Explore the KOLECTIV product ecosystem and the current status of each initiative.')}</p>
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

        <section id="metodologia" className="surface">
          <div className="shell section">
            <Tag>{t('05 / METODOLOGÍA', '05 / PROCESS')}</Tag>
            <h2>{t('De la necesidad a la evolución continua.', 'From business need to continuous evolution.')}</h2>
            <div className="principles stages">
              {stages.map(([title, text], index) => (
                <article key={title}><small>0{index + 1} —</small><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="shell section">
          <Tag>{t('06 / CONTACTO', '06 / CONTACT')}</Tag>
          <div className="split contact-grid">
            <div>
              <h2>{t('Cuéntanos tu proyecto.', 'Tell us about your project.')}<br /><em>{t('Construyamos lo que sigue.', 'Let’s build what comes next.')}</em></h2>
              <p className="mt-5">{t('Solicita una evaluación tecnológica. Revisaremos tu necesidad y el contexto antes de definir una propuesta de alcance.', 'Request a technology assessment. We will review your needs and context before proposing a scope.')}</p>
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
          <div><Brand home={en ? '/en/#inicio' : '/#inicio'} /><p>{t('Ingeniería tecnológica para empresas que quieren evolucionar.', 'Technology engineering for businesses ready to evolve.')}</p></div>
          <nav aria-label={t('Navegación del pie', 'Footer navigation')}>
            {nav.slice(1).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <strong>{t('Ingeniería. Confianza. Evolución.', 'Engineering. Trust. Evolution.')}</strong>
          <div className="footer-end">
            <span>{t('© 2026 KOLECTIV | Derechos Reservados.', '© 2026 KOLECTIV | All rights reserved.')}</span>
            <a href="/politica-de-privacidad">{t('Política de privacidad', 'Privacy policy (Spanish)')}</a>
            <a href="/terminos-y-condiciones">{t('Términos y condiciones', 'Terms and conditions (Spanish)')}</a>
            <a href={en ? '/' : '/en/'} hrefLang={en ? 'es' : 'en'}>{en ? 'Español' : 'English'}</a>
          </div>
        </div>
      </footer>
    </>
  )
}
