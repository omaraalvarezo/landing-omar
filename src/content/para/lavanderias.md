---
title: "IA para lavanderías: ticket y WhatsApp"
updated: 2026-12-09
description: "En una lavandería, la prenda y el precio salen del ticket que tú escribiste. Esta guía usa WhatsApp, ChatGPT, Notion, el perfil de Google, Photoroom y LanguageTool. No promete que una mancha salga ni publica la ropa de un cliente."
published: 2026-11-30
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - google-business-profile
  - photoroom
  - languagetool
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, qué prendas recibes y cómo preguntar por un encargo. El precio sale de tu lista."
      - "Pide el nombre y el número del ticket. No pidas una foto de la ropa interior ni de una prenda con un dato personal a la vista."
      - "El aviso de listo lo manda una persona cuando la prenda ya se puede retirar. No prometas que una mancha salió si no la viste."
      - "Si piden un trabajo que no haces, la respuesta es que el local no lo recibe. No ofrezcas un plazo inventado."
  - tool: chatgpt
    steps:
      - "Pega la prenda, el trabajo que sí vas a hacer y el precio que tú pusiste. Pide el mensaje de recibido y uno de listo, de menos de 50 palabras cada uno."
      - "Si no escribiste el plazo o la garantía de una mancha, el borrador lo deja en blanco. No le pidas que prometa que sale."
      - "Incluye lo que no cubre: un daño que ya viste y anotaste, o un trabajo que no recibes."
      - "Borra cualquier nombre de químico o porcentaje de éxito que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por ticket: nombre, prenda, trabajo, precio que tú pusiste y estado. Sin foto de la prenda si se puede identificar al cliente."
      - "Los estados caben en recibido, en proceso, listo y entregado. El estado lo cambia quien vio la prenda."
      - "Una mancha se anota como la viste al recibir, no como un resultado futuro. El chat no la da por salida."
      - "Antes de decir que está listo, mira el estado. Si sigue en proceso, el WhatsApp no dice que pase."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Una foto del local no corrige un dato viejo."
      - "Sube el local o una prenda de muestra que no sea de un cliente. No publiques ropa con nombre, logo de un uniforme o una etiqueta legible."
      - "Pide la reseña al entregar, en otro mensaje, con el enlace del perfil. No la redactes tú."
      - "Contesta una reseña con el servicio que sí diste. No cuentes el detalle de una prenda ajena."
  - tool: photoroom
    steps:
      - "Fotografía una prenda de muestra o el local. No uses la ropa de un cliente para quitarle el fondo."
      - "Si en la foto se lee un nombre o una etiqueta, no la publiques, aunque el fondo haya quedado limpio."
      - "No pegues el precio en la imagen. El precio vive en la lista."
      - "Una imagen generada no reemplaza la prenda. Si no es una foto tuya, no sale."
  - tool: languagetool
    steps:
      - "Pega el mensaje de listo que ya escribiste, con la prenda y la hora. Pide solo ortografía y puntuación."
      - "Si una sugerencia cambia un precio, una prenda o una hora, no la aceptes."
      - "No le pidas que prometa un resultado de lavado. El corrector no vio la mancha."
      - "Una persona lee el texto antes de enviarlo por WhatsApp."
prompts:
  - title: Recibido sin prometer la mancha
    text: "Eres el asistente de una lavandería. Escribe un mensaje de recibido de máximo 50 palabras y uno de precios de máximo 70. Usa solo la prenda, el trabajo y el precio que te pego. No prometas que una mancha sale. Si falta el plazo, déjalo entre corchetes. Datos: [pegar]."
  - title: Aviso de listo para retirar
    text: "Escribe un mensaje de WhatsApp de máximo 40 palabras para avisar que la prenda ya se puede retirar. Usa solo nombre, prenda y hora si te la paso. No describas una mancha ni pidas reseña en el mismo mensaje. Datos: [pegar]."
  - title: Lo que no recibimos
    text: "Con esta lista de prendas que sí recibimos, escribe tres frases de lo que no entra, solo si yo lo marqué. No agregues telas ni químicos que yo no haya escrito. No cambies el precio. Lista: [pegar]."
  - title: Texto del local, no de la ropa
    text: "Escribe el texto de una publicación de máximo 30 palabras sobre el local, con el horario que te pego. No menciones una prenda de un cliente ni un precio que no esté en el dato. Dato: [pegar]."
faqs:
  - q: ¿El chat puede prometer que la mancha sale?
    a: "No. Lo ve quien recibe la prenda y quien la entrega. ChatGPT no completa un resultado de lavado. Si el borrador dice que la mancha salió y tú no lo viste, se borra."
  - q: ¿Puedo publicar la ropa del cliente si le quito el fondo?
    a: "No. Photoroom entra con una prenda de muestra o con el local. Quitar el fondo no autoriza mostrar la ropa de otra persona, ni una etiqueta con nombre."
  - q: ¿Brevo reemplaza el aviso de que la prenda está lista?
    a: "No en esta guía. El aviso de un ticket sale por el chat, cuando Notion dice listo. Brevo, leído el 30 nov 2026, es correo y SMS para una lista, y el plan gratis no deja un precio en euros en el texto de su página."
  - q: ¿El perfil de Google confirma que el encargo ya está?
    a: "No. El horario, la dirección y el teléfono se revisan en el perfil. El estado del ticket vive en la ficha. La reseña no describe la prenda de un cliente."
related:
  - panaderias
  - responder-whatsapp
  - cobrar
  - barberias
  - talleres-de-carros
  - contenido-para-redes
---

La lavandería se traba en el ticket y en la promesa. Si se dice que la mancha sale antes de ver la prenda, el reclamo llega al entregar. Si la foto es de la ropa de un cliente, el dato queda en una red.

## El ticket

WhatsApp pide el nombre y el número, no una foto de la prenda íntima. ChatGPT redacta con el precio que tú pegaste. Un plazo que no está no se inventa. [LanguageTool](/herramientas-ia/languagetool) revisa el español y no cambia la hora. La [guía para cobrar](/herramientas-ia/para/cobrar) es el mensaje de una factura vencida. Esta página es la prenda que entra y sale.

## La foto

Photoroom limpia el fondo de una foto del local o de una muestra. No de la ropa de un cliente. [Metricool](/herramientas-ia/metricool) puede dejar esa pieza en un calendario. El 30 nov 2026 el plan gratis cuesta 0 dólares al mes y llega hasta 20 publicaciones. No redacta el ticket.

## El aviso

El mensaje de listo sale cuando Notion dice listo. La reseña va en otro mensaje, con el enlace del perfil de Google, y sin el detalle de la prenda. Programar ese aviso solo cabe si el gesto ya está en tu app, como dice la [nota del 25 nov](/herramientas-ia/noticias/whatsapp-mensajes-programados). El cobro de los mensajes de servicio está en la [nota de WhatsApp](/herramientas-ia/noticias/whatsapp-mensajes-de-servicio).

## Lo que no hace esta página

No lava, no promete una mancha y no lleva la caja. Si el negocio es una panadería, sigue en la [guía de panaderías](/herramientas-ia/para/panaderias). Si es una barbería, sigue en la [guía de barberías](/herramientas-ia/para/barberias). Si el cuello de botella es el WhatsApp repetido, sigue en la [guía para responder](/herramientas-ia/para/responder-whatsapp). Los textos para copiar están en el [PDF de prompts](/herramientas-ia/prompts-gratis).
