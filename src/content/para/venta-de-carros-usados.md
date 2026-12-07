---
title: "IA para vender carros usados con foto real"
description: "Vender un carro usado se daña cuando el kilometraje, el precio o la foto no son de ese carro. ChatGPT redacta la ficha con lo que pegas, remove.bg limpia la foto real y Notion guarda el dato. Una persona confirma el número antes de publicarlo. No inventa un dueño ni un historial."
published: 2026-10-26
updated: 2026-11-18
tools:
  - chatgpt
  - remove-bg
  - whatsapp-business
  - notion
  - canva
  - google-business-profile
guides:
  - tool: chatgpt
    steps:
      - "Pega la ficha del carro que sí está en el lote: año, kilometraje, precio y lo que ya revisaste."
      - "Si falta el kilometraje o un papel, el borrador lo deja entre corchetes. No lo inventa."
      - "Pide el mensaje de WhatsApp y el texto del aviso por separado. No agregues una garantía que no das."
      - "No afirmes que el carro no tiene choques si ese dato no está en la ficha."
  - tool: remove-bg
    steps:
      - "Usa una foto del carro que vas a vender, del ángulo que ya tomaste. No bajes la foto de otro aviso."
      - "Quita el fondo y compara forma, color y placa con el original. La placa no debe publicarse si no vas a mostrarla."
      - "Si el carro se ve como otro, descarta esa salida. La previsualización no es la foto final."
      - "El precio no va en la imagen. Vive en la ficha, porque puede cambiar."
  - tool: whatsapp-business
    steps:
      - "La respuesta rápida lleva horario, dirección y cómo apartar una visita. No confirma el carro vendido."
      - "Manda la ficha y la foto ya revisada. No mandes una imagen parecida."
      - "La prueba de ruta la agenda una persona. El mensaje no promete un crédito."
      - "Cuenta los mensajes de servicio si automatizas. La tarifa de Meta no va incluida en la herramienta."
  - tool: notion
    steps:
      - "Una ficha por carro: precio, kilometraje, papeles que sí tienes y estado de la venta."
      - "Si el carro se vendió, márcalo el mismo día. El aviso viejo no puede seguir diciendo que está."
      - "El siguiente contacto queda escrito. Sin fecha, no hay seguimiento."
      - "No uses la ficha como contrato. El papel lo ves tú."
  - tool: canva
    steps:
      - "Arma el aviso con la foto ya revisada y el precio de la ficha de hoy."
      - "Poco texto: año y el dato que sí quieres mostrar. Sin un precio tachado de la semana pasada."
      - "No tapes la placa con un parche si el resto de la foto es de otro carro."
      - "Exporta el tamaño de la red donde lo vas a publicar."
  - tool: google-business-profile
    steps:
      - "El perfil dice que vendes usados, el horario y la dirección. No es el inventario completo."
      - "Sube fotos del lote con permiso. Sin la placa si decidiste no mostrarla."
      - "Pide la reseña después de la entrega, con el enlace. No la redactes tú."
      - "Una reseña no corrige un kilometraje. Eso se corrige en la ficha, antes de publicar."
prompts:
  - title: Ficha para el aviso
    text: "Escribe un aviso de carro usado de máximo 70 palabras usando solo estos datos: año, kilometraje, precio y lo que ya está revisado. Si falta un dato, déjalo entre corchetes. No inventes historial de choques, dueños ni una garantía. No pongas la placa. Datos: [pegar]."
  - title: Respuesta de WhatsApp
    text: "Responde en máximo 55 palabras a este interesado en un carro usado. Usa solo la ficha que te pego. Si pide un descuento o un crédito, di que lo confirma el negocio. No cambies el precio ni el kilometraje. Ficha: [pegar]. Mensaje: [pegar]."
  - title: Seguimiento de la visita
    text: "Escribe un seguimiento de máximo 45 palabras después de una visita para ver un carro usado. Recuerda el carro en una frase y pregunta qué dato falta para decidir. No bajes el precio ni digas que otro cliente lo va a apartar si no te lo escribí. Carro: [pegar]."
  - title: Aviso de vendido
    text: "Escribe un texto de máximo 25 palabras para bajar un aviso porque el carro ya se vendió. No ofrezcas otro carro que no esté en el dato y no dejes el precio anterior. Dato: [pegar]."
faqs:
  - q: ¿Puedo usar la foto de un carro parecido si el mío está sucio?
    a: "No. La foto es del carro que vas a entregar. remove.bg puede quitar el fondo de esa foto. Si el resultado parece otro vehículo, no se publica. Canva no fabrica el kilometraje."
  - q: ¿El chat puede completar el kilometraje que no anoté?
    a: "No. Si no está en la ficha, el aviso lo deja pendiente. Inventar el número es publicar un dato falso. La herramienta no vio el tablero."
  - q: ¿Esta página reemplaza el trámite?
    a: "No. Ordena el texto, la foto y el seguimiento. Los papeles, el peritaje y el crédito los ve una persona. El perfil de Google no es el contrato."
  - q: ¿El estudio de fin de año me dice cuántos carros voy a vender?
    a: "No. La nota de Meta del 22 oct 2026 trae hábitos de compra de una encuesta de Ipsos, con trabajo de campo en noviembre de 2025. No es tu pronóstico. Sirve para cuidar la foto del carro que sí tienes."
related:
  - venta-de-repuestos
  - llanterias
  - talleres-de-carros
  - contenido-para-redes
---

El aviso de un usado se cae por tres datos: el kilometraje, el precio y la foto. Si uno no es de ese carro, el resto no salva la publicación.

## La ficha

Notion guarda año, kilometraje, precio y papeles que sí tienes. ChatGPT solo reordena eso. Un hueco se ve. No se rellena con un número creíble.

## La foto

El 26 oct 2026 la portada de remove.bg nombraba los avisos de carros entre los usos de quitar el fondo. El 7 dic 2026 esa dirección responde 301 y abre el quitafondos de Canva. La foto tiene que ser del carro del lote. Si al limpiar el fondo el vehículo se ve distinto, esa salida no sale. El plan de octubre ya no está en esa página: el corte nuevo está en la [ficha del directorio](/herramientas-ia/remove-bg). Canva monta el aviso con el precio de hoy.

## El mensaje

WhatsApp manda la ficha, no una imagen parecida. La visita la confirma una persona. El cobro del mensaje de servicio está en la [nota de WhatsApp](/herramientas-ia/noticias/whatsapp-mensajes-de-servicio).

## Noviembre

La [nota de Meta](/herramientas-ia/noticias/compras-fin-de-ano-en-mexico) dice, con el estudio de Ipsos, que en México el 70% de esos compradores planeaba empezar las compras de fin de año en noviembre. El campo fue en noviembre de 2025. No es una cuota de tu lote. Sí es una razón para que el aviso que ya está publicado tenga el precio y la foto de ahora.

## Lo que no hace esta página

No tasa, no hace el traspaso y no promete un crédito. Si el negocio es el repuesto y no el carro, sigue en la [guía de repuestos](/herramientas-ia/para/venta-de-repuestos). Si es la llanta, sigue en la [guía de llanterías](/herramientas-ia/para/llanterias).
