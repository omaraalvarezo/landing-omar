---
title: "IA para alquilar un vehículo"
description: "En un alquiler chico, la tarifa, el depósito y el daño los anota quien vio el carro, no el chat. WhatsApp da la tarifa de tu lista, ChatGPT redacta la reserva con ese dato y Notion guarda la salida y la devolución. No inventa un día, no cobra un rayón que nadie escribió y no publica la placa."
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
      - "Deja tres respuestas: horario de entrega, qué documentos pides y cómo reservar. La tarifa por día y el depósito salen de tu lista."
      - "Pide fechas, lugar de entrega y el vehículo que sí tienes. Si esa unidad no está libre, dilo. No ofrezcas otra sin mirar la lista."
      - "El cobro de un daño sale después de la devolución, con lo que una persona escribió. El saludo no trae ese monto."
      - "La confirmación de la reserva la manda una persona. Un borrador no aparta el carro."
  - tool: chatgpt
    steps:
      - "Pega fechas, vehículo, tarifa y depósito que tú pusiste. Pide el mensaje de reserva, de menos de 80 palabras."
      - "Si no escribiste un seguro, un kilometraje incluido o un recargo, el borrador no los agrega."
      - "La salida y la devolución van en frases aparte. El estado de la carrocería se copia de lo que ya anotaste, no de una foto descrita."
      - "Borra cualquier placa, documento o monto que no esté en el dato."
  - tool: notion
    steps:
      - "Una ficha por reserva: cliente, vehículo, fechas, tarifa, depósito, estado de salida, estado de devolución y cobro si ya existe."
      - "Los estados caben en pedido, apartada, entregada y devuelta. El estado lo cambia quien vio el carro."
      - "Un rayón se escribe en la salida o en la devolución, por la persona que lo vio. Una celda vacía no se llena con un chat."
      - "No guardes la foto del documento ni la placa completa en un campo que después se copie a un mensaje."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Una foto de un carro no corrige un dato viejo."
      - "Sube fotos de los vehículos que sí alquilas, sin placa completa."
      - "Pide la reseña al devolver, en otro mensaje, con el enlace del perfil."
      - "Contesta con el servicio que sí prestaste. No discutas un cobro de daño en público."
  - tool: photoroom
    steps:
      - "Fotografía el vehículo que sí vas a entregar, del ángulo que vas a publicar. No bajes la foto de otro anuncio."
      - "Quita el fondo solo si el carro se sigue viendo igual. Si la forma cambió, esa salida no se publica."
      - "Recorta la placa antes de exportar. No la tapes con un parche que parezca otra placa."
      - "No pegues la tarifa en la imagen. La tarifa vive en la lista de hoy."
prompts:
  - title: Reserva con la tarifa pegada
    text: "Eres el asistente de un alquiler de vehículos. Escribe un mensaje de reserva de máximo 80 palabras. Usa solo fechas, vehículo, tarifa y depósito que te pego. No agregues seguro, kilometraje ni recargo. No escribas una placa. Si una unidad no está en el dato, no la ofrezcas. Datos: [pegar]."
  - title: Acta de salida
    text: "Con estas notas de quien vio el carro, escribe un acta de salida de máximo 80 palabras. Copia solo los daños y el kilometraje que están en el dato. No completes una rayadura que no esté escrita. No pongas la placa. Notas: [pegar]."
  - title: Cobro de un daño ya anotado
    text: "Escribe un mensaje de máximo 60 palabras para informar un cobro de daño en la devolución. Usa solo el daño y el monto que te pego. Di que el dato se puede revisar si no coincide con lo que se anotó. No inventes otro daño. Datos: [pegar]."
  - title: Lo que no incluye la tarifa
    text: "Con esta lista de lo que sí incluye la tarifa del día, escribe tres frases de lo que no está incluido, solo si yo lo marqué. No agregues seguros ni conductores. No cambies el precio. Lista: [pegar]."
faqs:
  - q: ¿El chat puede calcular la tarifa de la semana?
    a: "Solo si tú pegaste la tarifa de cada día y pediste la suma con esos números. Si falta un día, el borrador no lo completa. Una tarifa de otro anuncio no entra."
  - q: ¿Una nota de la llamada deja cobrado el rayón?
    a: "No. Un resumen de llamada no es el acta. El daño se cobra cuando una persona lo escribió en la devolución y el monto está en tu lista. Si la celda está vacía, no hay cobro."
  - q: ¿Puedo publicar el carro con la placa?
    a: "No en esta guía. Photoroom limpia el fondo de una foto real y la placa se recorta. Si el carro se ve distinto, esa imagen no se publica."
  - q: ¿El perfil de Google aparta el vehículo?
    a: "No. El perfil lleva horario, dirección y fotos sin placa. La reserva la confirma una persona cuando la unidad está libre en la ficha."
related:
  - venta-de-carros-usados
  - talleres-de-carros
  - gruas
  - lavaderos-de-carros
  - cambio-de-aceite
---

El alquiler se traba en tres datos: la tarifa, el depósito y el estado del carro. Si uno no está escrito, el chat lo completa con un número que no es de tu lista.

## La reserva

WhatsApp da la tarifa y el depósito de hoy. ChatGPT redacta con las fechas y el vehículo que sí tienes. Notion no marca apartada si nadie vio que esa unidad está libre. Un resumen de una llamada no aparta el carro: la [nota del notetaker](/herramientas-ia/noticias/notion-notetaker) dice que las tareas salen de lo que ya se dijo, y una persona las confirma.

## La devolución

El rayón se escribe al salir y al volver. El cobro usa el monto que tú pegaste. Una celda vacía no se cobra. La foto del anuncio no lleva placa. Si el carro hay que recogerlo con grúa, el punto y la hora están en la [guía de grúas](/herramientas-ia/para/gruas), no en esta reserva.

## Lo que no hace esta página

No firma el contrato, no verifica un documento y no decide un daño. Si vendes el carro en vez de alquilarlo, sigue en la [guía de carros usados](/herramientas-ia/para/venta-de-carros-usados).
