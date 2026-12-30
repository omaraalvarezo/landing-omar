---
title: "IA para un salón: cita y precio"
description: "Atender un salón de belleza con IA pide el servicio y el precio de hoy. El chat no inventa un tinte ni promete un resultado. WhatsApp responde horario y cita, ChatGPT redacta con esa lista y Notion anota el turno."
published: 2026-12-28
updated: 2026-12-30
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - google-business-profile
  - canva
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, servicios que sí haces y cómo se agenda. El precio sale de tu lista, no de una foto."
      - "Pide el servicio, el día y, si hace falta, una foto del cabello. No confirmes un color ni una hora si nadie vio el cupo."
      - "Si la clienta pide un resultado de otra foto, di que el trabajo se confirma en el salón. No prometas el mismo tono."
      - "El recordatorio sale el día anterior, con la hora ya confirmada. No ofrezcas un servicio extra que no pidió."
  - tool: chatgpt
    steps:
      - "Pega la lista de servicios y los precios de hoy. Pide un WhatsApp de menos de 70 palabras para confirmar la cita."
      - "Si un servicio no está en la lista, el borrador lo deja entre corchetes. No le pidas que arme un combo nuevo."
      - "El precio lo escribes tú. Si no lo pegaste, el texto tiene que decir que está por definir."
      - "Borra cualquier plazo, resultado o producto que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por cita: nombre, servicio, hora, precio de tu lista y estado."
      - "Los estados caben en pedida, confirmada, en silla y lista. El estado lo cambia quien vio el cupo."
      - "Un servicio vacío no se llena con un chat. El tinte no entra porque el texto lo sugirió."
      - "Antes de mandar el recordatorio, mira la hora. Si el cupo no está confirmado, el WhatsApp no dice listo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Una foto de un corte no corrige un dato viejo."
      - "Sube fotos del local o de un trabajo con permiso. Sin el rostro si la clienta no lo autorizó."
      - "Pide la reseña al terminar, en otro mensaje, con el enlace del perfil."
      - "Contesta una reseña con el servicio que sí hiciste. No cotices otro tinte en público."
  - tool: canva
    steps:
      - "Arma una pieza con la foto de un trabajo que sí hiciste y el nombre del servicio."
      - "Poco texto: el servicio y, si ya está confirmada, la próxima cita. No dejes un precio viejo pegado en la imagen."
      - "Una pieza por trabajo. Un collage de diez fotos no se lee."
      - "No muestres el rostro si la clienta no autorizó la foto."
prompts:
  - title: Cita solo con la lista
    text: "Eres el asistente de un salón de belleza. Escribe un WhatsApp de máximo 55 palabras para confirmar una cita. Usa solo el servicio, el día y el precio que te pego. Si falta un dato, déjalo entre corchetes. No prometas un resultado. Datos: [pegar]."
  - title: El color no se copia de una foto
    text: "La clienta mandó una foto de otro corte o de otro tinte. Responde en máximo 40 palabras diciendo que el trabajo se confirma en el salón. No prometas el mismo tono ni des un monto si no está en la lista. Mensaje: [pegar]."
  - title: Recordatorio sin extra
    text: "Escribe un recordatorio de máximo 40 palabras con el nombre, el servicio y la hora ya confirmada. No ofrezcas otro servicio. No pidas reseña en el mismo mensaje. Datos: [pegar]."
  - title: Pedido de reseña aparte
    text: "Escribe un mensaje de máximo 35 palabras para pedir la reseña después del servicio. Usa solo el nombre y el enlace del perfil. No cotices otro trabajo. Datos: [pegar]."
faqs:
  - q: ¿El chat puede decir qué tinte usar?
    a: "No. El color lo confirma quien ve el cabello. Una foto de otra persona no es una fórmula. Si la celda está vacía, el mensaje no arma un tinte por su cuenta."
  - q: ¿Una foto del resultado de otra clienta alcanza para cotizar?
    a: "Puedes pedir la foto para saber qué busca. El precio sale de tu lista, después de que alguien vio el cabello. El chat no cierra el monto."
  - q: ¿El perfil de Google confirma que la cita ya quedó?
    a: "No. El horario, la dirección y el teléfono se revisan en el perfil. El estado de la cita vive en la ficha, no en la reseña."
  - q: ¿Puedo publicar la foto del trabajo?
    a: "Solo si es la foto del servicio que sí hiciste y la clienta autorizó mostrarla. Si no autorizó el rostro, no se publica."
  - q: ¿Puedo pegar el teléfono de la clienta en el chat?
    a: "No hace falta. Pega el servicio, la hora y el precio de tu lista. El nombre y el teléfono no entran en el borrador."
related:
  - barberias
  - contenido-para-redes
  - responder-whatsapp
  - atender-clientes
  - cobrar
---

El salón se traba cuando el primer mensaje ya promete un color. La clienta mandó una foto de otra persona y el chat completó un tinte, un precio y un resultado que nadie vio.

## La cita

WhatsApp pide el servicio y el día. El precio sale de tu lista. ChatGPT redacta con eso. Notion no marca confirmada si la hora no está escrita.

## La foto

Canva arma la pieza con la foto del trabajo que sí hiciste. Un rostro sin permiso no se publica. El precio no va en la imagen. Si el local es una barbería, sigue en la [guía de barberías](/herramientas-ia/para/barberias). El texto de la pieza está en la [guía de contenido](/herramientas-ia/para/contenido-para-redes).

## Lo que no hace esta página

No elige un tinte, no promete un resultado y no cobra la cita. El monto, si ya está en tu lista, sigue en la [guía para cobrar](/herramientas-ia/para/cobrar). El aviso de la cita, con las manos ocupadas, está en [responder WhatsApp](/herramientas-ia/para/responder-whatsapp). Calendly, si ya abriste esa ficha, agenda la hora: el servicio lo confirma una persona.
