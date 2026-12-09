// Piezas compartidas por los endpoints de préstamos: sesión de admin, JSON y validación.
// El servidor valida todo de nuevo; el formulario de /admin/prestamos no es la última palabra.

import type { AstroCookies } from 'astro';
import { getSecret } from 'astro:env/server';
import { verify } from './admin-session';
import { USURA_EA, esFecha, type Movimiento, type Prestamo } from './prestamo';
import type { DatosPrestamo } from './prestamo-store';

const MAX_PESOS = 1_000_000_000;
const CONTROL = /[\u0000-\u001f\u007f]/;

export async function esAdmin(cookies: AstroCookies): Promise<boolean> {
  const cookie = cookies.get('__admin_session')?.value;
  const secret = getSecret('SESSION_SECRET');
  return !!cookie && !!secret && !!(await verify(cookie, String(secret)));
}

export function respuesta(status: number, body: object): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

export async function leerJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const raw = await request.text();
    if (raw.length > 4_000) return null;
    const body = JSON.parse(raw) as unknown;
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function pesos(value: unknown, min: number): number | null {
  return typeof value === 'number' && Number.isInteger(value) && value >= min && value <= MAX_PESOS ? value : null;
}

function texto(value: unknown, min: number, max: number): string | null {
  if (value === undefined && min === 0) return '';
  if (typeof value !== 'string') return null;
  const limpio = value.trim();
  return limpio.length >= min && limpio.length <= max && !CONTROL.test(limpio) ? limpio : null;
}

type Resultado<T> = { ok: true; datos: T } | { ok: false; error: string };

export function validarNuevoPrestamo(body: Record<string, unknown>, hoy: string): Resultado<DatosPrestamo> {
  const deudor = texto(body.deudor, 1, 80);
  if (deudor === null) return { ok: false, error: 'Escribe el nombre del deudor (máximo 80 caracteres).' };
  const capitalInicial = pesos(body.capitalInicial, 1);
  if (capitalInicial === null) return { ok: false, error: 'El capital debe ser un número entero de pesos mayor que cero.' };
  const interesAnterior = body.interesAnterior === undefined ? 0 : pesos(body.interesAnterior, 0);
  if (interesAnterior === null) return { ok: false, error: 'El interés anterior debe ser un número entero de pesos.' };
  if (!esFecha(body.fechaInicio) || body.fechaInicio > hoy) {
    return { ok: false, error: 'La fecha de inicio debe ser una fecha válida y no puede ser futura.' };
  }
  const tasa = body.tasaEA;
  if (typeof tasa !== 'number' || !Number.isFinite(tasa) || tasa <= 0 || tasa / 100 > USURA_EA) {
    return { ok: false, error: `La tasa debe estar entre 0 y ${String(USURA_EA * 100).replace('.', ',')}% E.A. (usura).` };
  }
  const tasaFuente = texto(body.tasaFuente, 3, 200);
  if (tasaFuente === null) return { ok: false, error: 'Escribe de dónde sale la tasa.' };
  if (!esFecha(body.tasaConsultada) || body.tasaConsultada > hoy) {
    return { ok: false, error: 'La fecha de consulta de la tasa no es válida.' };
  }
  return {
    ok: true,
    datos: {
      deudor,
      capitalInicial,
      interesAnterior,
      fechaInicio: body.fechaInicio,
      tasaEA: Math.round(tasa * 100) / 10_000,
      tasaFuente,
      tasaConsultada: body.tasaConsultada,
    },
  };
}

export function validarAbono(body: Record<string, unknown>, prestamo: Prestamo, hoy: string): Resultado<Movimiento> {
  if (!esFecha(body.fecha) || body.fecha < prestamo.fechaInicio || body.fecha > hoy) {
    return { ok: false, error: 'La fecha del abono debe estar entre el inicio del préstamo y hoy.' };
  }
  const monto = pesos(body.monto, 1);
  if (monto === null) return { ok: false, error: 'El abono debe ser un número entero de pesos mayor que cero.' };
  const nota = texto(body.nota, 0, 200);
  if (nota === null) return { ok: false, error: 'La nota admite hasta 200 caracteres.' };
  return {
    ok: true,
    datos: { id: crypto.randomUUID(), tipo: 'abono', fecha: body.fecha, monto, nota, creadoEn: new Date().toISOString() },
  };
}

export function validarAnulacion(body: Record<string, unknown>, prestamo: Prestamo, hoy: string): Resultado<Movimiento> {
  const id = body.movimientoId;
  const abono = prestamo.movimientos.find((m) => m.tipo === 'abono' && m.id === id);
  if (!abono) return { ok: false, error: 'Ese abono no existe en este préstamo.' };
  if (prestamo.movimientos.some((m) => m.tipo === 'anulacion' && m.anula === id)) {
    return { ok: false, error: 'Ese abono ya está anulado.' };
  }
  const motivo = texto(body.motivo, 3, 200);
  if (motivo === null) return { ok: false, error: 'Escribe el motivo de la anulación.' };
  return {
    ok: true,
    datos: { id: crypto.randomUUID(), tipo: 'anulacion', fecha: hoy, anula: abono.id, motivo, creadoEn: new Date().toISOString() },
  };
}
