// POST /api/prestamo/movimiento — solo con la sesión de /admin.
// accion: 'abono' registra un pago, 'anular' deja sin efecto un abono (sin borrarlo),
// 'enlace' entrega un enlace nuevo y apaga el anterior.

export const prerender = false;

import type { APIRoute } from 'astro';
import { hoyBogota } from '../../../lib/prestamo';
import { esAdmin, leerJson, respuesta, validarAbono, validarAnulacion } from '../../../lib/prestamo-api';
import { getPrestamo, guardarPrestamo, rotarEnlace } from '../../../lib/prestamo-store';

export const POST: APIRoute = async ({ request, cookies, url }) => {
  if (!(await esAdmin(cookies))) return respuesta(404, { error: 'No encontrado' });
  const body = await leerJson(request);
  if (!body || typeof body.id !== 'string') return respuesta(400, { error: 'Solicitud inválida.' });

  try {
    const prestamo = await getPrestamo(body.id);
    if (!prestamo) return respuesta(404, { error: 'Ese préstamo no existe.' });
    const hoy = hoyBogota();

    if (body.accion === 'enlace') {
      const { token } = await rotarEnlace(prestamo);
      return respuesta(200, { ok: true, enlace: `${url.origin}/cuenta/${token}` });
    }

    const validado =
      body.accion === 'abono' ? validarAbono(body, prestamo, hoy)
      : body.accion === 'anular' ? validarAnulacion(body, prestamo, hoy)
      : ({ ok: false, error: 'Acción desconocida.' } as const);
    if (!validado.ok) return respuesta(400, { error: validado.error });

    await guardarPrestamo({ ...prestamo, movimientos: [...prestamo.movimientos, validado.datos] });
    return respuesta(200, { ok: true });
  } catch (error) {
    console.error('[prestamo] no se pudo registrar el movimiento', error);
    return respuesta(503, { error: 'El almacén no está disponible. Intenta de nuevo.' });
  }
};

export const ALL: APIRoute = () => respuesta(405, { error: 'Method not allowed' });
