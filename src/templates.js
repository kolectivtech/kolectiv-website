function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character])
}

function layout(content) {
  return `<div style="background:#fff;font-family:Arial,Helvetica,sans-serif;color:#61666A;line-height:1.6;padding:24px 12px">
    <div style="max-width:600px;margin:0 auto;border-top:5px solid #00A4B4">
      <div style="padding:24px 12px">
        <p style="font-size:22px;font-weight:bold;color:#005D74;margin:0 0 24px">KOLECTIV</p>
        ${content}
      </div>
    </div>
  </div>`
}

export function notification(contact, receivedAt) {
  const fields = [
    ['Nombre', contact.name], ['Correo electrónico', contact.email], ['Empresa', contact.company],
    ['Teléfono', contact.phone], ['Sector', contact.sector],
  ]
  const fieldHtml = fields.map(([label, value]) => `<p style="margin:5px 0"><strong>${label}:</strong> ${escapeHtml(value)}</p>`).join('')
  return {
    html: layout(`<h1 style="color:#005D74;font-size:24px">Nueva solicitud de proyecto</h1>
      <p>Se ha recibido una nueva solicitud a través del sitio web corporativo de KOLECTIV.</p>
      <h2 style="color:#005D74;font-size:18px">Información del contacto</h2>${fieldHtml}
      <h2 style="color:#005D74;font-size:18px">Información del proyecto</h2>
      <p><strong>Servicio solicitado:</strong> ${escapeHtml(contact.projectType)}</p>
      <h2 style="color:#005D74;font-size:18px">Descripción de la necesidad</h2>
      <p>${escapeHtml(contact.message).replace(/\r\n|\r|\n/g, '<br>')}</p>
      <hr style="border:0;border-top:1px solid #d5e0e2">
      <p>Fecha de recepción: ${escapeHtml(receivedAt)}<br>Origen: Formulario de contacto — kolectiv.com.do</p>
      <p><strong>KOLECTIV</strong><br>Sistema automático de notificaciones corporativas.</p>`),
    text: `Nueva solicitud de proyecto
Se ha recibido una nueva solicitud a través del sitio web corporativo de KOLECTIV.

Información del contacto
${fields.map(([label, value]) => `${label}: ${value}`).join('\n')}

Información del proyecto
Servicio solicitado: ${contact.projectType}

Descripción de la necesidad
${contact.message}

Fecha de recepción: ${receivedAt}
Origen: Formulario de contacto — kolectiv.com.do

KOLECTIV
Sistema automático de notificaciones corporativas.`,
  }
}

export function confirmation(contact) {
  return {
    html: layout(`<p>Hola, ${escapeHtml(contact.name)}:</p>
      <p>Gracias por contactar con KOLECTIV.</p>
      <p>Hemos recibido correctamente tu solicitud de proyecto. Nuestro equipo revisará la información y se pondrá en contacto contigo para conocer mejor tus necesidades y conversar sobre cómo podemos ayudarte.</p>
      <h1 style="color:#005D74;font-size:20px">¿Qué sigue?</h1>
      <ol><li>Revisaremos los detalles de tu solicitud.</li><li>Evaluaremos tus necesidades.</li><li>Te contactaremos para dar seguimiento.</li></ol>
      <p>Agradecemos tu interés y la oportunidad de colaborar contigo.</p>
      <p><a href="https://kolectiv.com.do"><img src="https://kolectiv.com.do/firma_kolectiv.png" alt="KOLECTIV — Notificaciones corporativas, Ingeniería de Software y Tecnología. kolectiv.com.do" width="560" style="display:block;width:100%;max-width:560px;height:auto;border:0"></a></p>
      <p style="font-size:13px">Este es un mensaje automático. Por favor, no respondas directamente a esta dirección.</p>`),
    text: `Hola, ${contact.name}:

Gracias por contactar con KOLECTIV.

Hemos recibido correctamente tu solicitud de proyecto. Nuestro equipo revisará la información y se pondrá en contacto contigo para conocer mejor tus necesidades y conversar sobre cómo podemos ayudarte.

¿Qué sigue?
1. Revisaremos los detalles de tu solicitud.
2. Evaluaremos tus necesidades.
3. Te contactaremos para dar seguimiento.

Agradecemos tu interés y la oportunidad de colaborar contigo.

KOLECTIV
Ingeniería de Software · Soluciones Tecnológicas · Transformación Digital
https://kolectiv.com.do

Este es un mensaje automático. Por favor, no respondas directamente a esta dirección.`,
  }
}
