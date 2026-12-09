# Cuenta de préstamo con interés diario — diseño

**Fecha:** 2026-12-09 · **Tamaño:** cambio pequeño (una librería de cálculo, una página privada, una sección de admin, dos endpoints)

## Para qué

Omar le prestó plata a un amigo que no pudo pagar en la fecha pactada. Cambian las condiciones a
una tasa atada al mejor CDT del momento más dos puntos, con interés que corre por día. Los dos
necesitan ver la misma cuenta: cuánto se debe hoy, cuánto es interés, cuánto es capital y cómo se
repartió cada abono. Si alguno duda de un número, la página muestra de dónde salió.

## Metas, no-metas y lo que la haría fracasar

- **Metas:** saldo de hoy siempre al día; cada abono partido en interés y capital; la tasa con su
  fuente y fecha a la vista; la regla de cálculo escrita en palabras que el deudor pueda seguir con
  una calculadora.
- **No-metas:** cobrar en línea, enviar recordatorios, simular abonos futuros, tasa de mora (Omar
  solo confirmó CDT + 2; se agrega después si la piden), generar el pagaré.
- **Fracaso:** que el deudor no pueda reproducir un número, que un movimiento se pueda borrar o
  editar sin dejar rastro, o que el nombre o las cifras de un tercero queden en git o indexados.

## Restricciones

- Ningún dato personal en el repositorio: nombre, montos y movimientos viven solo en Upstash.
- Sin interés sobre interés (Código Civil, art. 2235). El abono se imputa primero a intereses
  (art. 1653).
- La tasa debe quedar bajo la usura vigente (29,27% E.A. en diciembre de 2026).
- La rama actual (`feat/contacto-sin-pago`) tiene trabajo sin confirmar: esto se construye en una
  rama propia desde `main`.

## Caminos considerados

1. **Ruta privada en omaralvarezo.co (elegido).** El sitio ya tiene Upstash, páginas privadas por
   enlace (`/herramientas-ia/pedido/[orderId]`) y sesión de admin (`/api/admin-auth`,
   `Astro.locals.adminUnlocked`). Se reutiliza todo; no hay infraestructura nueva.
2. **Hoja de Google compartida.** Lista en diez minutos, pero las fórmulas se pueden tocar y no se
   ve como una cuenta formal. Descartada.
3. **Proyecto aparte.** Dominio, deploy y estructura propios para un solo préstamo. Descartado por
   costo.

## Reglas de cálculo

- **Tasa:** fija desde la fecha del acuerdo. Hoy: mejor CDT a 360 días 13,12% E.A. (reporte de la
  Superfinanciera con corte al 26-nov-2026, citado por prensa) + 2 puntos = **15,12% E.A.** Se
  guardan la tasa, la fuente y la fecha de consulta junto al préstamo.
- **Tasa diaria:** `(1 + EA)^(1/365) − 1` → 0,03858% (unos $1.929 por día sobre $5.000.000).
- **Causación:** interés del tramo = capital pendiente × tasa diaria × días calendario entre un
  movimiento y el siguiente (fechas en hora de Bogotá). Se redondea al peso al cerrar cada tramo.
- **Abono:** paga primero el interés pendiente; lo que sobre baja capital. Si no alcanza a cubrir
  el interés, el faltante queda como interés pendiente y no genera interés.
- **Saldo de arranque:** capital inicial más un «interés anterior» opcional (lo causado bajo el
  trato viejo, por ejemplo $50.000 del primer mes). Ese interés anterior tampoco genera interés.

## Piezas

- `src/lib/prestamo.ts` — cálculo puro: recibe el préstamo y una fecha, devuelve la tabla de
  movimientos y el saldo. Sin red ni reloj adentro, para poder probarlo.
- `src/lib/prestamo-store.ts` — Upstash con prefijo `oa:prestamo:*`, mismo patrón de
  `kit-orders.ts`: el enlace lleva un token de 64 hex y en Redis se guarda su hash.
- `src/pages/cuenta/[token].astro` — vista del deudor, solo lectura, `prerender = false`.
- Sección «Préstamos» en `/admin` — crear préstamo (capital, interés anterior, fecha de inicio,
  tasa, fuente), registrar abono (fecha, monto, nota), anular un movimiento y copiar el enlace.
- `POST /api/prestamo/crear` y `POST /api/prestamo/movimiento` — exigen la sesión de admin.
- `vercel.json` — `/cuenta/(.*)` con `X-Robots-Tag: noindex`, `Cache-Control: no-store` y
  `Referrer-Policy: no-referrer`; `/cuenta` fuera del sitemap y de `llms.txt`.

El registro es de solo agregar: un abono mal digitado no se borra, se anula con otro movimiento que
queda visible con su fecha y motivo.

## Lo que ve el deudor

```
CUENTA · actualizada hoy 19 dic 2026

Debe hoy                      $4.081.487
  Capital                     $4.067.363
  Interés pendiente              $14.124
Interés que corre por día          $1.569

Tasa: 15,12% E.A. (mejor CDT 360 días 13,12% + 2 puntos)
Fuente: Superfinanciera, corte 26-nov-2026 · fija desde 1-dic-2026

FECHA    MOVIMIENTO       INTERÉS     CAPITAL     SALDO CAPITAL
1 dic    Saldo inicial    $50.000  $5.000.000     $5.000.000
10 dic   Abono $1.000.000 −$67.363   −$932.637     $4.067.363
...
Cómo se calcula: [la regla en cuatro líneas]
```

Las cifras del boceto son un ejemplo calculado con las reglas de arriba, no los datos reales. La página usa el `Layout` y los tokens del sitio (ink,
bone, Plex Mono para cifras); sin navegación hacia el resto del sitio.

## Lo que queda al constructor

- Nombres finales de campos y el formato exacto de la tabla.
- Pruebas del cálculo con `node:test` y `--experimental-strip-types`, como `offers:check`: tramos
  de varios días, abono menor que el interés, abono que salda todo, anulación, año bisiesto.
- Si la sección de admin va dentro de `admin.astro` o en `/admin/prestamos`.
