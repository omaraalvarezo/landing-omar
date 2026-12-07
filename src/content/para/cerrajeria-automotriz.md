---
title: "IA para cerrajería de carros"
description: "En la cerrajería del carro, la llave y el vehículo los anota quien vio el caso, no el chat. WhatsApp pide el síntoma y da el precio de la visita. ChatGPT redacta con ese dato y Notion guarda el estado. No explica cómo se hace una llave ni publica un código."
published: 2026-12-07
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - google-business-profile
  - languagetool
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, si vas al carro o el cliente lo trae, y cómo pedir la cita. El precio de la visita sale de tu lista."
      - "Pide el vehículo y el síntoma en palabras del cliente: se quedó por fuera, perdió la llave o no enciende. No pidas un código ni una foto de la llave."
      - "El precio del trabajo sale después de ver el carro, escrito por una persona. El saludo no trae ese monto si no está en tu lista."
      - "El aviso de listo lo manda una persona cuando ya probó que el carro abre y enciende. No lo manda el borrador."
  - tool: chatgpt
    steps:
      - "Pega el vehículo, el síntoma y el precio que tú pusiste. Pide un mensaje corto para la cita, no un procedimiento."
      - "Si no escribiste el precio del trabajo, el borrador no lo inventa. La visita y el trabajo van en líneas aparte."
      - "Borra cualquier marca de chip, código o paso de programación que el texto haya agregado."
      - "No pegues en el chat una foto de una llave, de un tablero ni de un documento del cliente."
  - tool: notion
    steps:
      - "Una ficha por caso: cliente, vehículo, síntoma, precio de visita, precio del trabajo si ya existe y estado."
      - "Los estados caben en citado, visto, esperando autorización y probado. El estado lo cambia quien vio el carro."
      - "No guardes un código, una foto de la llave ni un documento de identidad en la ficha."
      - "El mensaje de listo sale cuando el estado es probado. Si todavía no enciende, el WhatsApp no dice listo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Una reseña no corrige un horario viejo."
      - "Sube fotos del local, no de una llave ni de un tablero de un cliente."
      - "Pide la reseña al terminar, en otro mensaje, con el enlace del perfil."
      - "Contesta con el servicio que sí hiciste. No describas cómo se hizo ni el caso de otra persona."
  - tool: languagetool
    steps:
      - "Pega el mensaje que ya escribiste y revisa el español antes de enviarlo."
      - "Si el corrector cambia un precio, un vehículo o un horario, deja tu frase."
      - "No le pidas que complete el trabajo que falta. Solo revisa lo que ya está."
      - "Una persona lee el texto otra vez. El corrector no vio el carro."
prompts:
  - title: Cita sin procedimiento
    text: "Eres el asistente de una cerrajería automotriz. Escribe un WhatsApp de máximo 55 palabras para agendar la visita. Usa solo el vehículo, el síntoma y el precio de la visita si te lo pego. No describas cómo se hace una llave. No pidas una foto de la llave ni un código. Datos: [pegar]."
  - title: Pedir autorización del trabajo
    text: "Escribe un mensaje de máximo 55 palabras para pedir autorización del trabajo, después de haber visto el carro. Usa solo el trabajo y el precio que te pego. Di que sin respuesta no se sigue. No expliques un procedimiento. Datos: [pegar]."
  - title: Aviso de probado
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el carro ya abre y enciende, solo si el dato dice que una persona lo probó. Usa solo nombre y el trabajo. No pidas reseña en el mismo mensaje. Datos: [pegar]."
  - title: Lo que no incluye la visita
    text: "Con esta lista de lo que sí incluye la visita, escribe dos frases de lo que no incluye, solo si yo lo marqué. No agregues trabajos ni precios. No describas un método. Lista: [pegar]."
faqs:
  - q: ¿El chat puede explicar cómo programar la llave?
    a: "No en esta guía. El mensaje sirve para la cita, el precio y el aviso. El trabajo lo hace quien está frente al carro. Si el borrador trae un paso, un código o una marca de chip, se borra."
  - q: ¿Puedo pedir una foto de la llave por WhatsApp?
    a: "No en esta página. La ficha no guarda códigos ni fotos de llaves. El vehículo y el síntoma alcanzan para agendar. El precio del trabajo se escribe después de ver el carro."
  - q: ¿El precio de la visita es el del trabajo?
    a: "No, salvo que tu lista diga que es el mismo y tú lo pegues así. Si son dos montos, van separados. Sin el segundo escrito, el mensaje no lo trae."
  - q: ¿El perfil de Google puede contar el caso?
    a: "No. El perfil lleva horario, dirección y teléfono. No se publica cómo se hizo el trabajo ni una foto de la llave. La reseña se contesta con el servicio, sin el método."
related:
  - talleres-de-carros
  - electricidad-automotriz
  - alarmas-y-gps
  - venta-de-carros-usados
---

La cerrajería se traba cuando el primer mensaje ya trae el método. El cliente dijo que se quedó por fuera y el chat escribió un paso, un código o una marca de chip que nadie debía publicar.

## La cita

WhatsApp pide el vehículo y el síntoma. El precio de la visita sale de tu lista. El precio del trabajo se escribe después de ver el carro. ChatGPT redacta la cita y se borra cualquier procedimiento que haya agregado. LanguageTool solo revisa el español de un texto que ya leíste.

## Lo que no se guarda

Notion no lleva códigos, fotos de llaves ni documentos. El estado pasa a probado cuando una persona ya vio que el carro abre y enciende. El perfil de Google no es el lugar para contar el caso.

## Lo que no hace esta página

No hace llaves, no programa nada y no publica un método. Si el trabajo es la alarma o el GPS, sigue en la [guía de alarmas](/herramientas-ia/para/alarmas-y-gps). Si es el cable y no la llave, sigue en la [guía de electricidad](/herramientas-ia/para/electricidad-automotriz).
