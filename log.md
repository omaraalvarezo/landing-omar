# Log — Landing Omar

Bitácora append-only de ingests, decisiones, migraciones y mantenimiento. **No se edita histórico, solo se agrega al final.**

Formato: `## YYYY-MM-DD — Título corto` + cuerpo en 1-3 párrafos o bullets.

---

## 2026-05-18 — Eliminación total de contacto directo + conversión 100% Cal.com

Refactor para descongestionar el WhatsApp personal de Omar (saturado). Cambio de canal de venta: cero contacto directo público (sin WhatsApp ni email visible) → toda conversión por Cal.com (`omaralvarezo/onboarding-20min`).

**Decisión de producto:** "agendar o nada". Email también escondido para evitar canal alternativo a la agenda.

**Cambios:**
- `src/lib/contact.ts`: eliminados `WHATSAPP_NUMBER`, `EMAIL`, `whatsappUrl`, `buildLeadMessage`. Nueva API: `CAL_LINK`, `CAL_NAMESPACE`, `calButtonAttrs({ notes? })`, `calBookUrl()`.
- Nuevo `src/components/CalRuntime.astro`: runtime global Cal.com (init + montaje automático de `[data-cal-inline]`). Montado en `Layout.astro`.
- `src/components/CalEmbed.astro`: agregada variante `accent` (azul brand `#1E5FA8`, filled) para el CTA primario del Hero. Script de init movido a `CalRuntime.astro`.
- `src/components/BookFloat.astro` reemplaza `WhatsAppFloat.astro`: FAB sumi sólido con icono `Calendar`, dispara modal Cal vía `data-cal-link`. Misma lógica de scroll (25% desktop, siempre mobile).
- `Hero.astro`: CTA primaria a `<CalEmbed variant="accent" microcopy="20 min · video · gratuito · sin compromiso" />` + nueva trust-row con "quick win brief 24h · sin venta agresiva · salida en cualquier momento".
- `Nav.astro` (desktop + mobile overlay): `<a>` a WhatsApp → `<button>` Cal "agendar 20 min →".
- `Cases.astro`: icono `MessageCircle` → `LineChart`; clases CSS `.wa*` renombradas a `.report*`; CTA closer "hablar por whatsapp" → "agendar 20 min" como `<button>`. Título descriptivo del caso Enzo ("...por WhatsApp") se conserva — describe la entrega real al cliente, no es canal de contacto.
- `Footer.astro`: columna "contacto" → "agendar"; eliminadas entries `email` y `whatsapp`; CTA `agendar 20 min` en azul como primera entrada; sociales conservadas.
- `AreaIndex.astro` y `recursos.astro`: CTAs WhatsApp → buttons Cal con `notes` pre-rellenadas.
- `Services.astro`: bullet del servicio 04 "WhatsApp asíncrono..." → "Canal asíncrono privado..."; agregado `microcopy="20 min · gratuito · sin compromiso"` a los 4 `<CalEmbed />`.
- `ContactForm.astro` (sección 07): reescritura completa (~430 → ~210 líneas). Eliminado form + validación + selects + JS de submit. Nuevo diseño split editorial 5/7 en desktop: izquierda con headline + lede + timeline 3 pasos (agendas → llamada → brief 24h) + trust badges; derecha con `<div data-cal-inline>` que renderiza el calendario embebido directo (cero click extra al modal). Fallback `<noscript>` a `cal.com/omaralvarezo/onboarding-20min`.
- `FAQ.astro`: P7 ("¿Por qué 20 min?") y P8 ("Quick Win Brief") subidas a posiciones 1 y 2 — las que más reducen fricción para agendar.
- `Layout.astro`: eliminado `"email"` del JSON-LD Schema.org Person. Importa `<BookFloat />` y `<CalRuntime />`.
- README.md + CLAUDE.md actualizados.

**Verificación:**
- `grep -rE "wa\.me|WHATSAPP_NUMBER|whatsappUrl|573202569486|omaraalvarezo@gmail" src/` → 0 matches.
- `npm run build` limpia (sin errores TS, sin imports rotos).
- `grep -rE "573202569486|omaraalvarezo@gmail|wa\.me" dist/ .vercel/output/` → 0 matches en el bundle.
- Únicas menciones "WhatsApp" residuales en código (esperadas, contenido descriptivo): `Cases.astro` línea ~28 (título del caso Enzo) y `src/data/resources.json` (resource `prompt-bot-whatsapp-reportes` — describe lo que Omar construye para clientes).

---

## 2026-05-11 — Migración a raíz y adopción del patrón Karpathy LLM Wiki

- Repo movido de `~/proyectos-vibe-coding/second-brain/projects/landing-omar/` a `~/proyectos-vibe-coding/landing-omar/` (nivel raíz, como hermano de `meta-ads-dashboard/` y `enzo-agente-ia/`). Git history preservado (commit `963f7a8` intacto).
- Adoptada la arquitectura de tres capas del gist de Karpathy (https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f): `raw/` (fuentes inmutables) + `wiki/` (markdown sintetizado por LLM) + `CLAUDE.md` como schema.
- Creadas carpetas: `raw/{briefs,benchmarks,notas,capturas}`, `wiki/{decisiones,conceptos,sintesis}`.
- `CLAUDE.md` ampliado: secciones nuevas de "Arquitectura tres capas", "Convenciones de nombres", "Frontmatter obligatorio" y "Dominios fijos" insertadas **antes** del Sistema de diseño v2.1 (que se conserva intacto).
- Referencia removida del `INDEX.md` del vault PARA.

---

## 2026-05-11 — Pase frontend-design: tensión editorial + cierre del bento + calificación de leads

Auditoría sección a sección con el skill `frontend-design` (benchmark Stratechery / Generalist / Linear / Brittany Chiang). Hallazgos y cambios:

**Hero (`src/components/Hero.astro`)**
- Headline reescrito: `IA aplicada a la operación real de pymes en LATAM.` → `Tu pyme genera datos. Casi ninguno *decide*.` (palabra protagonista "decide" en `.accent-italic`).
- Subhead reescrito para no duplicar About.
- Badge `DISPONIBLE · COLOMBIA` → `DISPONIBLE · 2 CUPOS · Q2 2026` (anchor concreto, sin urgencia fabricada).
- Métricas: añadida etiqueta `FACT-XX` mono pequeña, labels más explícitos (`cop / mes operados en mis negocios`), border-left que cambia a `--accent` en hover.
- Métrica #3 reemplazada: "negocios activos = 2" (débil) → `−92% tiempo de investigación en importación` (caso O&P real). Añadidos formatters `percent-neg` y `percent` en `src/scripts/counter.ts`.
- Nueva línea de credenciales académicas express debajo del subhead: `EAFIT · UPB MEDELLÍN · LA SALLE BARCELONA` en mono (anchor académico arriba del fold).

**Cases (`src/components/Cases.astro`)**
- Anotación editorial sobre el valle del chart de Arkhē: línea fina + label `−41% ingresos potenciales` en mono accent, posicionada con CSS sobre las barras 5-8.
- Legend del chart afinado: `valle` → `valle 12—4pm`.
- Card O&P: añadida lista de métricas (`−92% tiempo investigación`, `6→4 sem→días`, `1 operador sin equipo`) con variante `--sm`.
- Nuevo strip de cierre al final del bento (linkea a WhatsApp): hook serif `¿Tu negocio es el *cuarto* caso?` + CTA mono `CTA-04 hablar por whatsapp →`. Hover: border `--ink`, bg `--bg-soft`, arrow desplaza.

**ContactForm (`src/components/ContactForm.astro` + `src/lib/contact.ts`)**
- Añadido fieldset `calificación · opcional` con dos `<select>` mono: facturación / mes (4 rangos COP) y plazo (4 opciones). No requeridos.
- `buildLeadMessage()` ahora acepta `facturacion` y `plazo` opcionales y los añade al mensaje pre-rellenado de WhatsApp.
- Copy del submit: `iniciar conversación` → `abrir whatsapp con tu mensaje` (claro sobre lo que pasa al click).
- Añadida línea de salida directa abajo: `o directo: whatsapp / email` con links mono — escape hatch para quien no quiere llenar el form.

**Footer (`src/components/Footer.astro`)**
- Bloque finale (fondo `--ink`) ahora es composición editorial: pretitle mono caps `FIN · COL.III · EDICIÓN {year}` + statement serif `No hay magia. Hay *criterio*, datos y código.` + wordmark grande. Antes era solo wordmark.

**Tipografía (decisión + reconciliación)**
- Detectado drift: el `CLAUDE.md` mandaba "Geist Mono 95%" pero el código (y la memoria del operador) usaba sistema 3-familias. Documentada la decisión en `wiki/decisiones/tipografia-3-familias-landing.md` (justificación: lectura larga vs deck/social; mono sigue presente pero solo en meta-info, números, CTAs, paths, labels).
- Reescrita la sección "Tipografía" del `CLAUDE.md` para reflejar el sistema real serif (15%) + sans (55%) + mono (30%).
- Añadida entrada en `index.md`.

**Build:** limpia tras cada bloque (`npm run build` → 1.4-1.5s, 2 páginas).
**Reglas v2.1 respetadas:** cero gradientes/sombras/glows nuevos, acento azul único en señal, `border-radius: 0` en CTAs primarios, sin `#000`/`#FFF` puros.

---

## 2026-05-11 — Dark mode con toggle persistente + footer minimal + accesibilidad WCAG AA

Implementación del plan `~/.claude/plans/hazle-al-sitio-web-sharded-sedgewick.md`. Pase para que cualquier visitante alterne light/dark a placer, todo texto cumpla contraste WCAG AA mínimo, y eliminar el wordmark gigante del footer que el operador reportó como desproporcionado.

**Paleta dark (verificada vs `--bg`):**
- `--bg #0D0D0D` · `--bg-soft #1A1A1A` · `--ink #F5F5F4` (17.8:1 AAA) · `--ink-soft #D4D4D2` (13.1:1 AAA) · `--mute #8A8A87` (5.1:1 AA) · `--line #2A2A2A` · `--line-hi #3D3D3D` · `--accent #5B9BE0` (5.4:1 AA; subido desde `#1E5FA8` que daba 4.05:1 borderline) · `--accent-soft #102A47` · `--positive #4ADE80` · `--negative #F87171`.
- Sin `#000` ni `#FFF` puros. Acento sigue siendo el mismo azul, solo ajustado para contraste.

**Mecanismo:**
- `data-theme="dark"` en `<html>`. Tokens en `[data-theme='dark']` de `global.css`.
- `color-scheme: light;` (root) → `color-scheme: dark;` (en el bloque dark) para que form controls nativos y scrollbar respondan.
- Persistencia: `localStorage['omar-theme']`. Sin localStorage cae a 'light' (try/catch).
- Estado inicial: respeta `prefers-color-scheme` del SO si no hay valor guardado.
- Sin FOUC: script `is:inline` en `<head>` antes de cualquier CSS, aplica `data-theme` sincronamente.
- Si el visitante nunca tocó el toggle, los cambios del SO en runtime se reflejan en vivo.

**Toggle UI:**
- Botón cuadrado 36×36 en `Nav.astro` dentro de `nav__cta-wrap`, antes del CTA azul. Visible en desktop y mobile.
- `aria-pressed` y `aria-label` dinámicos ('Cambiar a tema oscuro' / 'Cambiar a tema claro').
- Iconos sol/luna inline SVG stroke 1.5 (Lucide-compatible). Cross-fade + rotación sutil (300ms cubic-bezier). `prefers-reduced-motion` neutraliza la transición.
- Visible action pattern: en light muestra luna ("click → dark"); en dark muestra sol. Estilo Linear/Vercel.

**Favicon dual:**
- `public/favicon-dark.svg` nuevo con `#0D0D0D` bg, `#F5F5F4` ink, `#5B9BE0` accent.
- Layout.astro tiene 2 `<link rel="icon">` con `media="(prefers-color-scheme: light|dark)"`. Sigue el SO (limitación conocida: no JS-driven en todos los browsers).

**`<meta name="theme-color">` dinámico:**
- Inicial `#FAFAF9`. El script del toggle lo actualiza a `#0D0D0D` cuando entra dark y back a `#FAFAF9` cuando entra light. Lo lee la barra del browser en mobile y el chrome OS.

**Ajustes por componente para que nada quede escondido en dark:**
- `ForWho.astro`: `.forwho-card__icon` opacity `0.06 → 0.10` en dark (icono decorativo grande detrás de las cards).
- `Cases.astro`: `.chart__bar` opacity `0.18 → 0.30` en dark (barras de fondo del chart); el pico azul mantiene 100% — sigue siendo el ancla visual.
- `ContactForm.astro`: el caret SVG inline del `<select>` tenía `stroke='%23525252'` hardcoded. Añadida override `[data-theme='dark']` con `%238A8A87` (token `--mute` en dark).
- `global.css`: focus-visible ring de CTAs sobre fondo `--accent` ahora usa `--ink` con `outline-offset: 3px` para no fundirse con el botón (`.hero__cta--primary`, `.contact__submit`, `.nav__cta`, `#wa-float`). Light 8.0:1, dark 3.4:1 (AA UI).

**Footer finale rediseñado (cinta editorial vs bloque oscuro):**
- Markup nuevo en `Footer.astro`: pretitle mono `FIN · COL.III · EDICIÓN 2026` + statement serif `No hay magia. Hay criterio, datos y código.` + wordmark mediano `omar.alvarez` 36px + firma mono `© 2026 omar.alvarez · Colombia · build · 2026.05.11`.
- CSS sustituido completo: bloque ya no es `background: var(--ink)` (que en dark se volvía blanco gigante). Ahora `background: var(--bg)` con `border-top: 0.5px solid var(--line)`. Funciona limpio en ambos temas sin tokens especiales.
- Wordmark: `clamp(48px, 14vw, 180px)` → `clamp(28px, 4vw, 40px)`. Reducción ~4.5× en peak. Pasa de monumento a punto editorial.
- Buildstamp calculado en frontmatter: `${year}.${MM}.${DD}`.
- Quitado el prop `inverse` del Logo — el punto azul se ve igual sobre `--bg` claro u oscuro.

**Archivos tocados:**
- `src/styles/global.css` — bloque `[data-theme='dark']` + regla focus-visible CTAs azules
- `src/layouts/Layout.astro` — script anti-FOUC inline en `<head>`, favicon dual, script de toggle al final del body
- `src/components/Nav.astro` — botón toggle + estilos sol/luna en `nav__cta-wrap`
- `src/components/Footer.astro` — finale completo rediseñado (markup + CSS)
- `src/components/ForWho.astro` — opacity icono en dark
- `src/components/Cases.astro` — opacity chart bars en dark
- `src/components/ContactForm.astro` — caret SVG override en dark
- `public/favicon-dark.svg` — nuevo

**Build:** limpia (`npm run build` → 1.41s, 2 páginas, 0 warnings nuevos).

**Verificación recomendada al operador:**
- Hard reload con SO en light y SO en dark: primer paint correcto, sin parpadeo.
- Click toggle: animación de 300ms, persiste tras F5 y entre `/` y `/recursos`.
- Inspeccionar `<button id="theme-toggle">`: `aria-pressed` y `aria-label` cambian.
- Lighthouse Accessibility ≥95 en ambos temas.
- Tab por la nav: focus rings visibles sobre `nav__cta` azul y `theme-toggle` en ambos temas.
- Mobile 375px: toggle visible antes del hamburger, finale del footer respira sin bloque negro.

---

## 2026-05-11 — Fix letras serif cortadas + instalación ui-ux-pro-max + mejoras UX

Operador reportó dos casos de letras serif cortadas en headlines: "la última e de **decide**" en el hero y descenders en "trabajo con operadores que ya tienen tracción y necesitan apalancarse con IA" en ForWho. Bug fix global en el motor de split-reveal + activación de la skill `ui-ux-pro-max` y aplicación de sus guidelines.

### Fix split-reveal clipping (`src/styles/global.css` + `src/scripts/splitText.ts`)

**Diagnóstico:** cada palabra animada se envuelve en `<span class="word"><span class="word__inner">…</span></span>`. `.word` tenía `overflow: hidden` con `padding-bottom: 0.05em` para alojar el `translateY(115% → 0)` del inner. **Pero el overflow:hidden se quedaba permanentemente activo** — descenders, swashes serif (Instrument Serif italic) y el underline accent del `.accent-italic` (con `text-underline-offset: 0.12em`) caen fuera del `line-height: 1.0` y eran clipados.

**Solución (no rompe la animación editorial):**
- `padding-bottom: 0.05em → 0.18em` + `margin-bottom: -0.18em` (compensa para no afectar el flow vertical entre líneas).
- Nueva clase `.word.is-shown { overflow: visible; }` que se aplica **por palabra individual** vía `transitionend` listener en `attachShownListener()` — filtrado por `propertyName === 'transform'`. Esto preserva la cascada de stagger: las palabras que aún están animándose mantienen su clip; las que terminan se liberan.
- Branch `prefers-reduced-motion`: marca todas las `.word` como `.is-shown` inmediatamente (no hay transition que esperar).

**Build:** limpio (`npm run build` → 1.86s, 2 páginas).

### Activación de `ui-ux-pro-max` (NextLevelBuilder v2.5.0)

- Skill ya estaba clonada en `~/.claude/skills/ui-ux-pro-max/` pero sin manifest `SKILL.md` → no era invocable.
- Ejecutado `npx uipro-cli init --ai claude` (desde el proyecto): generó SKILL.md + copia de datasets en `./.claude/skills/ui-ux-pro-max/`.
- Movido el SKILL.md generado a `~/.claude/skills/ui-ux-pro-max/SKILL.md` (scope global) y eliminado `./.claude` del proyecto para no contaminar el repo.
- Verificado: la skill aparece en la lista de "Available skills" del harness automáticamente, sin necesidad de `/reload-plugins`. El operador la puede invocar como `/skill ui-ux-pro-max`.

### Evaluación de la landing con `ui-ux-pro-max` (11 queries Python)

Queries ejecutadas vía `python3 ~/.claude/skills/ui-ux-pro-max/src/ui-ux-pro-max/scripts/search.py "<query>" --domain ux`:

| # | Query | Dominio | Hallazgo accionable |
|---|---|---|---|
| 1 | personal portfolio consulting B2B WhatsApp lead conversion | ux | 0 resultados (query muy específica) |
| 2 | form friction | ux | **Submit Feedback** (HIGH): "Show loading then success/error". Form Labels (HIGH): ya cumplido. |
| 3 | contrast | ux | Confirma WCAG 4.5:1 — ya implementado en dark mode |
| 4 | focus | ux | Visible focus rings — ya implementado |
| 5 | accessibility | ux | 8 resultados. Crítico: **Error Messages aria-live** (HIGH); Alt Text, ARIA Labels, Keyboard Nav, Skip Links — todos ya cumplidos |
| 6 | button | ux | Back Button behavior (no aplica a landing estática) |
| 7 | hover | ux | Hover vs Tap (HIGH) — ya con onClick en CTAs primarios |
| 8 | loading | ux | Loading Indicators (HIGH) ya con Loader.astro; Font Loading swap (Medium) verificar |
| 9 | motion | ux | Reduced Motion (HIGH) — ya respetado; Easing out-expo — ya correcto |
| 10 | mobile responsive | ux | Touch Friendly (HIGH) ✓; Viewport meta ✓; Horizontal scroll prevenido ✓ |
| 11 | scroll | ux | **Smooth Scroll** (HIGH): añadir `scroll-behavior: smooth` como fallback nativo |

### Mejoras aplicadas (3 cambios HIGH severity, scope acotado)

1. **`html { scroll-behavior: smooth }` en `global.css`** — fallback nativo si Lenis falla a cargar; ya neutralizado por el bloque `prefers-reduced-motion` existente.

2. **Submit feedback + error handling en `ContactForm.astro`:**
   - Nuevo `<p class="contact__status" role="status" aria-live="polite">` debajo del submit como live region.
   - Estilos `.contact__status` con 3 estados: `loading` (mute), `success` (positive), `error` (negative). `:empty` lo oculta.
   - Script ampliado: validación con `aria-invalid` por campo + autofocus al primero faltante. `setStatus()` actualiza role dinámicamente ('alert' para errores, 'status' para resto). Detecta popup bloqueado (`window.open()` devuelve null) y muestra mensaje claro pidiendo usar el enlace directo del bloque "o directo" abajo.

3. **`autocomplete="organization"` en input de negocio** — mejora UX en navegadores con autofill habilitado.

### Archivos tocados

- `src/styles/global.css` — `[data-split-reveal] .word.is-shown` + `html scroll-behavior: smooth`
- `src/scripts/splitText.ts` — `attachShownListener()` + branch reduced-motion marca palabras shown
- `src/components/ContactForm.astro` — autocomplete, live region status, script validación + error handling
- `~/.claude/skills/ui-ux-pro-max/SKILL.md` (skill activa global)

### Build & verificación

- `npm run build` → 1.46s, 2 páginas, 0 warnings nuevos.
- Operador debe verificar visualmente: "decide" italic con underline accent completo, "ya" italic con underline completo, todos los descenders (j, y, p, g) sin clip en headlines de Hero, ForWho, Services, Method, Cases, About, FAQ, ContactForm.
- Probar form: submit con campos vacíos → mensaje rojo "falta · nombre · negocio · ..." + autofocus. Submit completo → "abriendo whatsapp…" → success o error según pop-up policy.


---

## 2026-05-22 · Pivot a consultoría 1:1 por sesión

### Por qué

La oferta anterior (4 servicios escalonados) sonaba a agencia y diluía el
mensaje: el visitante no sabía cuál tomar primero, los precios estaban
escondidos detrás de tiers internos (Esencial/Estándar/Avanzado, Light/Plus),
y el copy decía "operadores" con voz de PowerPoint. Omar quiere posicionarse
como operador-que-también-consulta, con una sola línea de servicio cobrada
por sesión.

### Cambios por sección

| Sección | Archivo | Cambio |
|---|---|---|
| Hero | `Hero.astro` | Badge "AGENDA ABIERTA · SESIONES 1:1", bajo reescrito anclando Enzo + Arkhē, trust-row sin Quick Win |
| 01 Perfil | `Profile.astro` | Headline "Operador de dos negocios. Documento lo que construyo", párrafos en primera persona, foto placeholder comentado se mantiene |
| 02 Para quién | `ForWho.astro` | Título nuevo + 3 perfiles reescritos (incluye ejemplo concreto de Enzo en perfil 02) |
| 03 Servicios | `Services.astro` | REFACTOR MAYOR: 4 → 2 tarjetas (Sesión 1:1 + Pack de 5), `label` y `investment` como campos nuevos, accents indigo/musgo eliminados |
| 04 Método | `Method.astro` | 4 pasos: llamada 20min → preparación 24h → sesión 90min → cierre 48h+7d async |
| 05 Casos | `Cases.astro` | Solo CTA final + notes pre-llenado del modal |
| 06 FAQ | `FAQ.astro` | -3 (Quick Win, diferencia Claude/Mapa, pago 4 esquemas) +5 (decidir entre sesión/pack, pago nuevo, duración pack, garantía, upgrade) +5 reescritas. Total 11. |
| 07 Contacto | `ContactForm.astro` | Headline "Cuéntame qué te tiene pensando", mini formulario opcional (3 campos) que abre modal Cal con name + notes pre-rellenados |
| Meta | `Layout.astro` | Description + schema.org `jobTitle` y `description` alineados |
| Helper | `contact.ts` | Nuevo `combinePrefillNotes(business, notes)` para formatear notas del Cal modal |
| Default | `CalEmbed.astro` | Default text "agendar onboarding" → "agendar llamada" (no usado en práctica, solo limpieza) |
| Docs | `CLAUDE.md`, `README.md` | Changelog 2026.05.22 + estructura corregida (Profile en lugar de About, 2 servicios, 11 FAQ) |

### Sweep limpio

```
[ok] 'Claude a tu medida'        — 0 hits
[ok] 'Mapa de IA'                — 0 hits
[ok] 'Implementación a tu medida'— 0 hits
[ok] 'Acompañamiento mensual'    — 0 hits
[ok] 'Quick Win'                 — 0 hits
[ok] '2 CUPOS' · 'Q2 2026'       — 0 hits
[ok] 'Tres tiers' · 'Tres rangos'— 0 hits
```

(El hit residual de "facturación" estaba en un prompt de /recursos sobre
migración de software contable, no relacionado con la oferta antigua.)

### Build & verificación

- `npm run build` → pasa limpio en cada commit (9 commits total).
- Pendiente verificación visual: probar mini formulario de pre-llenado con
  campos vacíos (debe llevar al inline embed por scroll) y con campos
  llenos (debe abrir modal Cal.com con name + notes pre-rellenados).
- FAQ ahora con 11 items: verificar que el accordion no rompa layout
  cuando varios estén abiertos a la vez (cada `<details>` es independiente).


---

## 2026-05-23 (pm) · Corrección: bots son Telegram, no WhatsApp

- ForWho perfil 02: quitada "sistematizar el WhatsApp"; ahora dice "sistematizar
  los reportes diarios y los recordatorios de la operación".
- Cases caso 1 Enzo: título "por WhatsApp" → "por Telegram".
- Cases caso 4 cotizador: flow sublabel "whatsapp · con branding" → "PDF
  compartible · con branding".
- Recurso `/recursos/marketing/prompt-bot-whatsapp-reportes`: migrado a
  `/recursos/marketing/prompt-bot-telegram-reportes` (slug, título,
  longDescription, fileName + .md renombrado y contenido actualizado:
  formato Telegram, Telegram Bot API).
- Mantenidas las menciones a WhatsApp en Services + Method donde describen
  el canal humano de chat con clientes 1:1 (no es bot, es Omar respondiendo
  desde su número).

**Riesgo:** URL vieja `/recursos/marketing/prompt-bot-whatsapp-reportes` ya
no resuelve. Recurso reciente (2026-04-27), bajo riesgo de backlinks. Sin
redirect; se evalúa caso por caso si aparecen 404.

---

## 2026-08-19 · v3.0 — oferta única de dos horas, Wompi y Cal.com

- Reposicionada la marca: de "consultor de IA" a operador que convierte problemas de empresas de
  servicios en decisiones, arquitectura y primeras piezas viables.
- Única oferta pública: 120 minutos por `$2.400.000 COP`. Eliminados del home la llamada gratuita,
  la sesión de 90 minutos y el pack de cinco.
- Home reconstruido desde cero en `src/components/consulting/ConsultingLanding.astro`, con dirección
  "expediente de trabajo": papel, grafito, azul señal, reglas y tablas editoriales. Sin bento grids,
  gradientes, glows, loader, cursor personalizado ni scroll artificial.
- Checkout en `POST /api/consultoria/checkout`: valida brief, fija precio server-side, genera referencia
  y firma SHA-256 del Checkout Web de Wompi.
- Verificación en `/api/consultoria/status` y `/consultoria/agendar`: la agenda solo se revela cuando
  Wompi confirma `APPROVED` + referencia correcta + monto exacto + COP. `PENDING` hace polling; ningún
  error asume éxito.
- Cal.com recibe nombre, correo, negocio, problema y WhatsApp desde `sessionStorage`; no se agregó una
  base de datos para leads.
- Actualizados OG, schema.org, CSP, `.env.example`, README e índice wiki.
- Saneado el typecheck preexistente: runtime Cal tipado correctamente y HMAC del admin migrado de
  `node:crypto`/`Buffer` a Web Crypto. `astro check`: 0 errores.

## 2026-08-19 · Evento de consultoría configurado en Cal.com

- Creado el evento oculto `omaralvarezo/consultoria-2-horas` con 120 minutos de duración y Cal Video.
- Descripción alineada con la oferta: preparación previa, documento de cierre, grabación y 7 días de
  dudas puntuales.
- Creada y asignada una disponibilidad exclusiva de lunes a viernes, 9:00–17:00 America/Bogota,
  sujeta a conflictos del Google Calendar principal.
- Configurados 48 horas de aviso mínimo y buffers de 30 minutos antes y después de cada sesión.
- Ocultada la opción de añadir invitados en el formulario; nombre, correo y notas siguen disponibles
  para recibir el brief prellenado desde la landing.
- Verificado manualmente el enlace público: el calendario muestra bloques reservables de dos horas.
- Activada la confirmación manual de todas las reservas: un enlace de Cal.com compartido no basta para
  obtener una sesión; la referencia se contrasta con Wompi antes de aprobarla.

## 2026-08-19 · Comercio Wompi personal conectado a producción

- Omar confirmó que el comercio usado por Adjudika es su comercio personal y que liquida a su banco.
- `landing-omar` quedó enlazado con el proyecto Vercel que sirve `omaralvarezo.co`.
- Copiadas a Vercel Production la llave pública y el secreto de integridad como variables sensibles,
  sin escribirlos en Git ni mostrarlos en la salida.
- Configurados `WOMPI_ENVIRONMENT=production`, `PUBLIC_SITE_URL=https://omaralvarezo.co` y
  `CAL_CONSULTING_LINK=omaralvarezo/consultoria-2-horas`.
- Prueba local con credenciales reales, sin cobro: Checkout Web generado para `240000000` centavos,
  `COP`, referencia `oa-consultoria-2h-*`, firma de integridad y retorno a `/consultoria/agendar`.

## 2026-08-19 · v3.0 desplegada en producción

- Despliegue Vercel `dpl_HG5iHjg6KqFWwt4XsKdq95Krspwm` construido correctamente y promovido al
  dominio canónico `https://omaralvarezo.co`.
- Verificado en producción: HTTP 200, cabeceras de seguridad, nueva propuesta única, precio visible y
  cero menciones de la llamada gratuita, sesión de 90 minutos o pack de cinco.
- Endpoint real `/api/consultoria/checkout` probado sin pago: genera Wompi por `$2.400.000 COP`, firma,
  referencia esperada y retorno a `https://omaralvarezo.co/consultoria/agendar`.
- Único paso operativo pendiente: ejecutar una compra real controlada de punta a punta y luego aprobar
  manualmente la reserva de Cal.com.

## 2026-08-19 · v3.1 — pricing conductual, TikTok y TRM dinámica

- Investigados efectos de dígito izquierdo, precisión, redondeo, señal de descuento/calidad y valor
  nominal en moneda extranjera. La evidencia y sus límites quedaron documentados en
  `wiki/sintesis/precio-psicologico-trm-tiktok.md`.
- Precio base cambiado a `USD 797`: queda por debajo del umbral 800 sin usar `799`, preserva el ticket
  premium y evita presentar la consultoría como infoproducto barato.
- Recorrido reordenado para tráfico de TikTok: continuidad con el contenido → problema → evidencia →
  método → costo de equivocarse → encaje → FAQ → precio y formulario. El hero y la barra superior ya
  no muestran precio ni llevan directo al checkout.
- Añadida garantía operativa: si el brief no cabe o no hay encaje, la reserva no se aprueba y se devuelve
  el 100%. Sin descuentos falsos, temporizadores, cupos inventados o anclas tachadas.
- Nuevo `src/lib/trm.ts`: consulta el dataset oficial `32sa-8pi3`, selecciona la vigencia de Bogotá,
  valida rango, cachea 15 minutos por fecha y usa `TRM_FALLBACK_COP` solo si falla la fuente.
- Nuevo `GET /api/consultoria/quote`: expone USD, TRM, equivalente exacto COP, fecha y fuente. La landing
  muestra ambos valores antes de pagar.
- El checkout recalcula server-side, firma el monto COP y lo codifica en la referencia. La verificación
  exige que el pago aprobado coincida con ese monto; las referencias antiguas por `$2.400.000 COP`
  siguen siendo válidas.
- Validación con credenciales reales, sin cobro: `USD 797 × TRM 3.098,79 = COP $2.469.736`; endpoint y
  Wompi coinciden en monto, moneda, referencia y firma.
- QA de producción detectó el beacon de Cloudflare bloqueado por CSP y un script de Vercel Analytics
  en 404 detrás del proxy. CSP ampliada únicamente para Cloudflare Insights y retirada la segunda
  integración rota de Vercel; se conserva una sola fuente de analítica de tráfico.
- Despliegue final `dpl_35ogvHbGtYJSQdB2UyaKw9te2oLp` promovido a `https://omaralvarezo.co`.
  QA posterior en escritorio y móvil: sin desbordamientos, sin errores de consola y con el precio
  ubicado después de evidencia, método, encaje y preguntas frecuentes.
- Verificación final de producción, sin ejecutar pago: cotización oficial por `USD 797`, TRM
  `3.098,79`, total `COP $2.469.736`; el checkout devuelve el mismo monto, una referencia válida y
  una URL firmada de Wompi para ese valor exacto.

## 2026-08-20 · v3.2 — Marco 4C y tasa operativa diaria

- Sintetizado el **Marco 4C para empresas de servicios** a partir de Enzo, Arkhē, Adjudika y el
  cotizador/CRM de Enzo: `Captar → Convertir → Cumplir → Continuar`, con IA como capa transversal y
  responsabilidad humana sobre las decisiones sensibles.
- Reescrita la landing para dueños y socios: problemas de captación, CRM/seguimiento, dependencia del
  dueño, entrega y postventa; el recorrido explica el sistema completo antes de revelar el precio y
  abrir el brief.
- El brief ahora exige escoger una etapa del Marco 4C. Esa selección viaja a las notas prellenadas de
  Cal.com junto con negocio y problema.
- Añadido spread explícito de `1,65%` sobre la TRM oficial, con redondeo hacia arriba al múltiplo de
  `$10 COP`. Ejemplo contractual: TRM `$3.000` → tasa aplicada `$3.050`.
- Eliminado el fallback manual de TRM. Solo se acepta una vigencia oficial que incluya la fecha actual
  de Bogotá; una lectura verificada puede reutilizarse en memoria durante esa misma fecha. Si la fuente
  oficial no responde y no existe esa lectura, el checkout se bloquea.
- Creada la presentación entregable `public/resources/marco-4c-servicios-omar-alvarez.pptx`, con ocho
  láminas, notas de fuentes y revisión visual/overflow completa.
- QA local escritorio/móvil: sin errores de consola ni desbordamiento horizontal. Cotización del día:
  `USD 797 × tasa aplicada $3.110 = COP $2.478.670`, derivada de TRM oficial `$3.053,48` vigente desde
  `2026-08-20`.
- Checkout validado sin pago: monto `247867000` centavos, moneda `COP`, referencia con monto/fecha y
  firma de integridad presentes. `astro check` mantiene cero errores y el build de Astro completa.

## 2026-08-20 · v3.3 — “Sistema vivo / taller abierto”

- Auditadas la landing anterior, la implementación y secuencia de scroll de Enzo Motorsport, el home,
  reservas, Planeador y brandbook original de Arkhē, la voz pública de TikTok y el inventario de casos
  reales. La conclusión: la capa editorial beige/serif convertía a Omar en “consultor de revista” y no
  representaba el lenguaje de sistemas, color, operación y experimentación de sus proyectos.
- Dirección reemplazada por un híbrido propio: hero nocturno “Sistema vivo” + cuerpo colorido “Taller
  abierto”. El protagonista no es un carro, robot u objeto 3D: son señales de TikTok, WhatsApp, CRM,
  operación y postventa que se conectan en las 4C.
- Creado `SystemIgnition.astro`, mapa SVG code-native con cuatro fases ligadas a scroll nativo. Usa
  `requestAnimationFrame` solo mientras el hero está visible, pointer fino opcional y una versión
  estática equivalente para `prefers-reduced-motion`.
- `ConsultingLanding.astro` reconstruida de punta a punta: origen operativo, cuatro métricas reales,
  principio problema→herramienta, stack sticky 4C, rail de Enzo/Arkhē/Adjudika/Grupo Enzo, ruta de la
  sesión, encaje, costo de equivocarse, FAQ y precio únicamente al final.
- Sistema visual nuevo: Bricolage Grotesque Variable + IBM Plex Sans Variable + IBM Plex Mono;
  ink `#131118`, bone `#FFF8EA`, C1 coral `#FF6B45`, C2 púrpura `#C79AFF`, C3 cobalto profundo
  `#4B5FE3` y C4 lima `#C8FF3D`. El cobalto se profundizó para conservar contraste AA con texto bone.
- Checkout y handoff pago→Cal.com rediseñados con la misma semántica 4C. Se conservaron los campos,
  validaciones, cotización diaria, spread, `sessionStorage`, firma Wompi, polling y montaje de Cal.com.
- Nuevo OG 1200×630, meta/título actualizados y `theme-color` oscuro configurable desde `Layout`.
- QA Playwright a 1440×1000 y 390×844: fases de hero, tipografía, orden 4C, rail, formulario completo,
  overflow, consola, reduced motion y handoff inválido. Cotización real sin pago: `USD 797`,
  `spreadBps=165`, tasa operativa mayor o igual a TRM. `astro check` sin errores nuevos y build exitoso.
- Se preservó sin tocar ni versionar el temporal de PowerPoint
  `public/resources/~$marco-4c-servicios-omar-alvarez.pptx`.

## 2026-08-20 · v3.3 publicada y verificada en producción

- Commit principal `fa39629` y pulido móvil `4be5ba3` enviados a `main`.
- Build precompilado promovido al dominio canónico mediante Vercel:
  `dpl_3y5d81ob18mAx6xPRyKLKhfpyBog` → `https://omaralvarezo.co`.
- QA final contra el dominio real en desktop, móvil y reduced motion: HTTP 200, CSP/HSTS/nosniff,
  una sola H1 del producto, Bricolage cargada, cero overflow horizontal y cero errores de consola.
- El hero llega a fase conectada; la navegación se retira al bajar y vuelve al subir; el precio sigue
  ausente del hero y aparece únicamente en la reserva.
- `/api/consultoria/quote` devolvió TRM oficial `$3.053,48`, tasa operativa `$3.110`, total
  `COP $2.478.670` y spread `1,65%` para `USD 797`.
- `POST /api/consultoria/checkout` probado sin efectuar pago: referencia con monto/fecha, firma de
  integridad, moneda COP, retorno canónico a `/consultoria/agendar` y URL de Wompi válidos.
- `/consultoria/agendar` sin referencia permanece bloqueada en verificación; Cal.com no se revela por
  asumir éxito. El pago real controlado sigue siendo la única prueba manual pendiente.

## 2026-08-20 · v3.4 — Recuperación durable de pagos Wompi

- El checkout de Wompi aceptaba monto, firma y métodos correctamente; la falla estaba después del
  pago. El flujo dependía del redirect del navegador y de aproximadamente 30 segundos de polling,
  sin una orden durable ni webhook propio para la consultoría.
- El checkout ahora persiste primero una orden con cotización, brief, referencia y monto exacto en
  el almacén interno de Adjudika. Si la escritura falla, no se devuelve una URL que permita pagar.
- Cada compra recibe un UUID público y una cookie aleatoria `HttpOnly; Secure; SameSite=Lax`; el
  secreto no viaja a Wompi, no aparece en la URL y no se expone a JavaScript.
- El regreso vive en `/consultoria/agenda/<orderId>`. Puede resolver el pago por el `id` devuelto por
  Wompi o por el estado persistido desde el webhook, de modo que cerrar la pestaña o una confirmación
  tardía ya no obliga a pagar otra vez.
- La verificación del navegador se extendió a 150 segundos y recarga el render privado al aprobarse;
  el brief guardado se prellena en Cal.com solo después de autorizar orden y cookie.
- Las rutas privadas llevan `no-store`, `noindex` y `Referrer-Policy: no-referrer`; las rutas antiguas
  por transaction ID siguen disponibles solo para cobros emitidos antes de esta versión.

## 2026-10-16 — Directorio /herramientas-ia

- Directorio estático en español con las 32 herramientas de la fuente, fichas, categorías, buscador
  y destacados primero. Los planes de listado quedan en COP fijos ($94.000, $159.000 y $482.000),
  equivalentes redondeados a USD 29 / 49 / 149 con la TRM del 16 oct 2026.
- El checkout reutiliza la firma de Wompi con el prefijo `oa-directorio-*`. No escribe en Adjudika
  ni cambia la referencia `oa-consultoria-2h-*`. La orden vive en Upstash y el aviso a Omar sale por
  Resend si está configurado. La publicación sigue siendo un edit de `src/data/tools.json`.
- Decisión: `wiki/decisiones/directorio-herramientas-ia.md`.

## 2026-10-16 — Guías del directorio /herramientas-ia

- Colecciones Markdown para tareas, noticias, prompts, herramienta de la semana, comparativas,
  alternativas, casos y tendencias. Cada sección tiene índice y ficha. Publicar es agregar un
  archivo; `npm run content:new:*` deja un borrador y `npm run content:check` lo revisa.
- Semilla del 16 oct 2026 con fuentes primarias: GPT-6, Haiku 5.5, Gemini 4 Argon, la FAQ de
  WhatsApp Business, Notion 3.8 y el caso de Darla’s Downtown en Shopify. Las cifras quedan
  atribuidas. No hay conteos de redes.
- Sitemap, RSS, `llms.txt` y schema Article, FAQ y SoftwareApplication salen de esas piezas. La
  lista de correo queda apagada hasta definir Beehiiv o Buttondown. Decisión:
  `wiki/decisiones/rutina-editorial-herramientas-ia.md`.

## 2026-10-16 — Guías de taller y detailing

- Dos páginas prioritarias en `/herramientas-ia/para/talleres-de-carros` y
  `/herramientas-ia/para/detailing`: problemas del negocio, seis herramientas del directorio con
  pasos, prompts y preguntas. No se agregaron fichas nuevas: no entró un software de taller sin
  verificación. El índice de tareas las enlaza primero.

## 2026-10-16 — PDF, kit y calculadoras

- PDF gratis en `/herramientas-ia/prompts-gratis`: 40 prompts. El correo queda en Upstash
  (`oa:lead:*`) mientras la newsletter no esté conectada. El archivo sale por un enlace de 24 horas.
- Kit en `/herramientas-ia/kit` a $81.000 COP (USD 25, millar superior de $80.750). Referencia
  `oa-kit-*`, zip con prompts, mensajes, flujos y CSV, enlace de 14 días. El aviso a Omar reutiliza
  Resend. Sin variables de pago el checkout queda cerrado.
- Calculadoras en `/herramientas-ia/recursos`: ahorro, reseñas por plantilla y cotizador de detailing.
  Los supuestos los escribe el visitante. Decisión: `wiki/decisiones/ofertas-directorio-herramientas-ia.md`.


## 2026-10-16 · v3.5 — La consultoría deja de cobrar en línea

- Decisión de Omar: quitar el pago de la consultoría. Quien quiera la sesión escribe por un formulario
  que llega a su correo.
- Eliminados: `api/consultoria/{checkout,quote,status}`, `/consultoria/agendar`,
  `/consultoria/agenda/[orderId]`, `PaidCalendar`, `trm.ts`, `consulting-orders.ts` y
  `consulting-payment.ts`. Las rutas viejas redirigen a `/#contacto`.
- Nuevo: `POST /api/contacto` (validación en servidor, honeypot, rate limit Upstash, envío por Resend,
  respaldo `mailto:`) y `ConsultingContact.astro` (el antiguo brief sin precio ni aceptación de pago).
- El directorio y el kit conservan Wompi: el cliente compartido pasó a `src/lib/wompi.ts` y los
  formatos a `src/lib/money.ts`.
- Pendiente de Omar: `RESEND_API_KEY` y un remitente verificado (`CONTACT_FROM_EMAIL` o
  `DIRECTORY_NOTIFY_FROM`) en Vercel. Sin eso el formulario ofrece el `mailto:`.
- QA con 3 agentes en paralelo (home, formulario/APIs/seguridad, contenido/directorio): 36 bugs
  corregidos. Entre ellos: el mensaje de éxito visible siempre, CSRF por `text/plain` en
  `/api/contacto`, cuerpos sin límite, `null` que tumbaba los checkouts del directorio, contraste
  < AA en 9 textos, foco en CTAs invisibles, anclas viejas del nav/footer, CTAs de Cal.com en
  `/recursos`, overflow a 390 px en guías y voseo. `astro check` 0 errores, build OK.

## 2026-10-16 — Astro 7, Vercel 11 y Tailwind 4

- El check `npm audit --audit-level=moderate` fallaba en `main` con 24 vulnerabilidades (una crítica
  en astro). `npm audit fix` bajó a 15; el resto exigía versiones mayores: astro 7.4, @astrojs/vercel
  11, Tailwind 4 y @lucide/astro 1.x. Resultado: 0 vulnerabilidades.
- `@vercel/routing-utils` fija `path-to-regexp@6.1.0`. Un `overrides` lo sube a 6.3.0 y el
  `config.json` de Vercel sale idéntico byte a byte con y sin el override.
- Desde Astro 6, `import.meta.env` se reemplaza en el build. `import.meta.env[name]` quedaba vacío en
  el bundle y las llaves de Wompi, Upstash y Resend no se iban a leer en producción. Las variables
  privadas pasan a `getSecret()` de `astro:env/server`, que lee en runtime como Astro 5. Solo cambia
  la línea que lee la variable; la lógica de pago queda igual. Las `PUBLIC_*` siguen igual.
- Tailwind 4 entra como plugin de Vite y conserva el tema con `@config`. Se fijan el color de borde y
  de placeholder de la v3. `compressHTML: true` mantiene el espacio entre elementos en línea (el
  default de Astro 7 lo quita).
- Verificado: `astro check` 0 errores, build, dev con home, `/recursos`, `/herramientas-ia` y APIs, y
  sin overflow a 390 y 1440 px. Comparación visual con producción sin diferencias.
- Integración con la migración: `/api/contacto` lee sus secretos con `getSecret()` (Resend, Upstash y
  remitente); `PUBLIC_SITE_URL` sigue con `import.meta.env`.

## 2026-10-16 — Preparación para Google AdSense (sin anuncios)

Se deja el sitio listo para solicitar AdSense. No se carga ningún script de anuncios.

- Páginas nuevas `/privacidad` (Ley 1581/2012, cookies de Google/DoubleClick, enlaces a
  adssettings y partner-sites), `/terminos` y `/sobre-mi`, con marco común `LegalFrame.astro`.
  Enlazadas desde `Footer.astro`, `DirectoryChrome.astro`, el footer del home y el
  consentimiento del formulario de contacto.
- **Las legales son BORRADOR** (`src/lib/legal.ts` → `draft: true`): muestran aviso, salen con
  `noindex` y no entran al sitemap. Omar debe llenar responsable, cédula/NIT, dirección, correo de
  habeas data, plazo de conservación, licencia de recursos y política de reembolsos/retracto.
- AdSense apagado en `src/lib/ads.ts` (`enabled: false`, pub-ID placeholder). El Layout tiene la
  prop `ads` y solo imprime `google-adsense-account` con un ID de formato válido. `public/ads.txt`
  es plantilla comentada.
- `rel="sponsored"` en los enlaces salientes de herramientas con Portada o Destacado vigentes.
- OG por defecto en PNG 1200×630 (`public/og-image.png`, render del SVG), con `og:locale=es_CO`,
  `og:site_name` y dimensiones.
- JSON-LD: el grafo WebSite/Person/ProfessionalService con `@id` solo en el home
  (`src/lib/schema.ts`); BreadcrumbList en `/recursos/**` y Article en cada recurso. Los Article de
  las guías ahora tienen autor Person en vez de Organization.
- `vercel.json`: COOP `same-origin-allow-popups` y una CSP con los dominios de AdSense solo como
  `Content-Security-Policy-Report-Only`; la CSP real no cambia.

## 2026-10-16 — Legales aprobadas como persona natural

Omar define que el responsable del sitio es él como **persona natural** y pide dejar lo necesario
para pasar la revisión de AdSense. `src/lib/legal.ts` pasa a `draft: false`: sin aviso de borrador,
indexables y en el sitemap. Correo de habeas data y de retracto: el de Omar.

- Conservación: mensajes de contacto 2 años, correo del PDF hasta revocar, órdenes y soportes de pago
  hasta 10 años por normas contables.
- Recursos: uso y adaptación dentro de la propia empresa; prohibido revender o redistribuir.
- Retracto de 5 días hábiles (art. 47 Ley 1480), con las excepciones de listado ya publicado y
  archivo ya descargado; devolución en máximo 30 días calendario.
- Cédula, dirección y teléfono quedan opcionales (`null`, no se imprimen). El Decreto 1377 pide
  dirección y teléfono del responsable: llenarlos cuando Omar decida cuáles publicar.

## 2026-10-16 — Fichas ampliadas del directorio

- Las 32 fichas de `/herramientas-ia/[slug]` pasan de ~157 palabras a entre 459 y 663 en el
  `<main>`: tarea, caso concreto (taller, coworking o servicios), límites, alternativas del
  directorio y qué revisar antes de pagar. Es el riesgo de «contenido de poco valor» de AdSense.
- Colección nueva `src/content/fichas/{slug}.md`; `tools.json` y el cobro `oa-directorio-*` no
  cambian. La ficha es opcional: una herramienta nueva sin ficha se sigue publicando como antes.
  `npm run content:check` exige 280 palabras, alternativas existentes y fuentes https.
- Cada dato salió de una lectura del sitio oficial del 16 oct 2026, citada en `sources`. Sin
  precios en cifras. Donde el sitio se contradecía (HeyGen, Fireflies) la ficha lo dice y no da el
  número. Pendiente: NotebookLM ahora se llama Gemini Notebook y shopify.com/magic redirige a
  Sidekick; el nombre en `tools.json` no se tocó.

## 2026-10-16 — Nombres nuevos: Gemini Notebook y Sidekick

- Cierra el pendiente de la entrada anterior. Google renombró NotebookLM a Gemini Notebook el
  16 jul 2026 (anuncio en blog.google) y `notebooklm.google.com` redirige a `notebook.google.com`.
  `shopify.com/magic` redirige a `shopify.com/sidekick`. Lectura del 16 oct 2026.
- `tools.json`: `nombre`, `url` y `desc` de las dos entradas pasan a «Gemini Notebook»
  (`https://notebook.google`) y «Sidekick de Shopify» (`https://www.shopify.com/co/sidekick`).
  El `slug` no cambia: `/herramientas-ia/notebooklm` y `/herramientas-ia/shopify-magic` siguen
  vivas. Featured, sponsor y cobro sin tocar.
- Fichas y guía «investigar antes de vender» usan el nombre nuevo y mencionan el anterior una vez.
  El caso de Darla’s Downtown conserva «Shopify Magic» en título y relato porque así lo llama el
  artículo de abril de 2025; solo el cierre apunta a la ficha de Sidekick.

## 2026-10-16 — AdSense: pub-ID y verificación

Omar creó la cuenta de AdSense (Individual). `src/lib/ads.ts` pasa a `enabled: true` con
`ca-pub-9860528927079608`: el Layout imprime la meta `google-adsense-account` en las páginas
públicas. `public/ads.txt` declara `google.com, pub-9860528927079608, DIRECT, f08c47fec0942fa0`.
Todavía no se carga el script de anuncios ni cambia la CSP real.

## 2026-10-17 — Medición: visitas y eventos del embudo (Vercel Web Analytics)

- `@vercel/analytics@2.0.1` (exacto). `<Analytics />` en `Layout.astro`, mismo origen
  (`/_vercel/insights`), sin cambio de CSP. Apagado en páginas `privatePage` (su URL lleva el token del
  pedido) y en `/admin`.
- `src/lib/track.ts`: `trackEvent` (nunca lanza, solo props string), `bindTrackedLinks` (un oyente de clic:
  `[data-track="escalon_click"]` + `data-track-id`/`data-track-placement`) y `trackShortLinkVisit`
  (`?ref=` válido contra `short-links.json` -> `link_corto { ref }`, una vez por carga).
- Eventos de envío, solo con respuesta buena del servidor: `sistema_checkout_iniciado { product }`,
  `kit_checkout_iniciado`, `lista_espera_enviada` (sin props). `boletin_suscrito` va al enviar el
  formulario del boletín (el proveedor es otro origen: no hay confirmación que leer); el PDF de prompts
  no tiene casilla de boletín y no dispara nada.
- Servidor: `sistema_comprado { product }` sale SOLO del webhook `/api/herramientas/evento`
  (`trackSistemaSale` en `src/lib/track-server.ts`), cuando la orden liquidada es `enzo-detailing`,
  APPROVED y no trae `purchaseTrackedAt` (lo escribe el webhook tras medir), sin importar quién liquidó
  primero. Candado NX `track:{orderId}`, user-agent fijo `omaralvarezo-webhook` (sin cookie, IP ni URL de
  pedido) y tope de 2,5 s. Nunca desde las páginas de pedido: su URL lleva el id y a veces el token.
- No se pudo comprobar con el MCP de Vercel si el plan recoge eventos personalizados; se implementó el
  bloque completo. Si el plan no los recoge, el envío es inofensivo y las ventas se cuentan con
  `npm run kit:pending`.
- Ojo: en 2026-08 `/_vercel/insights/script.js` devolvió 404 detrás del proxy de Cloudflare. Verificar en
  producción que no pase otra vez.

## 2026-10-17 — v4.0: El sistema de Enzo · detailing (salida 1)

- El home deja de vender la sesión de 2 horas y el Marco 4C. Muestra cómo opera Omar (hero de
  cuatro momentos de una entrega, recibos con fuente, rail de sistemas) y lleva a la escalera
  `src/lib/ladder.ts`: PDF gratis → kit $81.000 → **El sistema de Enzo $179.000 (aprox. USD 55)** →
  lista de espera. Decisión y registro de decisiones en `wiki/decisiones/sistema-de-enzo.md`.
- Producto `enzo-detailing` en `src/data/sistema-enzo-detailing.json` y `src/lib/products.ts`:
  4 piezas (`recepcion`, `checklist`, `entrega`, `seguimiento`), garantía de 7 días, preventa con
  `videosDueDate` y `acceptsForeignCards`. Sin fecha de videos no se cobra (botón "Abre pronto",
  checkout 503). Página `/sistemas/detailing` (colección `src/content/sistemas/`), índice `/sistemas`
  y pedido `/sistemas/pedido/[orderId]` (cookie o enlace `?t=` del correo).
- Cobro sobre la infraestructura del kit: referencia `oa-kit-{producto}-q…`, liquidación por producto
  con `MISMATCH` si producto o monto no coinciden, recibo al comprador con reintento por 503 y
  `buyerNotifyStatus`, zip generado al vuelo, `npm run sistema:avisar-videos` para avisar los videos.
  El kit y `npm run offers:check` no cambian.
- El formulario `#contacto` pasa a lista de espera (`src/lib/waitlist.ts`, `oficios.json`,
  `paises.json`, `?quiero=`), con los mismos invariantes: validación en servidor, honeypot, rate
  limit, 503/502 con `fallbackEmail` y `mailto:`.
- `/tiktok` y direcciones cortas `/entregas`, `/prompts`, `/kit`, `/lista` (302 con `?ref=`).
  `/terminos` y `/privacidad` con preventa, garantía y lista de espera. OG nueva sin la sesión.
- Vitest 4.1.12 (`npm test`, 177 pruebas en 19 archivos). CI y Vercel usan npm 10: tras cambiar
  dependencias, `npx npm@10 ci --ignore-scripts` y `npx npm@10 audit --audit-level=moderate`.
- `CLAUDE.md` reescrito como v4.0 (oferta, recorrido, home, lista de espera, cobros, archivos,
  checklist). Valores reales del hero: `320svh` desktop, `330svh` ≤ 820 px, `340svh` ≤ 560 px.
- QA local del 17 oct: `npm test`, `astro check` (0 errores), `build`, `offers:check`,
  `content:check` y `tool:check` en verde; sin overflow a 390 y 1440 px; hero llega a la fase 3 y con
  reduced motion arranca en ella; sin errores de consola salvo el 503 esperado del pedido falso sin
  Upstash local. Ningún pago real.
- Pendiente de Omar antes de vender: fijar `videosDueDate`, aprobar guía y plantillas, confirmar
  tarjetas de fuera con Wompi y poner `acceptsForeignCards`, armar los 3 formularios de Jotform,
  y verificar `/_vercel/insights/script.js` detrás de Cloudflare tras el deploy.

---

## 2026-10-19 — Tanda editorial del directorio

Edición semanal de `/herramientas-ia`. Cinco noticias (búsqueda de Google del 15 oct, conexiones de Notion del 16 oct, tareas de Gemini del 13 oct, Gemini Notebook del 16 oct, Higgsfield en OpenAI del 13 oct), cinco guías (lavaderos, repuestos, barberías, restaurantes, cobrar), herramienta de la semana Gemini, comparativa Notion frente a HubSpot, caso Itaú y prompts del 19 oct. Entran Photoroom y Higgsfield, con ficha. La URL de Gemini Notebook pasa de `https://notebook.google` a `https://notebook.google.com`.

---

## 2026-10-21 — SEO y respuestas citables del directorio

Títulos y metas únicos en el índice, las 12 categorías y las secciones de guías. FAQ con `FAQPage` en el índice y en cada categoría. Párrafo de respuesta al inicio (qué es, para quién, cuál elegir). Enlaces entre categorías, guías y fichas. `llms.txt` describe el directorio y lista las páginas para elegir. La meta de las piezas largas usa las primeras frases completas; el párrafo visible no se recorta. No se tocó Wompi, `/admin` ni la consultoría.

---

## 2026-10-26 — Tanda editorial del directorio

Edición semanal de `/herramientas-ia`. Cinco noticias (página de negocio de Gemini del 20 oct, agentes y créditos de Notion del 19 oct, Decisions API de OpenAI del 22 oct, Agent Skills de Anthropic del 22 oct, estudio de Ipsos publicado por Meta el 22 oct), cuatro guías (llanterías, talleres de motos, carros usados, ferreterías), herramienta de la semana Gemini, comparativa Gemini frente a Notion, alternativas a Gemini, caso Uber y prompts del 26 oct. Entran remove.bg, Fathom, Pixelcut y Treble, con ficha. Copilot pasa a `https://copilot.com` y Notion a `https://www.notion.com`. La página de precios de Treble pidió contraseña: no hay monto del plan.

---

## 2026-10-28 — `npm audit` vuelve a verde

El check «npm audit» de `security.yml` fallaba en `main` desde el 21-oct con 7 avisos (1 moderado, 6 altos), todos en dependencias transitivas: vite ≤ 6.4.3 (con launch-editor), fast-uri ≤ 3.1.8 y zod < 4.6.6. `npm audit fix` sin `--force` (con npm 10) sacó vite 6.4.3 del árbol (`@tailwindcss/vite` y vitest ya aceptaban vite 8, que ahora es 8.3.5 en todo el árbol), subió fast-uri a 3.1.9 y movió parches dentro de rango (`@astrojs/vercel` 11.0.17, `@vercel/functions` 3.10.4). Zod llegaba por `@astrojs/vercel` → `@vercel/functions` → `@vercel/oidc` → `@vercel/cli-config`, que fija `zod@4.1.11` exacto incluso en su última versión (0.3.4); se resolvió con el override `"@vercel/cli-config": { "zod": "4.6.7" }` (misma mayor, la que ya usa Astro). No se usó `--force` ni se bajó el adaptador. Con vite 6 fuera, el lock ya no tiene esbuild; la regla del lockfile en `CLAUDE.md` se actualizó. Verificado: `npx npm@10 ci` y `npm audit --audit-level=moderate` en 0, 202 tests, build y `astro check` con los mismos 3 errores previos de `tests/directory-seo.test.ts`.

## 2026-10-28 — Prompts por link para TikTok y conexión con Zernio

Omar promete prompts en sus videos («comenta WEB») y quiere mandar un link que muestre **solo** el
prompt de ese video. Nace la colección `tiktok` (`src/content/tiktok/{slug}.md`, el cuerpo es el
prompt tal cual) y la ruta `/prompt/{slug}`: tarjeta con botón Copiar, `noindex`, fuera del sitemap
y sin índice (`/prompt` redirige al home). Con `draft: true` la página solo existe en local.

- El botón Copiar compartido ahora deja el texto seleccionado si el navegador bloquea el
  portapapeles (pasa en navegadores internos de apps).
- Zernio: SDK `@zernio/node`, `ZERNIO_API_KEY` en `.env.local` (ignorado por git) y
  `npm run zernio:accounts` (solo lectura). La key responde; aún no hay cuentas conectadas.
- Límite conocido: Zernio no hace comentario→DM en TikTok (solo IG y Facebook).

## 2026-10-28 — Instagram pasa a @omaralvarezo.co

El usuario `omaraalvarezo` no estaba disponible en Instagram, así que Omar eligió **@omaralvarezo.co**,
igual al dominio del sitio. `SOCIALS.instagram` en `src/lib/contact.ts` apunta ahí; de esa constante lo
toman el home, el footer, el directorio y `/sobre-mi`. TikTok y LinkedIn siguen en `omaraalvarezo`.

## 2026-10-30 — Descarga del taller ChatGPT y Codex

Omar dará el taller «ChatGPT y Codex para el trabajo diario» y quiere que los asistentes descarguen
la presentación. Nace `/taller-chatgpt-codex`: una pantalla con el botón de descarga del PDF y los tres
retos (página web con referentes, tienda desde facturas, tablero de clientes con Gmail). Se publica
**solo el PDF** (`public/resources/omar-alvarez-chatgpt-codex-trabajo-diario.pdf`, 32 diapositivas,
3,6 MB): el PPTX lleva las notas del orador y no sale del computador de Omar. El clic se mide con
`escalon_click` (`id: taller-chatgpt-codex-pdf`, `placement: taller`). La página entra al sitemap.
Los datos de modelos del PDF se verificaron en la documentación de OpenAI el 30-oct-2026.

## 2026-11-10 — Prompt de la junta directiva v2 en /prompt/junta

Página propia para el video del 11 nov (palabra JUNTA), fuera de la colección `tiktok` porque son tres
prompts: el visitante responde «¿Tienes estado de resultados?» (radios, sin JS gracias a `:has()`; sin
soporte se ven los dos) y copia el 1A (con estado, el que usa Omar) o el 1B (cinco números y la junta arma
la tabla). Abajo, el prompt 2 de seguimiento para los dos casos. `#sin` abre directo el 1B.

- Textos en `src/data/prompt-junta.ts`; espejo en `tiktok/2026-11-10-serie-18-videos/videos/01-junta-directiva-v2/prompt-junta-v2.md`.
- Atajo `/junta` → `/prompt/junta` en `src/data/short-links.json`.
- noindex y fuera del sitemap, como los demás `/prompt/*`. Build y 202 pruebas en verde.
- CI del PR: `npm audit` cayó por dos avisos nuevos (glob GHSA-3g3m-2fjr-6pw4 y minimatch GHSA-g3hv-75wg-m249)
  que entran por `@astrojs/vercel` → `@vercel/nft`. Se corrige con un override acotado
  `"@vercel/nft": { "glob": "14.0.4" }` (trae minimatch 11.0.7). nft solo usa `glob()`, que no cambia. El
  `npm install` local (npm 11) borraba del lock `rollup` y sus binarios: el lock se armó a mano con solo las
  cuatro entradas que cambian.

## 2026-11-10 — Ejemplo de referencia en /prompt/junta

Ejemplo con una panadería FICTICIA de Cúcuta que quiere comprar un horno a crédito para abrir un turno de
tarde. Los números son inventados pero cuadran: margen bruto 55% (sep 56,1%), operacional 15,3% (sep
16,1%), arriendo y servicios +18% contra ventas +6%; la decisión suma $4.050.000 de gastos fijos al mes y
necesita $7.400.000 de ventas extra para no perder.

- Índice arriba: Decide · Mira un ejemplo · Revisa.
- Bajo cada prompt (1A, 1B, 2), un plegable «Ver cómo lo llenó la panadería» con los campos llenos
  (1A con su estado de resultados en tabla; 1B con los cinco números).
- Entre el paso 1 y el 2, «Así responde la junta»: lectura, abogado del diablo, choque, votación 3 a 2 y
  acta. El paso 2 trae la revisión del 15 de diciembre (3 a 2, se mantiene).
- Datos en `EJEMPLO` de `src/data/prompt-junta.ts`.

---

## 2026-11-16 — Tanda editorial del directorio

Edición semanal de `/herramientas-ia`. Cinco noticias (negocios en ChatGPT del 10 nov, ChatGPT Wallet del 13 nov, Gemini 4 Hydrogen del 12 nov, Claude Fable 5.2 del 9 nov, Gemini 4 Carbon del 10 nov), cinco guías (pintura automotriz, polarizado, grúas, aire acondicionado de carros, panaderías), herramienta de la semana ChatGPT, comparativa ChatGPT frente a Gemini y prompts del 16 nov. Entran LanguageTool, VEED y Recraft, con ficha. La ayuda de datos de Perplexity pasa de `intercom.help` (404) a la URL del centro de ayuda con el mismo artículo. La de VEED y la de Recraft no dejaron un monto de plan en el texto leído. Los euros de LanguageTool salen de su ayuda del 24 mar 2026.

---

## 2026-11-18 — SEO y respuestas citables del directorio

Títulos con la tarea de búsqueda en las guías, las comparativas, las alternativas y las noticias que pasaban de 60 caracteres o perdían el sufijo. El párrafo inicial de cada guía queda en 40 a 60 palabras. Preguntas nuevas en el índice (talleres gratuitos y ayudas, con enlace a Acelera Pyme, sin monto ni convocatoria inventada), en asistentes (más allá del chat y agentes), en automatización (plataformas entre pymes y herramientas de una agencia local) y en atención al cliente (ataques más rápidos, sin cifra). Enlaces entre las guías de carro, LanguageTool, VEED, Recraft y la tanda del 16 nov. `llms.txt` publica esas respuestas y las tres fichas nuevas. No se tocó Wompi, `/admin`, Upstash ni la consultoría.

---

## 2026-11-25 — SEO y respuestas citables del directorio

Títulos de la tanda del 23 nov (y el de investigar, que perdía el sufijo) quedan bajo 60 caracteres con la tarea de búsqueda. La meta description corta en 155. Preguntas nuevas en el índice y en automatización (Kit Digital: 74 acuerdos de clientes con IA y 164 de procesos con IA, frente a 95.150 y 263.606, datos de Red.es al 23 nov 2026), en video (OpusClip gratis para clips de taller o detailing), en diseño (Ideogram gratis para un letrero), en escritura (LanguageTool gratis) y en productividad (el directorio no ficha un programa de contabilidad; el plugin de ChatGPT del 18 nov pide la app de escritorio). Enlaces desde las guías de redes, detailing y la tanda del 23 nov hacia Ideogram, OpusClip y Runway. `llms.txt` lista esas páginas y las respuestas. No se tocó Wompi, `/admin`, Upstash ni la consultoría.

---

## 2026-11-23 — Tanda editorial del directorio

Edición semanal de `/herramientas-ia`. Cinco noticias (historial de Gemini del 16 nov, dictado en vivo de ChatGPT del 18 nov, Gemini 4 Neon del 18 nov, uso de computadora de Gemini en Mac del 19 nov, ChatGPT Space en Plus del 20 nov), cinco guías (tapicería automotriz, parabrisas, electricidad del carro, alineación y balanceo, veterinarias), herramienta de la semana Gemini, comparativa Gemini frente a Claude, alternativas a Claude y prompts del 23 nov. Entran Ideogram, OpusClip y Runway, con ficha. La página de precios de Ideogram respondió 403: no hay monto de Plus, Pro ni Team. Los dólares de OpusClip y de Runway salen de sus páginas de precios abiertas ese día. Se corrigen enlaces que ya redirigían: idioma de Claude, Lyro de Tidio, Copilot para personas, alojamiento de n8n, español de ElevenLabs y las dos ayudas de Sidekick. La ayuda de Sidekick ya no deja fuera el navegador del celular.

---

## 2026-11-26 — El punto final ya no entra en el enlace

La FAQ de Kit Digital (índice y automatización) y la de contabilidad pegaban el punto de la frase a la URL. `answerParts` la convertía en `href`. El texto entró en la pasada SEO del 25 nov (`1c5be5c`), no en la tanda del 23. Ahora el enlace lleva etiqueta, el punto queda fuera y una URL suelta no arrastra `. , ; :` ni un paréntesis de cierre sin pareja. El schema y `llms.txt` siguen en prosa, con la URL entre paréntesis.

---

## 2026-11-30 — Tanda editorial del directorio

Edición semanal de `/herramientas-ia`. Cinco noticias (GPT-6.2 en el chat del 23 nov, Gemini Canvas del 23 nov, mensajes programados de WhatsApp del 25 nov, Muse en Reino Unido del 23 nov, recorte de archivos en la API de Gemini del 23 nov), cinco guías (sonido automotriz, conversión a gas, baterías, alarmas y GPS, lavanderías), herramienta de la semana ChatGPT, comparativa ChatGPT frente a WhatsApp, alternativas si WhatsApp no programa y prompts del 30 nov. Entran Metricool, Kommo y Brevo, con ficha. La página de precios de Brevo no dejó un monto. Los dólares de Kommo salen de su página de precios: el mínimo es de 6 meses. Los de Metricool salen de las pestañas Annual y Monthly, leídas el 30 nov 2026. La ayuda de Lovable pasa de `/introduction` a `/introduction/welcome`. De 169 enlaces https revisados, ninguno respondió 404. Los 403 se trataron como bloqueo de bot.

---

## 2026-12-02 — SEO y respuestas citables del directorio

Títulos de cuatro herramientas de la semana que perdían el sufijo quedan en 60 caracteres. La meta del índice cabe en 155 con la tarea de elección. Las del PDF y del kit también, sin cambiar el monto. Preguntas nuevas: formación gratis en Chile y Colombia (nota de SENCE y blog de Google del 26 nov 2026; la beca chilena la pide la persona, no la empresa, y el millón de dólares de Google.org cubre cuatro líneas), y que un agente de esta lista no levanta el teléfono. Enlaces desde fichas, categorías de atención y ventas, guías de taller y detailing, el kit y el PDF hacia WhatsApp, el kit, los prompts y `/sistemas/detailing`. `llms.txt` lista la tanda del 30 nov y esas respuestas. No se tocó Wompi, `/pedido`, Upstash ni la consultoría.

---

## 2026-12-04 — `/implementacion` más corta y con formulario por correo

Omar manda a esta página a quien comenta UNO A UNO en el video del 4 dic y dijo que tenía demasiado texto y no se entendía. Medida a 390 px estaba en 17,7 pantallas y 1.704 palabras, la oferta aparecía después de casi tres pantallas de historia con scroll y el botón "Enviar por WhatsApp" abría WhatsApp sin destinatario (`PUBLIC_WHATSAPP_NUMBER` vacío en producción). Queda en 8,8 pantallas y unas 980 palabras: hero estático con promesa, precio y botón, tres ejemplos, las 3 semanas, quién enseña con los dos recibos que sí tienen fuente, precio, siete preguntas y el formulario. Salen la historia de cuatro fases, la franja de resumen, la comparación chat contra agentes, la calculadora, el filtro, "cupos limitados", "-10 h cada semana", "6 a 12 horas" y el asistente de $2.500.000. Por pedido de Omar el contacto es solo por correo y el formulario conserva todos sus campos: `POST /api/implementacion` (calcado de `/api/contacto`) lo envía por Resend; reglas y precios en `src/lib/implementacion.ts`. No cambia la oferta ni se toca el home, `/api/contacto` ni la lista de espera. Pendiente de Omar: el home sigue diciendo que no toma instalaciones ni sesiones. Tras la revisión final: el error de validación aparece junto al campo, los campos van a 16 px, la llave de correo se revisa antes del rate limit, el 429 también ofrece el respaldo, y el respaldo muestra el mensaje en un cuadro con "Abrir mi correo" y "Copiar el mensaje". `llms.txt` describe la página nueva.

- Pendiente de Omar: `RESEND_API_KEY` en Vercel Production (sin ella todo visitante ve el respaldo; aplica también a `/api/contacto`), redesplegar y probar un envío real.
- Pendiente de Omar: sumar la solicitud del curso a la tabla de formularios de `/privacidad`.

---

## 2026-12-07 — Tanda editorial del directorio

Edición semanal de `/herramientas-ia`. Cinco noticias (dots de ChatGPT en Plus del 2 dic, Gemini 4 Live del 2 dic, Notetaker de Notion del 1 dic, Muse en Brasil del 3 dic, Gemini en Android Auto del 1 dic), cinco guías (cambio de aceite, frenos, radiadores, cerrajería automotriz, alquiler de vehículos), herramienta de la semana Notion, comparativa Notion frente a Fathom, alternativas a Fathom y prompts del 7 dic. Entran Leadsales y Alegra, con ficha. Los pesos mexicanos de Leadsales salen de la FAQ de precios, mes a mes. Los pesos de Alegra salen de la página de precios de Colombia: la FAQ de la portada no coincide en el anual. La página de precios de Fathom sigue mostrando los pares juntos. `https://www.kommo.com/pricing/` responde 301 a `/buy/tariff/`, con los mismos dólares. `https://www.remove.bg/` y su página de precios responden 301 hacia Canva: no se republica el plan de octubre. De los enlaces https revisados, ninguno respondió 404. Los 403 se trataron como bloqueo de bot.

---

## 2026-12-09 — SEO y respuestas citables del directorio

Títulos cortos de tres notas del 7 dic (Gemini 4 Live, dots de ChatGPT, Muse en Brasil) y de frenos, cambio de aceite, lavanderías y el cotizador de detailing: la meta dice la tarea y el límite. Preguntas nuevas en atención (WhatsApp de noche: saludo y ausencia, sin confirmar la cita), en ventas (cotización de un taller con el dato ya revisado) y en diseño (Canva Pro describe quitar el fondo y un PNG transparente; Vectorify pasa un JPG o PNG a SVG; sin precio). Enlaces entre WhatsApp, barberías, veterinarias, restaurantes, lavanderías, talleres y contenido para redes. `llms.txt` lista la tanda del 7 dic y esas respuestas. No se publicó EmprendeConIA: no apareció con ese nombre, con 5.000 cupos y con CONGOPE más World Literacy Organization en una fuente oficial. No se tocó Wompi, `/pedido`, Upstash ni la consultoría.

---

## 2026-12-09 — `/cuenta`: préstamo con interés diario

Omar prestó plata a una persona que no pudo pagar en la fecha y cambian las condiciones: mejor CDT a 360 días más 2 puntos, con interés que corre por día. Tasa acordada: 15,12% E.A. (13,12% de Bancamía según el reporte de la Superfinanciera con corte al 26 nov, citado por prensa, más 2 puntos), 0,03858% diario; usura de diciembre 29,27%. Sin tasa de mora por ahora. Entra `/cuenta/[token]` para el deudor y `/admin/prestamos` para registrar préstamo, abonos y anulaciones; datos solo en Upstash (`oa:prestamo:*`), nada personal en git. Cálculo en `src/lib/prestamo.ts` con pruebas del ejemplo del diseño. Probado en local con un Upstash falso en memoria: crear, abonar, anular, enlace inválido y móvil a 375 px. No se tocó el home, Wompi ni la consultoría.

- Pendiente de Omar: publicar, entrar a `/admin/prestamos`, crear el préstamo real con su fecha y abonos, y mandarle el enlace al deudor.

---

## 2026-12-09 — `npm audit` vuelve a verde

El check «npm audit» de `security.yml` fallaba en `main` al menos desde el 7 dic. Al 9 dic eran 6 avisos (1 crítico, 1 alto, 4 moderados), todos en dependencias transitivas salvo Astro: astro 7.4.0 (XSS por nombres de etiqueta dinámicos), cross-spawn 7.0.6, glob 14.0.4 (con `@vercel/nft`), minimatch 11.0.7 y tar 7.5.22. `npm audit fix` sin `--force` (con npm 10) subió astro a 7.4.14, cross-spawn a 7.1.2, minimatch a 11.0.12 y `@vercel/nft` a 1.11.22, con sus parches dentro de rango (vite 8.4.2, rolldown 1.4.0, shiki 4.6.1). Quedaban dos. Glob: el override `"@vercel/nft": { "glob": "14.0.4" }` del 28 oct ahora fijaba una versión con aviso; se quitó, porque `@vercel/nft` 1.11.22 ya pide `glob ^14.0.7` (queda 14.0.9). Tar: toda la línea 7 tiene aviso (afecta ≤ 8.0.1) y `@mapbox/node-pre-gyp` 2.0.3, la última, pide `tar ^7.4.0`; se resolvió con el override `"@mapbox/node-pre-gyp": { "tar": "8.1.6" }`. Tar 8 pide Node ≥ 22, que es el del proyecto, y `@vercel/nft` solo usa de node-pre-gyp `find` y el versionado: tar no corre en el build. No se usó `--force` ni se subió el adaptador de Vercel a la 12. Verificado: `npx npm@10 ci --ignore-scripts` y `npm audit --audit-level=moderate` en 0, 229 pruebas, build, y `astro check` con los mismos 4 errores previos de `tests/directory-seo.test.ts`.

---

## 2026-12-10 — `npm audit` otra vez en verde: css-what

El 9 dic, después del arreglo de la mañana, salieron tres avisos moderados de `css-what` (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942 y GHSA-9j36-46c5-8qff, afectan `>= 3.0.0, < 8.1.0`) y el check volvió a rojo sin tocar el lock: así entraron #44 y #45. Llega por astro → svgo 4.1.0 → css-select 6.0.0 → css-what 7.0.0. La única versión parcheada es la 8.1.0, y svgo 4.1.0 (la última) pide `^7.0.0`; `npm audit fix --force` proponía bajar astro a 5.15.9. Se resolvió con el override de primer nivel `"css-what": "8.1.0"`: svgo es su único consumidor. Un override anidado bajo `svgo` dejaba una copia 7.0.0 para css-select, por eso va arriba. Entre la 7 y la 8 la API que usan svgo y css-select (`parse`, `isTraversal`, `SelectorType`) y los tipos son iguales; el cambio es que la 8 es solo ESM y pide Node ≥ 20.19 (el proyecto usa 22). Verificado: `npx npm@10 ci --ignore-scripts` y `npm audit --audit-level=moderate` en 0, svgo con `inlineStyles` sigue resolviendo selectores, 250 pruebas, build, y `astro check` con los mismos 4 errores previos de `tests/directory-seo.test.ts`.

---

## 2026-12-16 — SEO y respuestas citables del directorio

Metas únicas en los prompts del 30 nov, del 7 dic y del 14 dic: la primera frase nombra la tanda, así el resultado no repite “Ocho prompts para ventas…”. Las guías del 14 dic (diagnóstico, mecánica a domicilio, película, rotulación y cafetería) y la nota de Gemini en Android Auto dejan en la meta la tarea y el límite. Títulos de ficha: Siigo (facturar lo ya cobrado), Krea (imagen y video) y tl;dv (notas de la reunión).

Preguntas nuevas, con FAQPage: Cámaras IA (nota de la Cámara de España del 15 dic 2026: piloto con 60 pymes, Ceuta y otras catorce cámaras; no publica plazo, precio ni convocatoria abierta; este sitio no inscribe), WhatsApp con las manos ocupadas en el taller, contexto de ChatGPT o Claude (el dato que tú pegas; HubSpot o Notion guardan el siguiente paso) y el riesgo de conectar los datos (infografía de Acelera pyme del 20 nov 2026). No se llamó gratis a Cámaras IA: la nota oficial no lo dice.

Enlaces entre WhatsApp, talleres, mecánica a domicilio, detailing, atención, ventas y CRM, y desde Siigo, Alegra, Claude y tl;dv hacia cobrar, cafeterías o la propuesta. `llms.txt` lista la tanda del 14 dic y esas respuestas. No se tocó Wompi, `/pedido`, Upstash ni la consultoría.

---

## 2026-12-14 — Tanda editorial del directorio

Edición semanal de `/herramientas-ia`. Cinco noticias (Nano Banana 3 del 8 dic, Gemini Notebook del 9 dic, correo del dot del 8 dic, Muse para pymes en Brasil del 10 dic, GPT-6.3 Astra del 11 dic), cinco guías (película de protección, diagnóstico con escáner, mecánica a domicilio, cafeterías, rotulación), herramienta de la semana Gemini, comparativa Gemini frente a Photoroom, alternativas a Photoroom y prompts del 14 dic. Entran Siigo, Krea y tl;dv, con ficha. Los pesos de Siigo salen de `precios-siigo`: `www.siigo.com/precios/` respondió 404. En el plan PRO la página dice 1.500 y 500 documentos a la vez; no se eligió una cifra. Los dólares de Krea salen de la FAQ de lista, no de la tarjeta cuando no coinciden. Los de tl;dv salen de la vista anual. La pestaña Yearly de Photoroom, releída este día, deja Pro, Max y Ultra con monto. `remove.bg` sigue abriendo el quitafondos de Canva. De los enlaces https revisados, ninguno respondió 404. Los 403 se trataron como bloqueo de bot.

---

## 2026-12-18 — Planea tu 2027 con IA (/2027)

Campaña gratis para TikTok. Dos PDF generados por código desde `src/data/planea-2027/` con
`npm run planea:pdf`: «Colombia 2027» (24 págs., 155 datos con estado y fuente, costo laboral 2026→2027
para 1, 3, 5, 10 y 20 personas) y «Planea tu negocio para 2027 con IA» (14 págs., 9 pasos, dos ejemplos
ficticios que cuadran, prompt maestro v1.0). Página `/herramientas-ia/recursos/planea-2027` sin
formulario ni registro, enlazada desde Recursos y `/tiktok`; enlace corto `/2027`. Eventos anónimos
`planea_*`. Borradores de redes en `docs/planea-2027/redes.md`, sin publicar. Corte: 18 dic 2026,
11:00 a. m. El informe original de Descargas no se tocó. No se tocaron Wompi, Upstash, formularios ni
la consultoría. Decisión: [[wiki/decisiones/planea-2027]].

---

## 2026-12-21 — Tanda editorial del directorio

Edición semanal de `/herramientas-ia`. Cinco noticias (Live 1.2 de ChatGPT del 18 dic, Gemini Live 1 del 16 dic, Gemini Helium del 18 dic, dictado de Claude del 17 dic, Chat y Work juntos del 14 dic), cinco guías (latonería y enderezado, vinilo automotriz, suspensión, talleres de celulares, droguerías), herramienta de la semana ChatGPT, comparativas ChatGPT frente a Gemini en vivo y Siigo frente a Alegra, y prompts del 21 dic. Entran Chatbase, Wati y Krisp, con ficha. Chatbase, en la vista anual, muestra Hobby a 32 dólares al mes con 40 tachado. Wati cobra Growth a 64 dólares al mes, por trimestre. Krisp muestra Core a 16 y 8 dólares por usuario al mes: no se separó el cobro. El post de Live 1.2 y la ayuda de ChatGPT no coinciden en Business y Enterprise para el video: se dejaron las dos frases. De los enlaces https revisados, ninguno respondió 404. Los 403 se trataron como bloqueo de bot.

---

## 2026-12-19 — Planea 2027: decisión de BanRep

La Junta del Banco de la República subió la tasa de política 25 pb, de 12,25% a 12,50%, el 18 dic (votación 4-2-1; rige desde el 21 dic). Se contrastó con el comunicado oficial; la frase de prensa sobre que «no hay calendario de recortes» se dejó con las palabras del comunicado («las decisiones futuras dependerán de la nueva información»). Cambian `tpm`, `tpm_trayectoria` y `tpm_decision_dic` en `datos.json`, el gráfico y el texto de tasas, la fila de tasa en los escenarios (≈ 11,00% / 12,50% / 14,50%) y el corte. Los ejemplos no cambian: usan su propia tasa de crédito ficticia. Inflación (6,6%), alimentos (8,3%), regulados (7,3%) y básica (5,9%) del comunicado coinciden con lo publicado.

---

## 2026-12-23 — SEO y respuestas citables del directorio

Títulos de ficha para Chatbase (el horario, no el precio), Wati (el mismo chat del equipo) y Krisp (la llamada sin el ruido). Las guías del 21 dic (latonería, vinilo, suspensión, talleres de celulares y droguerías) y las comparativas ChatGPT frente a Gemini en vivo y Siigo frente a Alegra dejan en la meta la tarea y el límite. Los prompts del 21 dic nombran el golpe, el video y el producto que no se receta.

Preguntas nuevas, con FAQPage: llamadas de un taller fuera de horario (el saludo escrito; Chatbase describe voz en Basic; Krisp no es un contestador), fotos e IA para un borrador de latonería con revisión del jefe de taller, pasar de Excel a un flujo de WhatsApp con el dato que ya está en la hoja, y atención de un taller de celulares sin pedir la clave ni cerrar el precio. No se inventó un contestador 24/7 ni una valoración automática.

Enlaces entre Chatbase, Wati y Krisp, las cinco guías nuevas, las dos comparativas, talleres, detailing, WhatsApp, atención y facturación. `llms.txt` lista la tanda del 21 dic y esas respuestas. No se tocó Wompi, `/pedido`, Upstash ni la consultoría.

---

## 2026-12-21 — Planea 2027: Ley de Rescate conciliada y página más directa

Senado (55-36) y Cámara (111-42) aprobaron la conciliación de la Ley de Rescate el 21 dic. Falta la sanción, así que sigue como «anuncio pendiente». Las filas se pasaron del texto del Senado al texto conciliado que publica la Cámara. Los aportes sobre el exceso de 3 SMMLV no cambiaron. Entran dos filas: la exoneración para personas naturales queda solo con 2 a 5 trabajadores (art. 23; $260.245 al mes por trabajador de mínimo si se pierde) y la seguridad social de los contratistas la paga quien contrata desde el 1 abr 2027 (art. 161). El IVA de 19% a licores empieza cuatro meses después de que rija la ley. TRM del 21 dic: 3.445,69. El decreto del mínimo, la resolución de la UVT 2027 y el calendario de la DIAN seguían sin salir.

En la página: las dos descargas y el salto al prompt quedan en la primera pantalla, hay datos de práctica de una empresa ficticia y un enlace a la lista de espera. PDF 1: 24 págs.; PDF 2: 14. Decisión: [[wiki/decisiones/planea-2027]].

---

## 2026-12-28 — Tanda editorial del directorio

Edición semanal de `/herramientas-ia`. Cinco noticias (Opus 5.6 y Sonnet 5.6 de Claude del 21 dic, historial de ChatGPT en Word y Excel del 22 dic, sonido de ChatGPT del 23 dic, Muse Network del 22 dic, el dot que anota una reunión del 22 dic), cinco guías (cajas de cambio, embrague, luces del carro, salones de belleza, consultorios dentales), herramienta de la semana Claude, comparativa Calendly frente a WhatsApp Business y prompts del 28 dic. Entran Calendly, Quillbot y Mailchimp, con ficha. Calendly, en la vista anual, muestra Standard a 10 dólares por asiento al mes y Teams a 16. Quillbot Premium sale a 8,33 dólares al mes, facturado al año; las páginas en español y en inglés no coinciden en el número de modos. Mailchimp Free llega a 250 contactos; Essentials, Standard y Premium muestran 13, 20 y 350 dólares al mes en la vista de 12 meses. La ficha de Canva pasa a Cora: la página de Canva IA ahora abre ese nombre. La página de precios de Canva respondió 403: no hay un monto nuevo. Typeform no se agregó: la misma página de precios muestra dos juegos de dólares. Holded no se agregó: los precios hablan de Verifactu y de la AEAT. De los enlaces https revisados, ninguno del directorio respondió 404. `https://www.siigo.com/precios/` sigue en 404 y el directorio no la usa. Los 403 se trataron como bloqueo de bot.

---

## 2026-12-28 — Planea 2027: decretos del mínimo y Ley 2646

Los Decretos 1985 y 1986 (23 dic) fijan el mínimo 2027 en $1.927.746 y el auxilio en $294.254; la Resolución DIAN 000045 fija la UVT 2027 en $55.673; la Ley de Rescate es la Ley 2646 (24 dic). Todo pasa de «anuncio» a «norma vigente». La nómina 2027 calcula la exoneración nueva: hasta 3 SMMLV, y sobre el exceso salud 15%, ICBF 5% y SENA 3%. Para un trabajador de mínimo no cambia nada ($2.933.057 al mes). PDF regenerados (24 y 14 págs.), prompt v1.2 y borradores de redes al día. Decisión: [[wiki/decisiones/planea-2027]].

---

## 2026-12-30 — SEO y respuestas citables del directorio

Títulos de ficha para Calendly (el cupo que una persona confirma), Quillbot (reescribe sin tocar el precio) y Mailchimp (correo a quien ya aceptó). Las guías del 28 dic (luces, salón, cajas, consultorio dental y embrague), las cinco notas, los prompts, la semana de Claude y la comparativa Calendly frente a WhatsApp dejan en la meta la tarea y el límite.

Preguntas nuevas, con FAQPage: qué no pegar en ChatGPT o Claude, cómo empieza una pyme que anota en papel o en Excel, llamadas de voz las 24 horas (este directorio no lista una recepcionista que confirme un precio), aviso por correo a clientes de un taller o un detailing, Calendly para que el cliente elija la hora, y Quillbot sin datos del cliente. En las guías dental y de salón, no se pega la historia ni el teléfono. No se inventó un contestador 24/7.

Enlaces entre talleres, luces, cajas, embrague, electricidad, diagnóstico, aceite y frenos; entre barberías, salones, atención, WhatsApp, droguerías, veterinarias y el consultorio; y desde Calendly, Quillbot y Mailchimp hacia esas guías. `llms.txt` lista la tanda del 28 dic y esas respuestas. `robots.txt` ya apunta a `/sitemap.xml`. No se tocó Wompi, `/pedido`, Upstash ni la consultoría.
