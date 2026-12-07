---
checked: 2026-12-07
task: "Leadsales es un CRM para equipos que venden por WhatsApp, Instagram y Facebook. La portada, abierta el 7 dic 2026, dice que junta la bandeja, asigna conversaciones y da seguimiento con IA. Nombra campañas por la API oficial de WhatsApp, un embudo, mensajes programados y Lead Agent, un agente que responde y califica. También hay un Leadbot de menú para preguntas frecuentes. La prueba que ofrece la portada es de 14 días. Para una pyme la tarea no es dejar que el agente cierre la venta. Sirve, si acaso, para que el equipo vea en un solo lugar el chat que ya existe y el estado que una persona marcó. El plan Básico conecta WhatsApp con un código QR, como WhatsApp Web. La API oficial, las campañas y el agente empiezan en Profesional. No es la app gratis del teléfono."
useCase:
  sector: servicios
  title: La bandeja del equipo, con el precio fuera del agente
  steps:
    - "Si vas a mirar la bandeja, empieza por la prueba de 14 días que nombra la portada. El precio de un trabajo no se lo pidas al agente: pégalo desde la lista de hoy."
    - "En Básico la conexión es por código QR. No des por hecho que puedes mandar campañas: la página de precios las deja para Profesional y Avanzado."
    - "Decide qué etapas ve una persona y cuáles Lead Agent. Si la respuesta trae un plazo, una pieza o un descuento que no escribiste, no se envía."
    - "La conexión por MCP, en Profesional y Avanzado, busca y lee. La página dice que cambia un lead solo si se lo pides, y que no envía mensajes ni borra datos."
    - "No uses un testimonio de la portada como meta del negocio. Esas frases son de otros clientes y este sitio no las auditó."
limits:
  - "La FAQ de precios, leída el 7 dic 2026, pone el pago mes a mes así: Básico 2.362,92 pesos mexicanos (97 dólares), Profesional 3.239,88 pesos mexicanos (133 dólares) y Avanzado 6.016,92 pesos mexicanos (247 dólares). La misma FAQ dice que el pago trimestral ahorra 10 por ciento, el semestral 15 y el anual 20. No hay permanencia. La portada resume el desde en 2.362,92 pesos mexicanos o 97 dólares al mes, que es el Básico mes a mes, no el precio con descuento anual."
  - "Básico incluye 3 usuarios, 5 embudos, resumen y respuestas sugeridas con IA, y la bandeja de WhatsApp, Facebook, Instagram y TikTok. TikTok está en beta. Las campañas masivas y Lead Agent no están en Básico. Profesional sube a 4 usuarios y 10 embudos. Avanzado incluye 5 usuarios, embudos sin tope publicado en esa fila y hasta 50.000 conversaciones activas. La tabla marca 5.000 conversaciones en Básico y 20.000 en Profesional."
  - "Profesional incluye 245 pesos mexicanos de saldo al mes para mensajes de WhatsApp, y la página dice que equivalen a 10 dólares. Avanzado incluye 490 pesos mexicanos, equivalentes a 20 dólares en esa página. Lo que no se gasta se acumula. El costo de cada mensaje de campaña depende del tipo y del país, y se descuenta de ese saldo. Básico no trae saldo: usa WhatsApp Web."
  - "Lead Agent, en Profesional y Avanzado, no tiene costo el primer mes. Desde el segundo, la página lista tres niveles: Starter a 2.119,32 pesos mexicanos o 87 dólares al mes, Growth a 7.234,92 pesos mexicanos o 297 dólares, y Scale a 19.317,48 pesos mexicanos o 793 dólares. Esos montos se pagan aparte del plan."
  - "Para la API, la página dice que Meta pide un negocio formal, con registro fiscal, el control de la cuenta de Meta y un sitio web propio. Un perfil de red no alcanza. Leadsales también escribe que hay 1.000 mensajes de servicio al mes sin descontar saldo, por número. Esa frase es de su página de precios, no una lectura nueva de la tarifa de Meta. La portada habla de más de 2.800 empresas. Es una cifra de Leadsales, no un resultado de tu bandeja."
alternatives:
  - tool: whatsapp-business
    when: "si atiendes solo, desde el teléfono, y no necesitas asignar el mismo chat a un equipo."
  - tool: kommo
    when: "si ya comparaste un CRM por usuario en dólares, con un mínimo de 6 meses, y esta bandeja en pesos mexicanos no es la que vas a probar."
  - tool: manychat
    when: "si el flujo es de Instagram, WhatsApp o Messenger y una persona sigue viendo el precio antes de enviar."
beforePaying:
  - "Haz la prueba de 14 días con el número del negocio y lee las respuestas sugeridas antes de mirar Profesional. Si inventan un precio, el plan no lo corrige solo."
  - "Anota el Básico mes a mes, 2.362,92 pesos mexicanos o 97 dólares, leído el 7 dic 2026. No pagues el anual creyendo que ese es el monto con 20 por ciento de descuento: el descuento está dicho, el cobro del periodo se lee ese día en la página."
  - "No cuentes Lead Agent dentro del precio del plan después del primer mes. Los tres niveles salen en otra tabla."
  - "No mandes una campaña desde Básico. La API y las plantillas empiezan en Profesional, y Meta, según esta página, no acepta un negocio informal para ese proceso."
sources:
  - name: la portada de Leadsales
    url: https://leadsales.io/
  - name: la página de precios de Leadsales
    url: https://leadsales.io/precios/
---
