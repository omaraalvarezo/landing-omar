---
title: "IA para latonería: fotos del golpe"
description: "Cotizar latonería con IA pide el golpe que una persona ya vio. El chat no endereza una pieza, no inventa el color y no da el carro por listo. WhatsApp pide fotos del daño, ChatGPT redacta con el precio de tu lista y Notion guarda la orden."
published: 2026-12-21
updated: 2026-12-23
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - google-business-profile
  - photoroom
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, si recibes el carro con cita y qué trabajos de latonería haces. El precio sale de tu lista, no de una foto."
      - "Pide fotos del golpe y el vehículo. No confirmes un panel, un color ni un día de entrega si nadie vio el carro."
      - "Si el cliente manda una foto oscura o de lejos, pide otra. No completes el daño con lo que el chat imagine."
      - "El aviso de listo lo manda una persona cuando el carro ya se puede retirar. No prometas un día que no esté escrito."
  - tool: chatgpt
    steps:
      - "Pega vehículo, paneles que sí viste, el trabajo autorizado y los precios que tú pusiste. Pide la cotización y un WhatsApp de menos de 70 palabras."
      - "Si no escribiste un panel, el borrador lo deja entre corchetes. No le pidas que adivine el golpe por el modelo."
      - "Separa el precio de la mano de obra y el de la pintura si los dos están en tu lista. Si uno no está, no aparece."
      - "Borra cualquier plazo, garantía o color que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por carro: cliente, vehículo, paneles vistos, fotos, precios que tú pusiste y estado."
      - "Los estados caben en recibido, autorizado, en bahía y entregado. El estado lo cambia quien vio el carro."
      - "Un panel vacío no se llena con un chat. El golpe no entra porque el texto lo sugirió."
      - "Antes de decir que quedó, mira el estado. Si falta un panel que sí cotizaste, el WhatsApp no dice listo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Una foto del golpe no corrige un dato viejo."
      - "Sube fotos del local o de un trabajo con permiso. Sin placa completa si el cliente no la autorizó."
      - "Pide la reseña al entregar, en otro mensaje, con el enlace del perfil."
      - "Contesta una reseña con el trabajo que sí hiciste. No cotices otro carro en público."
  - tool: photoroom
    steps:
      - "Si publicas un antes y un después, usa las fotos del carro que sí trabajaste. No bajes una foto de otro taller."
      - "Quita el fondo solo si hace falta para la pieza. Compara el panel. Si cambió una línea o un color, no publiques esa salida."
      - "No pegues el precio en la foto. El precio vive en la lista de hoy."
      - "No muestres la placa si el cliente no autorizó la foto."
prompts:
  - title: Cotización solo con lo visto
    text: "Eres el asistente de un taller de latonería. Escribe una cotización de máximo 110 palabras y un WhatsApp de máximo 55. Usa solo el vehículo, los paneles vistos y los precios que te pego. Si falta un panel, déjalo entre corchetes. No prometas un plazo. Datos: [pegar]."
  - title: La foto no alcanza
    text: "El cliente mandó una foto oscura o de lejos. Responde en máximo 40 palabras pidiendo otra foto del golpe y diciendo que el precio sale cuando alguien vea el carro. No des un monto. Mensaje: [pegar]."
  - title: Aviso de listo sin reseña
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el carro ya se puede retirar. Usa solo el nombre y los paneles que sí se trabajaron. No pidas reseña en el mismo mensaje. No menciones la placa. Datos: [pegar]."
  - title: El color no se adivina
    text: "El cliente preguntó si el color va a quedar igual. Responde en máximo 40 palabras diciendo que el color se confirma en el taller, con el código que alguien leyó. No inventes un código ni un plazo. Mensaje: [pegar]."
faqs:
  - q: ¿El chat puede decir qué panel hay que cambiar?
    a: "No. El panel lo anota quien vio el golpe. Un modelo parecido puede llevar otra pieza. Si la celda está vacía, el mensaje no cambia el guardabarros por su cuenta."
  - q: ¿Una foto editada muestra el trabajo terminado?
    a: "Solo si es la foto del carro que sí trabajaste y el cliente autorizó mostrarla. Si el editor cambió un panel o el color, esa salida no se publica. El precio no va en la imagen."
  - q: ¿El perfil de Google confirma que la latonería ya quedó?
    a: "No. El horario, la dirección y el teléfono se revisan en el perfil. El estado de listo vive en la ficha, no en la reseña."
  - q: ¿Puedo cotizar solo con la foto del WhatsApp?
    a: "Puedes pedir la foto para saber si hace falta ver el carro. El precio sale de tu lista, después de que alguien vio el golpe. El chat no cierra el monto."
related:
  - pintura-automotriz
  - detailing
  - talleres-de-carros
  - pelicula-de-proteccion
  - vinilo-automotriz
  - responder-whatsapp
---

La latonería se traba cuando el primer mensaje ya cambia un panel. El cliente mandó una foto y el chat completó un golpe, un color y un plazo que nadie vio.

## La orden

WhatsApp pide fotos del daño y el vehículo. El precio sale de tu lista. ChatGPT redacta con eso. Notion no deja pasar a entregado si un panel cotizado sigue vacío.

## La foto

Photoroom solo limpia el fondo de un trabajo que sí hiciste. Un color cambiado no se publica. El precio no va en la imagen. Si el trabajo es la pintura y no el golpe, sigue en la [guía de pintura](/herramientas-ia/para/pintura-automotriz). Si es el brillo, sigue en la [guía de detailing](/herramientas-ia/para/detailing).

## Lo que no hace esta página

No endereza una pieza, no lee un código de color y no da el carro por listo. Las fotos pueden dejar un borrador de valoración; el jefe de taller revisa el golpe antes de enviar el monto. El video de ChatGPT de esta semana, en la [nota de Live 1.2](/herramientas-ia/noticias/chatgpt-live-1-2) y en la [comparativa en vivo](/herramientas-ia/comparar/chatgpt-vs-gemini-en-vivo), tampoco cierra la orden. Si el modelo se salta un paso, esa lectura no cotiza. El aviso de recibido o listo, con las manos ocupadas, está en [responder WhatsApp](/herramientas-ia/para/responder-whatsapp). Si el trabajo es el vinilo y no el golpe, sigue en la [guía de vinilo](/herramientas-ia/para/vinilo-automotriz). El chat del sitio, si ya tienes el horario escrito, está en [Chatbase](/herramientas-ia/chatbase).
