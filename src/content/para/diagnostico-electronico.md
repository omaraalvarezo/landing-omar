---
title: "IA para un diagnóstico con escáner"
description: "En un diagnóstico, el código lo anota quien lo leyó en el escáner. El chat no nombra la pieza, no borra la falla y no da el carro por listo. WhatsApp pide el síntoma y el vehículo, ChatGPT redacta con ese código y Notion guarda la orden."
published: 2026-12-14
updated: 2026-12-30
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - google-business-profile
  - gemini
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, precio de la revisión con escáner si lo tienes escrito y si hace falta cita. El precio sale de tu lista."
      - "Pide el síntoma como lo dijo el cliente y el vehículo. No confirmes una pieza ni un código en el saludo."
      - "El código se escribe cuando alguien lo leyó en el escáner. Si no está, el mensaje dice que hay que conectarlo."
      - "El aviso de listo dice el trabajo que sí se hizo. No agregues una falla que no está en la orden."
  - tool: chatgpt
    steps:
      - "Pega el síntoma, el vehículo y el código que ya leíste. Pide un texto para explicar la revisión, no un diagnóstico nuevo."
      - "Si no pegaste el código, el borrador lo deja entre corchetes. No le pidas que lo adivine por el testigo del tablero."
      - "El precio de la revisión y el de la pieza van separados. Si el segundo no está, no aparece."
      - "Borra cualquier nombre de sensor, repuesto o procedimiento que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por carro: cliente, vehículo, síntoma, código leído, precio de la revisión, precio de la pieza si ya existe y estado."
      - "Los estados caben en citado, escaneado, esperando autorización y listo. El cliente autoriza el segundo precio antes de seguir."
      - "Si no leíste el código, la celda queda vacía. No se llena con un texto del chat ni con un video."
      - "El mensaje de listo sale cuando el estado es listo y el código escrito es el que sí se atendió."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Una reseña no corrige un horario viejo."
      - "Sube fotos del local con permiso. No publiques el tablero de un cliente con la placa a la vista."
      - "Pide la reseña al entregar el carro, con el enlace del perfil."
      - "Contesta con el servicio que sí hiciste. No diagnostiques el testigo de otra persona en público."
  - tool: gemini
    steps:
      - "Si vas a mostrar el local, usa una foto que sí tomaste. No pidas que el editor invente un escáner que no tienes."
      - "No le pidas a la imagen que lea un código. El código lo escribe quien lo vio en la pantalla del equipo."
      - "Si editas un objeto y cambia el equipo o el tablero, no publiques esa salida."
      - "El fondo transparente no sirve para un diagnóstico. El precio de la revisión no va en la foto."
prompts:
  - title: La revisión con el código pegado
    text: "Eres el asistente de un taller. Escribe una explicación de máximo 90 palabras y un WhatsApp de máximo 55. Usa solo el síntoma, el vehículo, el código que te pego y el precio de la revisión. Si falta el código, déjalo entre corchetes. No nombres una pieza. Datos: [pegar]."
  - title: El testigo no es el código
    text: "El cliente describió una luz del tablero y no hay código en este dato. Responde en máximo 45 palabras diciendo que hay que conectar el escáner. No adivines la falla ni des un precio de repuesto. Dato: [pegar]."
  - title: Presupuesto solo si la pieza está escrita
    text: "Separa en dos líneas el precio de la revisión y el de la pieza, solo si los dos están en este dato. Si la pieza no está, escribe que falta autorización. No completes el nombre del repuesto. Datos: [pegar]."
  - title: Aviso de listo
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el carro ya se puede retirar. Usa solo el trabajo que sí se hizo. No digas que se borró una falla si eso no está en el dato. No pidas reseña. Datos: [pegar]."
faqs:
  - q: ¿El chat puede leer el código en una foto del tablero?
    a: "No. El código lo anota quien lo vio en el escáner. Una foto de una luz no es esa lectura. Si la celda está vacía, el mensaje no nombra una pieza."
  - q: ¿Un video del motor reemplaza el escáner?
    a: "No. Aunque un modelo pueda comentar un video, la ayuda de esa función dice que el análisis puede quedar incompleto. La orden sigue con el código que una persona escribió."
  - q: ¿Puedo borrar la falla desde el chat?
    a: "No. Borrar un código es una decisión de quien tiene el equipo y el carro. El mensaje no dice que la falla desapareció si eso no está en la ficha."
  - q: ¿El perfil de Google publica el diagnóstico?
    a: "No. El horario y el teléfono viven en el perfil. El código y el precio de la pieza viven en la ficha, no en una reseña."
related:
  - talleres-de-carros
  - electricidad-automotriz
  - baterias-automotrices
  - frenos
  - responder-whatsapp
  - luces-automotrices
---

El diagnóstico se traba cuando el primer mensaje ya nombra el sensor. El cliente dijo que se prendió una luz y el chat completó un código, una pieza y un precio que nadie leyó.

## La orden

WhatsApp pide el síntoma y el vehículo. El código entra cuando alguien lo vio en el escáner. El precio de la revisión sale de tu lista. El de la pieza, solo si ya está escrito. ChatGPT redacta con eso. Notion no pasa a listo si el código de la orden sigue vacío.

## La foto

Gemini puede editar una imagen del local. No lee el escáner. Si el editor cambia el equipo, esa salida no se publica. El video de un modelo nuevo tampoco reemplaza la lectura: la [nota de Astra](/herramientas-ia/noticias/gpt-6-3-astra) dice que el análisis puede quedar incompleto.

## Lo que no hace esta página

No nombra la pieza, no borra una falla y no da el carro por listo. Si el trabajo es la farola y no el código, sigue en la [guía de luces](/herramientas-ia/para/luces-automotrices). Si el trabajo es el cable y no el código, sigue en la [guía de electricidad](/herramientas-ia/para/electricidad-automotriz). Si es el taller completo, sigue en la [guía de talleres](/herramientas-ia/para/talleres-de-carros). Si nadie puede abrir el chat porque tiene las manos en el carro, el aviso que ya escribiste está en [responder WhatsApp](/herramientas-ia/para/responder-whatsapp).
