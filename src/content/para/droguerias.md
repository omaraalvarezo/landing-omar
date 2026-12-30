---
title: "IA para atender una droguería"
description: "Atender una droguería con IA pide el producto y el precio de la lista de hoy. El chat no receta, no inventa una existencia y no cambia un medicamento. WhatsApp responde horario y lo que sí hay, ChatGPT redacta con esa lista y Notion anota el pedido."
published: 2026-12-21
updated: 2026-12-30
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - google-business-profile
  - alegra
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, si hay domicilio y cómo se paga. El precio de cada producto sale de la lista de hoy."
      - "Si preguntan por un producto que no está, dilo. No ofrezcas uno parecido ni un genérico que no vendes."
      - "Si piden una recomendación de salud, pasa a una persona. El chat no receta ni cambia un medicamento."
      - "El aviso de listo lo manda una persona cuando el pedido ya se puede retirar o salir. No prometas una hora que no esté escrita."
  - tool: chatgpt
    steps:
      - "Pega la lista de hoy, el pedido y los precios que tú pusiste. Pide el mensaje de confirmación, de menos de 70 palabras."
      - "Si un producto no está en la lista, el borrador lo deja entre corchetes. No le pidas que complete un genérico."
      - "No le pidas una dosis, una interacción ni un reemplazo. Eso lo decide quien atiende, con el producto en la mano."
      - "Borra cualquier precio, existencia o consejo de salud que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por pedido: cliente, productos que sí hay, precios de la lista de hoy y estado."
      - "Los estados caben en recibido, armado, listo y entregado. El estado lo cambia quien armó el pedido."
      - "Un producto vacío no se llena con un chat. El genérico no entra porque el texto lo sugirió."
      - "Antes de decir que está listo, mira el estado. Si falta un producto, el WhatsApp no dice listo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Un pedido por chat no corrige un dato viejo."
      - "Sube fotos del local. No subas una receta ni el nombre de un cliente."
      - "Pide la reseña al entregar, en otro mensaje, con el enlace del perfil."
      - "Contesta una reseña sin nombrar un medicamento ni un precio. El precio vive en la lista de hoy."
  - tool: alegra
    steps:
      - "Si facturas en Colombia, el ítem y el monto salen de la lista de hoy, no del chat."
      - "Compara el producto y el precio con el pedido antes de guardar. Si una cifra cambió, no se emite."
      - "No dejes que una sugerencia complete un producto que no está en el pedido."
      - "La factura no reemplaza la revisión de quien armó el pedido."
prompts:
  - title: Pedido solo con la lista de hoy
    text: "Eres el asistente de una droguería. Escribe un WhatsApp de máximo 55 palabras confirmando este pedido. Usa solo los productos y los precios de la lista que te pego. Si uno no está, déjalo entre corchetes. No recomiendes un medicamento. Lista: [pegar]. Pedido: [pegar]."
  - title: El producto que no está
    text: "El cliente pidió un producto que no está en esta lista. Responde en máximo 40 palabras diciendo que no lo tenemos. No ofrezcas un genérico ni un reemplazo. Lista: [pegar]. Mensaje: [pegar]."
  - title: La pregunta de salud
    text: "El cliente pidió qué tomar para un síntoma. Responde en máximo 40 palabras diciendo que esa pregunta la atiende una persona en el local o por el canal que tú indiques. No nombres un medicamento ni una dosis. Mensaje: [pegar]."
  - title: Aviso de listo sin reseña
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el pedido ya se puede retirar. Usa solo el nombre y los productos que sí se armaron. No pidas reseña en el mismo mensaje. Datos: [pegar]."
faqs:
  - q: ¿El chat puede recomendar un medicamento?
    a: "No. Una pregunta de salud la atiende una persona. El chat no receta, no cambia un producto y no nombra una dosis."
  - q: ¿Puedo ofrecer un genérico si no hay el de marca?
    a: "Solo si tú lo escribes y está en la lista de hoy. El chat no elige un reemplazo. Si no está, el mensaje dice que no lo tenemos."
  - q: ¿El perfil de Google confirma que el pedido ya está listo?
    a: "No. El horario, la dirección y el teléfono se revisan en el perfil. El estado de listo vive en la ficha, no en la reseña."
  - q: ¿Alegra arma el pedido?
    a: "No. Alegra, si la usas en Colombia, factura un pedido que ya armaste, con el ítem y el monto de tu lista. El chat no emite la factura."
related:
  - atender-clientes
  - responder-whatsapp
  - cobrar
  - cafeterias
  - ferreterias
  - consultorios-odontologicos
---

La droguería se traba cuando el primer mensaje ya recomienda un producto. El cliente preguntó por un síntoma y el chat completó un medicamento, una existencia y un precio que nadie miró.

## El pedido

WhatsApp responde horario y lo que sí hay. El precio sale de la lista de hoy. ChatGPT redacta con esa lista. Notion no deja pasar a listo si falta un producto.

## Lo que no se automatiza

Una pregunta de salud pasa a una persona. Un genérico no entra porque el texto lo sugirió. Si el local es una cafetería y no una droguería, sigue en la [guía de cafeterías](/herramientas-ia/para/cafeterias). El cobro, con el monto escrito, está en la [guía para cobrar](/herramientas-ia/para/cobrar).

## Lo que no hace esta página

No receta, no inventa una existencia y no da el pedido por listo. Si el local es un consultorio dental y no una droguería, la cita sin diagnóstico está en la [guía dental](/herramientas-ia/para/consultorios-odontologicos). Alegra, si facturas en Colombia, registra lo que ya cobraste. La [comparativa con Siigo](/herramientas-ia/comparar/siigo-vs-alegra) separa las dos cuentas. Las fichas de [Siigo](/herramientas-ia/siigo) y [Alegra](/herramientas-ia/alegra) guardan el corte de cada una. El aviso de recibido o listo está en [responder WhatsApp](/herramientas-ia/para/responder-whatsapp). Si la operación todavía vive en una hoja, el dato que sí se puede mandar por WhatsApp está en [automatización](/herramientas-ia/categoria/automatizacion).
