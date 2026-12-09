// POST /api/prestamo/crear — solo con la sesión de /admin. Devuelve el enlace del deudor una vez.

export const prerender = false;

import type { APIRoute } from 'astro';
import { hoyBogota } from '../../../lib/prestamo';
import { esAdmin, leerJson, respuesta, validarNuevoPrestamo } from '../../../lib/prestamo-api';
import { crearPrestamo } from '../../../lib/prestamo-store';

export const POST: APIRoute = async ({ request, cookies, url }) => {
  if (!(await esAdmin(cookies))) return respuesta(404, { error: 'No encontrado' });
  const body = await leerJson(request);
  if (!body) return respuesta(400, { error: 'Solicitud inválida.' });

  const validado = validarNuevoPrestamo(body, hoyBogota());
  if (!validado.ok) return respuesta(400, { error: validado.error });

  try {
    const { prestamo, token } = await crearPrestamo(validado.datos);
    return respuesta(201, { id: prestamo.id, enlace: `${url.origin}/cuenta/${token}` });
  } catch (error) {
    console.error('[prestamo] no se pudo crear', error);
    return respuesta(503, { error: 'El almacén no está disponible. Intenta de nuevo.' });
  }
};

export const ALL: APIRoute = () => respuesta(405, { error: 'Method not allowed' });
