---
checked: 2026-12-28
task: "Mailchimp es una plataforma de correo y SMS para hablarle a una lista de contactos. La portada, abierta el 28 dic 2026, nombra funciones de IA generativa y un plan Standard con prueba de 14 días. La página de precios del mismo día deja el plan Free en 0 dólares si hay menos de 250 contactos. Essentials, Standard y Premium muestran 13, 20 y 350 dólares al mes en la vista de 12 meses. Para una pyme la tarea no es dejar que un correo salga con un precio inventado. Sirve para mandar un aviso a quien ya aceptó recibirlo, con el texto que una persona revisó."
useCase:
  sector: servicios
  title: El aviso a quien ya dejó el correo
  steps:
    - "Arma la lista solo con correos que la persona aceptó darte. No subas el WhatsApp de un cliente como si fuera un permiso de correo."
    - "Escribe tú el aviso: servicio, fecha y precio de tu lista. Mailchimp no inventa la promo."
    - "Manda una prueba a tu propio correo. Si el texto cambió un monto, no sale a la lista."
    - "El SMS, si lo usas, es un complemento de planes de pago y pide aprobación. No lo des por activo."
    - "Una persona revisa el envío. Un borrador de IA, si aparece, no se manda solo."
limits:
  - "La página de precios, leída el 28 dic 2026, muestra Free a 0 dólares con tope de 250 contactos. Essentials sale a 13 dólares al mes, Standard a 20 y Premium a 350, en la vista de 12 meses. La misma página dice «empieza en» y deja huecos en otras frases de precio. Esta ficha cita los montos de la tabla y no completa un «empieza en» que no se leyó."
  - "Standard, en esa página, envía hasta 6.000 correos al mes. Premium, hasta 150.000. Si se pasa el tope de contactos o de envíos, el envío se pausa. El SMS es un complemento de planes de pago, en países seleccionados, y pide solicitud."
  - "Las funciones de IA generativa, en la tabla, entran en Standard y Premium como complemento sin costo adicional. No entran en Free ni en Essentials. Algunas funciones de IA están solo en inglés, según la portada. Intuit Intelligence está en beta y con disponibilidad limitada en planes de pago."
  - "La prueba de Standard dura 14 días. Hay un 15 por ciento de descuento el primer año para quien tiene 10.000 contactos o más. Ese descuento no es el precio de una lista chica."
  - "La portada dice que 11 millones de negocios eligen Mailchimp y muestra un retorno de hasta 27 veces en Standard. Esas cifras son de Mailchimp. Este sitio no las auditó. Un correo enviado no confirma una venta."
alternatives:
  - tool: brevo
    when: "si ya leíste la ficha de Brevo y el correo de la lista cabe ahí, sin abrir otra cuenta esta semana."
  - tool: whatsapp-business
    when: "si el aviso cabe en el chat y la persona no dejó un correo."
  - tool: notion
    when: "si todavía no hay lista y el aviso vive en una ficha interna, no en un envío masivo."
beforePaying:
  - "Prueba Free con menos de 250 contactos que sí aceptaron. Si el tope no alcanza, anota Essentials a 13 dólares al mes en la vista del 28 dic 2026."
  - "No cuentes la IA generativa dentro de Free o Essentials. La tabla de ese día la deja en Standard y Premium."
  - "No subas teléfonos de WhatsApp como si fueran correos. El permiso de un canal no abre el otro."
  - "Manda una prueba a tu correo antes del envío. Si el monto cambió, el plan no lo corrige solo."
sources:
  - name: la portada de Mailchimp
    url: https://mailchimp.com/
  - name: la página de precios de Mailchimp
    url: https://mailchimp.com/pricing/marketing/
---
