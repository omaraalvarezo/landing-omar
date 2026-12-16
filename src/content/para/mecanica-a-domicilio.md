---
title: "IA para mecánica a domicilio"
description: "En mecánica a domicilio, la dirección y la hora las anota una persona. El chat no promete la reparación en la calle ni publica la dirección. WhatsApp pide el síntoma y la zona, ChatGPT redacta con el precio de la visita y Notion guarda la cita."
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
      - "Deja tres respuestas: zona que sí cubres, horario y el precio de la visita si está en tu lista. No prometas un arreglo en el primer mensaje."
      - "Pide el síntoma, el vehículo y un punto de referencia. La dirección exacta la confirmas tú antes de salir."
      - "Si el trabajo no se puede hacer en la calle, dilo. Ofrece el taller solo si esa opción está escrita."
      - "El aviso de llegada lo manda una persona cuando ya salió. No mandes la dirección del cliente a otro chat."
  - tool: chatgpt
    steps:
      - "Pega el síntoma, la zona y el precio de la visita que tú pusiste. Pide un WhatsApp de menos de 60 palabras para confirmar la cita."
      - "Si no escribiste la dirección, el borrador la deja entre corchetes. No la completes con un barrio parecido."
      - "No nombres una pieza ni un procedimiento. La visita es para ver el carro, no para dar el diagnóstico por chat."
      - "Borra cualquier hora que no esté en el dato. Un correo reenviado no confirma la cita solo."
  - tool: notion
    steps:
      - "Una ficha por salida: cliente, vehículo, síntoma, zona, hora, precio de la visita y estado."
      - "Los estados caben en pedido, confirmado, en camino y visto. El estado lo cambia quien va a salir."
      - "La dirección vive en la ficha y no se copia a una publicación. Una celda vacía no se llena con un chat."
      - "Si el trabajo queda para el taller, la ficha lo dice. El mensaje no promete que ya quedó en la calle."
  - tool: google-business-profile
    steps:
      - "Revisa hoy la zona que atiendes, el horario y el teléfono. Una reseña no amplía el mapa."
      - "No publiques la dirección de un cliente ni una placa. La foto, si hace falta, es del local o de la herramienta, con permiso."
      - "Pide la reseña después de la visita, en otro mensaje, con el enlace del perfil."
      - "Contesta con la visita que sí hiciste. No diagnostiques otro carro en público."
  - tool: photoroom
    steps:
      - "Si muestras la herramienta, fotografía la que sí llevas. No bajes una de otro catálogo."
      - "Quita el fondo y compara. Si la herramienta se ve como otra, no publiques esa salida."
      - "No pegues la dirección del cliente ni el precio en la foto."
      - "No muestres la placa ni la fachada de la casa si el cliente no autorizó la foto."
prompts:
  - title: Cita con el precio de la visita
    text: "Eres el asistente de un mecánico a domicilio. Escribe un WhatsApp de máximo 60 palabras para confirmar la visita. Usa solo el síntoma, la zona, la hora y el precio de la visita que te pego. Si falta la dirección, déjala entre corchetes. No nombres una pieza. Datos: [pegar]."
  - title: Esto no se hace en la calle
    text: "Con esta lista de trabajos que sí haces en la calle, responde en máximo 45 palabras si el pedido no está. Di que hay que verlo en el taller solo si yo lo marqué. No inventes un precio de grúa. Lista: [pegar]. Pedido: [pegar]."
  - title: Aviso de que ya saliste
    text: "Escribe un mensaje de máximo 35 palabras para avisar que ya vas en camino. Usa solo el nombre y la hora. No repitas la dirección completa. No digas que el mensaje quedó programado. Datos: [pegar]."
  - title: El correo no confirma la calle
    text: "Te reenvío un correo con una hora y un síntoma. Devuelve solo tres listas: lo que quedó escrito, lo que falta para salir y cualquier dirección que no deberías repetir en un grupo. No des la cita por confirmada. Correo: [pegar]."
faqs:
  - q: ¿El chat puede confirmar la dirección y salir?
    a: "No. La dirección y la hora las confirma quien va a hacer la visita. Un borrador, aunque venga de un correo reenviado, no pone la camioneta en camino."
  - q: ¿Puedo publicar la fachada del cliente si el trabajo quedó bien?
    a: "No, si el cliente no autorizó la foto. Tampoco publiques la placa ni la dirección. La foto que sí cabe es la de tu herramienta o la de tu local."
  - q: ¿La visita incluye el repuesto?
    a: "Solo si tu lista lo dice y el precio está escrito aparte. El mensaje de la cita no nombra una pieza que nadie vio."
  - q: ¿El perfil de Google muestra hasta dónde llego?
    a: "Muestra la zona y el horario que tú dejaste escritos. No se actualiza solo porque un chat prometió otro barrio."
related:
  - talleres-de-carros
  - gruas
  - baterias-automotrices
  - cerrajeria-automotriz
  - responder-whatsapp
---

La salida se traba cuando el primer mensaje ya promete el arreglo. El cliente dijo el barrio y el chat completó una dirección, una pieza y una hora que nadie confirmó.

## La cita

WhatsApp pide el síntoma y la zona. El precio de la visita sale de tu lista. La dirección exacta la escribes tú. ChatGPT redacta con eso. Notion no pasa a en camino si la hora sigue vacía.

## La foto

Photoroom limpia el fondo de una herramienta que sí llevas. No publica la casa del cliente. Si el carro hay que moverlo, la [guía de grúas](/herramientas-ia/para/gruas) sigue con el punto y el precio escritos. Si el trabajo es en el taller, sigue en la [guía de talleres](/herramientas-ia/para/talleres-de-carros).

## Lo que no hace esta página

No confirma la calle, no nombra la pieza y no manda el aviso de llegada. Un correo del dot, en la [nota del 8 dic](/herramientas-ia/noticias/correo-del-dot), tampoco: puede comparar textos que tú reenviaste y no pone la visita en camino. Si tienes las manos ocupadas, el mensaje que ya escribiste sale por [responder WhatsApp](/herramientas-ia/para/responder-whatsapp).
