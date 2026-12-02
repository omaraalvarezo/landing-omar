---
title: "Mejor IA para alarmas y GPS"
description: "En alarmas y GPS, el equipo y el vehículo los anota quien hizo la instalación. Esta guía usa WhatsApp, ChatGPT, Notion, el perfil de Google, VEED y LanguageTool. No promete un radio de cobertura ni publica la dirección del cliente."
published: 2026-11-30
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - google-business-profile
  - veed
  - languagetool
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, si instalas alarma, GPS o los dos, y cómo pedir la cita. El precio sale de tu lista."
      - "Pide el vehículo y el año. No pidas la dirección de la casa en el primer mensaje si no hace falta para la cita."
      - "El aviso de listo lo manda una persona cuando el equipo ya quedó probado. No prometas una cobertura que no esté en tu lista."
      - "Si piden una marca que no instalas, la respuesta es que el local no la trabaja. No ofrezcas una parecida."
  - tool: chatgpt
    steps:
      - "Pega el vehículo, el equipo que sí vas a instalar y el precio que tú pusiste. Pide la cotización y un WhatsApp de menos de 70 palabras."
      - "Si no escribiste la marca o lo que incluye, el borrador lo deja en blanco. No le pidas que arme un radio de cobertura."
      - "Incluye lo que no cubre: otro sensor, la mensualidad de un tercero o una app que no vendes tú."
      - "Borra cualquier dirección del cliente que se haya colado en el borrador. Ese dato no va en un texto que se reenvía."
  - tool: notion
    steps:
      - "Una ficha por trabajo: cliente, vehículo, equipo, precio que tú pusiste y estado. La dirección, solo si la cita la necesita, y no en un campo que se copie al chat."
      - "Los estados caben en recibido, esperando equipo, instalado y probado. El estado lo cambia quien hizo la prueba."
      - "La marca se escribe cuando alguien la leyó en la caja. Una celda vacía no se completa con un chat."
      - "Antes de decir que quedó, mira el estado. Si no se probó, el WhatsApp no dice listo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección del local y teléfono. La dirección de un cliente no se sube al perfil."
      - "Sube el equipo que sí instalaste, sin placa completa si el cliente no la autorizó y sin la fachada de su casa."
      - "Pide la reseña al entregar, en otro mensaje, con el enlace del perfil. No la redactes tú."
      - "Contesta una reseña con el equipo que sí instalaste. No publiques una ubicación de un cliente."
  - tool: veed
    steps:
      - "Sube un video que tú grabaste, del equipo ya instalado, sin mostrar la dirección ni la placa completa."
      - "Pon subtítulos con lo que se ve. Si el texto inventa una cobertura, una marca o un precio, se borra."
      - "No generes un carro ni un mapa. El video es del trabajo que hiciste."
      - "Una persona ve el corte antes de publicarlo. El subtítulo no probó la alarma."
  - tool: languagetool
    steps:
      - "Pega la cotización que ya escribiste, con el equipo y el precio. Pide solo ortografía y puntuación."
      - "Si una sugerencia cambia un número, una marca o una mensualidad, no la aceptes."
      - "No le pidas que redacte una cobertura. El corrector no instaló el equipo."
      - "Una persona lee el texto antes de enviarlo. Si aparece una dirección, se quita."
prompts:
  - title: Cotización sin prometer cobertura
    text: "Eres el asistente de un local de alarmas y GPS. Escribe una cotización de máximo 120 palabras y un WhatsApp de máximo 60. Usa solo el vehículo, el equipo y el precio que te pego. Si falta la marca, déjala entre corchetes. No inventes un radio de cobertura ni una mensualidad. Datos: [pegar]."
  - title: Aviso de que ya se probó
    text: "Escribe un mensaje de WhatsApp de máximo 40 palabras para avisar que el equipo ya se probó y el carro se puede retirar. Usa solo nombre, equipo y hora si te la paso. No incluyas dirección ni pidas reseña. Datos: [pegar]."
  - title: Texto del video
    text: "Escribe subtítulos de máximo 12 palabras por línea para este video de un equipo ya instalado. No menciones placa, dirección ni nombre del cliente. No pongas una cobertura ni un precio que no esté en el dato. Dato: [pegar]."
  - title: Qué no cubre la instalación
    text: "Con esta lista de lo que sí incluye la instalación, escribe tres frases de lo que no está incluido, solo si yo lo marqué. No agregues sensores ni mensualidades que yo no haya escrito. No cambies el precio. Lista: [pegar]."
faqs:
  - q: ¿El chat puede calcular hasta dónde llega el GPS?
    a: "No. La cobertura, si la prometes, tiene que estar escrita por ti y salir de quien vende el servicio. Esta guía no trae un kilómetro. Si el borrador lo agrega, se borra."
  - q: ¿Puedo programar el aviso de listo para que salga solo?
    a: "Solo si tu app ya muestra el gesto y el texto lo leíste. La nota del 25 nov 2026 no nombra la app Business. Si el botón no está, el mensaje lo envía una persona cuando Notion dice que el equipo se probó."
  - q: ¿El video puede mostrar la casa del cliente?
    a: "No. VEED entra con un video del equipo, no de la fachada ni de la dirección. Una placa completa, sin permiso, tampoco se publica."
  - q: ¿El perfil de Google confirma que la alarma ya funciona?
    a: "No. El horario y la dirección del local se revisan en el perfil. La prueba del equipo vive en la ficha. La dirección del cliente no se sube."
related:
  - sonido-automotriz
  - electricidad-automotriz
  - talleres-de-carros
  - venta-de-carros-usados
---

La alarma se traba en el equipo y en lo que no se publica. Si se cotiza una cobertura que nadie midió, el reclamo llega después. Si la foto muestra la casa o la placa, el dato del cliente queda en una red.

## El equipo

WhatsApp pide el vehículo, no la dirección de la casa. ChatGPT redacta con el precio que tú pegaste. Una marca que no está no se inventa. [LanguageTool](/herramientas-ia/languagetool) revisa el español y no agrega un kilómetro. La [guía de electricidad](/herramientas-ia/para/electricidad-automotriz) es la falla del cable. Esta página es el equipo que se instala y se prueba.

## El video

[VEED](/herramientas-ia/veed) subtitula un video que grabaste. No genera el carro ni un mapa. Si el texto inventa una cobertura, se borra. [Runway](/herramientas-ia/runway) no fabrica esa instalación: el plan gratis, leído el 23 nov 2026, da créditos de una sola vez y no reemplaza la prueba.

## El aviso

El mensaje de listo sale cuando Notion dice que el equipo se probó. La reseña va en otro mensaje, con el enlace del perfil de Google, y sin la dirección del cliente. El cobro de los mensajes de servicio está en la [nota de WhatsApp](/herramientas-ia/noticias/whatsapp-mensajes-de-servicio).

## Lo que no hace esta página

No monitorea un carro, no cobra una mensualidad de un tercero y no elige un sensor. Si el trabajo es el sonido, sigue en la [guía de sonido](/herramientas-ia/para/sonido-automotriz). Si vendes el carro, sigue en la [guía de usados](/herramientas-ia/para/venta-de-carros-usados). Si el cuello de botella es la bahía, sigue en la [guía de talleres](/herramientas-ia/para/talleres-de-carros). Para no improvisar el mensaje, los textos están en el [PDF de prompts](/herramientas-ia/prompts-gratis).
