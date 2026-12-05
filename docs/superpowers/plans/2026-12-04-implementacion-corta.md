# /implementacion corta con formulario por correo — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dejar `/implementacion` en unas 7 pantallas de celular, con la oferta en la primera, y un formulario que le llega a Omar por correo sin WhatsApp.

**Architecture:** Las reglas del formulario y los tres precios viven en `src/lib/implementacion.ts`, que usan el navegador y el endpoint nuevo `POST /api/implementacion` (calcado de `/api/contacto`: Resend, honeypot, rate limit, correo de respaldo). La página se recorta sobre su propio CSS: sale la historia con scroll, la calculadora y cuatro bloques más.

**Tech Stack:** Astro 7, TypeScript strict, Vitest 4.1.12, Resend por `fetch`, Upstash Ratelimit.

**Spec:** `docs/superpowers/specs/2026-12-04-implementacion-corta-design.md`

## Global Constraints

- No cambia la oferta: $2.900.000 (50/50), equipo $4.800.000, abono del taller $250.000, 3 semanas, 3 sesiones de 2 h, 30 días de soporte, garantía.
- Ningún monto escrito a mano en la página, el JSON-LD o el correo: salen de `IMPL_PRICE` con `formatCop()`.
- Cifras solo de `publicRecibo('cotizacion-minutos')` y `publicRecibo('pl-arkhe')`, con su `origin`.
- Cero WhatsApp como canal de contacto y cero `PUBLIC_WHATSAPP_NUMBER`. No aparece «cupos limitados».
- Voz del sitio: tú, primera persona, frases cortas, sin «potencia», «transforma», «revoluciona».
- Marca «Sistema vivo»: tokens y tipografías que la página ya usa. Sin esquinas redondeadas nuevas ni degradados.
- No se tocan `/api/contacto`, `src/lib/waitlist.ts` ni el home.
- Dependencias: ninguna nueva. `package-lock.json` no cambia.

## Review Focus

1. Navegador interno de TikTok o Instagram sin `mailto:`: el envío normal va por `fetch` y no depende del cliente de correo. (Tarea 2, prueba «envía el correo»; Tarea 3, verificación manual.)
2. Doble toque en «enviar»: un solo correo. (Tarea 2, prueba de `Idempotency-Key` estable; Tarea 3, botón deshabilitado mientras envía.)
3. Tareas con emoji o texto largo: el límite cuenta puntos de código y el asunto no parte un emoji. (Tarea 1, prueba de 600/601; Tarea 2, asunto ≤ 160.)
4. Autorización de datos sin marcar o `accepted: "true"` como texto: 400 con `field: 'accepted'`. (Tarea 1.)
5. «Equipo» marcado junto con el abono del taller: la nota de precio es la de equipo y no descuenta. (Tarea 1.)

---

### Task 1: Reglas y precios del formulario

**Files:**
- Create: `src/lib/implementacion.ts`
- Test: `tests/implementacion.test.ts`

**Interfaces:**
- Consumes: `CONTACT_LIMITS`, `isContactEmail`, `isContactPhone` de `src/lib/consulting.ts`; `singleLine`, `multiLine` de `src/lib/waitlist.ts`; `formatCop` de `src/lib/money.ts`.
- Produces:
  - `IMPL_PRICE = { individual: 2_900_000, equipo: 4_800_000, abonoTaller: 250_000 } as const`
  - `IMPL_TOOLS = ['chatgpt','claude','gemini','ninguna'] as const`, `IMPL_TOOL_LABELS` (`ChatGPT`, `Claude`, `Gemini`, `Ninguna paga todavía`)
  - `IMPL_MODALITIES = ['presencial','virtual','equipo'] as const`, `IMPL_MODALITY_LABELS` (`Presencial en Arkhē, Cúcuta`, `Virtual`, `Equipo de hasta 3 personas`)
  - `IMPL_TASKS_MIN = 20`, `IMPL_TASKS_MAX = 600`
  - `interface ImplementacionInput { name: string; email: string; phone: string; business: string; tasks: string; tool: ImplTool; modality: ImplModality; workshop: boolean }`
  - `validateImplementacion(body: Record<string, unknown>): { ok: true; value: ImplementacionInput } | { ok: false; field: keyof ImplementacionInput | 'accepted'; error: string }`
  - `implementacionPriceNote(v: Pick<ImplementacionInput,'modality'|'workshop'>): string`
  - `implementacionRows(v: ImplementacionInput): Array<[string, string]>` (filas del correo y del `mailto:`)
  - `implementacionSubject(v: ImplementacionInput): string` → `Curso uno a uno · <modalidad> · <empresa>`, máximo 160 puntos de código

- [ ] **Step 1: pruebas que fallan** en `tests/implementacion.test.ts`, bloque `validateImplementacion`:
  - válido mínimo → `ok: true`, `phone: ''`, `workshop: false`
  - `name: 'A'` → `field: 'name'`; `email: 'ana@'` → `'email'`; `phone: 'abc'` → `'phone'`; `business: ''` → `'business'`
  - `tasks` de 19 caracteres → `'tasks'`; de 600 emoji pasa; de 601 → `'tasks'`
  - `tool: 'copilot'` → `'tool'`; `modality: 'grupal'` → `'modality'`
  - `accepted: false` y `accepted: 'true'` → `'accepted'`
  - `<script>` en nombre y tareas sale sin `<` ni `>`
  - `implementacionPriceNote`: individual → contiene `$2.900.000`; con taller → `$2.650.000` y `$250.000`; equipo con taller → `$4.800.000` y no `$250.000`
- [ ] **Step 2:** `npx vitest run tests/implementacion.test.ts` → falla por módulo inexistente.
- [ ] **Step 3: implementar** `src/lib/implementacion.ts`. Orden de validación: nombre, correo, WhatsApp, empresa, tareas, herramienta, modalidad, autorización. Longitudes con `Array.from(text).length`. `workshop` es `true` solo si llega el booleano `true`.
- [ ] **Step 4:** la misma orden → pasa.
- [ ] **Step 5:** `git commit -m "feat(implementacion): reglas y precios del formulario del curso uno a uno"`

### Task 2: `POST /api/implementacion`

**Files:**
- Create: `src/pages/api/implementacion.ts`
- Test: `tests/implementacion.test.ts` (bloque `POST /api/implementacion`)

**Interfaces:**
- Consumes: todo lo de la Tarea 1; `CONTACT_BODY_MAX_BYTES`, `CONTACT_EMAIL` de `src/lib/consulting.ts`; `getSecret` de `astro:env/server`.
- Produces: `POST` y `ALL` (405). Respuestas: 200 `{ ok: true }`; 400 `{ error, field }`; 403; 413; 415; 429; 503 y 502 con `{ error, fallbackEmail }`.

- [ ] **Step 1: pruebas que fallan** (mismo arnés que `tests/contacto.test.ts`):
  - sin `RESEND_API_KEY` → 503, `fallbackEmail: 'omaraalvarezo@gmail.com'`, `fetch` sin llamar
  - `modality: 'grupal'` → 400 con `field: 'modality'`
  - honeypot `website: 'spam'` → 200 sin `fetch`
  - `content-type: text/plain` → 415
  - envío válido → `fetch` a `https://api.resend.com/emails`; cuerpo con `to: ['omaraalvarezo@gmail.com']`, `reply_to` del visitante, `subject` que empieza por `Curso uno a uno ·`, `text` con las tareas y la nota de precio; el HTML escapa `&` y `<`
  - dos envíos idénticos → misma cabecera `Idempotency-Key`
  - Resend responde 500 → 502 con `fallbackEmail`
- [ ] **Step 2:** `npx vitest run tests/implementacion.test.ts` → fallan las nuevas.
- [ ] **Step 3: implementar** el endpoint siguiendo `src/pages/api/contacto.ts` paso a paso (mismo orden de guardas). Rate limit con prefijo `rl:implementacion`, 5 por hora. Encabezado del correo: «Nueva solicitud del curso uno a uno». `export const prerender = false`.
- [ ] **Step 4:** la misma orden → pasa; `npx vitest run` completo en verde.
- [ ] **Step 5:** `git commit -m "feat(implementacion): endpoint que envía la solicitud al correo de Omar"`

### Task 3: Página recortada

**Files:**
- Modify: `src/pages/implementacion.astro` (se reescribe el marcado, se poda el CSS y el script)

**Interfaces:**
- Consumes: Tareas 1 y 2; `publicRecibo` de `src/lib/recibos.ts`; `formatCop`; `Layout`, `breadcrumbList`, `personRef`, `SITE`, `WEBSITE_ID`.
- Produces: secciones `#inicio`, `#ejemplos`, `#proceso`, `#quien`, `#inversion`, `#preguntas`, `#agendar`; formulario `#solicitud-curso` con `name` = `name`, `email`, `phone`, `business`, `tasks`, `tool`, `modality`, `workshop`, `accepted`, `website`.

- [ ] **Step 1: marcado.** Orden y contenido según el spec. Copy fijo:
  - Etiqueta: `Curso uno a uno · Cúcuta o virtual`
  - `h1`: `En 3 semanas dejas la IA haciendo 3 tareas de tu negocio.`
  - Apoyo: `Uno a uno conmigo. No son clases: las montamos en vivo, sobre tus archivos reales, y te quedan funcionando.`
  - Botón principal: `Pedir la llamada de 15 min` → `#agendar`; enlace secundario `Ver qué incluye ↓` → `#inversion`
  - Éxito del formulario: `Listo, me llegó tu solicitud. La leo yo y te respondo por correo con horarios para la llamada de 15 minutos.`
- [ ] **Step 2: script.** Validar con `validateImplementacion`, `fetch('/api/implementacion')` con JSON y tope de 20 s, botón deshabilitado mientras envía, error junto al campo (`aria-invalid` + foco), éxito en el mismo sitio, y `mailto:` ya escrito cuando llega `fallbackEmail` o falla la red. Sale todo lo del hero con scroll, la calculadora y el resumen para WhatsApp. Se conservan el acordeón y la aparición de bloques.
- [ ] **Step 3: CSS.** Borrar las reglas de lo que salió (`.hero__moment`, `.agent-machine`/`.am__*`, `.hero__controls`, `.summary-strip`, `.approach*`, `.roi*`, `.brutal-slider`, `.fit*`, `.corporate-bar`, `.confirm-box*`). El hero deja de ser sticky: alto natural.
- [ ] **Step 4: verificar.** `npm run astro -- check` sin errores nuevos; `npm run build`; en local a 390 px y 1440 px: sin scroll horizontal, promesa + precio + botón en la primera pantalla, alto total ≤ 8 pantallas de 844 px; enviar el formulario sin llave → mensaje de respaldo con el correo; sin errores de consola.
- [ ] **Step 5:** `git commit -m "feat(implementacion): página corta con la oferta arriba y formulario por correo"`

### Task 4: Documentar y cerrar

**Files:**
- Modify: `CLAUDE.md` (sección nueva «`/implementacion`: curso uno a uno» antes de «Medición», archivos vigentes y checklist), `log.md`, `.env.example` solo si menciona `PUBLIC_WHATSAPP_NUMBER`.

- [ ] **Step 1:** escribir la sección (oferta, de dónde salen los precios, invariantes del formulario, qué no vuelve: WhatsApp, cifras sin fuente, escasez) y la entrada de `log.md`.
- [ ] **Step 2:** `npm test`, `npm run astro -- check`, `npm run build`, `npm run offers:check`, `npm run content:check`, `npm run tool:check` → todo en verde.
- [ ] **Step 3:** `git commit -m "docs: documentar /implementacion y su formulario"`; push y PR a `main`.
