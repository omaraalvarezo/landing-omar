---
title: La API de Gemini recorta el archivo
description: "El 23 nov 2026 la API de Gemini dejó pedir solo unas páginas, unas celdas o un tramo de audio o de video. Google dice que cobra los tokens de lo que el modelo mira. El post no abre un botón nuevo en el chat de la app."
published: 2026-11-30
edition: 2026-11-30
sourceDate: 2026-11-23
sourceName: Google
sourceUrl: https://blog.google/innovation-and-ai/technology/developers-tools/file-slicing-controls/
meaning: "Si no llamas a la API, este anuncio no cambia tu chat. Pegar un PDF en la app de Gemini sigue siendo otra superficie. No anotes un ahorro de tokens que tú no mediste."
tools:
  - gemini
para:
  - investigar-antes-de-vender
  - armar-una-propuesta
  - ferreterias
---

El post dice que los controles de recorte ya están en la API, en Google AI Studio y en la plataforma Gemini, junto con la carga nativa de archivos de Microsoft Office y de OpenDocument. Se pueden pasar PDF, documentos, diapositivas, hojas, audio y video, y pedir solo las páginas, las celdas, los tramos y las capas que hagan falta. Google dice que el contexto se queda en esa parte y que los tokens se cobran por lo que Gemini inspecciona. No publica un precio nuevo por millón de tokens.

El archivo se sube una vez con la Files API y su URI se reutiliza. El recorte funciona en todos los modelos Gemini 4. Los límites de tamaño y de páginas del archivo subido siguen vigentes. Si no mandas opciones, los documentos y las diapositivas salen como imágenes de página que conservan el diseño, y las hojas incluyen valores calculados, fórmulas y los nombres de todas las pestañas.

Sirve, según el post, para no convertir el archivo entero a texto en el computador de quien llama a la API. Un taller que solo abre la app no tiene, en esta página, un interruptor nuevo. Canvas, del mismo día, es el espacio al lado del chat. Está en la [nota de Canvas](/herramientas-ia/noticias/gemini-canvas). La [guía para investigar antes de vender](/herramientas-ia/para/investigar-antes-de-vender) sigue pidiendo la fuente que tú abriste.
