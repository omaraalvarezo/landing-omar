---
title: "IA para el embrague: el kit no se adivina"
description: "Cotizar el embrague de un carro con IA pide el síntoma que una persona ya anotó. El chat no mide un disco ni inventa un kit. WhatsApp pide el vehículo y lo que el cliente siente, ChatGPT redacta con el precio de tu lista y Notion guarda la orden."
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
      - "Deja tres respuestas: horario, si recibes el carro con cita y si cambias embrague. El precio sale de tu lista, no de un audio."
      - "Pide el vehículo y qué siente el cliente: si patina, si el pedal está duro o si hay un ruido. No nombres un kit si nadie vio el carro."
      - "Si el cliente manda un audio, pide que traiga el carro. No completes el daño con lo que el chat imagine."
      - "El aviso de listo lo manda una persona cuando el carro ya se puede retirar. No prometas un día que no esté escrito."
  - tool: chatgpt
    steps:
      - "Pega vehículo, lo que sí se revisó, el trabajo autorizado y los precios que tú pusiste. Pide la cotización y un WhatsApp de menos de 70 palabras."
      - "Si no escribiste un kit, el borrador lo deja entre corchetes. No le pidas que adivine el disco por el modelo."
      - "Separa mano de obra y kit si los dos están en tu lista. Si uno no está, no aparece."
      - "Borra cualquier plazo, garantía o marca de kit que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por carro: cliente, vehículo, síntoma anotado, kit que sí se autorizó, precios que tú pusiste y estado."
      - "Los estados caben en recibido, autorizado, en bahía y entregado. El estado lo cambia quien vio el carro."
      - "Un kit vacío no se llena con un chat. El disco no entra porque el texto lo sugirió."
      - "Antes de decir que quedó, mira el estado. Si falta una prueba que sí cotizaste, el WhatsApp no dice listo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Un audio no corrige un dato viejo."
      - "Sube fotos del local o de un trabajo con permiso. Sin placa completa si el cliente no la autorizó."
      - "Pide la reseña al entregar, en otro mensaje, con el enlace del perfil."
      - "Contesta una reseña con el trabajo que sí hiciste. No cotices otro embrague en público."
  - tool: photoroom
    steps:
      - "Si publicas el kit, usa la foto del kit que sí montaste. No bajes una foto de otro taller."
      - "Quita el fondo solo si hace falta. Compara la pieza. Si cambió una marca, no publiques esa salida."
      - "No pegues el precio en la foto. El precio vive en la lista de hoy."
      - "No muestres la placa si el cliente no autorizó la foto."
prompts:
  - title: Cotización solo con lo revisado
    text: "Eres el asistente de un taller que cambia embragues. Escribe una cotización de máximo 110 palabras y un WhatsApp de máximo 55. Usa solo el vehículo, lo revisado y los precios que te pego. Si falta el kit, déjalo entre corchetes. No prometas un plazo. Datos: [pegar]."
  - title: El pedal no se cotiza por audio
    text: "El cliente dijo que el pedal está raro. Responde en máximo 40 palabras pidiendo que traiga el carro y diciendo que el precio sale cuando alguien lo revise. No nombres un kit ni un monto. Mensaje: [pegar]."
  - title: Aviso de listo sin reseña
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el carro ya se puede retirar. Usa solo el nombre y el trabajo que sí se hizo. No pidas reseña en el mismo mensaje. No menciones la placa. Datos: [pegar]."
  - title: El kit no se adivina
    text: "El cliente preguntó si hay que cambiar todo el kit. Responde en máximo 40 palabras diciendo que eso se confirma en el taller, con lo que alguien vio. No inventes una marca ni un plazo. Mensaje: [pegar]."
faqs:
  - q: ¿El chat puede decir si hay que cambiar el disco?
    a: "No. El disco lo anota quien revisó el carro. Un síntoma parecido puede ser otro trabajo. Si la celda está vacía, el mensaje no arma un kit por su cuenta."
  - q: ¿Un audio del pedal alcanza para cotizar?
    a: "Puedes pedir que traiga el carro. El precio sale de tu lista, después de que alguien lo revisó. El chat no cierra el monto."
  - q: ¿El perfil de Google confirma que el embrague ya quedó?
    a: "No. El horario, la dirección y el teléfono se revisan en el perfil. El estado de listo vive en la ficha, no en la reseña."
  - q: ¿Puedo publicar la foto del kit?
    a: "Solo si es la foto del kit que sí montaste y no muestra una placa sin permiso. Si el editor cambió una marca, esa salida no se publica."
related:
  - talleres-de-carros
  - transmisiones-automotrices
  - cambio-de-aceite
  - frenos
  - responder-whatsapp
---

El embrague se traba cuando el primer mensaje ya nombra un kit. El cliente dijo que el pedal está raro y el chat completó un disco, una marca y un plazo que nadie vio.

## La orden

WhatsApp pide el vehículo y lo que el cliente siente. El precio sale de tu lista. ChatGPT redacta con eso. Notion no deja pasar a entregado si una prueba cotizada sigue vacía.

## La foto

Photoroom solo limpia el fondo de un kit que sí montaste. Una marca cambiada no se publica. El precio no va en la imagen. Si el trabajo es la caja y no el embrague, sigue en la [guía de cajas](/herramientas-ia/para/transmisiones-automotrices). Si es el freno, sigue en la [guía de frenos](/herramientas-ia/para/frenos).

## Lo que no hace esta página

No mide un disco, no elige un kit y no da el carro por listo. El aviso de recibido o listo, con las manos ocupadas, está en [responder WhatsApp](/herramientas-ia/para/responder-whatsapp). El taller general sigue en la [guía de talleres](/herramientas-ia/para/talleres-de-carros).
