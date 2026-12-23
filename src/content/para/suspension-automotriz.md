---
title: "IA para suspensión: ruido y pieza"
description: "Cotizar suspensión con IA pide la pieza que una persona ya revisó. El chat no cambia un amortiguador, no inventa la referencia y no da el carro por listo. WhatsApp pide el síntoma, ChatGPT redacta con el precio de tu lista y Notion guarda la orden."
published: 2026-12-21
updated: 2026-12-23
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - google-business-profile
  - jotform
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, si revisas con cita y qué trabajos de suspensión haces. El precio sale de tu lista."
      - "Pide el vehículo y el síntoma: ruido, golpe o inclinación. No nombres una pieza ni un precio si nadie revisó el carro."
      - "La referencia del amortiguador o del resorte se escribe cuando alguien la leyó en la pieza o en tu inventario. Si no está, dilo."
      - "El aviso de listo lo manda una persona cuando el carro ya se puede retirar. No prometas un día que no esté escrito."
  - tool: chatgpt
    steps:
      - "Pega vehículo, síntoma anotado, pieza que sí viste y los precios que tú pusiste. Pide la cotización y un WhatsApp de menos de 70 palabras."
      - "Si no escribiste la pieza, el borrador la deja entre corchetes. No le pidas que adivine el amortiguador por el modelo."
      - "Separa el precio del repuesto y el de la mano de obra. Si uno no está, no aparece."
      - "Borra cualquier kilometraje, garantía o plazo que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por carro: cliente, vehículo, síntoma, pieza vista, referencia si la leíste, precios que tú pusiste y estado."
      - "Los estados caben en recibido, revisado, autorizado y entregado. El estado lo cambia quien vio el carro."
      - "Una pieza vacía no se llena con un chat. El amortiguador no entra porque el texto lo sugirió."
      - "Antes de decir que quedó, mira el estado. Si falta una pieza que sí cotizaste, el WhatsApp no dice listo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Un ruido descrito por chat no corrige un dato viejo."
      - "Sube fotos del local o de un trabajo con permiso. Sin placa completa si el cliente no la autorizó."
      - "Pide la reseña al entregar, en otro mensaje, con el enlace del perfil."
      - "Contesta una reseña con el trabajo que sí hiciste. No diagnostiques otro carro en público."
  - tool: jotform
    steps:
      - "Arma un formulario corto: nombre, vehículo, síntoma y si puede dejar el carro. El precio no va en el formulario."
      - "Pide una foto solo si te sirve para ver el golpe. Una foto no reemplaza la revisión."
      - "Cuando llegue el envío, pásalo a la ficha. No des la cita por confirmada si nadie la anotó."
      - "No pidas la placa completa si no la necesitas para recibir el carro."
prompts:
  - title: Cotización solo con lo revisado
    text: "Eres el asistente de un taller de suspensión. Escribe una cotización de máximo 110 palabras y un WhatsApp de máximo 55. Usa solo el vehículo, el síntoma, la pieza vista y los precios que te pego. Si falta la pieza, déjala entre corchetes. No prometas un plazo. Datos: [pegar]."
  - title: El ruido no nombra la pieza
    text: "El cliente describió un ruido. Responde en máximo 40 palabras pidiendo el vehículo y diciendo que la pieza se anota al revisar el carro. No nombres un amortiguador ni un precio. Mensaje: [pegar]."
  - title: Aviso de listo sin reseña
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el carro ya se puede retirar. Usa solo el nombre y el trabajo que sí se hizo. No pidas reseña en el mismo mensaje. No menciones la placa. Datos: [pegar]."
  - title: La referencia que no está
    text: "El cliente pidió una referencia de amortiguador que no está en esta lista. Responde en máximo 40 palabras diciendo que no la tenemos. No ofrezcas un reemplazo ni un descuento. Lista: [pegar]. Mensaje: [pegar]."
faqs:
  - q: ¿El chat puede decir qué amortiguador lleva el carro?
    a: "No. La pieza la anota quien revisó el carro. Un modelo parecido puede llevar otra referencia. Si la celda está vacía, el mensaje no cambia el amortiguador por su cuenta."
  - q: ¿Un audio del ruido alcanza para cotizar?
    a: "Sirve para pedir la revisión. El precio sale de tu lista, después de que alguien vio la pieza. El chat no cierra el monto con el audio."
  - q: ¿El perfil de Google confirma que la suspensión ya quedó?
    a: "No. El horario, la dirección y el teléfono se revisan en el perfil. El estado de listo vive en la ficha, no en la reseña."
  - q: ¿Puedo ofrecer alineación en el mismo mensaje?
    a: "Solo si tú la escribes y el precio está en tu lista. El chat no la agrega porque el carro vino por un ruido. La alineación tiene su propia guía."
related:
  - alineacion-y-balanceo
  - frenos
  - talleres-de-carros
  - llanterias
  - diagnostico-electronico
  - responder-whatsapp
---

La suspensión se traba cuando el primer mensaje ya cambia un amortiguador. El cliente describió un ruido y el chat completó una pieza, una referencia y un plazo que nadie vio.

## La orden

WhatsApp pide el vehículo y el síntoma. El precio del repuesto y el de la mano de obra salen de tu lista, en líneas aparte. ChatGPT redacta con eso. Notion no deja pasar a entregado si una pieza cotizada sigue vacía.

## La revisión

Jotform puede recoger el síntoma antes de la cita. No confirma la pieza. Si el trabajo es la alineación, sigue en la [guía de alineación](/herramientas-ia/para/alineacion-y-balanceo). Si es el freno, sigue en la [guía de frenos](/herramientas-ia/para/frenos). Si es la llanta, sigue en la [guía de llanterías](/herramientas-ia/para/llanterias).

## Lo que no hace esta página

No diagnostica un ruido, no elige la referencia y no da el carro por listo. El video de ChatGPT de esta semana, en la [nota de Live 1.2](/herramientas-ia/noticias/chatgpt-live-1-2) y en la [comparativa en vivo](/herramientas-ia/comparar/chatgpt-vs-gemini-en-vivo), tampoco lee un código ni confirma una pieza. El aviso de recibido o listo, con las manos ocupadas, está en [responder WhatsApp](/herramientas-ia/para/responder-whatsapp). El taller completo está en la [guía de talleres](/herramientas-ia/para/talleres-de-carros).
