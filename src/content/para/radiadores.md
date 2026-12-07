---
title: "IA para un radiador de carro"
description: "En el sistema de refrigeración, la fuga la confirma quien revisó el carro, no el chat. WhatsApp pide el síntoma, ChatGPT redacta la revisión con lo que ya anotaste y Notion guarda la autorización. No nombra un radiador, no dice que hay que cambiarlo y no inventa el precio. No es el aire acondicionado."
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
      - "Deja tres respuestas: horario, qué revisas del sistema de refrigeración y cómo pedir la cita. El precio de la revisión sale de tu lista."
      - "Pide el síntoma como lo dijo el cliente y el vehículo. No confirmes una fuga ni un radiador dañado."
      - "El presupuesto de la reparación sale después de revisar, escrito por una persona. El saludo no trae ese monto."
      - "El aviso de listo dice el trabajo que sí se hizo. No agregues una manguera o un depósito que no está en la orden."
  - tool: chatgpt
    steps:
      - "Pega el síntoma, el vehículo y lo que ya revisaste. Pide un texto para explicar la revisión, no un diagnóstico."
      - "El precio de la revisión y el de la reparación los escribes tú, por separado. Si el segundo no está, no aparece."
      - "Incluye lo que la revisión no cubre, si tú lo escribiste. Si no, el borrador no lo agrega."
      - "Borra cualquier pieza, refrigerante o temperatura que no hayas confirmado en el taller."
  - tool: notion
    steps:
      - "Una ficha por carro: cliente, vehículo, síntoma, lo que revisaste, precio de revisión, precio de reparación si ya existe y estado."
      - "Los estados caben en citado, en revisión, esperando autorización y listo. El cliente autoriza el segundo precio antes de seguir."
      - "Si no revisaste, la celda queda vacía. No se llena con un texto del chat."
      - "El mensaje de listo sale cuando el estado es listo y el trabajo escrito es el que sí se hizo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Una reseña no corrige un horario viejo."
      - "Sube fotos del local o de una pieza con permiso. No publiques un radiador que no es tuyo."
      - "Pide la reseña al entregar el carro, con el enlace del perfil."
      - "Contesta con el servicio que sí hiciste. No diagnostiques el recalentamiento de otra persona en público."
  - tool: photoroom
    steps:
      - "Si vas a mostrar una pieza, fotografía la que sí revisaste o la que vas a instalar. No bajes una de un catálogo."
      - "Quita el fondo y compara. Si una marca o un número se reescribió, no publiques esa salida."
      - "No pegues el precio en la foto. El precio de la reparación cambia con lo que encontraste."
      - "No muestres la placa completa si el cliente no lo autorizó."
prompts:
  - title: Explicar la revisión, sin causa
    text: "Eres el asistente de un taller de radiadores y refrigeración. Escribe un mensaje de máximo 70 palabras para explicar la revisión. Usa solo el síntoma y lo que ya revisé. No nombres un radiador, una manguera ni un refrigerante que no esté en el dato. No pongas el precio de la reparación si no te lo pasé. Datos: [pegar]."
  - title: Pedir autorización
    text: "Escribe un WhatsApp de máximo 55 palabras para pedir autorización de la reparación. Usa solo el trabajo y el precio que te pego. Di que sin respuesta no se sigue. No ofrezcas un descuento ni un plazo que no esté en el dato. Datos: [pegar]."
  - title: Aviso de listo
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el carro ya se puede retirar. Usa solo nombre y el trabajo que sí se hizo. No pidas reseña en el mismo mensaje. Datos: [pegar]."
  - title: Lo que no incluye la revisión
    text: "Con esta lista de lo que sí incluye la revisión del sistema de refrigeración, escribe dos frases de lo que no incluye, solo si yo lo marqué. No agregues piezas ni precios. Lista: [pegar]."
faqs:
  - q: ¿El chat puede decir si el radiador está roto?
    a: "No. La fuga, la pieza y el refrigerante los confirma quien revisó el carro. El borrador solo puede repetir lo que pegaste. Si la celda de Notion está vacía, el mensaje no inventa la causa."
  - q: ¿Esto es lo mismo que el aire acondicionado?
    a: "No. El aire acondicionado tiene su propia guía. Esta página es el sistema que enfría el motor. Un síntoma de que no enfría la cabina no autoriza cambiar un radiador."
  - q: ¿El precio de la revisión es el de la reparación?
    a: "No. Van separados. El segundo se escribe después de revisar y se manda a autorización. Sin ese monto escrito, el mensaje no lo trae."
  - q: ¿Puedo publicar la foto si el número de la pieza cambió?
    a: "No. Photoroom limpia el fondo. Si un número se reescribió, esa imagen no se publica. La foto sin editar es mejor."
related:
  - aire-acondicionado
  - talleres-de-carros
  - cambio-de-aceite
  - electricidad-automotriz
  - venta-de-repuestos
---

El radiador se traba cuando el primer mensaje ya trae la pieza. El cliente dijo que se calienta y el chat nombró un radiador, una manguera o un refrigerante que nadie revisó.

## La revisión

WhatsApp pide el síntoma y da el precio de la revisión, el de tu lista. ChatGPT explica esa revisión con lo que ya viste. La reparación es otro precio y otra autorización. Notion no deja pasar a listo si esa autorización no está.

## La foto

Photoroom solo limpia el fondo de una pieza real. Un número cambiado no se publica. El precio no va en la imagen. Si vendes la pieza sin instalarla, la regla del código está en la [guía de repuestos](/herramientas-ia/para/venta-de-repuestos).

## Lo que no hace esta página

No prueba fugas, no carga refrigerante y no autoriza el gasto. Si el trabajo es el clima de la cabina, sigue en la [guía de aire acondicionado](/herramientas-ia/para/aire-acondicionado). Si es el motor y no el radiador, sigue en la [guía de talleres](/herramientas-ia/para/talleres-de-carros). Una conversación por voz no revisa el carro: está en la [nota de Gemini 4 Live](/herramientas-ia/noticias/gemini-4-live).
