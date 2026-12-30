---
title: "IA dental: la cita no diagnostica"
description: "Atender un consultorio dental con IA pide el horario y el servicio de hoy. El chat no diagnostica, no receta y no confirma un tratamiento. WhatsApp responde la cita, ChatGPT redacta con lo que tú escribiste y Notion anota el turno."
published: 2026-12-28
updated: 2026-12-30
tools:
  - whatsapp-business
  - chatgpt
  - notion
  - google-business-profile
  - calendly
guides:
  - tool: whatsapp-business
    steps:
      - "Deja tres respuestas: horario, servicios que sí ofreces y cómo se agenda. El precio sale de tu lista, no de un síntoma."
      - "Pide el nombre, el motivo de la cita y el día. No nombres un tratamiento ni un medicamento si nadie vio a la persona."
      - "Si el mensaje describe un dolor, pide que llame o que venga. No completes un diagnóstico con lo que el chat imagine."
      - "El recordatorio sale el día anterior, con la hora ya confirmada. No ofrezcas un tratamiento extra."
  - tool: chatgpt
    steps:
      - "Pega el horario, los servicios y los precios de hoy. Pide un WhatsApp de menos de 70 palabras para confirmar la cita."
      - "Si un servicio no está en la lista, el borrador lo deja entre corchetes. No le pidas que arme un plan de tratamiento."
      - "El precio lo escribes tú. Si no lo pegaste, el texto tiene que decir que está por definir."
      - "Borra cualquier diagnóstico, medicamento o plazo que no hayas escrito tú."
  - tool: notion
    steps:
      - "Una ficha por cita: nombre, motivo escrito por la persona, hora, servicio de tu lista y estado."
      - "Los estados caben en pedida, confirmada, en consulta y lista. El estado lo cambia quien vio la agenda."
      - "Un tratamiento vacío no se llena con un chat. El procedimiento no entra porque el texto lo sugirió."
      - "Antes de mandar el recordatorio, mira la hora. Si el cupo no está confirmado, el WhatsApp no dice listo."
  - tool: google-business-profile
    steps:
      - "Revisa hoy horario, dirección y teléfono. Un mensaje de un síntoma no corrige un dato viejo."
      - "Sube fotos del consultorio. Sin el rostro de un paciente si no hay permiso."
      - "Pide la reseña después de la cita, en otro mensaje, con el enlace del perfil."
      - "Contesta una reseña sin contar el caso clínico. No diagnostiques en público."
  - tool: calendly
    steps:
      - "Deja un tipo de evento para la cita de valoración, con la duración que tú defines. El tratamiento no se agenda solo."
      - "Conecta el calendario que sí usas. El plan gratis, leído el 28 dic 2026, deja un tipo de evento y un calendario."
      - "El recordatorio de Calendly no reemplaza el WhatsApp si el paciente escribe por ahí. Los dos tienen que decir la misma hora."
      - "No pegues la historia clínica en la página de reserva. El motivo lo anota el consultorio."
prompts:
  - title: Cita sin diagnóstico
    text: "Eres el asistente de un consultorio dental. Escribe un WhatsApp de máximo 55 palabras para confirmar una cita. Usa solo el nombre, el día y el servicio que te pego. No nombres un tratamiento ni un medicamento. Si falta un dato, déjalo entre corchetes. Datos: [pegar]."
  - title: El dolor no se diagnostica
    text: "La persona escribió que le duele una muela. Responde en máximo 40 palabras pidiendo que llame o que venga, y diciendo que el consultorio lo confirma. No nombres una causa ni un medicamento. Mensaje: [pegar]."
  - title: Recordatorio sin extra
    text: "Escribe un recordatorio de máximo 40 palabras con el nombre y la hora ya confirmada. No ofrezcas otro tratamiento. No pidas reseña en el mismo mensaje. Datos: [pegar]."
  - title: Pedido de reseña aparte
    text: "Escribe un mensaje de máximo 35 palabras para pedir la reseña después de la cita. Usa solo el nombre y el enlace del perfil. No cuentes el caso. Datos: [pegar]."
faqs:
  - q: ¿El chat puede decir qué tratamiento necesita?
    a: "No. El tratamiento lo indica quien atiende en el consultorio. Un síntoma escrito no es una valoración. Si la celda está vacía, el mensaje no arma un plan por su cuenta."
  - q: ¿Puedo confirmar un medicamento por WhatsApp?
    a: "No desde esta guía. Un medicamento lo indica quien atiende. El chat no receta."
  - q: ¿Calendly reemplaza la agenda del consultorio?
    a: "Puede tomar la hora de una valoración si ya conectaste el calendario. El servicio y el precio los confirma una persona. El plan gratis, el 28 dic 2026, deja un tipo de evento."
  - q: ¿El perfil de Google confirma que la cita ya quedó?
    a: "No. El horario, la dirección y el teléfono se revisan en el perfil. El estado de la cita vive en la ficha, no en la reseña."
  - q: ¿Puedo pegar la historia del paciente en ChatGPT?
    a: "No. Pega el horario, el servicio y el precio de tu lista. El nombre, el teléfono y el síntoma no hacen falta para el borrador de la cita."
related:
  - atender-clientes
  - responder-whatsapp
  - cobrar
  - droguerias
  - veterinarias
---

El consultorio se traba cuando el primer mensaje ya nombra un tratamiento. La persona escribió un dolor y el chat completó una causa, un medicamento y un precio que nadie valoró.

## La cita

WhatsApp pide el nombre, el motivo y el día. El precio sale de tu lista. ChatGPT redacta con eso. Notion no marca confirmada si la hora no está escrita. Calendly, si ya está en la ficha, toma la hora de la valoración.

## Lo que no hace esta página

No diagnostica, no receta y no confirma un tratamiento. El monto, si ya está en tu lista, sigue en la [guía para cobrar](/herramientas-ia/para/cobrar). El aviso de la cita, con las manos ocupadas, está en [responder WhatsApp](/herramientas-ia/para/responder-whatsapp). Si el local es una droguería y no un consultorio, sigue en la [guía de droguerías](/herramientas-ia/para/droguerias).
