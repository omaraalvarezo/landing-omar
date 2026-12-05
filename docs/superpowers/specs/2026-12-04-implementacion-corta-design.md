# /implementacion más corta, con formulario por correo

**Fecha:** 2026-12-04 · **Pidió:** Omar · **Estado:** aprobado en conversación (4-dic, 19:25)

## Por qué

Omar manda a `/implementacion` a quien comenta UNO A UNO en el video del 4-dic («Claude arma mi
pauta»). Su queja: «hay demasiado texto y no se entiende el mensaje». Medido en la versión publicada
a 390 px: 17,7 pantallas, 1.704 palabras, 8 capítulos numerados, y la oferta aparece después de casi
3 pantallas de historia con scroll. Además el botón «Enviar por WhatsApp» sale sin número
(`PUBLIC_WHATSAPP_NUMBER` vacío en producción): abre WhatsApp sin destinatario.

## Qué se quiere

- Que en la primera pantalla del celular se entienda qué es, cuánto dura, cuánto vale y qué hacer.
- Una página de unas 6 a 7 pantallas de celular.
- **Contacto solo por correo** (Omar, 4-dic): nada de WhatsApp ni de su número en la página. El
  formulario se queda con todos sus campos: esa fricción filtra a quien de verdad está interesado.

## Qué no

- No cambia la oferta: 3 semanas, 3 sesiones de 2 h, 3 flujos, $2.900.000 (50/50), equipo
  $4.800.000, abono de $250.000 del taller de Arkhē, garantía, 30 días de soporte.
- No cambia la marca («Sistema vivo») ni se toca el home, `/api/contacto` ni la lista de espera.
- Fracaso aunque «funcione»: que un pedido se pierda porque el navegador de TikTok o Instagram no
  abre `mailto:`; cifras sin fuente; escasez sin dato.

## Caminos considerados

1. **Recortar y reescribir sobre el mismo diseño (elegido).** Se conservan tokens, tipografías y
   bloques de la página actual; salen secciones enteras y se reescribe el copy. Alcanza a quedar bien
   el mismo día y no arriesga la marca.
2. Rehacerla desde cero. Más tiempo y más riesgo, sin ganancia: el problema es de mensaje, no de estilo.
3. Tocar solo el texto. No resuelve que la oferta llegue tarde ni el botón roto.

## Diseño

**Orden de la página** (un `h1`, cinco bloques y el formulario):

1. **Hero estático**: etiqueta «Curso uno a uno · Cúcuta o virtual», `h1` con la promesa, una frase
   de apoyo, la tira de datos (3 semanas · 3 sesiones de 2 h · precio · llamada de 15 min sin costo)
   y el botón a `#agendar`. Sin historia con scroll ni máquina SVG.
2. **Qué queda andando**: los tres ejemplos de antes → después que ya existen.
3. **Las 3 semanas**: llamada previa, semanas 1 a 3 y los 30 días de soporte, una o dos líneas cada una.
4. **Quién te enseña**: dos o tres frases de Omar y solo los dos recibos con fuente
   (`cotizacion-minutos`, `pl-arkhe`) leídos con `publicRecibo()`, con su línea de origen.
5. **Precio**: monto, forma de pago, qué incluye, garantía y qué se necesita aparte.
6. **Preguntas**: programar, herramienta, confidencialidad, modalidad, equipo, abono del taller, factura.
7. **Formulario `#agendar`**.

**Sale:** historia de 4 fases, franja de resumen, comparación chat contra agentes, calculadora,
filtro «para quién es», barra de equipos (pasa a una pregunta), «Cupos limitados», «-10 h cada
semana», «6 a 12 horas», el asistente de $2.500.000 y todo lo de WhatsApp como canal de contacto.

**Formulario → correo.** `POST /api/implementacion` → Resend → correo de Omar, con `reply_to` del
visitante. Mismas defensas que `/api/contacto` (JSON exacto, origen, tamaño, honeypot `website`,
5 envíos por hora por IP, 503/502 con `fallbackEmail`). Campos: nombre, correo, WhatsApp opcional
del visitante, empresa o actividad, tareas que más tiempo le quitan (20 a 600 caracteres),
herramienta, modalidad, abono del taller y autorización de datos. Reglas en
`src/lib/implementacion.ts` (`validateImplementacion`), compartidas por el navegador y el servidor.
Si el servidor no puede enviar, el navegador ofrece un `mailto:` con el mensaje ya escrito y no borra
lo que la persona escribió.

**Precios en un solo sitio:** `src/lib/implementacion.ts` exporta los tres montos; la página, el
JSON-LD y el correo los leen de ahí.

## Decisiones de quien construye (no las pidió Omar)

- El `h1` habla como el video («uno a uno») y evita «IA agéntica» en el titular; el término queda
  en el cuerpo.
- El formulario pide correo (antes no lo pedía, porque el visitante escribía desde su WhatsApp) y
  la autorización de datos, igual que la lista de espera.
- El soporte de 30 días sigue diciendo «por WhatsApp»: es parte de la oferta a clientes y no
  expone el número.
- Se documenta `/implementacion` en `CLAUDE.md` y `log.md`, que hoy no la mencionan.

## Cómo se comprueba

- `npm test`, `astro check`, `npm run build` y los tres `*:check` en verde.
- A 390 px: sin scroll horizontal, la primera pantalla muestra promesa, precio y botón; alto total
  cercano a 7 pantallas. A 1440 px: sin scroll horizontal.
- El formulario en local: 400 con campo, 503 con correo de respaldo; en la prueba unitaria, envío
  con asunto y `reply_to`.
