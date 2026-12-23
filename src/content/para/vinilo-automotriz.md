---
title: "IA para vinilo: medir y cotizar"
description: "Cotizar vinilo con IA pide las zonas que una persona ya midió. El chat no cubre un techo, no inventa el rollo y no da el carro por listo. WhatsApp pide el vehículo y la zona, ChatGPT redacta con el precio de tu lista y Notion guarda la orden."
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
      - "Deja tres respuestas: horario, si mides con cita y qué zonas cubres con vinilo. El precio del rollo y el de la mano de obra salen de tu lista."
      - "Pide el vehículo y la zona que el cliente quiere cubrir. No confirmes techo, capó ni espejos si nadie los midió."
      - "El color y la marca del rollo se escriben cuando alguien los leyó en la caja. Si no los tienes, dilo. No ofrezcas otro parecido."
      - "El aviso de listo lo manda una persona cuando el carro ya se puede retirar. No prometas un día que no esté escrito."
  - tool: chatgpt
    steps:
      - "Pega vehículo, zonas medidas, color y marca si los leíste, y los precios que tú pusiste. Pide la cotización y un WhatsApp de menos de 70 palabras."
      - "Si no escribiste una zona, el borrador la deja entre corchetes. No le pidas que cubra el carro completo por el modelo."
      - "Separa el precio del material y el de la mano de obra. Si uno no está, no aparece."
      - "Borra cualquier garantía, año de duración o acabado que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por carro: cliente, vehículo, zonas medidas, color, marca del rollo, precios que tú pusiste y estado."
      - "Los estados caben en medido, autorizado, en bahía y entregado. El estado lo cambia quien vio el carro."
      - "Una zona vacía no se llena con un chat. El techo no entra porque el texto lo sugirió."
      - "Antes de decir que quedó, mira el estado. Si falta un panel que sí cotizaste, el WhatsApp no dice listo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Una foto del vinilo no corrige un dato viejo."
      - "Sube fotos del local o de un trabajo con permiso. Sin placa completa si el cliente no la autorizó."
      - "Pide la reseña al entregar, en otro mensaje, con el enlace del perfil."
      - "Contesta una reseña con la zona que sí cubriste. No cotices otro carro en público."
  - tool: photoroom
    steps:
      - "Si publicas el rollo, fotografía el que sí vendes. No bajes una caja de otro catálogo."
      - "Quita el fondo y compara el color y la marca. Si un número o un tono cambió, no publiques esa salida."
      - "No pegues el precio en la foto. El precio vive en la lista de hoy."
      - "No muestres la placa del carro si el cliente no autorizó la foto."
prompts:
  - title: Cotización solo con lo medido
    text: "Eres el asistente de un local de vinilo automotriz. Escribe una cotización de máximo 110 palabras y un WhatsApp de máximo 55. Usa solo el vehículo, las zonas medidas, el color, la marca y los precios que te pego. Si falta una zona, déjala entre corchetes. No prometas duración. Datos: [pegar]."
  - title: La zona que no se midió
    text: "El cliente pidió cubrir una zona que no está en esta lista de lo medido. Responde en máximo 40 palabras diciendo que hay que medirla antes de cotizar. No des un precio ni ofrezcas un paquete. Lista: [pegar]. Mensaje: [pegar]."
  - title: Aviso de listo sin reseña
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el carro ya se puede retirar. Usa solo el nombre y las zonas que sí se cubrieron. No pidas reseña en el mismo mensaje. No menciones la placa. Datos: [pegar]."
  - title: El color que no está
    text: "El cliente pidió un color de vinilo que no está en esta lista. Responde en máximo 40 palabras diciendo que no lo tenemos. No ofrezcas un reemplazo ni un descuento. Lista: [pegar]. Mensaje: [pegar]."
faqs:
  - q: ¿El chat puede decir qué paneles lleva un wrap completo?
    a: "No. Las zonas las anota quien midió el carro. Un modelo parecido puede llevar otra pieza. Si la celda está vacía, el mensaje no cubre el techo por su cuenta."
  - q: ¿Una foto editada muestra el vinilo ya puesto?
    a: "Solo si es la foto del carro que sí trabajaste y el cliente autorizó mostrarla. Si el editor cambió un panel o el color, esa salida no se publica. El precio no va en la imagen."
  - q: ¿El perfil de Google confirma que el vinilo ya quedó?
    a: "No. El horario, la dirección y el teléfono se revisan en el perfil. El estado de listo vive en la ficha, no en la reseña."
  - q: ¿Puedo prometer años de duración si el rollo lo dice en la caja?
    a: "Solo si alguien leyó esa frase en la caja que sí vas a instalar y tú la pegas en el dato. El chat no la completa por la marca."
related:
  - polarizado
  - pelicula-de-proteccion
  - rotulacion-de-vehiculos
  - detailing
  - pintura-automotriz
  - latoneria-y-enderezado
  - responder-whatsapp
---

El vinilo se traba cuando el primer mensaje ya cubre el techo. El cliente dijo el modelo y el chat completó un wrap, un color y una duración que nadie midió.

## La orden

WhatsApp pide el vehículo y la zona. El precio del material y el de la mano de obra salen de tu lista, en líneas aparte. ChatGPT redacta con eso. Notion no deja pasar a entregado si una zona cotizada sigue vacía.

## La foto

Photoroom solo limpia el fondo de un rollo que sí vendes. Un color cambiado no se publica. El precio no va en la imagen. Si el trabajo es la película de protección y no el vinilo, sigue en la [guía de PPF](/herramientas-ia/para/pelicula-de-proteccion). Si es el vidrio, sigue en la [guía de polarizado](/herramientas-ia/para/polarizado). Si es un letrero sobre el carro, sigue en la [guía de rotulación](/herramientas-ia/para/rotulacion-de-vehiculos).

## Lo que no hace esta página

No elige el rollo, no mide un panel y no da el carro por listo. El editor de una foto no cubre un techo que nadie midió. El aviso de recibido o listo, con las manos ocupadas, está en [responder WhatsApp](/herramientas-ia/para/responder-whatsapp). Si el trabajo es el golpe y no el vinilo, sigue en la [guía de latonería](/herramientas-ia/para/latoneria-y-enderezado). La estética completa está en la [guía de detailing](/herramientas-ia/para/detailing).
