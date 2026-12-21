---
checked: 2026-12-21
task: "Chatbase es un agente de IA para atender clientes por chat, correo y voz. La portada, abierta el 21 dic 2026, dice que armas el agente con tus fuentes, lo pruebas y lo publicas en el chat del sitio, WhatsApp, correo y Slack. La página de precios del mismo día, con el interruptor anual a la vista, lista Hobby, Basic, Business y Enterprise. El anual muestra un 20 por ciento menos. Para una pyme la tarea no es dejar que el agente cierre un precio o una queja. Sirve, si acaso, para responder el horario, la dirección y lo que ya está escrito en tu página, y para pasar a una persona lo que no sabe. El agente no inventa una existencia ni un monto."
useCase:
  sector: servicios
  title: El horario y la dirección, no el precio
  steps:
    - "Carga solo la página, el horario y las respuestas que ya escribiste. No subas conversaciones de clientes con teléfonos ni placas."
    - "Prueba tres preguntas reales: horario, dirección y un precio. Si el agente inventa el precio, no lo publiques."
    - "Deja escrito que una queja, un descuento o un diagnóstico pasan a una persona."
    - "Si vas a conectar WhatsApp, lee en la tabla qué plan incluye WhatsApp de salida. Hobby, en esa tabla, no lo incluye."
    - "No cuentes un caso de la portada como un resultado de tu local. Esas cifras son de Chatbase."
limits:
  - "La página de precios, leída el 21 dic 2026 con el interruptor anual, muestra Hobby a 32 dólares al mes, con 40 tachado, 700 créditos de mensaje al mes y 2 miembros. Basic sale a 120, con 150 tachado, y 4.000 créditos. Business sale a 400, con 500 tachado, y 15.000 créditos. Enterprise no publica un monto. El interruptor dice un 20 por ciento menos al año. Los 40, 150 y 500 son las cifras tachadas de esa vista."
  - "Hobby incluye modelos avanzados, 2 miembros, integraciones, acciones, widgets, MCP, API, analítica y adjuntos. Basic suma miembros sin tope, bandeja de ayuda, voz, telefonía, WhatsApp y teléfono de salida, y personalización. Business suma analítica avanzada, misiones y correo de salida. La tabla marca WhatsApp de salida como no incluido en Hobby."
  - "Los créditos se renuevan el primer día de cada mes, no el día en que pagaste. Los no usados no pasan al mes siguiente. Una acción puede gastar más de un crédito: el ejemplo de la FAQ es una reserva que pide dos llamadas al modelo. La recarga automática, en esa página, sale a 40 dólares por cada 1.000 créditos."
  - "Hobby, Basic y Business incluyen 40 MB de texto extraído por agente. Se pueden sumar 40 MB más, en bloques de 10 MB. El tope es del texto extraído, no del peso del archivo. La portada dice que no usan los datos del cliente para entrenar modelos. Esa frase es de Chatbase."
  - "La portada trae casos con porcentajes de resolución. Este sitio no los auditó y no los ofrece como resultado de otro negocio. Un agente que responde el horario no confirma una cita ni un pago."
alternatives:
  - tool: tidio
    when: "si el chat del sitio ya te alcanza y Lyro responde con la página del negocio, sin abrir otra cuenta esta semana."
  - tool: whatsapp-business
    when: "si el aviso cabe en la app gratis de WhatsApp y no necesitas un agente en el sitio."
  - tool: respond-io
    when: "si ya atiendes por la API de WhatsApp y la ficha de esa bandeja te alcanza para el horario y el estado."
beforePaying:
  - "Anota el precio de la vista que vas a pagar. El 21 dic 2026 el interruptor anual mostraba Hobby a 32 dólares al mes, con 40 tachado."
  - "No cuentes WhatsApp de salida dentro de Hobby. La tabla de ese día lo deja fuera."
  - "Prueba tres preguntas con tu horario y tu precio. Si el agente inventa un monto, el plan no lo arregla solo."
  - "No subas el historial de un cliente para entrenar el agente. El horario y la dirección alcanzan para la primera prueba."
sources:
  - name: la portada de Chatbase
    url: https://www.chatbase.com/
  - name: la página de precios de Chatbase
    url: https://www.chatbase.com/pricing
---
