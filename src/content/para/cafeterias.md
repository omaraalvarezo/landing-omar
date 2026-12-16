---
title: "IA para atender una cafetería"
description: "En una cafetería, el producto y el precio salen de la carta de hoy. El chat no inventa un tamaño, un adicional ni un plato que no vendes. WhatsApp responde horario y lo que sí hay, ChatGPT redacta con esa carta y Notion anota el pedido."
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
      - "Deja tres respuestas: horario, si hay domicilio y cómo se paga. El precio de cada producto sale de la carta de hoy."
      - "Si preguntan por un producto que no está, dilo. No ofrezcas uno parecido ni un tamaño que no vendes."
      - "El pedido se confirma cuando una persona lo anotó. Un saludo no aparta una mesa ni un domicilio."
      - "El aviso de listo, si hay domicilio o para llevar, lo manda quien ya preparó ese pedido."
  - tool: chatgpt
    steps:
      - "Pega la carta de hoy, con tamaños y precios que tú escribiste. Pide un WhatsApp de menos de 50 palabras para responder un pedido."
      - "Si el producto no está en la carta, el borrador dice que no está. No inventa un adicional ni un combo."
      - "No cambies un precio ni redondees. Si falta el tamaño, déjalo entre corchetes."
      - "Borra cualquier alérgeno, caloría o promoción que no esté en el dato."
  - tool: notion
    steps:
      - "Una fila por pedido: qué pidió, tamaño, precio de la carta, si es para llevar y estado."
      - "Los estados caben en anotado, en barra y entregado. El estado lo cambia quien vio el pedido."
      - "La carta del día vive en una página aparte. Una celda vacía no se llena con un chat."
      - "No marques entregado si el producto de la fila no está en la carta de hoy."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Un feriado se escribe a mano. La foto no lo corrige."
      - "Sube fotos de productos que sí vendes hoy. No publiques un plato de otro local."
      - "Pide la reseña al entregar, con el enlace del perfil. No la redactes tú."
      - "Contesta con lo que sí se sirvió. No prometas un producto agotado en público."
  - tool: photoroom
    steps:
      - "Fotografía la bebida o el producto que sí vas a entregar. No bajes una foto de otro menú."
      - "Quita el fondo solo si el producto se ve igual. Si cambia el tamaño o el contenido, no publiques esa salida."
      - "No pegues el precio en la foto. El precio vive en la carta de hoy."
      - "No muestres datos de un cliente en la imagen."
prompts:
  - title: Respuesta con la carta de hoy
    text: "Eres el asistente de una cafetería. Responde un pedido en máximo 50 palabras. Usa solo productos, tamaños y precios de esta carta. Si algo no está, di que no está. No armes un combo ni nombres un alérgeno. Carta: [pegar]. Pedido: [pegar]."
  - title: Lo que no hay
    text: "El cliente pidió algo que no está en esta carta. Responde en máximo 35 palabras. No ofrezcas un reemplazo ni un descuento. No cambies el horario. Carta: [pegar]. Mensaje: [pegar]."
  - title: Pedido para llevar
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el pedido para llevar ya está. Usa solo el nombre y los productos que sí se prepararon. No pidas reseña en el mismo mensaje. Datos: [pegar]."
  - title: La publicación no es la carta
    text: "Escribe el texto de una publicación de máximo 25 palabras sobre este producto que sí vendemos hoy. No pongas un precio si no está en el dato. No menciones un cliente. Dato: [pegar]."
faqs:
  - q: ¿El chat puede armar el menú del día?
    a: "Puede redactar con la lista que tú pegaste. No agrega un tamaño, un adicional ni un precio. Si el producto no está en la carta de hoy, la respuesta dice que no está."
  - q: ¿Una foto editada cambia lo que hay en la barra?
    a: "No. Si al quitar el fondo el producto se ve distinto, esa imagen no se publica. La carta escrita manda sobre la foto."
  - q: ¿El perfil de Google aparta una mesa?
    a: "No. Muestra el horario y la dirección que tú revisaste. Apartar una mesa o un domicilio lo anota una persona."
  - q: ¿La factura sale sola con el pedido?
    a: "No, desde esta página. Si facturas en Colombia con Siigo o con Alegra, el monto sigue siendo el de la carta que ya cobraste. El agente no inventa el ítem."
related:
  - restaurantes
  - panaderias
  - cobrar
  - contenido-para-redes
  - responder-whatsapp
---

El pedido se traba cuando el primer mensaje ya arma un combo. El cliente pidió un café y el chat agregó un tamaño, un adicional y un precio que no están en la carta.

## La carta

WhatsApp responde con lo que sí hay. El precio sale de la carta de hoy. ChatGPT redacta con esa lista. Notion no marca entregado si el producto no está escrito.

## La foto

Photoroom limpia el fondo de un producto que sí vendes hoy. Si la imagen cambia el contenido, no se publica. El precio no va en la foto. Si el negocio es comida de mesa y no la barra, sigue en la [guía de restaurantes](/herramientas-ia/para/restaurantes). Si es pan, sigue en la [guía de panaderías](/herramientas-ia/para/panaderias).

## Lo que no hace esta página

No inventa la carta, no aparta una mesa y no emite la factura. [Siigo](/herramientas-ia/siigo) y [Alegra](/herramientas-ia/alegra) están en el directorio para facturar en Colombia: el ítem y el monto los escribes tú. El horario y lo que sí hay, si nadie puede soltar la barra, salen por [responder WhatsApp](/herramientas-ia/para/responder-whatsapp). Muse, en la [nota del 10 dic](/herramientas-ia/noticias/muse-pymes-en-brasil), no atiende esta barra desde Colombia.
