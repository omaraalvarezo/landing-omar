# Cuenta de préstamo — plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** una cuenta privada por enlace donde el deudor ve su saldo con interés diario, y Omar registra préstamo y abonos desde `/admin/prestamos`.

**Architecture:** cálculo puro en `src/lib/prestamo.ts`; almacenamiento en Upstash (`src/lib/prestamo-store.ts`, prefijo `oa:prestamo:`); dos endpoints que exigen la cookie de admin; dos páginas SSR (`/cuenta/[token]` y `/admin/prestamos`).

**Tech Stack:** Astro 5 SSR en Vercel, `@upstash/redis`, `astro:env/server`, vitest.

**Spec:** `docs/superpowers/specs/2026-12-09-cuenta-prestamo-design.md`

## Global Constraints

- Ningún nombre, monto ni movimiento real en el repositorio; solo en Upstash.
- Interés simple por tramo: `capital × ((1+EA)^(1/365) − 1) × días`, redondeado al peso al cerrar el tramo; el interés nunca genera interés.
- El abono paga primero el interés pendiente; el resto baja capital; lo que sobre queda como saldo a favor.
- Tasa > 0 y ≤ 29,27% E.A. (usura de diciembre de 2026).
- Fechas `YYYY-MM-DD` en hora de Bogotá; ningún abono antes del inicio ni después de hoy.
- Registro de solo agregar: anular crea un movimiento nuevo; nada se edita ni se borra.
- `/cuenta/*` y `/admin/*`: `noindex`, `no-store`, `Referrer-Policy: no-referrer`.

## Review Focus

1. Varios abonos el mismo día → el segundo tramo tiene 0 días y no causa interés.
2. Abono menor que el interés pendiente → el capital no baja y el faltante sigue como interés pendiente.
3. Abono que supera la deuda → capital 0, el interés deja de correr y el excedente aparece como saldo a favor.
4. Abono anulado → sale del cálculo pero sigue en la tabla, tachado, con su motivo.
5. Token mal formado o inexistente en `/cuenta/…` → 404 sin revelar nada; Upstash caído → 503.

---

### Task 1: cálculo

**Files:** Create `src/lib/prestamo.ts`, `tests/prestamo.test.ts`

**Interfaces — Produces:**
- `type Movimiento = { id: string; tipo: 'abono'; fecha: string; monto: number; nota: string; creadoEn: string } | { id: string; tipo: 'anulacion'; fecha: string; anula: string; motivo: string; creadoEn: string }`
- `interface Prestamo { version: 1; id: string; deudor: string; capitalInicial: number; interesAnterior: number; fechaInicio: string; tasaEA: number; tasaFuente: string; tasaConsultada: string; accessTokenHash: string; movimientos: Movimiento[]; creadoEn: string }`
- `tasaDiaria(ea: number): number`
- `diasEntre(desde: string, hasta: string): number`
- `hoyBogota(now?: Date): string`
- `calcularCuenta(p: Pick<Prestamo, 'capitalInicial'|'interesAnterior'|'fechaInicio'|'tasaEA'|'movimientos'>, hoy: string): Cuenta` con `Cuenta = { filas: Fila[]; capital: number; interesPendiente: number; saldo: number; saldoAFavor: number; interesPorDia: number; diasCorriendo: number; interesCorriendo: number }`
- `USURA_EA = 0.2927`, `esFecha(v: unknown): v is string`

- [ ] Pruebas (valores del diseño, tasa 15,12%): `tasaDiaria(0.1512)` ≈ 0.0003858; 9 días sobre $5.000.000 = $17.363; abono de $1.000.000 el 10-dic con interés anterior $50.000 → capital $4.067.363; al 19-dic saldo $4.081.487 e interés por día $1.569; más las cinco líneas de Review Focus 1–4 y un tramo que cruza el 29-feb-2028 (cuenta como día).
- [ ] `npx vitest run tests/prestamo.test.ts` falla; implementar; pasa; commit.

### Task 2: almacén y endpoints

**Files:** Create `src/lib/prestamo-store.ts`, `src/lib/admin-guard.ts`, `src/pages/api/prestamo/crear.ts`, `src/pages/api/prestamo/movimiento.ts`, `tests/prestamo-api.test.ts`

**Interfaces — Produces:**
- `crearPrestamo(datos): Promise<{ prestamo: Prestamo; token: string }>`, `getPrestamo(id)`, `getPrestamoPorToken(token)`, `listarPrestamos()`, `guardarPrestamo(p)`, `rotarEnlace(id): Promise<string>`, `esTokenCuenta(v): boolean`
- Claves: `oa:prestamo:p:{id}` (JSON), `oa:prestamo:t:{sha256(token)}` → id, `oa:prestamo:ids` (set).
- `adminDesdeRequest(cookies): Promise<boolean>` — misma verificación que el middleware.
- `POST /api/prestamo/crear` `{ deudor, capitalInicial, interesAnterior, fechaInicio, tasaEA (en %), tasaFuente, tasaConsultada }` → `201 { id, enlace }`.
- `POST /api/prestamo/movimiento` `{ id, accion: 'abono'|'anular'|'enlace', fecha?, monto?, nota?, movimientoId?, motivo? }` → `200 { ok, enlace? }`.
- Sin sesión: 404. Datos inválidos: 400 `{ error }` en español. Upstash ausente o caído: 503.

- [ ] Pruebas con Redis simulado (patrón de `tests/kit-orders.test.ts`): sin cookie → 404; tasa 30% → 400; abono con fecha futura → 400; abono válido queda guardado; anular dos veces → 400; `enlace` invalida el token viejo.
- [ ] Falla; implementar; pasa; commit.

### Task 3: páginas

**Files:** Create `src/pages/cuenta/[token].astro`, `src/pages/admin/prestamos.astro`; Modify `src/middleware.ts` (también `/admin/*`), `src/pages/admin.astro` (enlace a préstamos), `vercel.json` (cabeceras de `/admin/(.*)` y `/cuenta/(.*)`).

- [ ] `/cuenta/[token]`: resumen (debe hoy, capital, interés pendiente, por día), tasa con fuente y fecha, tabla de movimientos con anulados tachados, la regla en cuatro líneas. `Layout` con `showNav={false} minimal noIndex privatePage`.
- [ ] `/admin/prestamos`: 404 sin sesión; con sesión, formulario de préstamo nuevo, y por préstamo: resumen, abono, anular, nuevo enlace. El enlace se muestra una vez al crearlo o rotarlo.
- [ ] Verificar en el navegador con Upstash local simulado o real; commit.

### Task 4: cierre

- [ ] `npm test`, `npx astro check`, `npm run build` sin errores nuevos.
- [ ] `.env.example` (prefijo `oa:prestamo:*`), `CLAUDE.md` del proyecto (archivos vigentes) y `log.md`; commit.
