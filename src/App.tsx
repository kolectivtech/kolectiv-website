import { useState } from 'react'
import type { ReactNode } from 'react'

const nav = [
  ['Inicio', 'inicio'],
  ['Nosotros', 'nosotros'],
  ['Capacidades', 'capacidades'],
  ['Productos', 'productos'],
  ['Contacto', 'contacto'],
]

const capabilities = [
  ['Ingeniería de software', 'Diseño y desarrollo de aplicaciones modernas, robustas y escalables.'],
  ['Arquitectura tecnológica', 'Diseño de sistemas, microservicios, infraestructura y soluciones empresariales.'],
  ['Plataformas SaaS', 'Construcción y evolución de productos digitales bajo modelos de software como servicio.'],
  ['Integración y automatización', 'Conectamos sistemas, optimizamos procesos y automatizamos operaciones.'],
  ['Cloud & Infrastructure', 'Diseño e implementación de infraestructura tecnológica moderna.'],
  ['Consultoría tecnológica', 'Acompañamiento estratégico para modernizar y transformar tu operación.'],
]

const products = [
  ['KOTAILOR', 'Confección · SaaS', 'Plataforma SaaS para la gestión integral de sastrerías y negocios de confección.', 'Operativo'],
  ['MAPREKO', 'Mantenimiento', 'Gestión del mantenimiento preventivo de propiedades, viviendas y empresas.', 'Disponibilidad por confirmar'],
  ['INEKO', 'Ingeniería económica', 'Análisis financiero, evaluación de proyectos y decisiones de inversión.', 'Disponibilidad por confirmar'],
  ['INVAHUB', 'Inversiones', 'Gestión de inversiones, aportaciones de capital y distribución de beneficios.', 'Disponibilidad por confirmar'],
  ['KOCHEF', 'Educación culinaria', 'Educación culinaria y gestión de recetas, con proyección hacia experiencias personalizadas.', 'Disponibilidad por confirmar'],
  ['KOPAY', 'Pagos digitales', 'Propuesta de plataforma para pagos digitales y aceptación de pagos móviles.', 'Concepto'],
]

function Brand() {
  const [failed, setFailed] = useState(false)

  return (
    <a className="brand" href="#inicio" aria-label="KOLECTIV, inicio">
      {!failed && (
        <span>
          <img src="/kolectiv.png" alt="" onError={() => setFailed(true)} />
        </span>
      )}
      <strong>
        KOLEC<b>TIV</b>
      </strong>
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
  const paths = [
    'M34 142H124L177 195H254',
    'M72 75H193L245 127H310',
    'M31 255H130L178 207H241',
    'M64 352H160L221 291H287',
    'M198 385V341L240 299',
    'M536 96H460L399 157H343',
    'M583 169H512L460 221H382',
    'M571 290H480L437 247H365',
    'M532 363H440L375 298H333',
    'M312 395V329',
    'M318 46V111',
  ]

  return (
    <div className="blueprint" aria-hidden="true">
      <div className="diagram-label">
        <span>FIG. 01</span>
        <span>ARQUITECTURA DIGITAL</span>
      </div>
      <svg viewBox="0 0 620 435" fill="none">
        <defs>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" stroke="#d6e5e8" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="620" height="435" fill="url(#grid)" />
        <circle cx="310" cy="218" r="158" stroke="#b3ced4" strokeDasharray="4 7" />
        <circle cx="310" cy="218" r="185" stroke="#d6e5e8" />
        {paths.map((path, index) => {
          const point = path.match(/^M(\d+) (\d+)/)!

          return (
            <g key={path} stroke={index % 3 === 0 ? '#008597' : '#83aeb8'}>
              <path d={path} />
              <rect
                x={Number(point[1]) - 3}
                y={Number(point[2]) - 3}
                width="6"
                height="6"
                fill="#f4f9fa"
              />
            </g>
          )
        })}
        {[76, 50, 24].map((y, index) => (
          <g
            key={y}
            transform={`translate(0 ${y})`}
            stroke="#397b8a"
            strokeLinejoin="round"
          >
            <path
              d="M310 107 437 171 437 189 310 253 183 189 183 171Z"
              fill={index === 2 ? '#d1f0f2' : '#e4f1f3'}
            />
            <path d="M183 171 310 235 437 171M310 235V253" />
            <path d="m230 193 80 40 78-39" stroke="#00a4b4" strokeWidth="2" />
          </g>
        ))}
        <path d="m310 153 76 39-76 39-76-39z" fill="#f0fbfb" stroke="#0094a4" />
        <path d="m310 170 43 22-43 22-43-22z" fill="#005d74" />
        <path d="m310 181 21 11-21 11-21-11z" fill="#55c8d0" />
        <path d="M310 181v-29m43 40h28m-114 0h-28m71 22v15" stroke="#008a99" />
      </svg>
      <div className="diagram-label">
        <span>KOLECTIV / SYSTEMS</span>
        <span>01 — 03</span>
      </div>
    </div>
  )
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [selected, setSelected] = useState(0)
  const [sent, setSent] = useState(false)
  const [legal, setLegal] = useState('')
  const product = products[selected]

  return (
    <>
      <header className="site-header">
        <div className="shell head">
          <Brand />
          <nav aria-label="Navegación principal" data-open={menu}>
            {nav.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
                {label}
              </a>
            ))}
          </nav>
          <a className="button primary header-cta" href="#contacto">
            Hablemos <span>↗</span>
          </a>
          <button
            className="menu"
            aria-expanded={menu}
            aria-label={menu ? 'Cerrar menú' : 'Abrir menú'}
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
              <h1>
                Transformamos ideas en tecnología que <em>impulsa el futuro.</em>
              </h1>
              <p>
                En KOLECTIV diseñamos, desarrollamos y construimos soluciones tecnológicas que
                resuelven problemas reales, optimizan procesos y crean nuevas oportunidades de
                crecimiento.
              </p>
              <div className="actions">
                <a className="button primary" href="#productos">
                  Conoce nuestros productos <span>↗</span>
                </a>
                <a className="button outline" href="#contacto">
                  Hablemos de tu proyecto <span>→</span>
                </a>
              </div>
            </div>
            <Blueprint />
          </div>
          <div className="shell hero-foot">
            <span>
              REPÚBLICA DOMINICANA <b>·</b> VISIÓN GLOBAL
            </span>
            <a href="#nosotros">
              EXPLORAR <b>↓</b>
            </a>
          </div>
        </section>

        <section id="nosotros" className="shell section">
          <Tag>01 / NOSOTROS</Tag>
          <div className="split">
            <h2>
              Ingeniería con visión.
              <br />
              <em>Tecnología con propósito.</em>
            </h2>
            <div className="copy">
              <p>
                KOLECTIV es una compañía tecnológica enfocada en diseñar, desarrollar y evolucionar
                soluciones digitales.
              </p>
              <p>
                Combinamos ingeniería de software, pensamiento estratégico y conocimiento
                tecnológico para construir productos que generen valor real. Buscamos crear
                tecnología capaz de transformar industrias, simplificar operaciones y conectar
                oportunidades.
              </p>
            </div>
          </div>
          <div className="principles">
            {[
              ['Ingeniería', 'Arquitectura, calidad y excelencia técnica.'],
              ['Innovación', 'Soluciones tecnológicas para problemas reales.'],
              ['Evolución', 'Productos escalables preparados para crecer.'],
            ].map(([title, text], index) => (
              <article key={title}>
                <small>0{index + 1}</small>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="capacidades" className="surface">
          <div className="shell section">
            <Tag>02 / CAPACIDADES</Tag>
            <h2>
              Construimos soluciones
              <br />
              de principio a fin.
            </h2>
            <div className="capabilities">
              {capabilities.map(([title, text], index) => (
                <article key={title}>
                  <small>0{index + 1}</small>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="productos" className="dark">
          <div className="shell section">
            <Tag>03 / ECOSISTEMA DE PRODUCTOS</Tag>
            <div className="split">
              <h2>
                Tecnología que se
                <br />
                convierte en soluciones.
              </h2>
              <p>
                Desarrollamos productos digitales especializados para resolver necesidades concretas
                en diferentes industrias.
              </p>
            </div>
            <div className="catalog">
              <div className="catalog-list" aria-label="Seleccionar producto">
                {products.map(([name, category], index) => (
                  <button
                    key={name}
                    aria-pressed={selected === index}
                    onClick={() => setSelected(index)}
                  >
                    <strong>{name}</strong>
                    <span>{category}</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
              <article className="feature" aria-live="polite">
                <div className="feature-top">
                  <span>{product[1]}</span>
                  <span className="status">{product[3]}</span>
                </div>
                <div className="product-glyph" aria-hidden="true">
                  ◇
                </div>
                <h3>{product[0]}</h3>
                <p>{product[2]}</p>
                <a
                  href="#contacto"
                  onClick={() => {
                    const input = document.querySelector<HTMLTextAreaElement>('#message')
                    if (input) input.value = `Me interesa conocer más sobre ${product[0]}.`
                  }}
                >
                  Consultar sobre este producto ↗
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="shell section">
          <Tag>04 / FILOSOFÍA</Tag>
          <div className="split">
            <h2>No desarrollamos tecnología por desarrollar.</h2>
            <div className="copy">
              <p>
                Creemos que la tecnología debe tener un propósito claro. Cada solución parte de
                comprender un problema, diseñar una estrategia y desarrollar una herramienta capaz
                de generar resultados.
              </p>
              <ul className="values">
                {[
                  'Pensamiento estratégico',
                  'Ingeniería de calidad',
                  'Diseño centrado en las personas',
                  'Arquitectura escalable',
                  'Innovación continua',
                ].map((value) => (
                  <li key={value}>{value}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="surface">
          <div className="shell section">
            <Tag>05 / PROCESO</Tag>
            <h2>De la idea a la evolución.</h2>
            <div className="principles stages">
              {[
                ['Comprender', 'Identificamos necesidades, oportunidades y objetivos.'],
                ['Diseñar', 'Definimos experiencias, arquitectura y soluciones.'],
                ['Construir', 'Desarrollamos, integramos y validamos tecnología.'],
                ['Evolucionar', 'Medimos, optimizamos y mejoramos continuamente.'],
              ].map(([title, text], index) => (
                <article key={title}>
                  <small>0{index + 1} —</small>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="shell section">
          <Tag>06 / CONTACTO</Tag>
          <div className="split">
            <div>
              <h2>
                Construyamos
                <br />
                <em>lo que sigue.</em>
              </h2>
              <p className="mt-5">
                ¿Tienes una idea, un desafío tecnológico o una oportunidad de innovación?
                Conversemos sobre cómo podemos convertirla en una solución.
              </p>
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault()
                setSent(true)
              }}
              onInput={() => setSent(false)}
            >
              <label>
                Nombre
                <input required autoComplete="name" name="name" />
              </label>
              <label>
                Correo electrónico
                <input required type="email" autoComplete="email" name="email" />
              </label>
              <label>
                Empresa
                <input autoComplete="organization" name="company" />
              </label>
              <label>
                Tipo de proyecto
                <select required defaultValue="" name="type">
                  <option value="" disabled>
                    Selecciona una opción
                  </option>
                  <option>Ingeniería de software</option>
                  <option>Producto KOLECTIV</option>
                  <option>Consultoría tecnológica</option>
                  <option>Otro</option>
                </select>
              </label>
              <label className="full">
                Mensaje
                <textarea required id="message" name="message" rows={4} />
              </label>
              <p className="full">Formulario de demostración. No se envían ni almacenan datos.</p>
              <button className="button primary full">Enviar mensaje ↗</button>
              <div role="status" className="full">
                {sent ? 'Formulario validado. No se ha enviado ningún mensaje.' : ''}
              </div>
            </form>
          </div>
        </section>
      </main>
      <footer className="dark">
        <div className="shell footer">
          <div>
            <Brand />
            <p>Compañía de ingeniería de software, tecnología e innovación digital.</p>
          </div>
          <nav aria-label="Navegación del pie">
            {nav.slice(1).map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <strong>Engineering what comes next.</strong>
          <div className="footer-end">
            <span>© {new Date().getFullYear()} KOLECTIV</span>
            {['Política de privacidad', 'Términos y condiciones'].map((title) => (
              <button
                key={title}
                aria-expanded={legal === title}
                onClick={() => setLegal(legal === title ? '' : title)}
              >
                {title}
              </button>
            ))}
            {legal && (
              <p className="w-full" role="status">
                {legal}: documento oficial pendiente de publicación. Este prototipo no transmite
                los datos del formulario.
              </p>
            )}
          </div>
        </div>
      </footer>
    </>
  )
}
