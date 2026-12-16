---
title: "IA para cotizar película PPF"
description: "En película de protección, el panel lo anota quien midió el carro. El chat no cubre el capó, no inventa el rollo y no da el carro por listo. WhatsApp pide el vehículo y la zona, ChatGPT redacta con el precio de tu lista y Notion guarda la orden."
published: 2026-12-14
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - google-business-profile
  - photoroom
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, si mides con cita y qué zonas cotizas. El precio del rollo y el de la mano de obra salen de tu lista."
      - "Pide el vehículo y la zona que el cliente quiere cubrir. No confirmes capó, faros ni espejos si nadie los midió."
      - "La marca del rollo se escribe cuando alguien la leyó en la caja. Si no la tienes, dilo. No ofrezcas otra parecida."
      - "El aviso de listo lo manda una persona cuando el carro ya se puede retirar. No prometas un día que no esté escrito."
  - tool: chatgpt
    steps:
      - "Pega vehículo, zonas medidas, marca del rollo si la leíste y los precios que tú pusiste. Pide la cotización y un WhatsApp de menos de 70 palabras."
      - "Si no escribiste una zona, el borrador la deja entre corchetes. No le pidas que cubra el frente completo por el modelo."
      - "Separa el precio del material y el de la mano de obra. Si uno no está, no aparece."
      - "Borra cualquier garantía, año de duración o milímetro que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por carro: cliente, vehículo, zonas medidas, marca del rollo, precios que tú pusiste y estado."
      - "Los estados caben en medido, autorizado, en bahía y entregado. El estado lo cambia quien vio el carro."
      - "Una zona vacía no se llena con un chat. El capó no entra porque el texto lo sugirió."
      - "Antes de decir que quedó, mira el estado. Si falta un panel que sí cotizaste, el WhatsApp no dice listo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Una foto del capó no corrige un dato viejo."
      - "Sube fotos del local o de un trabajo con permiso. Sin placa completa si el cliente no la autorizó."
      - "Pide la reseña al entregar, en otro mensaje, con el enlace del perfil."
      - "Contesta una reseña con la zona que sí cubriste. No cotices otro carro en público."
  - tool: photoroom
    steps:
      - "Si publicas el rollo, fotografía el que sí vendes. No bajes una caja de otro catálogo."
      - "Quita el fondo y compara la marca. Si un número cambió, no publiques esa salida."
      - "No pegues el precio en la foto. El precio vive en la lista de hoy."
      - "No muestres la placa del carro si el cliente no autorizó la foto."
prompts:
  - title: Cotización solo con lo medido
    text: "Eres el asistente de un local de película de protección. Escribe una cotización de máximo 110 palabras y un WhatsApp de máximo 55. Usa solo el vehículo, las zonas medidas, la marca del rollo y los precios que te pego. Si falta una zona, déjala entre corchetes. No prometas duración. Datos: [pegar]."
  - title: La zona que no se midió
    text: "El cliente pidió cubrir una zona que no está en esta lista de lo medido. Responde en máximo 40 palabras diciendo que hay que medirla antes de cotizar. No des un precio ni ofrezcas un paquete. Lista: [pegar]. Mensaje: [pegar]."
  - title: Aviso de listo sin reseña
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el carro ya se puede retirar. Usa solo el nombre y las zonas que sí se cubrieron. No pidas reseña en el mismo mensaje. No menciones la placa. Datos: [pegar]."
  - title: La marca que no está
    text: "El cliente pidió una marca de película que no está en esta lista. Responde en máximo 40 palabras diciendo que no la tenemos. No ofrezcas un reemplazo ni un descuento. Lista: [pegar]. Mensaje: [pegar]."
faqs:
  - q: ¿El chat puede decir qué paneles lleva el frente?
    a: "No. Las zonas las anota quien midió el carro. Un modelo parecido puede llevar otra pieza. Si la celda está vacía, el mensaje no cubre el capó por su cuenta."
  - q: ¿Una foto editada muestra el trabajo terminado?
    a: "Solo si es la foto del carro que sí trabajaste y el cliente autorizó mostrarla. Si el editor cambió un panel o el color, esa salida no se publica. El precio no va en la imagen."
  - q: ¿El perfil de Google confirma que la película ya quedó?
    a: "No. El horario, la dirección y el teléfono se revisan en el perfil. El estado de listo vive en la ficha, no en la reseña."
  - q: ¿Puedo prometer años de duración si el rollo lo dice en la caja?
    a: "Solo si alguien leyó esa frase en la caja que sí vas a instalar y tú la pegas en el dato. El chat no la completa por la marca."
related:
  - detailing
  - polarizado
  - pintura-automotriz
  - lavaderos-de-carros
  - responder-whatsapp
---

La película se traba cuando el primer mensaje ya cubre el capó. El cliente dijo el modelo y el chat completó un frente, una marca y una duración que nadie midió.

## La orden

WhatsApp pide el vehículo y la zona. El precio del material y el de la mano de obra salen de tu lista, en líneas aparte. ChatGPT redacta con eso. Notion no deja pasar a entregado si una zona cotizada sigue vacía.

## La foto

Photoroom solo limpia el fondo de un rollo que sí vendes. Una marca cambiada no se publica. El precio no va en la imagen. Si el trabajo es el brillo y no la película, sigue en la [guía de detailing](/herramientas-ia/para/detailing). Si es el vidrio y no la pintura, sigue en la [guía de polarizado](/herramientas-ia/para/polarizado).

## Lo que no hace esta página

No elige el rollo, no mide un panel y no da el carro por listo. El editor de Gemini de esta semana, en la [nota de Nano Banana 3](/herramientas-ia/noticias/nano-banana-3), tampoco. Si al editar cambia el carro, esa foto no sale. El aviso de recibido o listo, con las manos ocupadas, está en [responder WhatsApp](/herramientas-ia/para/responder-whatsapp).
