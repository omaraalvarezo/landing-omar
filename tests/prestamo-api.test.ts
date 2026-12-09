import { beforeEach, describe, expect, it, vi } from 'vitest';

const secrets: Record<string, string | undefined> = {
  SESSION_SECRET: 'secreto-de-prueba',
  UPSTASH_REDIS_REST_URL: 'https://redis.test',
  UPSTASH_REDIS_REST_TOKEN: 'token',
};
vi.mock('astro:env/server', () => ({ getSecret: (key: string) => secrets[key] }));

const store = vi.hoisted(() => ({ values: new Map<string, unknown>(), sets: new Map<string, Set<string>>() }));
vi.mock('@upstash/redis', () => ({
  Redis: class {
    async get(key: string) {
      return store.values.get(key) ?? null;
    }
    async set(key: string, value: unknown) {
      store.values.set(key, structuredClone(value));
    }
    async del(key: string) {
      store.values.delete(key);
    }
    async sadd(key: string, value: string) {
      if (!store.sets.has(key)) store.sets.set(key, new Set());
      store.sets.get(key)!.add(value);
    }
    async smembers(key: string) {
      return [...(store.sets.get(key) ?? [])];
    }
  },
}));

const { sign } = await import('../src/lib/admin-session');
const { POST: crear } = await import('../src/pages/api/prestamo/crear');
const { POST: movimiento } = await import('../src/pages/api/prestamo/movimiento');
const { getPrestamo, getPrestamoPorToken } = await import('../src/lib/prestamo-store');
const { hoyBogota } = await import('../src/lib/prestamo');

const valido = {
  deudor: 'Amigo de prueba',
  capitalInicial: 5_000_000,
  interesAnterior: 50_000,
  fechaInicio: '2026-12-01',
  tasaEA: 15.12,
  tasaFuente: 'Mejor CDT 360 días 13,12% (Superfinanciera, corte 26-nov-2026) + 2 puntos',
  tasaConsultada: '2026-12-09',
};

async function cookies(conSesion = true) {
  const token = conSesion ? await sign({ sub: 'admin', exp: Date.now() + 60_000 }, secrets.SESSION_SECRET!) : '';
  return { get: (name: string) => (name === '__admin_session' && token ? { value: token } : undefined) };
}

async function llamar(handler: typeof crear, body: unknown, conSesion = true) {
  return handler({
    request: new Request('https://omaralvarezo.co/api/prestamo', { method: 'POST', body: JSON.stringify(body) }),
    cookies: await cookies(conSesion),
    url: new URL('https://omaralvarezo.co/api/prestamo'),
  } as never);
}

async function nuevo() {
  const response = await llamar(crear, valido);
  const body = (await response.json()) as { id: string; enlace: string };
  return { ...body, token: body.enlace.split('/cuenta/')[1] };
}

beforeEach(() => {
  store.values.clear();
  store.sets.clear();
});

describe('POST /api/prestamo/crear', () => {
  it('sin sesión de admin responde 404 y no guarda nada', async () => {
    const response = await llamar(crear, valido, false);
    expect(response.status).toBe(404);
    expect(store.values.size).toBe(0);
  });

  it('rechaza una tasa por encima de la usura', async () => {
    const response = await llamar(crear, { ...valido, tasaEA: 30 });
    expect(response.status).toBe(400);
  });

  it('crea el préstamo con la tasa como fracción y un enlace que lo abre', async () => {
    const response = await llamar(crear, valido);
    expect(response.status).toBe(201);
    const { id, enlace } = (await response.json()) as { id: string; enlace: string };
    expect(enlace).toMatch(/^https:\/\/omaralvarezo\.co\/cuenta\/[a-f0-9]{64}$/);
    expect((await getPrestamo(id))?.tasaEA).toBe(0.1512);
    expect((await getPrestamoPorToken(enlace.split('/cuenta/')[1]))?.id).toBe(id);
    // En el almacén queda el hash, nunca el token.
    expect(JSON.stringify([...store.values.entries()])).not.toContain(enlace.split('/cuenta/')[1]);
  });
});

describe('POST /api/prestamo/movimiento', () => {
  it('rechaza un abono con fecha futura', async () => {
    const { id } = await nuevo();
    const response = await llamar(movimiento, { id, accion: 'abono', fecha: '2999-01-01', monto: 100_000 });
    expect(response.status).toBe(400);
  });

  it('guarda un abono válido', async () => {
    const { id } = await nuevo();
    const response = await llamar(movimiento, { id, accion: 'abono', fecha: hoyBogota(), monto: 100_000, nota: 'Nequi' });
    expect(response.status).toBe(200);
    const movs = (await getPrestamo(id))!.movimientos;
    expect(movs).toHaveLength(1);
    expect(movs[0]).toMatchObject({ tipo: 'abono', monto: 100_000, nota: 'Nequi' });
  });

  it('anula una sola vez y no borra el abono', async () => {
    const { id } = await nuevo();
    await llamar(movimiento, { id, accion: 'abono', fecha: hoyBogota(), monto: 100_000 });
    const abonoId = (await getPrestamo(id))!.movimientos[0].id;
    const primera = await llamar(movimiento, { id, accion: 'anular', movimientoId: abonoId, motivo: 'mal digitado' });
    expect(primera.status).toBe(200);
    const segunda = await llamar(movimiento, { id, accion: 'anular', movimientoId: abonoId, motivo: 'otra vez' });
    expect(segunda.status).toBe(400);
    expect((await getPrestamo(id))!.movimientos.map((m) => m.tipo)).toEqual(['abono', 'anulacion']);
  });

  it('un enlace nuevo apaga el anterior', async () => {
    const { id, token } = await nuevo();
    const response = await llamar(movimiento, { id, accion: 'enlace' });
    const { enlace } = (await response.json()) as { enlace: string };
    expect(await getPrestamoPorToken(token)).toBeNull();
    expect((await getPrestamoPorToken(enlace.split('/cuenta/')[1]))?.id).toBe(id);
  });

  it('sin sesión de admin responde 404', async () => {
    const { id } = await nuevo();
    const response = await llamar(movimiento, { id, accion: 'abono', fecha: hoyBogota(), monto: 1 }, false);
    expect(response.status).toBe(404);
  });
});
