---
title: "IA para cajas: el ruido no cotiza"
description: "Cotizar una caja de cambios con IA pide el síntoma que una persona ya anotó. El chat no diagnostica un ruido ni elige el aceite. WhatsApp pide el vehículo y lo que el cliente siente, ChatGPT redacta con el precio de tu lista y Notion guarda la orden."
published: 2026-12-28
updated: 2026-12-30
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - google-business-profile
  - photoroom
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, si recibes el carro con cita y si trabajas caja manual, automática o las dos. El precio sale de tu lista."
      - "Pide el vehículo, si la caja es manual o automática y qué siente el cliente. No nombres una pieza ni un día de entrega si nadie vio el carro."
      - "Si el cliente manda un audio de un ruido, pide que traiga el carro. No completes el daño con lo que el chat imagine."
      - "El aviso de listo lo manda una persona cuando el carro ya se puede retirar. No prometas un día que no esté escrito."
  - tool: chatgpt
    steps:
      - "Pega vehículo, lo que sí se revisó, el trabajo autorizado y los precios que tú pusiste. Pide la cotización y un WhatsApp de menos de 70 palabras."
      - "Si no escribiste una pieza, el borrador la deja entre corchetes. No le pidas que adivine la falla por el modelo."
      - "Separa mano de obra y repuesto si los dos están en tu lista. Si uno no está, no aparece."
      - "Borra cualquier plazo, garantía o tipo de aceite que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por carro: cliente, vehículo, tipo de caja, síntoma anotado, precios que tú pusiste y estado."
      - "Los estados caben en recibido, autorizado, en bahía y entregado. El estado lo cambia quien vio el carro."
      - "Una celda vacía no se llena con un chat. La pieza no entra porque el texto lo sugirió."
      - "Antes de decir que quedó, mira el estado. Si falta una prueba que sí cotizaste, el WhatsApp no dice listo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Un audio de un ruido no corrige un dato viejo."
      - "Sube fotos del local o de un trabajo con permiso. Sin placa completa si el cliente no la autorizó."
      - "Pide la reseña al entregar, en otro mensaje, con el enlace del perfil."
      - "Contesta una reseña con el trabajo que sí hiciste. No cotices otra caja en público."
  - tool: photoroom
    steps:
      - "Si publicas una pieza, usa la foto de la pieza que sí cambiaste. No bajes una foto de otro taller."
      - "Quita el fondo solo si hace falta. Compara la pieza. Si cambió una marca o un número, no publiques esa salida."
      - "No pegues el precio en la foto. El precio vive en la lista de hoy."
      - "No muestres la placa si el cliente no autorizó la foto."
prompts:
  - title: Cotización solo con lo revisado
    text: "Eres el asistente de un taller de cajas de cambio. Escribe una cotización de máximo 110 palabras y un WhatsApp de máximo 55. Usa solo el vehículo, lo revisado y los precios que te pego. Si falta una pieza, déjala entre corchetes. No prometas un plazo. Datos: [pegar]."
  - title: El audio no diagnostica
    text: "El cliente mandó un audio de un ruido. Responde en máximo 40 palabras pidiendo que traiga el carro y diciendo que el precio sale cuando alguien lo revise. No nombres una pieza ni un monto. Mensaje: [pegar]."
  - title: Aviso de listo sin reseña
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el carro ya se puede retirar. Usa solo el nombre y el trabajo que sí se hizo. No pidas reseña en el mismo mensaje. No menciones la placa. Datos: [pegar]."
  - title: El aceite no se adivina
    text: "El cliente preguntó qué aceite lleva la caja. Responde en máximo 40 palabras diciendo que el aceite se confirma en el taller, con el dato que alguien leyó. No inventes una referencia ni un plazo. Mensaje: [pegar]."
faqs:
  - q: ¿El chat puede decir qué pieza de la caja hay que cambiar?
    a: "No. La pieza la anota quien revisó el carro. Un síntoma parecido puede llevar otro trabajo. Si la celda está vacía, el mensaje no cambia la caja por su cuenta."
  - q: ¿Un audio del ruido alcanza para cotizar?
    a: "Puedes pedir el audio para saber si hace falta ver el carro. El precio sale de tu lista, después de que alguien lo revisó. El chat no cierra el monto."
  - q: ¿El perfil de Google confirma que la caja ya quedó?
    a: "No. El horario, la dirección y el teléfono se revisan en el perfil. El estado de listo vive en la ficha, no en la reseña."
  - q: ¿Puedo publicar la foto de la pieza que cambié?
    a: "Solo si es la foto del trabajo que sí hiciste y no muestra una placa sin permiso. Si el editor cambió una marca o un número, esa salida no se publica."
related:
  - talleres-de-carros
  - cambio-de-aceite
  - embrague-automotriz
  - diagnostico-electronico
  - responder-whatsapp
---

La caja se traba cuando el primer mensaje ya nombra una pieza. El cliente mandó un audio y el chat completó un ruido, un aceite y un plazo que nadie vio.

## La orden

WhatsApp pide el vehículo, el tipo de caja y lo que el cliente siente. El precio sale de tu lista. ChatGPT redacta con eso. Notion no deja pasar a entregado si una prueba cotizada sigue vacía.

## La foto

Photoroom solo limpia el fondo de una pieza que sí cambiaste. Una marca cambiada no se publica. El precio no va en la imagen. Si el trabajo es el aceite y no la caja, sigue en la [guía del cambio de aceite](/herramientas-ia/para/cambio-de-aceite). Si es el embrague, sigue en la [guía del embrague](/herramientas-ia/para/embrague-automotriz).

## Lo que no hace esta página

No diagnostica un ruido, no elige el aceite y no da el carro por listo. El código del escáner, si hace falta, lo lee una persona: está en la [guía del diagnóstico](/herramientas-ia/para/diagnostico-electronico). El aviso de recibido o listo, con las manos ocupadas, está en [responder WhatsApp](/herramientas-ia/para/responder-whatsapp).
