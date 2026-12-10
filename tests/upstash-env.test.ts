import { beforeEach, describe, expect, it, vi } from 'vitest';

const secrets: Record<string, string | undefined> = {};
vi.mock('astro:env/server', () => ({ getSecret: (key: string) => secrets[key] }));

const { upstashCredenciales } = await import('../src/lib/upstash-env');

beforeEach(() => {
  for (const key of Object.keys(secrets)) delete secrets[key];
});

describe('upstashCredenciales', () => {
  it('prefiere la base de Vercel Marketplace (KV_*) sobre la anterior', () => {
    Object.assign(secrets, {
      KV_REST_API_URL: 'https://nueva.upstash.io',
      KV_REST_API_TOKEN: 'nuevo',
      UPSTASH_REDIS_REST_URL: 'https://vieja.upstash.io',
      UPSTASH_REDIS_REST_TOKEN: 'viejo',
    });
    expect(upstashCredenciales()).toEqual({ url: 'https://nueva.upstash.io', token: 'nuevo' });
  });

  it('usa las UPSTASH_* si faltan las KV_*', () => {
    Object.assign(secrets, { UPSTASH_REDIS_REST_URL: 'https://vieja.upstash.io', UPSTASH_REDIS_REST_TOKEN: 'viejo' });
    expect(upstashCredenciales()).toEqual({ url: 'https://vieja.upstash.io', token: 'viejo' });
  });

  it('sin ninguna devuelve vacío', () => {
    expect(upstashCredenciales()).toEqual({ url: '', token: '' });
  });
});
