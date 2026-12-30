---
title: "IA para luces: cotizar la farola"
description: "Cotizar las luces de un carro con IA pide la lámpara que una persona ya vio. El chat no diagnostica un corto ni inventa una referencia. WhatsApp pide el vehículo y qué luz falla, ChatGPT redacta con el precio de tu lista y Notion guarda la orden."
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
      - "Deja tres respuestas: horario, si recibes el carro con cita y si cambias farolas, stops o luces internas. El precio sale de tu lista."
      - "Pide el vehículo y qué luz falla. No nombres una referencia ni un día de entrega si nadie vio el carro."
      - "Si el cliente manda una foto oscura, pide otra o que traiga el carro. No completes la falla con lo que el chat imagine."
      - "El aviso de listo lo manda una persona cuando el carro ya se puede retirar. No prometas un día que no esté escrito."
  - tool: chatgpt
    steps:
      - "Pega vehículo, la luz que sí se revisó, el trabajo autorizado y los precios que tú pusiste. Pide la cotización y un WhatsApp de menos de 70 palabras."
      - "Si no escribiste una referencia, el borrador la deja entre corchetes. No le pidas que adivine la lámpara por el modelo."
      - "Separa mano de obra y lámpara si los dos están en tu lista. Si uno no está, no aparece."
      - "Borra cualquier plazo, garantía o referencia que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por carro: cliente, vehículo, luz revisada, referencia que sí se leyó, precios que tú pusiste y estado."
      - "Los estados caben en recibido, autorizado, en bahía y entregado. El estado lo cambia quien vio el carro."
      - "Una referencia vacía no se llena con un chat. La lámpara no entra porque el texto lo sugirió."
      - "Antes de decir que quedó, mira el estado. Si falta una luz que sí cotizaste, el WhatsApp no dice listo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Una foto de una farola no corrige un dato viejo."
      - "Sube fotos del local o de un trabajo con permiso. Sin placa completa si el cliente no la autorizó."
      - "Pide la reseña al entregar, en otro mensaje, con el enlace del perfil."
      - "Contesta una reseña con el trabajo que sí hiciste. No cotices otra farola en público."
  - tool: photoroom
    steps:
      - "Si publicas una farola, usa la foto del trabajo que sí hiciste. No bajes una foto de otro taller."
      - "Quita el fondo solo si hace falta. Compara la pieza. Si cambió una forma o un lente, no publiques esa salida."
      - "No pegues el precio en la foto. El precio vive en la lista de hoy."
      - "No muestres la placa si el cliente no autorizó la foto."
prompts:
  - title: Cotización solo con lo visto
    text: "Eres el asistente de un taller de luces de carro. Escribe una cotización de máximo 110 palabras y un WhatsApp de máximo 55. Usa solo el vehículo, la luz revisada y los precios que te pego. Si falta una referencia, déjala entre corchetes. No prometas un plazo. Datos: [pegar]."
  - title: La foto no alcanza
    text: "El cliente mandó una foto oscura de una farola. Responde en máximo 40 palabras pidiendo otra foto o que traiga el carro, y diciendo que el precio sale cuando alguien la vea. No des un monto. Mensaje: [pegar]."
  - title: Aviso de listo sin reseña
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el carro ya se puede retirar. Usa solo el nombre y las luces que sí se trabajaron. No pidas reseña en el mismo mensaje. No menciones la placa. Datos: [pegar]."
  - title: La referencia no se adivina
    text: "El cliente preguntó qué bombillo lleva. Responde en máximo 40 palabras diciendo que la referencia se confirma en el taller, con el dato que alguien leyó. No inventes un código ni un plazo. Mensaje: [pegar]."
faqs:
  - q: ¿El chat puede decir qué bombillo hay que cambiar?
    a: "No. La referencia la anota quien vio la luz. Un modelo parecido puede llevar otra lámpara. Si la celda está vacía, el mensaje no cambia el bombillo por su cuenta."
  - q: ¿Una foto de la farola alcanza para cotizar?
    a: "Puedes pedir la foto para saber si hace falta ver el carro. El precio sale de tu lista, después de que alguien vio la luz. El chat no cierra el monto."
  - q: ¿El perfil de Google confirma que la luz ya quedó?
    a: "No. El horario, la dirección y el teléfono se revisan en el perfil. El estado de listo vive en la ficha, no en la reseña."
  - q: ¿Puedo publicar la foto de la farola?
    a: "Solo si es la foto del trabajo que sí hiciste y no muestra una placa sin permiso. Si el editor cambió el lente, esa salida no se publica."
related:
  - talleres-de-carros
  - electricidad-automotriz
  - venta-de-repuestos
  - diagnostico-electronico
  - responder-whatsapp
---

La luz se traba cuando el primer mensaje ya nombra un bombillo. El cliente mandó una foto oscura y el chat completó una referencia, un corto y un plazo que nadie vio.

## La orden

WhatsApp pide el vehículo y qué luz falla. El precio sale de tu lista. ChatGPT redacta con eso. Notion no deja pasar a entregado si una luz cotizada sigue vacía.

## La foto

Photoroom solo limpia el fondo de un trabajo que sí hiciste. Un lente cambiado no se publica. El precio no va en la imagen. Si el trabajo es el cableado y no la lámpara, sigue en la [guía de electricidad](/herramientas-ia/para/electricidad-automotriz). Si vendes el repuesto y no lo montas, sigue en la [guía de repuestos](/herramientas-ia/para/venta-de-repuestos).

## Lo que no hace esta página

No diagnostica un corto, no lee una referencia y no da el carro por listo. El aviso de recibido o listo, con las manos ocupadas, está en [responder WhatsApp](/herramientas-ia/para/responder-whatsapp). El taller general sigue en la [guía de talleres](/herramientas-ia/para/talleres-de-carros).
