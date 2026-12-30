---
title: "IA para cotizar un cambio de aceite"
updated: 2026-12-30
description: "En un lubricentro, el aceite y el filtro los anota quien leyó la etiqueta o la orden, no el chat. WhatsApp pide el vehículo y el kilometraje, ChatGPT redacta con el precio de tu lista y Notion guarda la orden. No nombra una viscosidad, no inventa el filtro y no da el carro por listo."
published: 2026-12-07
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - google-business-profile
  - photoroom
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, si el cambio es con cita o por orden de llegada, y qué traer. El precio sale de tu lista."
      - "Pide vehículo, año y kilometraje. Si no leíste la viscosidad en el manual o en la etiqueta, no la confirmes."
      - "El filtro y el aceite van en líneas aparte. Si el cliente pide una marca que no tienes, dilo. No ofrezcas otra parecida."
      - "El aviso de listo lo manda una persona cuando el carro ya se puede retirar. No prometas una hora que no esté escrita."
  - tool: chatgpt
    steps:
      - "Pega vehículo, kilometraje, aceite, filtro y los precios que tú pusiste. Pide la cotización y un WhatsApp de menos de 70 palabras."
      - "Si no escribiste la viscosidad o la marca, el borrador la deja entre corchetes. No le pidas que la adivine por el modelo."
      - "Separa el precio del aceite, el del filtro y la mano de obra. Si uno no está, no aparece."
      - "Borra cualquier intervalo de kilometraje, garantía o litro que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por carro: cliente, vehículo, kilometraje, aceite, filtro, precios que tú pusiste y estado."
      - "Los estados caben en recibido, en bahía, listo y entregado. El estado lo cambia quien vio el carro."
      - "La viscosidad se escribe cuando alguien la leyó. Una celda vacía no se llena con un chat."
      - "Antes de decir que quedó, mira el estado. Si el filtro sigue en camino, el WhatsApp no dice listo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Una foto del motor no corrige un dato viejo."
      - "Sube fotos del local o de un trabajo con permiso. Sin placa completa si el cliente no la autorizó."
      - "Pide la reseña al entregar, en otro mensaje, con el enlace del perfil. No la redactes tú."
      - "Contesta una reseña con el servicio que sí hiciste. No diagnostiques otro carro en público."
  - tool: photoroom
    steps:
      - "Si publicas el producto, fotografía el envase que sí vendes. No bajes una botella de otro catálogo."
      - "Quita el fondo solo si la marca y los números de la etiqueta se leen igual. Si cambian, no publiques esa salida."
      - "No pegues el precio en la foto. El precio vive en la lista de hoy."
      - "No muestres la placa del carro si el cliente no autorizó la foto."
prompts:
  - title: Cotización con el aceite que sí tienes
    text: "Eres el asistente de un lubricentro. Escribe una cotización de máximo 110 palabras y un WhatsApp de máximo 55. Usa solo el vehículo, el kilometraje, el aceite, el filtro y los precios que te pego. Si falta la viscosidad o la marca, déjala entre corchetes. No prometas un intervalo. Datos: [pegar]."
  - title: Lo que no incluye el cambio
    text: "Con esta lista de lo que sí incluye el cambio de aceite, escribe tres frases de lo que no está incluido, solo si yo lo marqué. No agregues filtros, aditivos ni revisiones que yo no haya escrito. No cambies el precio. Lista: [pegar]."
  - title: Aviso de listo
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el carro ya se puede retirar. Usa solo nombre y el trabajo que sí se hizo. No pidas reseña en el mismo mensaje. No digas que el mensaje quedó programado. Datos: [pegar]."
  - title: La marca que no está
    text: "El cliente pidió una marca que no está en esta lista. Responde en máximo 40 palabras diciendo que no la tenemos. No ofrezcas un reemplazo ni un descuento. Lista: [pegar]. Mensaje: [pegar]."
faqs:
  - q: ¿El chat puede decir qué aceite lleva el carro?
    a: "No. La viscosidad la lee quien tiene el manual, la tapa o la orden anterior. ChatGPT solo puede dejar el dato en blanco si no se lo pegaste. Un modelo parecido puede llevar otro aceite."
  - q: ¿Un dot o una nota de llamada elige el filtro?
    a: "No. Un seguimiento automático y un resumen de llamada no ven la caja. El filtro se escribe cuando alguien lo leyó. Si la celda está vacía, el mensaje no inventa la referencia."
  - q: ¿Puedo publicar la botella si la etiqueta cambió?
    a: "No. Photoroom limpia el fondo. Si un número de la etiqueta cambió, esa imagen no se publica. La foto sin editar es mejor."
  - q: ¿El perfil de Google confirma que el cambio ya quedó?
    a: "No. El horario, la dirección y el teléfono se revisan en el perfil. El estado de listo vive en la ficha, no en la reseña."
related:
  - talleres-de-carros
  - llanterias
  - baterias-automotrices
  - frenos
  - radiadores
  - embrague-automotriz
  - transmisiones-automotrices
---

El cambio de aceite se traba cuando el primer mensaje ya nombra una viscosidad. El cliente dijo el modelo y el chat completó un 5W-30, un filtro y un intervalo que nadie leyó.

## La orden

WhatsApp pide el vehículo y el kilometraje. El precio del aceite, el del filtro y la mano de obra salen de tu lista, en líneas aparte. ChatGPT redacta con eso. Notion no deja pasar a listo si el filtro no está escrito.

## La foto

Photoroom solo limpia el fondo de un envase que sí vendes. Una etiqueta cambiada no se publica. El precio no va en la imagen. La [guía de llanterías](/herramientas-ia/para/llanterias) usa la misma regla para la medida. Si el trabajo es el motor y no el aceite, sigue en la [guía de talleres](/herramientas-ia/para/talleres-de-carros).

## Lo que no hace esta página

No cambia el aceite, no tira el usado y no autoriza un aditivo. Si el trabajo es el embrague, sigue en la [guía del embrague](/herramientas-ia/para/embrague-automotriz). Si es la caja, sigue en la [guía de cajas](/herramientas-ia/para/transmisiones-automotrices). Hablarle a Gemini en el carro, si tu Android Auto ya lo muestra, no lee la tapa. Eso está en la [nota del 1 dic](/herramientas-ia/noticias/gemini-en-android-auto). Un dot que redacte el seguimiento no manda el WhatsApp: la [nota del 2 dic](/herramientas-ia/noticias/chatgpt-dots-en-plus) dice que el envío sigue en tus manos.
