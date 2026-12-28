---
checked: 2026-12-28
task: "Calendly es una página para que otra persona elija una hora en tu calendario. La portada, abierta el 28 dic 2026, junta la reserva, un tomador de notas y cobros. La página de precios en español, el mismo día, lista Free, Standard, Teams y Enterprise. En la vista anual, Standard sale a 10 dólares por asiento al mes y Teams a 16. El Anotador no entra en Free, Standard ni Teams: hay que sumarlo, y solo está en inglés. Para una pyme la tarea no es dejar que la página cierre un precio o un diagnóstico. Sirve para que el cliente elija un cupo que tú ya abriste, y para que una persona confirme el servicio."
useCase:
  sector: servicios
  title: La hora de la cita, sin diagnosticar
  steps:
    - "Crea un tipo de evento para la cita que sí ofreces. El plan Free, el 28 dic 2026, deja un tipo de evento y un calendario."
    - "Conecta el calendario que usas. El asiento es de quien organiza. El invitado no necesita una cuenta."
    - "No pegues una historia clínica, una placa ni el precio de un trabajo que nadie vio en la página de reserva."
    - "Cuando llegue la reserva, una persona confirma el servicio. Calendly no sabe si el cupo del taller ya está lleno de carros."
    - "Si el cliente escribe por WhatsApp, la hora de los dos lados tiene que ser la misma. La página no reemplaza ese chat."
limits:
  - "La página de precios en español, leída el 28 dic 2026 en la vista anual, muestra Free siempre gratis, Standard a 10 dólares por asiento al mes y Teams a 16. Enterprise parte de 15.000 dólares al año, desde 50 asientos, y solo en dólares. No abrí la pestaña mensual. El ahorro que muestra esa vista es de hasta el 20 por ciento."
  - "Free incluye un tipo de evento, una conexión de calendario, reuniones uno a uno, página de reserva y extensión del navegador. Standard suma tipos ilimitados, varios calendarios, recordatorios y conexión con HubSpot y Mailchimp, y cobro con Stripe o PayPal. Teams suma reuniones rotativas y ruteo. El Anotador no está incluido en Free, Standard ni Teams."
  - "El Anotador se une a Zoom, Google Meet y Microsoft Teams, y deja resumen y transcripción. La página dice que solo está en inglés por el momento. Un resumen en inglés no es el acta que le mandas al cliente en español."
  - "La prueba de un plan de pago dura 14 días. Al terminar, la cuenta baja a Free. Fuera de Estados Unidos se puede pagar con PayPal. El pago por factura, en esa página, pide 5.000 dólares en Standard o Teams y 15.000 en Enterprise."
  - "La portada trae casos con horas ahorradas y tasas de asistencia. Este sitio no los auditó y no los ofrece como resultado de otro negocio. Una hora reservada no confirma un tratamiento ni un precio."
alternatives:
  - tool: whatsapp-business
    when: "si la cita se cierra en el chat y una persona confirma el cupo, sin abrir una página de reserva."
  - tool: notion
    when: "si la hora tiene que quedar junto a la ficha del trabajo y todavía no necesitas una página pública."
  - tool: google-business-profile
    when: "si lo que falta es el horario publicado, no un enlace para que el cliente elija el cupo."
beforePaying:
  - "Prueba Free con un tipo de evento real. Si un cupo no alcanza, anota Standard a 10 dólares por asiento al mes en la vista anual del 28 dic 2026."
  - "No cuentes el Anotador dentro de Standard. Esa página lo deja fuera, y solo en inglés."
  - "No pegues datos de un paciente o de un cliente en la página de reserva. El nombre y la hora alcanzan para la primera prueba."
  - "Si el cobro al reservar te interesa, lee qué pasarela pide tu país. La página nombra Stripe y PayPal en Standard."
sources:
  - name: la portada de Calendly
    url: https://calendly.com/
  - name: la página de precios de Calendly en español
    url: https://calendly.com/es/pricing
---
