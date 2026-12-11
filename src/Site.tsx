import App from './App'

function LegalPage({ privacy, en }: { privacy: boolean; en: boolean }) {
  const home = en ? '/en/' : '/'
  const otherLanguage = `${en ? '' : '/en'}${privacy ? '/politica-de-privacidad' : '/terminos-y-condiciones'}`
  return (
    <>
      <header className="site-header"><div className="shell head"><a className="brand" href={home} aria-label="KOLECTIV"><span><img src="/kolectiv.png" alt="" /></span><strong>KOLEC<b>TIV</b></strong></a><a href={otherLanguage} hrefLang={en ? 'es' : 'en'}>{en ? 'Español' : 'English'}</a><a href={home}>{en ? 'Back to home' : 'Volver al inicio'}</a></div></header>
      <main className="shell section legal-page">
        <p className="legal-notice"><strong>{en ? 'Draft for legal review.' : 'Borrador para revisión jurídica.'}</strong> {en ? 'This document is not approved and must not be published until the missing information is completed and its contents validated.' : 'No es un documento aprobado ni debe publicarse hasta completar los datos pendientes y validar su contenido.'}</p>
        {en ? privacy ? (
          <>
            <h1>Privacy policy</h1>
            <p>Draft date: December 11, 2026. Controller: KOLECTIV SRL, Dominican Republic. Registered address, tax identification and privacy email: <strong>pending confirmation</strong>.</p>
            <h2>Data and purposes</h2>
            <p>The form requests name, email, company, phone number, industry, requested service and a description of the need. These are used to handle the inquiry, assess needs and communicate about it. Cloudflare may process technical data needed to serve and protect the site.</p>
            <h2>Legal basis and retention</h2>
            <p>The legal basis for each processing activity and retention criteria must be determined and documented following KOLECTIV’s legal review. These data will not be used for unsolicited advertising without an applicable legal basis.</p>
            <h2>Providers and transfers</h2>
            <p>Cloudflare provides hosting and security; Zoho Mail processes form communications. These providers may process technical or contact data. Processing countries, transfers and applicable safeguards remain to be verified.</p>
            <h2>Rights and contact</h2>
            <p>Individuals may exercise rights available under applicable law, including access, rectification, updates, cancellation or objection where relevant. The privacy contact and procedure are <strong>pending confirmation</strong>.</p>
            <h2>Cookies and security</h2>
            <p>Review of cookies, storage and provider technologies is pending. No analytics tool was added in this redesign. KOLECTIV applies general security measures appropriate to the service, subject to review.</p>
            <h2>Applicable law and updates</h2>
            <p>The applicability of Dominican Law 172-13, the GDPR and other territories’ laws depends on the specific activities and processing. This document requires professional review and updates before publication.</p>
          </>
        ) : (
          <>
            <h1>Terms and conditions</h1>
            <p>Draft date: December 11, 2026. Owner: KOLECTIV SRL, Dominican Republic. Address and tax identification: <strong>pending confirmation</strong>.</p>
            <h2>Purpose and access</h2>
            <p>The site presents general information about KOLECTIV’s capabilities and services. Access does not constitute professional advice or guarantee continuous availability or permanent accuracy.</p>
            <h2>Permitted use</h2>
            <p>Users must use the site lawfully and refrain from interfering with it, gaining unauthorized access, sending malicious content or infringing third-party rights.</p>
            <h2>Intellectual property</h2>
            <p>The brand, logo and other content are protected by applicable rights. Unauthorized reproduction or use is prohibited, subject to applicable legal exceptions.</p>
            <h2>Services and inquiries</h2>
            <p>Site information is general. Submitting the form does not create a contract or automatically establish a service agreement. Services depend on specific proposals, quotations and contracts accepted by the parties.</p>
            <h2>Links, availability and liability</h2>
            <p>External links may lead to third-party services subject to their own terms. Site availability may vary. Any limitation of liability must be interpreted under applicable law without excluding rights that cannot be waived.</p>
            <h2>Changes and applicable law</h2>
            <p>These terms may be updated after approval. Applicable law, jurisdiction and dispute resolution remain <strong>pending legal review and definition</strong>.</p>
          </>
        ) : privacy ? (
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
      <footer className="dark"><div className="shell footer"><p>{en ? '© 2026 KOLECTIV | All rights reserved.' : '© 2026 KOLECTIV | Derechos Reservados.'}</p><nav aria-label={en ? 'Legal navigation' : 'Navegación legal'}><a href={`${en ? '/en' : ''}/politica-de-privacidad`}>{en ? 'Privacy policy' : 'Política de privacidad'}</a><a href={`${en ? '/en' : ''}/terminos-y-condiciones`}>{en ? 'Terms and conditions' : 'Términos y condiciones'}</a></nav></div></footer>
    </>
  )
}

export default function Site({ path }: { path: string }) {
  const normalized = path.replace(/\/+$/, '').replace(/\.html$/, '') || '/'
  const en = normalized.startsWith('/en/')
  const legalPath = en ? normalized.slice(3) : normalized
  if (legalPath === '/politica-de-privacidad') return <LegalPage privacy en={en} />
  if (legalPath === '/terminos-y-condiciones') return <LegalPage privacy={false} en={en} />
  return <App locale={normalized === '/en' ? 'en' : 'es'} />
}
