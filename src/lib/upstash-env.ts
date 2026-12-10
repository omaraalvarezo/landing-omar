// Credenciales del Redis de Upstash, en un solo lugar.
// Desde el 2026-12-09 la base la crea Vercel Marketplace («landing-omar-redis»), que inyecta
// KV_REST_API_URL y KV_REST_API_TOKEN. Las UPSTASH_REDIS_REST_* eran de la base anterior, que
// Upstash eliminó: se leen solo si las KV_* no existen (local, scripts viejos).

import { getSecret } from 'astro:env/server';

function leer(name: string): string {
  return String(getSecret(name) || '').trim();
}

export function upstashCredenciales(): { url: string; token: string } {
  const url = leer('KV_REST_API_URL');
  const token = leer('KV_REST_API_TOKEN');
  if (url && token) return { url, token };
  return { url: leer('UPSTASH_REDIS_REST_URL'), token: leer('UPSTASH_REDIS_REST_TOKEN') };
}
