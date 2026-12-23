---
title: "IA para un taller de celulares"
description: "Atender un taller de celulares pide el daño ya visto. El chat no cambia una pantalla, no inventa el modelo y no da el equipo por listo. WhatsApp pide el modelo, ChatGPT redacta con el precio de tu lista y Notion guarda la orden."
published: 2026-12-21
updated: 2026-12-23
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - google-business-profile
  - jotform
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, si recibes el equipo con cita y qué reparaciones haces. El precio sale de tu lista."
      - "Pide el modelo y el daño: pantalla, batería, carga o agua. No confirmes un repuesto ni un precio si nadie abrió el equipo."
      - "El IMEI o la clave no se piden en el primer mensaje. Si hace falta un dato, lo pide una persona cuando el equipo ya está en el mostrador."
      - "El aviso de listo lo manda una persona cuando el equipo ya se puede retirar. No prometas un día que no esté escrito."
  - tool: chatgpt
    steps:
      - "Pega modelo, daño visto, repuesto si lo tienes y los precios que tú pusiste. Pide la cotización y un WhatsApp de menos de 70 palabras."
      - "Si no escribiste el modelo, el borrador lo deja entre corchetes. No le pidas que adivine la pantalla por la foto."
      - "Separa el precio del repuesto y el de la mano de obra. Si uno no está, no aparece."
      - "Borra cualquier garantía, plazo o modelo que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por equipo: cliente, modelo, daño visto, repuesto, precios que tú pusiste y estado. Sin clave ni IMEI si no hace falta."
      - "Los estados caben en recibido, diagnosticado, autorizado y entregado. El estado lo cambia quien vio el equipo."
      - "Un repuesto vacío no se llena con un chat. La pantalla no entra porque el texto lo sugirió."
      - "Antes de decir que quedó, mira el estado. Si falta una prueba que sí haces, el WhatsApp no dice listo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Una foto de una pantalla rota no corrige un dato viejo."
      - "Sube fotos del local o de un trabajo con permiso. Sin datos del cliente en la foto."
      - "Pide la reseña al entregar, en otro mensaje, con el enlace del perfil."
      - "Contesta una reseña con el trabajo que sí hiciste. No cotices otro equipo en público."
  - tool: jotform
    steps:
      - "Arma un formulario corto: nombre, modelo, daño y si puede dejar el equipo. El precio no va en el formulario."
      - "No pidas la clave, el IMEI ni una foto del documento en el formulario."
      - "Cuando llegue el envío, pásalo a la ficha. No des el diagnóstico por hecho si nadie abrió el equipo."
      - "Si el cliente sube una foto, úsala para recibir el equipo, no para cerrar el precio."
prompts:
  - title: Cotización solo con lo visto
    text: "Eres el asistente de un taller de celulares. Escribe una cotización de máximo 110 palabras y un WhatsApp de máximo 55. Usa solo el modelo, el daño visto, el repuesto y los precios que te pego. Si falta el modelo, déjalo entre corchetes. No prometas un plazo. Datos: [pegar]."
  - title: El daño no cierra el precio
    text: "El cliente mandó una foto de una pantalla rota. Responde en máximo 40 palabras pidiendo el modelo y diciendo que el precio sale cuando alguien vea el equipo. No des un monto. Mensaje: [pegar]."
  - title: Aviso de listo sin reseña
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el equipo ya se puede retirar. Usa solo el nombre y el trabajo que sí se hizo. No pidas reseña en el mismo mensaje. No menciones IMEI ni clave. Datos: [pegar]."
  - title: El modelo que no reparamos
    text: "El cliente preguntó por un modelo que no está en esta lista. Responde en máximo 40 palabras diciendo que no lo reparamos. No ofrezcas un reemplazo ni un descuento. Lista: [pegar]. Mensaje: [pegar]."
faqs:
  - q: ¿El chat puede decir qué pantalla lleva el equipo?
    a: "No. El modelo y el repuesto los anota quien abrió el equipo. Una foto parecida puede ser otro modelo. Si la celda está vacía, el mensaje no cambia la pantalla por su cuenta."
  - q: ¿Puedo pedir la clave por WhatsApp para avanzar?
    a: "No en el primer mensaje. Si hace falta un dato para probar el equipo, lo pide una persona cuando el equipo ya está en el mostrador. El chat no guarda claves."
  - q: ¿El perfil de Google confirma que el celular ya quedó?
    a: "No. El horario, la dirección y el teléfono se revisan en el perfil. El estado de listo vive en la ficha, no en la reseña."
  - q: ¿Una foto del daño alcanza para cotizar?
    a: "Sirve para pedir que traigan el equipo. El precio sale de tu lista, después de que alguien lo vio. El chat no cierra el monto con la foto."
related:
  - venta-de-repuestos
  - atender-clientes
  - responder-whatsapp
  - cobrar
  - contenido-para-redes
---

El taller de celulares se traba cuando el primer mensaje ya cambia una pantalla. El cliente mandó una foto y el chat completó un modelo, un repuesto y un plazo que nadie vio.

## La orden

WhatsApp pide el modelo y el daño. El precio del repuesto y el de la mano de obra salen de tu lista, en líneas aparte. ChatGPT redacta con eso. Notion no deja pasar a entregado si una prueba que sí haces sigue vacía.

## El mostrador

Jotform puede recoger el modelo antes de que lleguen. No pide la clave. Si el trabajo es vender un repuesto y no reparar, sigue en la [guía de repuestos](/herramientas-ia/para/venta-de-repuestos). El cobro, con el monto escrito, está en la [guía para cobrar](/herramientas-ia/para/cobrar).

## Lo que no hace esta página

No diagnostica un equipo, no elige el repuesto y no da el celular por listo. Un dictado, como el de la [nota de Claude](/herramientas-ia/noticias/claude-dictado-quick-write), puede escribir el aviso. Una persona lo revisa y lo envía. El aviso de recibido o listo está en [responder WhatsApp](/herramientas-ia/para/responder-whatsapp). Si el equipo ve el mismo chat, mira [Wati](/herramientas-ia/wati); si el horario ya está en el sitio, mira [Chatbase](/herramientas-ia/chatbase). Ninguno de los dos pide la clave ni cierra el precio. La atención de lo ya escrito está en [atender clientes](/herramientas-ia/para/atender-clientes).
