---
title: "IA para rotular un vehículo"
description: "En rotulación, el texto del letrero lo aprueba quien lo encargó. El chat no inventa un lema, no cambia la placa y no da el carro por listo. WhatsApp pide la frase y el vehículo, ChatGPT la copia y Canva la deja en el tamaño que tú fijaste."
published: 2026-12-14
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - canva
  - photoroom
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, si el diseño se aprueba antes de cortar y cómo se cobra el boceto. El precio sale de tu lista."
      - "Pide la frase exacta, el teléfono si va en el letrero y el vehículo. No corrijas el texto por tu cuenta."
      - "Si falta una palabra, pregunta. No completes un eslogan ni una dirección que el cliente no escribió."
      - "El aviso de listo lo manda una persona cuando el carro ya se puede retirar. No prometas el corte en el primer mensaje."
  - tool: chatgpt
    steps:
      - "Pega la frase que el cliente ya aprobó y el vehículo. Pide que la copies tal cual en un mensaje de menos de 60 palabras."
      - "Si una palabra falta, déjala entre corchetes. No propongas un lema nuevo ni traduzcas si no te lo pidieron."
      - "No agregues un teléfono, una red ni una dirección que no esté en el dato."
      - "Borra cualquier medida de vinilo o tiempo de instalación que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por carro: cliente, vehículo, frase aprobada, medidas que tú tomaste, precio y estado."
      - "Los estados caben en pedido, frase aprobada, cortado y entregado. La frase la marca aprobada quien la leyó con el cliente."
      - "Una palabra vacía no se llena con un chat. El archivo del diseño se adjunta cuando existe."
      - "No pases a cortado si la frase de la ficha no coincide con la que el cliente aprobó."
  - tool: canva
    steps:
      - "Arma el boceto con la frase aprobada, en el tamaño que mediste. No dejes que una sugerencia cambie una palabra."
      - "El teléfono y la dirección entran solo si están en el dato. No los completes desde el perfil del local."
      - "Exporta y compara letra por letra con la frase de la ficha antes de cortar."
      - "No publiques el boceto con la placa del carro si el cliente no autorizó la foto."
  - tool: photoroom
    steps:
      - "Si muestras un trabajo anterior, usa una foto que el cliente de ese carro autorizó. No bajes un vehículo de otro anuncio."
      - "Quita el fondo solo si las letras se leen igual. Si una palabra cambió, no publiques esa salida."
      - "No pegues un precio ni una frase nueva en la foto."
      - "No muestres la placa completa."
prompts:
  - title: La frase, sin mejorarla
    text: "Copia esta frase de rotulación en un mensaje de máximo 50 palabras, tal cual, junto con el vehículo que te pego. No corrijas ortografía, no traduzcas y no agregues un eslogan. Si falta una palabra, déjala entre corchetes. Frase: [pegar]. Vehículo: [pegar]."
  - title: Lo que no va en el letrero
    text: "Con esta lista de datos que sí van en el letrero, escribe tres cosas que no deben aparecer, solo si yo las marqué como fuera. No inventes un teléfono ni una red. Lista: [pegar]."
  - title: Boceto contra la ficha
    text: "Compara esta frase del boceto con la frase aprobada. Devuelve solo las diferencias, letra por letra. No propongas una versión mejor. Si son iguales, di que coinciden. Aprobada: [pegar]. Boceto: [pegar]."
  - title: Aviso de listo
    text: "Escribe un mensaje de máximo 40 palabras para avisar que el carro ya se puede retirar. No repitas el teléfono del letrero. No pidas reseña. No menciones la placa. Datos: [pegar]."
faqs:
  - q: ¿El chat puede proponer un eslogan mejor?
    a: "Puede, si se lo pides como borrador y una persona lo aprueba antes de cortar. No reemplaza la frase que el cliente ya escribió. Si no hay frase aprobada, no se corta."
  - q: ¿Canva puede corregir una palabra del teléfono?
    a: "No la cambies en el archivo si no está en la ficha. Un dígito distinto es otro número. Se compara letra por letra antes de cortar."
  - q: ¿La foto del carro anterior sirve para vender?
    a: "Solo si ese cliente autorizó la imagen y la placa no se ve completa. Si al editar cambia una palabra del letrero, esa salida no se publica."
  - q: ¿El precio del vinilo lo pone la herramienta?
    a: "No. El precio sale de tu lista y de las medidas que tú tomaste. Ni Canva ni Photoroom saben cuántos metros cortaste."
related:
  - pintura-automotriz
  - pelicula-de-proteccion
  - detailing
  - contenido-para-redes
  - responder-whatsapp
---

La rotulación se traba cuando el primer mensaje ya mejora la frase. El cliente dictó un teléfono y el chat cambió un dígito, o inventó un lema que nadie aprobó.

## La frase

WhatsApp pide el texto exacto y el vehículo. ChatGPT lo copia. Canva lo deja en el tamaño que mediste. Notion no pasa a cortado si la frase de la ficha no es la que el cliente aprobó.

## La foto

Photoroom limpia el fondo de un trabajo que sí se puede mostrar. Si una letra cambia, esa imagen no sale. El precio no va en la foto. Si el trabajo es pintar y no rotular, sigue en la [guía de pintura](/herramientas-ia/para/pintura-automotriz). Si es película y no letras, sigue en la [guía de película](/herramientas-ia/para/pelicula-de-proteccion).

## Lo que no hace esta página

No inventa el lema, no mide el vinilo y no da el carro por listo. El editor de esta semana, en la [nota de Nano Banana 3](/herramientas-ia/noticias/nano-banana-3), tampoco escribe el teléfono. El mensaje de “lo estoy cortando”, si ya está escrito, sale por [responder WhatsApp](/herramientas-ia/para/responder-whatsapp).
