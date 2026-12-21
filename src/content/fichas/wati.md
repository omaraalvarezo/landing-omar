---
checked: 2026-12-21
task: "Wati es una plataforma de WhatsApp Business con bandeja de equipo, API e IA. La portada, abierta el 21 dic 2026, junta WhatsApp, Instagram, TikTok, Messenger y el chat de la web. La página de precios del mismo día lista Growth, Pro y Business, con cobro trimestral, 7 días de prueba y sin costo de instalación. Meta cobra aparte las plantillas. Para una pyme la tarea no es dejar que el agente cierre una venta. Sirve, si acaso, para que el equipo vea el mismo chat y para responder el horario y el estado que ya escribiste. El precio, la queja y la cita los confirma una persona. La app gratis de WhatsApp Business sigue siendo otra cuenta."
useCase:
  sector: taller
  title: El mismo chat, visto por el equipo
  steps:
    - "Si todavía atiendes con la app gratis, no pases a la API solo por el anuncio. Lee el cobro trimestral y el de las plantillas el día que vayas a pagar."
    - "Carga el horario, la dirección y el estado que ya usas. No dejes que el agente invente un precio."
    - "Una cotización, una queja o un diagnóstico pasan a una persona. El agente no cierra el monto."
    - "Si vas a usar un número que ya está en WhatsApp, la FAQ pide borrar esa cuenta antes de conectar la API. El respaldo no se importa."
    - "Anota los 7 días de prueba. No pagues el trimestre sin haber respondido tres chats reales."
limits:
  - "La página de precios, leída el 21 dic 2026, muestra Growth a 64 dólares al mes, cobrado por trimestre, con 3 usuarios y sin usuarios extra. Pro sale a 135 dólares al mes, cobrado por trimestre, con 5 usuarios y usuarios extra a 39 dólares. Business sale a 315 dólares al mes, cobrado por trimestre, con 5 usuarios y usuarios extra a 89 dólares. El interruptor dice un ahorro de hasta el 10 por ciento. No leí otra pestaña de cobro."
  - "Growth incluye 1 agente de Astra, 2.000 créditos de IA al mes, 15.000 envíos masivos, 1.000 disparos de automatización y 10.000 llamadas de API, sin webhooks. Pro suma 2 agentes, 5.000 créditos, envíos sin el tope de Growth y 200.000 llamadas de API. Business deja los agentes sin el tope publicado ahí, 20.000 créditos y 20 millones de llamadas de API. Las plantillas de Meta se cobran aparte, según el país y el tipo de mensaje."
  - "Hay complementos: Shopify a 4,99 dólares al mes y un número extra de WhatsApp a 29 dólares al mes. La instalación de la API, según la FAQ, no tiene costo. No hay reembolso de lo ya pagado. Se puede cancelar cuando quieras."
  - "La portada dice que 16.000 negocios en 190 países usan Wati, y muestra frases de clientes, entre ellas una de Colombia. Esas cifras son de Wati. Este sitio no las auditó. Un 60 por ciento de preguntas rutinarias, en la misma portada, tampoco es una medición de tu taller."
  - "Pasar de la app gratis a la API cambia el número de trabajo: la FAQ pide borrar la cuenta de WhatsApp de ese número. Eso no es un detalle menor. Si el equipo vive en la app del celular, este cambio se piensa antes de pagar."
alternatives:
  - tool: whatsapp-business
    when: "si la app gratis todavía alcanza para el horario, las respuestas rápidas y las etiquetas."
  - tool: respond-io
    when: "si ya comparaste otra bandeja con API de WhatsApp y quieres leer esa ficha el día que pagues."
  - tool: treble
    when: "si buscas flujos de WhatsApp con IA y ya abriste la portada de Treble. El precio de Treble no quedó publicado en la lectura de octubre."
beforePaying:
  - "Anota el cobro trimestral. El 21 dic 2026 Growth salía a 64 dólares al mes, cobrado por trimestre, no mes a mes en esa vista."
  - "Suma las plantillas de Meta. El precio de Wati no las incluye."
  - "No borres la cuenta de WhatsApp del número sin un plan para el respaldo. La FAQ dice que el respaldo no se importa."
  - "Prueba 7 días con tres chats reales. Si el agente inventa un precio, no pases al trimestre."
sources:
  - name: la portada de Wati
    url: https://www.wati.io/
  - name: la página de precios de Wati
    url: https://www.wati.io/pricing/
---
