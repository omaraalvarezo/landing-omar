---
titulo: "Rutina editorial del directorio de IA"
tipo: decision
dominio: [seo, copy, conversion]
tags: [directorio, contenido, newsletter, seo]
fuentes:
  - "[[wiki/decisiones/directorio-herramientas-ia]]"
creado: 2026-10-16
actualizado: 2026-12-28
---

# Rutina editorial del directorio de IA

Las guías de `/herramientas-ia` se publican agregando un Markdown en `src/content/`. El build
las vuelve índice, ficha, sitemap, RSS y `llms.txt`. No hay panel y no se toca Wompi.

## Qué publica el agente

| Día | Pieza | Carpeta | Comando |
|---|---|---|---|
| Lunes | Edición de noticias, cerca de cinco notas | `src/content/noticias/` | `npm run content:new:noticias` |
| Miércoles | Herramienta de la semana, con patrocinador solo si hay datos | `src/content/semana/` | `npm run content:new:semana` |
| En la semana | Un paquete de prompts o una comparativa y su página de alternativas | `prompts/`, `comparar/`, `alternativas/` | `content:new:prompts`, `content:new:comparar`, `content:new:alternativas` |
| En la semana | De tres a cinco páginas “IA para una tarea”, solo si el texto trae datos propios | `src/content/para/` | `npm run content:new:para` |
| Al cierre del mes | Tendencias, sin conteos de redes que nadie midió | `src/content/tendencias/` | `npm run content:new:tendencias` |
| Cuando haya una fuente | Un caso real | `src/content/casos/` | `npm run content:new:casos` |

El archivo nace con `draft: true`. No entra al sitio. Se publica al quitar `draft`, completar
el cuerpo y pasar `npm run content:check`.

## Cómo se escribe

- El primer párrafo visible es la respuesta. En estas plantillas ese párrafo es `description`. Si pasa de 155 caracteres, la meta description usa las primeras frases completas que quepan; el párrafo de la página no se recorta.
- Cada pieza lleva `published`. Si hay un anuncio, `sourceDate` es el día de la fuente, no el día en que el agente la leyó.
- Una cifra solo entra si está en la página enlazada. Al lado va de quién es. No se convierte en una promesa para otra empresa.
- Se resume con palabras propias. Una cita corta alcanza. No se copian imágenes ni párrafos.
- Las herramientas que se nombran tienen que existir en `src/data/tools.json`. El enlace interno usa el slug.
- Una noticia enlaza la guía “para” que le corresponde. La ficha de la herramienta muestra esas notas al revés.
- Precios de un tercero se fechan. Si la fuente no trae el precio, el campo dice que no está publicado.
- No se publica en TikTok, Instagram, X ni LinkedIn de Omar sin un pedido explícito de esa pieza.

## Fuentes de la edición del 28 dic 2026

Esas notas están en el repositorio. La siguiente edición vuelve a abrir la página, no el resumen:

- Anthropic, 21 dic 2026: `https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6`
- OpenAI, notas de lanzamiento abiertas el 28 dic 2026, entradas del 22 y del 23 dic: `https://help.openai.com/en/articles/6825453-chatgpt-release-notes`
- OpenAI, ChatGPT para Word, ayuda abierta el 28 dic 2026: `https://help.openai.com/en/articles/20001526-chatgpt-for-word`
- OpenAI, ChatGPT para Excel, ayuda abierta el 28 dic 2026: `https://help.openai.com/en/articles/20001063-chatgpt-for-excel-and-google-sheets`
- OpenAI, ChatGPT para PowerPoint, ayuda abierta el 28 dic 2026: `https://help.openai.com/en/articles/20001242-chatgpt-for-powerpoint`
- OpenAI, generación de sonido, ayuda abierta el 28 dic 2026: `https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex`
- OpenAI, el dot y las reuniones, ayuda abierta el 28 dic 2026: `https://help.openai.com/en/articles/20001530-getting-started-with-your-dot`
- Meta, 21 dic 2026: `https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/`
- Meta LatAm, 22 dic 2026: `https://about.fb.com/ltam/news/2026/12/muse-network-conecta-tus-muses-y-hagan-mas-juntos/`
- Meta LatAm, actualización del 5 nov 2026 sobre Muse en México: `https://about.fb.com/ltam/news/2026/09/presentamos-muse-el-primer-agente-de-ia-personal-del-mundo-creado-para-todos/`
- Canva, Cora, página abierta el 28 dic 2026: `https://www.canva.com/es_co/canva-ia/`
- Canva, anuncio de Cora del 8 dic 2026, reabierto el 28 dic: `https://www.canva.com/newsroom/news/cora-ai-creative-partner/`
- Calendly, portada y precios en español abiertos el 28 dic 2026: `https://calendly.com/` y `https://calendly.com/es/pricing`
- Quillbot, portada y Premium en español abiertos el 28 dic 2026: `https://quillbot.com/es` y `https://quillbot.com/es/premium`
- Quillbot, Premium en inglés abierto el 28 dic 2026: `https://quillbot.com/premium`
- Mailchimp, portada y precios abiertos el 28 dic 2026: `https://mailchimp.com/` y `https://mailchimp.com/pricing/marketing/`
- WhatsApp Business, portada abierta el 28 dic 2026: `https://whatsappbusiness.com/`

En las apps de Claude, Opus 5.6 y Sonnet 5.6 están en todos los planes de pago. El plan gratis tiene Sonnet 5.6 por defecto. Los dólares del anuncio son de la API. El complemento de Office está en todos los planes, incluido Free, y el despliegue es gradual. Google Sheets no entra en el historial compartido. El sonido pide un plan de pago, web o escritorio, y razonamiento alto en Work. El dot en reuniones sale en Business y Enterprise, en macOS. Muse Network llega donde Muse ya está. La nota de LatAm no nombra a Colombia. La actualización del 5 nov dice que Muse ya está en México.

Se abrieron y no se usaron como nota de pyme: ChatGPT for Financial Services del 22 dic, porque es para instituciones financieras; Claude Projects del 22 dic, porque el changelog deja un párrafo corto de beta en Pro, Max y Ultra; Connected Apps de Gemini en India del 22 dic, porque el despliegue es de India; SynthID en el blog de Japón del 23 dic, porque la verificación en la app de Gemini ya existía; Voyager y GPT-Ada del 21 dic, porque el acceso es de un programa para socios; el Q&A de post-entrenamiento de Gemini del 22 dic, porque no cambia la app del local; Microsoft Copilot con Opus 5.6 del 22 dic, porque la disponibilidad cambia por región y organización; Holded, porque la página de precios habla de Verifactu y de modelos de la AEAT; Typeform, porque la misma página de precios muestra dos juegos de dólares; Kling, Leonardo, Magnific y Suno, que en ediciones anteriores no dejaron un plan claro o no coincidieron.

`https://www.canva.com/es_co/precios/` respondió 403. No hay un precio nuevo de Canva. `https://www.canva.com/es_co/canva-ia/` también respondió 403 a curl y abrió Cora en el lector. `https://quillbot.com/es` respondió 403 a curl y abrió en el lector. `https://www.remove.bg/` redirige a Canva y respondió 403. `https://www.siigo.com/precios/` sigue en 404. Los pesos de Siigo siguen en `https://www.siigo.com/precios-siigo/`. `https://blog.whatsapp.com/say-it-at-the-right-time-with-scheduled-messages` respondió 400 a un cliente automático y abrió con la nota del 25 nov todavía publicada. No se cambió la URL. De los enlaces https revisados, ninguno respondió 404 salvo esa URL vieja de precios de Siigo, que el directorio no usa. Los 403 se trataron como bloqueo de bot.

## Fuentes de la edición del 21 dic 2026

Esas notas están en el repositorio. La siguiente edición vuelve a abrir la página, no el resumen:

- OpenAI, 18 dic 2026: `https://openai.com/index/introducing-gpt-live-1-2`
- OpenAI, notas de lanzamiento abiertas el 21 dic 2026, entradas del 14 al 18 dic: `https://help.openai.com/en/articles/6825453-chatgpt-release-notes`
- OpenAI, Chat y Work juntos, ayuda abierta el 21 dic 2026: `https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt`
- OpenAI, post de Work con actualización del 14 dic 2026: `https://openai.com/index/chatgpt-for-your-most-ambitious-work/`
- Google, 16 dic 2026: `https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/`
- Google, 18 dic 2026: `https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/`
- Google, 14 dic 2026, abierto para el corte del agente y de Live: `https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/`
- Anthropic, 17 dic 2026: `https://claude.com/resources/articles/talk-instead-of-type`
- Anthropic, changelog del 17 dic 2026: `https://claude.com/changelog/dictate-with-quick-write`
- Siigo Colombia, precios abiertos el 21 dic 2026: `https://siigo.com/precios-siigo/`
- Alegra Colombia, precios abiertos el 21 dic 2026: `https://www.alegra.com/colombia/precios/`
- Chatbase, portada y precios abiertos el 21 dic 2026: `https://www.chatbase.com/` y `https://www.chatbase.com/pricing`
- Wati, portada y precios abiertos el 21 dic 2026: `https://www.wati.io/` y `https://www.wati.io/pricing/`
- Krisp, portada y precios abiertos el 21 dic 2026: `https://krisp.ai/` y `https://krisp.ai/pricing/`

El post de Live 1.2 deja el video en Plus, Pro, Business y Enterprise. La ayuda del mismo día nombra Plus y Pro para compartir cámara o pantalla. No se eligió una de las dos frases. Chat y Work juntos, en la ayuda abierta el 21 dic, están en Pro y Business, se despliegan en Plus y en Enterprise son beta. El post del 14 dic nombra Plus, Pro y Business. El agente nuevo de Gemini, el 14 dic, arranca en Estados Unidos, Canadá, Australia y Corea del Sur: no se publicó como nota de pyme en Colombia. Live sí entra al celular. Gemini Decision 2, Titanium y Helium como API no se usaron de nota aparte: Helium sí, porque entra a la app. Claude Conjectures y los bloqueos de investigación de Anthropic no cambian el chat del local. Notion Custom Blocks, el 16 dic, dejó un párrafo corto: no alcanzó para una nota. ChatGPT for Marketing, del 18 dic, dice que la disponibilidad cambia por plan y región: no se publicó. Skydive, del 14 dic, queda fuera de la EEE, el Reino Unido y Suiza para Pro.

`https://www.chatbase.co` redirige a `https://www.chatbase.com/`. En la vista anual, Hobby muestra 32 dólares al mes con 40 tachado. Wati cobra Growth a 64 dólares al mes, por trimestre. Krisp muestra Core a 16 y 8 dólares por usuario al mes: no se separó cuál es el mes y cuál es el año. Suno no se agregó: la portada y la página de precios no coinciden en el cupo gratis ni en el modelo. Leonardo y Magnific respondieron 403. Kling redirige de `klingai.com` a `kling.ai` y no se agregó esta semana.

`https://blog.whatsapp.com/say-it-at-the-right-time-with-scheduled-messages` respondió 400 a un cliente automático y abrió con la nota del 25 nov todavía publicada. No se cambió la URL. De los enlaces https revisados, ninguno respondió 404. Los 403 se trataron como bloqueo de bot.

## Fuentes de la edición del 14 dic 2026

Esas notas están en el repositorio. La siguiente edición vuelve a abrir la página, no el resumen:

- Google, 8 dic 2026: `https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/`
- Google, 9 dic 2026: `https://blog.google/innovation-and-ai/products/gemini-notebook/better-quality-speed-gemini-notebook/`
- Google, 10 dic 2026: `https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/`
- Google, 10 dic 2026: `https://blog.google/innovation-and-ai/products/gemini-app/connected-apps/`
- OpenAI, 11 dic 2026: `https://openai.com/index/introducing-gpt-6-3-astra/`
- OpenAI, notas de lanzamiento abiertas el 14 dic 2026, entradas del 8 al 11 dic: `https://help.openai.com/en/articles/6825453-chatgpt-release-notes`
- OpenAI, changelog de la API, 11 dic 2026: `https://developers.openai.com/api/docs/changelog`
- Meta, 10 dic 2026: `https://about.fb.com/br/news/2026/12/coloque-o-trabalho-em-dia-e-faca-seu-negocio-crescer-com-o-muse-para-pmes/`
- Photoroom, pestaña Yearly abierta el 14 dic 2026: `https://www.photoroom.com/pricing`
- Siigo Colombia, portada y precios abiertos el 14 dic 2026: `https://www.siigo.com/` y `https://siigo.com/precios-siigo/`
- Krea, portada y precios abiertos el 14 dic 2026: `https://www.krea.ai/` y `https://www.krea.ai/pricing`
- tl;dv, portada y precios abiertos el 14 dic 2026: `https://tldv.io/` y `https://tldv.io/pricing`

`https://www.siigo.com/precios/` respondió 404. Los pesos salen de `https://siigo.com/precios-siigo/`. En Facturación electrónica PRO la página dice a la vez que incluye el plan de 1500 documentos y que el tope es de 500. No se eligió una de las dos cifras. `https://klingai.com/pricing` respondió 200 y el texto visible no dejó un plan. `https://www.magnific.com/` y `https://leonardo.ai/` respondieron 403. No se agregaron. Las tarjetas de Krea muestran cifras distintas de la FAQ: la ficha cita la FAQ, que dice que esos montos son de lista, antes del descuento.

Se abrieron y no se usaron como nota de pyme: comprar merchandising de ChatGPT Images del 10 dic, porque el pedido es solo en Estados Unidos; los resultados de laboratorio y las citas médicas del 9 dic, porque salen para cuentas de Estados Unidos; el plugin de bienes raíces del 8 dic, porque no cambia el taller; el comunicado de criptografía del 5 dic y el informe de riesgo de Anthropic del 10 dic, porque no son una herramienta del local; la reconstrucción de moléculas del 10 dic; el trabajo de Mazda con Astra del 9 dic, porque es diseño de una pieza en Siemens NX y no una orden de un taller; las apps conectadas de Gemini del 10 dic, porque los conectores nuevos no atienden el WhatsApp del negocio; y Gemini Transcribe 1 del 10 dic, porque el corte útil para una pyme no está en la app como una transcripción de la llamada del cliente, y los 1.000 términos y las 8 horas son de la API.

`https://www.remove.bg/` sigue abriendo el quitafondos de Canva (`remove_bg_sunsetting`). La ficha del directorio ya apunta a esa página de Canva. `https://blog.whatsapp.com/say-it-at-the-right-time-with-scheduled-messages` respondió 400 a un cliente automático y abrió en un navegador con la nota del 25 nov todavía publicada. No se cambió la URL. De los enlaces https revisados, ninguno respondió 404. Los 403 se trataron como bloqueo de bot.

## Fuentes de la edición del 7 dic 2026

Esas notas están en el repositorio. La siguiente edición vuelve a abrir la página, no el resumen:

- OpenAI, 2 dic 2026: `https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/`
- OpenAI, notas de lanzamiento abiertas el 7 dic 2026, entradas del 1 al 4 dic: `https://help.openai.com/en/articles/6825453-chatgpt-release-notes`
- Google, 2 dic 2026: `https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/`
- Google, 1 dic 2026: `https://blog.google/products-and-platforms/platforms/android/android-drop-december-2026/`
- Notion, 1 dic 2026: `https://www.notion.com/releases/2026-12-01`
- Meta, 3 dic 2026: `https://about.fb.com/br/news/2026/12/muse-o-agente-pessoal-de-ia-da-meta-chega-ao-brasil/`
- Fathom, portada y precios abiertos el 7 dic 2026: `https://www.fathom.ai/` y `https://www.fathom.ai/pricing`
- Leadsales, portada y precios abiertos el 7 dic 2026: `https://leadsales.io/` y `https://leadsales.io/precios/`
- Alegra Colombia, portada y precios abiertos el 7 dic 2026: `https://www.alegra.com/colombia/` y `https://www.alegra.com/colombia/precios/`
- Kommo, precios abiertos el 7 dic 2026: `https://www.kommo.com/buy/tariff/`

`https://www.kommo.com/pricing/` responde 301 y abre `/buy/tariff/`. En esa página siguen Base 25, Advanced 35 y Pro 45 dólares por usuario al mes, con un mínimo de 6 meses. `https://www.remove.bg/` y `https://www.remove.bg/pricing` responden 301 hacia Canva (`remove_bg_sunsetting`). No se republica el plan de octubre. Canva respondió 403 a un cliente automático: no hay un precio nuevo del quitafondos. La FAQ de la portada de Alegra Colombia dice 10 por ciento anual y unos montos al mes que no coinciden con la página de precios. Los pesos de la ficha salen de `https://www.alegra.com/colombia/precios/`: Facturación Emprendedor 17.900 al mes y Contabilidad Emprendedor 74.900 al mes. El 25 por ciento anual es para un usuario nuevo, el primer año. Los pesos mexicanos de Leadsales salen de la FAQ de precios, mes a mes: Básico 2.362,92 (97 dólares), Profesional 3.239,88 (133) y Avanzado 6.016,92 (247). El pago anual ahorra 20 por ciento, dicho en esa FAQ. La página de precios de Fathom sigue mostrando los pares juntos. El título dice planes desde 15 dólares al mes. No se separó cuál número es el mes y cuál es el año.

Se abrieron y no se usaron como nota de pyme: el chequeo de impuestos de ChatGPT del 3 dic, porque el despliegue es para cuentas de Estados Unidos y no cambia la factura de un local; las predicciones de Composer del 4 dic, porque son el siguiente mensaje sugerido en el chat y no una herramienta del negocio; y Muse Charm, del 3 dic (`https://about.fb.com/news/2026/12/meet-muse-charm-the-on-the-go-device-made-just-for-your-muse/`), porque es un aparato de 299 dólares, para mayores de 18 años en Estados Unidos, y no el agente que atiende el taller. `https://klingai.com/pricing` se abrió y no dejó texto de planes.

`https://business.google.com`, con un navegador, sigue llegando al perfil (`/us/business-profile/`, que responde 200). Un cliente sin cabeceras de navegador cayó en una página de soporte. No se cambió la URL del directorio. `https://gemini.google.com` responde 200 con curl. Los 403 de Claude.ai, Perplexity, Midjourney, Canva, ManyChat, Lovable, Gamma, LanguageTool, DeepL, Make, Otter, Shopify y Acelera Pyme se trataron como bloqueo de bot, no como enlace roto. De 192 enlaces https revisados en `tools.json` y en `src/content`, ninguno respondió 404.

## Fuentes de la edición del 30 nov 2026

Esas notas están en el repositorio. La siguiente edición vuelve a abrir la página, no el resumen:

- OpenAI, notas de lanzamiento abiertas el 30 nov 2026, entrada del 23 nov: `https://help.openai.com/en/articles/6825453-chatgpt-release-notes`
- Google, 23 nov 2026: `https://blog.google/innovation-and-ai/products/gemini-app/gemini-canvas-tasks/`
- Google, 23 nov 2026: `https://blog.google/innovation-and-ai/technology/developers-tools/file-slicing-controls/`
- WhatsApp, 25 nov 2026: `https://blog.whatsapp.com/say-it-at-the-right-time-with-scheduled-messages`
- Meta, página fechada el 23 y el 24 nov 2026: `https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/`
- Metricool, portada y precios abiertos el 30 nov 2026: `https://metricool.com/` y `https://metricool.com/pricing/`
- Kommo, portada y precios abiertos el 30 nov 2026: `https://www.kommo.com/` y `https://www.kommo.com/pricing/`
- Brevo, portada y precios abiertos el 30 nov 2026: `https://www.brevo.com/` y `https://www.brevo.com/pricing/`

`https://www.kommo.com/buy/` respondió 500. Los dólares salen de `https://www.kommo.com/pricing/`, que sí abrió: Base 25, Advanced 35 y Pro 45 dólares por usuario al mes, con un mínimo de 6 meses. La página de precios de Brevo no dejó un monto en euros ni en dólares en el texto leído. Metricool muestra dólares y euros, y dos pestañas: Annual (ahorro de hasta el 24 por ciento, precio por mes) y Monthly. Los dólares de la ficha salen de esas dos pestañas.

Se abrieron y no se usaron como nota de pyme: Shirudo, de OpenAI y Cisco, el 23 nov 2026 (`https://openai.com/index/introducing-shirudo/`), porque protege Linux y no cambia el chat de un local; los posts de ejemplos con Hydrogen y Neon (23 y 24 nov), porque no anuncian un acceso nuevo; y el cierre bursátil de Anthropic, que la sala de prensa seguida el 30 nov no actualiza con un producto de chat posterior al 9 nov. La eSIM de viaje de WhatsApp, del 26 nov (`https://blog.whatsapp.com/stay-connected-on-whatsapp-when-you-travel`), no cambia el mensaje del negocio.

Enlaces revisados el 30 nov 2026: 169 URL https de `tools.json` y de `src/content`. Ninguna respondió 404. Los 403 de Claude.ai, Perplexity, Midjourney, Canva, ManyChat, Lovable.dev, Gamma, LanguageTool (ayuda), DeepL (ayuda), Adobe, Make, Otter, Shopify (ayuda) y la portada de Acelera Pyme se trataron como bloqueo de bot, no como enlace roto. `https://docs.lovable.dev/introduction` redirige a `https://docs.lovable.dev/introduction/welcome` y la ficha quedó en esa URL. `https://www.deepl.com` sigue abriendo y cae en `/en` según el idioma. `https://business.google.com` sigue abriendo el perfil.

## Fuentes de la edición del 23 nov 2026

Esas notas están en el repositorio. La siguiente edición vuelve a abrir la página, no el resumen:

- Google, 16 nov 2026: `https://blog.google/innovation-and-ai/products/gemini-app/updated-controls/`
- OpenAI, notas de lanzamiento abiertas el 23 nov 2026, entradas del 18 y del 20 nov: `https://help.openai.com/en/articles/6825453-chatgpt-release-notes`
- Google, 18 nov 2026: `https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/`
- Google, 19 nov 2026: `https://blog.google/innovation-and-ai/products/gemini-app/computer-use-mac/`
- Anthropic, 20 nov 2026, abierto y no usado como nota de pyme porque no cambia el chat: `https://www.anthropic.com/news/ipo-close`
- Anthropic, 9 nov 2026, reabierto para la comparativa: `https://www.anthropic.com/claude-fable-and-mythos-5-2`
- Claude, ayuda de idioma con fecha 23 oct 2026, abierta el 23 nov 2026: `https://support.claude.com/en/articles/10769299-how-to-use-claude-in-your-preferred-language`
- Ideogram, portada abierta el 23 nov 2026: `https://ideogram.ai/`
- OpusClip, portada y precios abiertos el 23 nov 2026: `https://www.opus.pro/` y `https://www.opus.pro/pricing`
- Runway, portada y precios abiertos el 23 nov 2026: `https://runway.com/` y `https://runway.com/pricing`

`https://ideogram.ai/pricing` respondió 403 a un cliente automático (bloqueo de bot). No se publicó el monto de Plus, Pro ni Team. Las tarifas de video por segundo salen de la portada, que las fecha al 23 nov 2026. `https://klingai.com/pricing` respondió 200, pero el texto visible no dejó un plan de suscripción claro: no se agregó Kling. `https://runwayml.com/pricing` redirige a `https://runway.com/pricing`.

Enlaces que seguían respondiendo y quedaron en la URL de destino: la ayuda de idioma de Claude, Lyro de Tidio (`/ai-agent/`), Copilot para personas, el alojamiento de n8n, el español de ElevenLabs (`/languages` caía en la página general) y las dos ayudas de Sidekick. La ayuda de Sidekick del 23 nov 2026 ya incluye el navegador del celular. Los 403 de Canva, Adobe, Gamma, ManyChat, Midjourney, Perplexity, Make, Claude.ai y centros de ayuda similares se trataron como bloqueo de bot, no como enlace roto. `https://business.google.com` sigue abriendo el perfil.

## Fuentes de la edición del 16 nov 2026

Esas notas están en el repositorio. La siguiente edición vuelve a abrir la página, no el resumen:

- OpenAI, 10 nov 2026: `https://openai.com/index/introducing-businesses-chatgpt`
- OpenAI, ayuda de Business Hub, abierta el 16 nov 2026: `https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt`
- OpenAI, 13 nov 2026: `https://openai.com/index/introducing-chatgpt-wallet`
- Google, 12 nov 2026: `https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/`
- Google, 10 nov 2026: `https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/`
- Anthropic, 9 nov 2026: `https://www.anthropic.com/claude-fable-and-mythos-5-2`
- LanguageTool, portada y premium abiertas el 16 nov 2026: `https://languagetool.org/` y `https://languagetool.org/premium`
- LanguageTool, ayuda de suscripciones con fecha 24 mar 2026: `https://help.languagetool.org/hc/en-us/articles/39254510973335-What-subscriptions-does-LanguageTool-offer`
- VEED, portada y precios abiertos el 16 nov 2026: `https://www.veed.io/` y `https://www.veed.io/pricing`
- Recraft, portada y precios abiertos el 16 nov 2026: `https://www.recraft.ai/` y `https://www.recraft.ai/pricing`

La ayuda de datos de Perplexity ya no vive en `intercom.help`. El mismo artículo responde en `https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity`. Esa URL devolvió 403 a un cliente automático (bloqueo de bot). La de Intercom respondió 404. `https://gemini.google.com` responde 200. Los 403 de Canva, Adobe, Gamma, ManyChat, Midjourney, Perplexity, Make y centros de ayuda similares se trataron como bloqueo de bot, no como enlace roto.

La página de precios de VEED no dejó un monto de plan en el texto leído ese día. La de Recraft tampoco dejó el precio en dólares; sí dijo que los precios mostrados van sin IVA. Los euros de LanguageTool salen de la ayuda del 24 mar 2026, no del checkout.

## Fuentes de la edición del 26 oct 2026

Esas notas están en el repositorio. La siguiente edición vuelve a abrir la página, no el resumen:

- Google, 20 oct 2026: `https://blog.google/innovation-and-ai/products/gemini-app/new-tools-small-business-owners/`
- Notion, 19 oct 2026: `https://www.notion.com/blog/notion-ai-more-for-less`
- OpenAI, 22 oct 2026: `https://openai.com/index/decisions-api/`
- Anthropic, 22 oct 2026: `https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation`
- Meta, 22 oct 2026: `https://about.fb.com/ltam/news/2026/10/estudio-muestra-como-la-ia-puede-impulsar-las-ventas-de-las-pymes-mexicanas-en-temporada-de-fin-de-ano/`
- OpenAI, caso Uber, 22 oct 2026: `https://openai.com/index/uber-chatgpt-work-rollout`
- remove.bg, precios consultados el 26 oct 2026: `https://www.remove.bg/pricing`
- Fathom, precios consultados el 26 oct 2026: `https://www.fathom.ai/pricing`
- Pixelcut, precios consultados el 26 oct 2026: `https://www.pixelcut.ai/pricing`
- Treble, portada consultada el 26 oct 2026: `https://treble.ai/`

La página de precios de Treble (`https://treble.ai/treble-pricing/`) pidió contraseña ese día. No se publicó un monto del plan. Microsoft Copilot en el directorio apunta a `https://copilot.com`. `https://copilot.microsoft.com` redirige ahí y agrega parámetros de sesión. Notion apunta a `https://www.notion.com`. `https://www.notion.so` redirige a esa URL.

## Fuentes de la edición del 19 oct 2026

Esas notas están en el repositorio. La siguiente edición vuelve a abrir la página, no el resumen:

- Google, 15 oct 2026: `https://blog.google/products-and-platforms/products/search/updates-ai-mode-overviews-explore-web/`
- Notion, 16 oct 2026: `https://www.notion.com/blog/how-we-connected-notion-ai-to-160-new-apps-in-three-weeks`
- Google, 13 oct 2026: `https://blog.google/innovation-and-ai/products/gemini-app/gemini-4-argon-availability/`
- Google, 16 oct 2026: `https://blog.google/innovation-and-ai/products/gemini-notebook/three-tips-study-gemini-notebook/`
- OpenAI, 13 oct 2026: `https://openai.com/index/higgsfield-longer-videos-voice`
- OpenAI, 16 oct 2026: `https://openai.com/index/itau-generative-ai`
- HubSpot, Agent Hub, consultada el 19 oct 2026: `https://www.hubspot.com/products/artificial-intelligence`
- Photoroom, precios consultados el 19 oct 2026: `https://www.photoroom.com/pricing`
- Higgsfield, portada consultada el 19 oct 2026: `https://higgsfield.ai/`

Gemini Notebook en el directorio apunta a `https://notebook.google.com`. `https://notebook.google` responde sin título de producto y no es la URL canónica.

## Fuentes de la edición del 16 oct 2026

Esas notas ya están en el repositorio. La siguiente edición vuelve a abrir la página, no el resumen:

- OpenAI, 7 oct 2026: `https://openai.com/index/gpt-6-for-everyone/`
- Anthropic, 7 oct 2026: `https://www.anthropic.com/claude-haiku-5-5`
- Google, 13 oct 2026: `https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/`
- WhatsApp Business, FAQ consultada el 16 oct 2026: `https://whatsappbusiness.com/resources/faq/`
- Notion, 13 oct 2026: `https://www.notion.com/releases/2026-10-13`
- Caso Darla’s Downtown, Shopify, 22 abr 2025: `https://www.shopify.com/news/journey-to-first-sale`

Para noticias nuevas, la fuente primaria es el blog de OpenAI, Anthropic, Google o Meta. Un recuento
de otro sitio no reemplaza esa página.

Las dos guías prioritarias del 16 oct 2026 son `talleres-de-carros` y `detailing`. Usan herramientas
que ya estaban en el directorio. No se agregó un software de taller: no había uno verificado en esta
lista, y Notion queda descrito como tablero, no como inventario contable.

## Lista de correo

El formulario de las guías no guarda direcciones. Queda desactivado hasta que existan las dos
variables:

```bash
NEWSLETTER_PROVIDER=beehiiv
NEWSLETTER_ACTION_URL=https://....beehiiv.com/...
```

`buttondown` vale igual, con un `action` en `buttondown.com` o `buttondown.email`. Si el
proveedor y el dominio no coinciden, el formulario sigue apagado. El aviso semanal, cuando exista,
lleva la noticia, la herramienta de la semana y un prompt. El patrocinio de 30 días puede ocupar
el espacio de la ficha semanal; si `sponsorName` y `sponsorUrl` están vacíos, se ve el cupo libre.

## Después de agregar archivos

```bash
npm run content:check
npm run astro -- check
npm run build
```

`llms.txt`, el sitemap y `/herramientas-ia/rss.xml` salen solos de las piezas con `draft` ausente
o falso. Una guía delgada, sin herramienta del directorio o sin fuente cuando hay una cifra, no
se publica.
