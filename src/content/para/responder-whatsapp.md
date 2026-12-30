---
title: "IA para responder el WhatsApp de una pyme"
description: Responder WhatsApp con IA exige la API de WhatsApp Business y a una persona para lo que el bot no cierra. En este directorio, ManyChat y Respond.io cubren ese canal; Tidio e Intercom Fin entran si el cliente también escribe en la web.
published: 2026-10-16
updated: 2026-12-30
tools:
  - manychat
  - respond-io
  - tidio
  - intercom-fin
steps:
  - Separa los mensajes que se repiten cada semana de los que cambian un precio, una fecha o un reclamo.
  - Conecta un número de WhatsApp Business por la API. El celular personal no es el canal de la empresa.
  - "Carga solo respuestas que ya hayas aprobado: horario, dirección, qué no vendes y a quién se escala."
  - Deja una salida a una persona cuando el mensaje pide un descuento, un dato de pago o habla de un error.
  - Mide cuántos mensajes de servicio salen al mes antes de automatizar. La tarifa de Meta corre por su lado.
prompt: 'Clasifica este mensaje de WhatsApp de un cliente. Responde solo con una de estas etiquetas: horario, precio, pedido, queja, otro. Si es precio, queja u otro, di que lo debe ver una persona y no inventes la respuesta. Mensaje: """pega aquí el mensaje""".'
faqs:
  - q: ¿El bot puede contestar desde el WhatsApp personal?
    a: No conviene. El canal de la empresa va por WhatsApp Business y, si quieres automatizar a escala, por su API. El número personal se mezcla con la vida privada y no deja el historial en la herramienta.
  - q: ¿Responder dentro de la ventana de 24 horas sigue siendo gratis?
    a: La FAQ oficial de WhatsApp Business, consultada el 16 oct 2026, dice que desde el 1 oct 2026 los mensajes de servicio se cobran por mensaje. Cada número de negocio tiene 1.000 gratis al mes. Del 1.001 en adelante aplica la tarifa publicada. Esta página no copia esa tarifa por país.
  - q: ¿Qué herramienta elijo si también me escriben en Instagram y en la web?
    a: ManyChat está en el directorio para Instagram, WhatsApp y Messenger. Respond.io está como bandeja omnicanal con API de WhatsApp. Tidio es el chat de la web. No hace falta prender las cuatro el mismo día.
  - q: ¿El flujo atiende si el cliente llama y nadie contesta?
    a: No. Esta página es para el mensaje escrito. La llamada la toma una persona. Si nadie abre la bandeja, la pregunta de WhatsApp sigue esperando.
  - q: ¿Qué herramienta de IA sirve para responder WhatsApp de mi negocio de noche?
    a: "WhatsApp Business puede mandar el saludo y la ausencia, que dice a qué hora vuelven a contestar y no confirma la cita. ManyChat o Respond.io solo envían horario, dirección y estado que ya escribiste. El precio, la queja y la hora los ve una persona."
related:
  - atender-clientes
  - talleres-de-carros
  - mecanica-a-domicilio
  - detailing
  - barberias
  - veterinarias
  - restaurantes
  - lavanderias
  - talleres-de-celulares
  - droguerias
  - salones-de-belleza
  - consultorios-odontologicos
---

## El problema

El dueño contesta el mismo “¿siguen abiertos?” entre un pedido y una queja. El bot sirve para lo primero. Lo segundo, si sale solo, cobra mal o promete algo que la empresa no da.

Si escriben de noche, WhatsApp Business puede dejar el saludo y la ausencia: dice a qué hora vuelven a contestar y no confirma la cita. La hora de una [barbería](/herramientas-ia/para/barberias), la cita de una [veterinaria](/herramientas-ia/para/veterinarias) o la reserva de un [restaurante](/herramientas-ia/para/restaurantes) la cierra quien ve el día. Una [lavandería](/herramientas-ia/para/lavanderias) usa el mismo canal para el ticket, no para prometer que la mancha sale.

Si tienes las manos en el carro y no puedes abrir el chat, puede salir el mensaje que ya escribiste: horario, dirección o el estado de la orden. No diagnostica y no confirma la hora. El taller está en la [guía de talleres](/herramientas-ia/para/talleres-de-carros), la visita en la calle en [mecánica a domicilio](/herramientas-ia/para/mecanica-a-domicilio) y la estética en la [guía de detailing](/herramientas-ia/para/detailing). Un [taller de celulares](/herramientas-ia/para/talleres-de-celulares) pide el modelo y el daño; una [droguería](/herramientas-ia/para/droguerias) responde lo que sí hay. Un [salón](/herramientas-ia/para/salones-de-belleza) pide el servicio; un [consultorio dental](/herramientas-ia/para/consultorios-odontologicos) pide el motivo y no nombra un tratamiento. Si la hora la elige el cliente en una página, la ficha es [Calendly](/herramientas-ia/calendly). El contacto de después vive en [ventas y CRM](/herramientas-ia/categoria/ventas-y-crm). Si el equipo necesita ver el mismo WhatsApp, la ficha es [Wati](/herramientas-ia/wati). Si el chat es el del sitio, la ficha es [Chatbase](/herramientas-ia/chatbase).

WhatsApp no es un chat pegado al sitio. Meta cobra el uso de la plataforma. Antes de elegir herramienta, mira el volumen del número. La [nota del 16 oct](/herramientas-ia/noticias/whatsapp-mensajes-de-servicio) resume el cambio del 1 oct 2026 y enlaza la FAQ oficial.

Programar un mensaje, el 25 nov 2026, es otro anuncio: está en la [nota de mensajes programados](/herramientas-ia/noticias/whatsapp-mensajes-programados). El post no nombra esta app ni la API. Si el gesto no está, el texto lo envía una persona. [Kommo](/herramientas-ia/kommo) es un CRM de pago para la bandeja, con un mínimo de 6 meses leído el 30 nov 2026. No sustituye la app gratis. [Brevo](/herramientas-ia/brevo) entra si el canal es un correo a una lista, no el «¿siguen abiertos?». Si el negocio es un taller o un detailing, los mensajes ya escritos están en el [kit](/herramientas-ia/kit) y el PDF está en [prompts gratis](/herramientas-ia/prompts-gratis). La entrega con firma, para detailing, está en [el sistema de Enzo](/sistemas/detailing).
