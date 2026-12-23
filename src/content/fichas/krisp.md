---
checked: 2026-12-21
task: "Krisp es una app de voz con IA: cancela el ruido de la llamada, puede convertir un acento y deja notas sin meter un bot a la reunión. La portada, abierta el 21 dic 2026, separa Krisp Work, Krisp CX y la API. La página de precios del mismo día muestra una prueba de 7 días sin tarjeta y planes por usuario. Core y Advanced muestran dos cifras cada uno. Esta ficha no eligió cuál es el mes y cuál es el año, porque el texto leído no lo separó. Para una pyme la tarea no es dejar que las notas cierren un precio. Sirve, si acaso, para oír mejor una llamada del taller y para leer después lo que sí se dijo. El resumen no confirma una cita ni un monto."
useCase:
  sector: taller
  title: La llamada del taller, sin el ruido
  steps:
    - "Si vas a probar, usa los 7 días sin tarjeta. No grabes a un cliente sin decírselo."
    - "Prende la cancelación de ruido en una llamada real del local. Si el otro lado deja de oírte, apágala."
    - "Lee las notas y borra cualquier precio, pieza o fecha que no se haya dicho."
    - "No dejes que el resumen salga solo al cliente. Una persona lo envía, si hace falta enviarlo."
    - "Anota las dos cifras de Core antes de pagar. El 21 dic 2026 la página mostraba 16 y 8 dólares por usuario al mes, sin separar el cobro en el texto leído."
limits:
  - "La página de precios, leída el 21 dic 2026, muestra una prueba de 7 días a 0 dólares, sin tarjeta, con transcripción, cancelación de ruido, grabación y notas. Core muestra 16 y 8 dólares por usuario al mes. Advanced muestra 30 y 15. Enterprise no publica un monto. No separé cuál cifra es el cobro mensual y cuál es el anual."
  - "Core incluye notas sin bot, transcripción, grabación, cancelación de ruido, integraciones y 10 GB. La conversión de acento del lado de quien habla queda en 1 hora al día, con acentos indio, filipino, sudafricano y latinoamericano. Advanced sube esa conversión a 4 horas al día y suma SSO, vista de manager y 60 GB. CX y la API tienen otra tabla: CC Core a 15 dólares por agente al mes, cobrado al año, y la API de aislamiento a 0,18 dólares la hora en el pago por uso."
  - "La portada dice más de 10 años de investigación, 400 millones de dispositivos y 80.000 millones de minutos al mes. Esas cifras son de Krisp. Este sitio no las auditó. Un 4,7 en G2, en la misma página, tampoco es una nota de tu llamada."
  - "Krisp Work pide conectar un calendario de Google o Outlook al registrarte, según la FAQ. Hay un camino sin permiso de calendario, hablando con ventas. No grabes una llamada del cliente solo porque la prueba lo permite."
  - "Las notas no confirman lo que nadie dijo. Un resumen no es una cotización, no aparta un carro y no sabe si el cliente autorizó que la nota salga del equipo."
alternatives:
  - tool: tldv
    when: "si el encargo es el acta de una reunión en Meet o Teams y ya leíste el plan gratis de tl;dv."
  - tool: fathom
    when: "si ya usas Fathom para las notas y no necesitas la cancelación de ruido de Krisp."
  - tool: chatbase
    when: "si el encargo es contestar el horario del sitio y no oír mejor una llamada que una persona ya tomó."
beforePaying:
  - "Anota las dos cifras de Core. El 21 dic 2026 la página mostraba 16 y 8 dólares por usuario al mes. No pagues una creyendo que es la otra."
  - "Haz la prueba de 7 días con una llamada real. Si el otro lado deja de oírte, el plan no lo arregla solo."
  - "Avisa que se graba. Las notas no salen al cliente sin que una persona las revise."
  - "No mezcles el precio de Krisp Work con el de CX o el de la API. Son tablas distintas en la misma página."
sources:
  - name: la portada de Krisp
    url: https://krisp.ai/
  - name: la página de precios de Krisp
    url: https://krisp.ai/pricing/
---
