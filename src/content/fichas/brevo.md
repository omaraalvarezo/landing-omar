---
checked: 2026-11-30
task: "Brevo es una plataforma de correo, SMS, CRM y automatización. La portada, abierta el 30 nov 2026, la presenta como una plataforma de clientes con IA y nombra correo, SMS, WhatsApp, notificaciones, fidelización, chat en vivo y un chatbot. También presenta Aura como agentes para marketing, ventas, datos y conversaciones. Para una pyme la tarea de entrada no es un agente que escriba la oferta. Sirve, si acaso, para mandar un correo cuyo texto ya leíste a una lista que ya tienes. La página de precios del mismo día dice que el plan gratis es para siempre y que no pide tarjeta. Tras aprobar la cuenta para enviar, ese plan permite hasta 300 correos al día. El texto leído no dejó un precio en euros ni en dólares de Starter, Standard, Professional ni Enterprise."
useCase:
  sector: servicios
  title: Un correo con el texto que ya revisaste
  steps:
    - "Crea la cuenta gratis. La FAQ dice que bastan el correo y el nombre de la organización, sin tarjeta."
    - "No mandes nada hasta que la cuenta esté aprobada para enviar. El tope que la página publica para el plan gratis es de 300 correos al día."
    - "Pega el texto que ya escribiste. Si el generador de IA cambia un precio, una fecha o una prenda, deja tu frase."
    - "El SMS se cobra aparte, en créditos. La página lo dice y no publica el valor del crédito. No lo anotes desde esta ficha."
    - "Una persona lee el asunto y el cuerpo antes de enviar. Aura no sabe si el trabajo de esta semana es el que describes."
limits:
  - "Starter, en la página de precios del 30 nov 2026, incluye desde 5.000 correos al mes, correo y mensajes transaccionales, un editor, plantillas, un generador de contenido con IA, MCP para ChatGPT y Claude, segmentación, formularios y soporte por correo en 6 idiomas. El SMS se vende en créditos aparte. El monto del plan no quedó en el texto leído."
  - "Standard agrega automatización, pruebas A/B, una optimización de la hora de envío con IA y páginas de aterrizaje, con 1 página incluida. Professional parte de 150.000 correos al mes, suma WhatsApp y notificaciones push, 10 asientos, segmentación con Aura y un analista de datos con IA. El monto tampoco quedó en el texto."
  - "Enterprise está descrito para empresas con más de 1 millón de contactos. Nombra IP dedicada, SSO y una incorporación a medida. No publica un precio. El plan de pago por uso, según la FAQ, no vence los créditos y descuenta un crédito por correo enviado. El precio del crédito no está en el párrafo."
  - "La FAQ dice que el compromiso se elige al suscribirse, por mes o por año, que se puede cancelar desde la cuenta y que los pagos van con tarjeta por Adyen o con PayPal. Esta ficha no vio el checkout. La portada dice que la usan más de 600.000 clientes. Es una cifra de Brevo, no un resultado de tu lista."
  - "WhatsApp aparece como canal en Professional, no como la app gratis del teléfono. Un correo masivo no sustituye el mensaje de un trabajo listo. El cobro de los mensajes de servicio de WhatsApp sigue en su propia nota y no sale de esta página."
alternatives:
  - tool: whatsapp-business
    when: "si el aviso es de una cita o de un trabajo listo y cabe en el chat, no en una lista de correo."
  - tool: languagetool
    when: "si el texto ya está escrito y solo falta revisar el español antes de enviarlo."
  - tool: manychat
    when: "si el canal es Instagram, WhatsApp o Messenger y no un correo masivo."
beforePaying:
  - "Manda los correos de prueba que el plan gratis permita, con un texto que ya leíste. Si no los abres tú, no pagues un plan cuyo precio esta ficha no pudo leer."
  - "No anotes un euro de Starter a partir de esta página. El 30 nov 2026 el texto de precios no dejó el monto."
  - "No cuentes los 300 correos al día como enviados. La página los condiciona a que aprueben la cuenta."
  - "No dejes que Aura redacte una garantía, un diagnóstico o un descuento. El generador no vio la prenda ni el carro."
sources:
  - name: la portada de Brevo
    url: https://www.brevo.com/
  - name: la página de precios de Brevo
    url: https://www.brevo.com/pricing/
---
