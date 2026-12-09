// Préstamos en Upstash. Nombre, montos y movimientos viven solo aquí, nunca en el repositorio.
// Claves:
//   oa:prestamo:p:{id}      → el préstamo (JSON)
//   oa:prestamo:t:{sha256}  → id; el enlace lleva el token y aquí solo queda su hash
//   oa:prestamo:ids         → set con todos los ids

import { Redis } from '@upstash/redis';
import { getSecret } from 'astro:env/server';
import type { Prestamo } from './prestamo';

const PREFIX = 'oa:prestamo';
const TOKEN = /^[a-f0-9]{64}$/;
const ID = /^[a-f0-9]{8}-[a-f0-9]{4}-[1-5][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;

export type DatosPrestamo = Pick<
  Prestamo,
  'deudor' | 'capitalInicial' | 'interesAnterior' | 'fechaInicio' | 'tasaEA' | 'tasaFuente' | 'tasaConsultada'
>;

let client: Redis | null = null;

function redis(): Redis {
  if (client) return client;
  const url = String(getSecret('UPSTASH_REDIS_REST_URL') || '').trim();
  const token = String(getSecret('UPSTASH_REDIS_REST_TOKEN') || '').trim();
  if (!url || !token) throw new Error('PRESTAMO_STORE_NOT_CONFIGURED');
  client = new Redis({ url, token });
  return client;
}

export function esTokenCuenta(value: unknown): value is string {
  return typeof value === 'string' && TOKEN.test(value);
}

export function esIdPrestamo(value: unknown): value is string {
  return typeof value === 'string' && ID.test(value);
}

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function nuevoToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function comoPrestamo(value: unknown): Prestamo | null {
  if (!value) return null;
  const parsed = typeof value === 'string' ? (JSON.parse(value) as unknown) : value;
  if (!parsed || typeof parsed !== 'object') return null;
  const prestamo = parsed as Prestamo;
  if (prestamo.version !== 1 || !esIdPrestamo(prestamo.id) || !Array.isArray(prestamo.movimientos)) return null;
  return prestamo;
}

export async function getPrestamo(id: string): Promise<Prestamo | null> {
  if (!esIdPrestamo(id)) return null;
  return comoPrestamo(await redis().get(`${PREFIX}:p:${id}`));
}

export async function getPrestamoPorToken(token: string): Promise<Prestamo | null> {
  if (!esTokenCuenta(token)) return null;
  const hash = await sha256(token);
  const id = await redis().get<string>(`${PREFIX}:t:${hash}`);
  if (typeof id !== 'string') return null;
  const prestamo = await getPrestamo(id);
  // El token debe seguir siendo el vigente: tras rotar el enlace, el viejo no abre nada.
  return prestamo && prestamo.accessTokenHash === hash ? prestamo : null;
}

export async function listarPrestamos(): Promise<Prestamo[]> {
  const ids = await redis().smembers(`${PREFIX}:ids`);
  const prestamos = await Promise.all(ids.map((id) => getPrestamo(String(id))));
  return prestamos
    .filter((p): p is Prestamo => p !== null)
    .sort((a, b) => b.creadoEn.localeCompare(a.creadoEn));
}

export async function guardarPrestamo(prestamo: Prestamo): Promise<void> {
  await redis().set(`${PREFIX}:p:${prestamo.id}`, prestamo);
}

export async function crearPrestamo(datos: DatosPrestamo): Promise<{ prestamo: Prestamo; token: string }> {
  const token = nuevoToken();
  const hash = await sha256(token);
  const prestamo: Prestamo = {
    version: 1,
    id: crypto.randomUUID(),
    ...datos,
    accessTokenHash: hash,
    movimientos: [],
    creadoEn: new Date().toISOString(),
  };
  await guardarPrestamo(prestamo);
  await redis().set(`${PREFIX}:t:${hash}`, prestamo.id);
  await redis().sadd(`${PREFIX}:ids`, prestamo.id);
  return { prestamo, token };
}

/** Da un enlace nuevo y deja sin efecto el anterior. */
export async function rotarEnlace(prestamo: Prestamo): Promise<{ prestamo: Prestamo; token: string }> {
  const token = nuevoToken();
  const hash = await sha256(token);
  const actualizado: Prestamo = { ...prestamo, accessTokenHash: hash };
  await guardarPrestamo(actualizado);
  await redis().set(`${PREFIX}:t:${hash}`, prestamo.id);
  await redis().del(`${PREFIX}:t:${prestamo.accessTokenHash}`);
  return { prestamo: actualizado, token };
}
