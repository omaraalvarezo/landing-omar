---
title: "IA para cotizar frenos de un taller"
description: "En frenos, el desgaste lo mide quien tuvo el calibrador en la mano, no el chat. WhatsApp pide el síntoma y el vehículo, ChatGPT redacta la revisión con el dato que ya anotaste y Notion guarda la autorización. No dice que hay que cambiar discos, no nombra una pastilla y no inventa el precio."
published: 2026-12-07
updated: 2026-12-30
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - google-business-profile
  - photoroom
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, qué revisas y cómo pedir la cita. El precio de la revisión sale de tu lista."
      - "Pide el síntoma como lo dijo el cliente y el vehículo. No confirmes que las pastillas están gastadas."
      - "El presupuesto de pastillas o de discos sale después de medir, escrito por una persona. El saludo no trae ese monto."
      - "El aviso de listo dice el trabajo que sí se hizo. No agregues un eje que no está en la orden."
  - tool: chatgpt
    steps:
      - "Pega el síntoma, el vehículo y lo que ya mediste. Pide un texto para explicar la revisión, no un diagnóstico."
      - "El precio de la revisión y el de las piezas van separados. Si el segundo no está, no aparece."
      - "Incluye lo que la revisión no cubre, si tú lo escribiste. Si no, el borrador no lo agrega."
      - "Borra cualquier milímetro, marca de pastilla o disco que no hayas confirmado en el taller."
  - tool: notion
    steps:
      - "Una ficha por carro: cliente, vehículo, eje, lo que mediste, precio de revisión, precio de piezas si ya existe y estado."
      - "Los estados caben en citado, medido, esperando autorización y listo. El cliente autoriza el segundo precio antes de seguir."
      - "Si no mediste, la celda queda vacía. No se llena con un texto del chat."
      - "El mensaje de listo sale cuando el estado es listo y el eje escrito es el que sí se trabajó."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Una reseña no corrige un horario viejo."
      - "Sube fotos del local o de una pieza con permiso. No publiques un disco que no es de tu estante."
      - "Pide la reseña al entregar el carro, con el enlace del perfil."
      - "Contesta con el servicio que sí hiciste. No diagnostiques el freno de otra persona en público."
  - tool: photoroom
    steps:
      - "Si vas a mostrar una pieza, fotografía la que sí vas a instalar o la que ya mediste. No bajes una de un catálogo."
      - "Quita el fondo y compara. Si una marca o un número se reescribió, no publiques esa salida."
      - "No pegues el precio en la foto. El precio de las piezas cambia con lo que mediste."
      - "No muestres la placa completa si el cliente no lo autorizó."
prompts:
  - title: Explicar la revisión, sin causa
    text: "Eres el asistente de un taller de frenos. Escribe un mensaje de máximo 70 palabras para explicar la revisión. Usa solo el síntoma y lo que ya medí. No nombres una pastilla, un disco ni un milímetro que no esté en el dato. No pongas el precio de las piezas si no te lo pasé. Datos: [pegar]."
  - title: Pedir autorización
    text: "Escribe un WhatsApp de máximo 55 palabras para pedir autorización del trabajo de frenos. Usa solo el eje, el trabajo y el precio que te pego. Di que sin respuesta no se sigue. No ofrezcas un descuento ni un plazo que no esté en el dato. Datos: [pegar]."
  - title: Aviso de listo
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el carro ya se puede retirar. Usa solo nombre y el trabajo que sí se hizo. No pidas reseña en el mismo mensaje. Datos: [pegar]."
  - title: Lo que no incluye la revisión
    text: "Con esta lista de lo que sí incluye la revisión de frenos, escribe dos frases de lo que no incluye, solo si yo lo marqué. No agregues discos ni líquidos que yo no haya escrito. No cambies el precio. Lista: [pegar]."
faqs:
  - q: ¿El chat puede decir si hay que cambiar los discos?
    a: "No. El disco, la pastilla y el milímetro los confirma quien midió. El borrador solo puede repetir lo que pegaste. Si la celda de Notion está vacía, el mensaje no inventa el cambio."
  - q: ¿Hablarle a Gemini sustituye la medición?
    a: "No. Gemini 4 Live, anunciado el 2 dic 2026, está en la app para conversar. Esa nota no dice que la voz mida un freno. La medición sigue en el taller."
  - q: ¿El precio de la revisión es el de las pastillas?
    a: "No. Van separados. El segundo se escribe después de medir y se manda a autorización. Sin ese monto escrito, el mensaje no lo trae."
  - q: ¿Puedo publicar la foto si la marca de la pastilla cambió?
    a: "No. Photoroom limpia el fondo. Si un número se reescribió, esa imagen no se publica. La foto sin editar es mejor."
related:
  - talleres-de-carros
  - llanterias
  - alineacion-y-balanceo
  - cambio-de-aceite
  - radiadores
  - embrague-automotriz
---

Los frenos se traban cuando el primer mensaje ya trae la causa. El cliente dijo que rechina y el chat nombró una pastilla, un disco o un milímetro que nadie midió.

## La revisión

WhatsApp pide el síntoma y da el precio de la revisión, el de tu lista. ChatGPT explica esa revisión con lo que ya mediste. Las piezas son otro precio y otra autorización. Notion no deja pasar a listo si esa autorización no está.

## La foto

Photoroom solo limpia el fondo de una pieza real. Una marca cambiada no se publica. El precio no va en la imagen. La [guía de alineación](/herramientas-ia/para/alineacion-y-balanceo) es otro trabajo: ahí se mide la geometría, no el espesor de un disco.

## Lo que no hace esta página

No mide, no cambia pastillas y no autoriza el gasto. Si el trabajo es el embrague y no el freno, sigue en la [guía del embrague](/herramientas-ia/para/embrague-automotriz). Si el trabajo es el motor y no el freno, sigue en la [guía de talleres](/herramientas-ia/para/talleres-de-carros). La voz de Gemini no reemplaza el calibrador: está en la [nota de Gemini 4 Live](/herramientas-ia/noticias/gemini-4-live).
