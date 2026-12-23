---
titulo: "Planea tu 2027 con IA: dos PDF gratis y /2027"
tipo: decision
dominio: [copy, conversion, seo, infra]
tags: [planea-2027, pdf, prompts, campaña, tiktok, link-corto]
fuentes:
  - "[[wiki/decisiones/ofertas-directorio-herramientas-ia]]"
  - "[[wiki/decisiones/sistema-vivo-control-room]]"
  - "[[src/data/planea-2027/modelos.json]]"
creado: 2026-12-18
actualizado: 2026-12-23
---

# Planea tu 2027 con IA

Campaña gratis de diciembre 2026. El video de TikTok pide escribir «2027»; Omar responde con
`omaralvarezo.co/2027`, que lleva a `/herramientas-ia/recursos/planea-2027`.

## Qué se entrega

| Pieza | Archivo | Notas |
|---|---|---|
| PDF 1 · «Colombia 2027» | `public/resources/planea-2027/colombia-2027-contexto-economico.pdf` | 24 págs. Secciones A–I: resumen, macro, sector y costos, costo laboral (capítulo central), impuestos, escenarios, precios, ficha para IA, referencias. |
| PDF 2 · «Planea tu negocio para 2027 con IA» | `public/resources/planea-2027/planea-tu-negocio-2027-con-ia.pdf` | 14 págs. 9 pasos con prompt, ejemplo A (detailing), ejemplo B (ferretería con utilidad y déficit de caja), errores de la IA y anexo con el prompt maestro. |
| Prompt maestro | `src/data/planea-2027/prompts/maestro.md` → `prompt-maestro-planea-2027.txt` | v1.1, 2.446 palabras, autocontenido. |
| Registro de datos | `src/data/planea-2027/datos.json` → `datos-colombia-2027.txt` | 157 filas con indicador, valor, unidad, periodo, publicación, consulta, institución, enlace, estado y aplicación. |
| Datos de práctica | `src/data/planea-2027/practica.txt` → `datos-de-practica.txt` | Empresa ficticia (ejemplo A) para probar el prompt sin datos propios. |
| Página | `src/pages/herramientas-ia/recursos/planea-2027.astro` | Sin formulario, sin correo, sin `fetch`. |
| Enlace corto | `src/data/short-links.json` (`2027`) | 302 a la página con `?ref=2027`; `/2027/` también. |
| Redes | `docs/planea-2027/redes.md` | Borradores. No se publica nada desde el repositorio. |

## Decisiones

- **Gratis y sin registro.** No hay formulario ni almacenamiento. La página no puede recibir estados
  financieros: el visitante los sube a su propia herramienta de IA. Eventos de Vercel Web Analytics
  anónimos y sin props personales: `planea_visita`, `planea_descarga` (`id` = contexto | guia | prompt
  | datos | practica), `planea_prompt_copiado`, `planea_compartido` (`via` = nativo | copia).
- **Salida hacia Omar.** La página y los dos PDF llevan a la lista de espera (`/?quiero=sesion#contacto`
  y `/lista`). La página dice que hoy no hay cupos. El clic se mide con `escalon_click`
  (`id` = lista, `placement` = planea-2027). Descargar sigue sin pedir correo.
- **Cada cifra trae estado.** Observado, preliminar, norma vigente, anuncio pendiente de
  formalización, proyección institucional, supuesto propio, ejemplo hipotético o pendiente. El
  mínimo 2027, la UVT 2027 y la Ley de Rescate figuran como anuncio. La Ley de Rescate solo entra
  como escenario (`laboral.json → rescate`).
- **Costo laboral sin doble conteo.** Costo = salario + auxilio (hasta 2 SMMLV) + aportes del
  empleador + prima + cesantías + intereses. La provisión de vacaciones se muestra aparte (ya está
  pagada dentro de los 12 salarios). Los descuentos del trabajador no son costo de la empresa. Hora
  pagada = salario ÷ 210; hora productiva = costo anual ÷ (horas pagadas − festivos − vacaciones) ×
  ocupación.
- **Precios por estructura de costo,** no por el IPC ni por el mínimo. Precio = costo ÷ (1 − margen −
  comisiones). Prueba de volumen = 1 − contribución vieja ÷ contribución nueva.
- **Los ejemplos se calculan por código** (`src/lib/planea-2027/`). Cada mes cuadran estado de
  resultados, caja directa, caja indirecta y balance (descuadre 0). `tests/planea-2027.test.ts` lo
  comprueba.
- **PDF con Chrome headless** (`scripts/planea-2027/build.mjs`): HTML + CSS propios, fuentes
  self-hosted de Fontsource, PDF etiquetado con marcadores, texto seleccionable, índice en dos
  pasadas con `pdftotext`. No usa dependencias nuevas.

## Qué IA usar (23 dic 2026)

La página y el paso 3 de la guía leen los planes, precios y ajustes de `src/data/planea-2027/modelos.json`.
Para actualizar, verifica la tarifa y el selector en los enlaces oficiales de cada fila, cambia la
fecha de consulta y regenera la guía. La fecha de las cifras económicas es independiente.

Recomiendo un mes de una sola herramienta. [Google AI Pro en Colombia](https://gemini.google/co/subscriptions/?hl=es-419)
incluye [Gemini 4 Neon](https://support.google.com/gemini/answer/18648722?hl=es-419).
[ChatGPT Plus](https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus) permite
[elegir GPT-6.3 Astra](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt).
[Claude Pro](https://claude.com/pricing) incluye [Opus 5.6](https://www.anthropic.com/claude/opus)
con [esfuerzo configurable](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings).

El nivel es una recomendación según la carga del prompt. Medio sirve para ordenar archivos y resumir.
Alto permite dedicar más razonamiento a cruzar costos, precios, tres escenarios de presupuesto, caja
y pruebas de estrés. Si Astra en Plus solo muestra Ligero y Medio, usa Medio por etapas.
El ejemplo A permite comprobar la respuesta con los mismos supuestos. Solo lavado y cerámico
requieren un precio superior al de la competencia para alcanzar el margen objetivo.

## Recorrido de la página y el PDF 2

La web usa los nueve pasos de la guía. El PDF 1 se adjunta al chat y el PDF 2 queda para consulta.
En la práctica, la confirmación del dueño se copia desde la web. Se retiró del archivo de ejemplo porque
el prompt maestro pide tratar los adjuntos como datos. Se empieza en otro chat al pasar a cifras propias.

El paso 3 inicia el chat (etapa 0). El paso 4 revisa la información (etapa 1) y el 5 reúne costos y
precios (etapas 2 y 3). Los pasos 6 a 9 corresponden a las etapas 4 a 7. Cada instrucción individual
se puede abrir y copiar desde la web para retomar ese punto en el mismo chat. Su fuente es el mismo
archivo de `src/data/planea-2027/prompts/` que usa el PDF 2.

## Prueba del prompt maestro

Se simuló un asistente sin internet con tres casos: el detailing (ER mensual 2026 + precios), la
ferretería (ER + precios, pidiendo tres etapas juntas) y una panadería sin contabilidad. La v1.0 pidió
los datos faltantes y no inventó cifras, pero dejó huecos: no había etiqueta para un supuesto aún no
aprobado, una cifra del PDF perdía su estado (el mínimo 2027 podía salir como firme), no decía qué
hacer si el dueño pide varias etapas, faltaban persona natural o sociedad, IVA, ARL y margen
objetivo, y «ficticio» confundía si el archivo del usuario lo decía. La v1.1 agrega `[PROPUESTA]` y
`[FUENTE · estado]`, etapas juntas con «pendiente», ruta simple con insumo principal, fórmula de
prima, cesantías e intereses, cruces de nómina e intereses, y deja claro que un «sigue» no aprueba
supuestos. Repetida la panadería con la v1.1: marcó el mínimo como anuncio, dejó todo como borrador
sobre `[PROPUESTA]`, no afirmó la tarifa de IVA y se detuvo antes de la etapa 4.

## Mejoras frente al informe original

El original (17 págs., «Colombia 2027: Informe macroeconómico y planeación») quedó intacto en
Descargas. Se cambió:

1. El foco pasó del riesgo soberano a las decisiones de una empresa: costos, precios, nómina y caja.
2. Se separaron las finanzas de la empresa de las personales.
3. Costo laboral completo: auxilio, prestaciones, intereses, ARL por clase, exoneración del art.
   114-1, recargos, festivos 2027, horas productivas y calendario de caja de la nómina.
4. Fecha corregida de la tasa de 12,25% (rige desde el 1 de octubre de 2026).
5. Referencia corregida: apuntaba al documento de un banco en lugar de la calificadora; caracteres
   dañados en nombres de agencias («S&P;»).
6. Metodología de precios por estructura de costo, ficha para IA y una guía aparte paso a paso.
7. Cada cifra con fecha de publicación, fecha de consulta, institución, enlace y estado.

## Cómo actualizar las cifras

1. Edita la fila en `src/data/planea-2027/datos.json` (valor, periodo, publicado, estado, enlace).
   Si cambia el mínimo, el auxilio o una tasa de aportes, edita también
   `src/data/planea-2027/laboral.json`.
2. Cambia `corte` (fecha y hora de Colombia) y `version` en `datos.json`. Si cambias el prompt,
   sube su versión en `prompts/maestro.md`.
3. `npm run planea:pdf` regenera los dos PDF, las portadas, `og.png`, los `.txt` y
   `publicacion.json` (páginas y peso que muestra la página). Requiere Chrome y poppler.
4. Revisa a ojo las páginas que cambian (`pdftoppm -r 60 -png …`) y que el texto quede dentro de
   15–25 y 8–14 páginas.
5. `npm test`, `npm run astro -- check`, `npm run build`. Si un test de cifras falla, es a propósito:
   actualiza el valor esperado solo si el cambio es correcto.

Edición del 19 dic 2026: entra la decisión de BanRep del 18 dic (tasa a 12,50% desde el 21 dic, votación 4-2-1),
contrastada con el comunicado oficial; el resto de cifras conserva la consulta del 18 dic.

Pendientes al corte: IPC de diciembre
(enero), decreto del mínimo 2027, resolución de la UVT 2027, calendario tributario DIAN 2027, sanción de
la Ley de Rescate y tarifas ICA de Cúcuta confirmadas en el acuerdo.
