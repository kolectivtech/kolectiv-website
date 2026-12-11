import App from './App'

function LegalPage({ privacy }: { privacy: boolean }) {
  return (
    <>
      <header className="site-header"><div className="shell head"><a className="brand" href="/"><img src="/kolectiv.png" alt="KOLECTIV" /></a><a href="/">Volver al inicio</a></div></header>
      <main className="shell section legal-page">
        <p className="legal-notice"><strong>Borrador para revisión jurídica.</strong> No es un documento aprobado ni debe publicarse hasta completar los datos pendientes y validar su contenido.</p>
        {privacy ? (
          <>
            <h1>Política de privacidad</h1>
            <p>Fecha del borrador: 11 de diciembre de 2026. Responsable: KOLECTIV SRL, República Dominicana. Domicilio social, identificación fiscal y correo de privacidad: <strong>pendientes de confirmación</strong>.</p>
            <h2>Datos y finalidades</h2>
            <p>El formulario solicita nombre, correo electrónico, empresa, teléfono, sector, servicio solicitado y descripción de la necesidad. Se utilizan para atender la solicitud, evaluar necesidades y mantener la comunicación relacionada. Cloudflare puede procesar datos técnicos necesarios para servir y proteger el sitio.</p>
            <h2>Base jurídica y conservación</h2>
            <p>La base jurídica de cada tratamiento y los criterios de conservación deben determinarse y documentarse tras la revisión jurídica de KOLECTIV. No se utilizarán estos datos para publicidad no solicitada sin una base jurídica aplicable.</p>
            <h2>Proveedores y transferencias</h2>
            <p>Cloudflare proporciona alojamiento y seguridad; Zoho Mail procesa las comunicaciones del formulario. Estos proveedores pueden procesar datos técnicos o de contacto. Los países de tratamiento, transferencias y garantías aplicables están pendientes de verificación.</p>
            <h2>Derechos y contacto</h2>
            <p>Las personas pueden ejercer los derechos que les reconozca la legislación aplicable, incluidos acceso, rectificación, actualización, cancelación u oposición cuando corresponda. Canal de privacidad y procedimiento de atención: <strong>pendientes de confirmación</strong>.</p>
            <h2>Cookies y seguridad</h2>
            <p>La revisión de cookies, almacenamiento y tecnologías usadas por proveedores está pendiente. No se ha incorporado una herramienta de analítica en este rediseño. KOLECTIV aplica medidas generales de seguridad apropiadas al servicio, sujetas a revisión.</p>
            <h2>Normativa y actualizaciones</h2>
            <p>La aplicabilidad de la Ley 172-13 dominicana, del RGPD y de la normativa de otros territorios depende de las actividades y tratamientos concretos. Este documento requiere revisión profesional y actualización antes de su publicación.</p>
          </>
        ) : (
          <>
            <h1>Términos y condiciones</h1>
            <p>Fecha del borrador: 11 de diciembre de 2026. Titular: KOLECTIV SRL, República Dominicana. Domicilio e identificación fiscal: <strong>pendientes de confirmación</strong>.</p>
            <h2>Objeto y acceso</h2>
            <p>El sitio presenta información general sobre las capacidades y servicios de KOLECTIV. Su acceso no constituye asesoramiento profesional ni garantiza la disponibilidad continua o exactitud permanente del contenido.</p>
            <h2>Uso permitido</h2>
            <p>El usuario debe utilizar el sitio de forma lícita y abstenerse de interferir con su funcionamiento, acceder sin autorización, enviar contenido malicioso o vulnerar derechos de terceros.</p>
            <h2>Propiedad intelectual</h2>
            <p>La marca, el logotipo y demás contenidos están protegidos por los derechos aplicables. Su reproducción o uso no autorizado no está permitido, salvo las excepciones legales correspondientes.</p>
            <h2>Servicios y solicitudes</h2>
            <p>La información del sitio es orientativa. El envío del formulario no crea un contrato ni implica aceptación automática de servicios. La contratación dependerá de propuestas, cotizaciones y contratos específicos aceptados por las partes.</p>
            <h2>Enlaces, disponibilidad y responsabilidad</h2>
            <p>Los enlaces externos pueden llevar a servicios de terceros sujetos a sus propias condiciones. La disponibilidad del sitio puede variar. Cualquier limitación de responsabilidad debe interpretarse conforme a la legislación aplicable y sin excluir derechos irrenunciables.</p>
            <h2>Modificaciones y legislación</h2>
            <p>Estos términos podrán actualizarse tras su aprobación. Legislación aplicable, jurisdicción y mecanismo de resolución de controversias: <strong>pendientes de revisión y definición jurídica</strong>.</p>
          </>
        )}
      </main>
      <footer className="dark"><div className="shell footer"><p>© 2026 KOLECTIV | Derechos Reservados.</p><nav aria-label="Navegación legal"><a href="/politica-de-privacidad">Política de privacidad</a><a href="/terminos-y-condiciones">Términos y condiciones</a></nav></div></footer>
    </>
  )
}

export default function Site({ path }: { path: string }) {
  const normalized = path.replace(/\/+$/, '').replace(/\.html$/, '') || '/'
  if (normalized === '/politica-de-privacidad') return <LegalPage privacy />
  if (normalized === '/terminos-y-condiciones') return <LegalPage privacy={false} />
  return <App locale={normalized === '/en' ? 'en' : 'es'} />
}
