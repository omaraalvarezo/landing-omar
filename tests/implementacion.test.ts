import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  IMPL_TASKS_MAX,
  implementacionMessage,
  implementacionPriceNote,
  implementacionRows,
  implementacionSubject,
  validateImplementacion,
} from '../src/lib/implementacion';

// Con Upstash "configurado" al importar el endpoint, el rate limit existe y se puede observar.
const secrets: Record<string, string | undefined> = {
  UPSTASH_REDIS_REST_URL: 'https://upstash.test',
  UPSTASH_REDIS_REST_TOKEN: 'token-de-prueba',
};
const limitMock = vi.fn();
vi.mock('astro:env/server', () => ({ getSecret: (key: string) => secrets[key] }));
vi.mock('@upstash/redis', () => ({ Redis: class {} }));
vi.mock('@upstash/ratelimit', () => ({
  Ratelimit: class {
    static fixedWindow() {
      return {};
    }
    limit = (...args: unknown[]) => limitMock(...args);
  },
}));

const { POST } = await import('../src/pages/api/implementacion');

const valid = {
  name: 'Ana Pérez',
  email: 'ana@example.com',
  business: 'Constructora Pérez',
  tasks: 'Armar cotizaciones en Excel y consolidar el reporte semanal.',
  tool: 'claude',
  modality: 'virtual',
  accepted: true,
};

const fieldOf = (body: Record<string, unknown>) => {
  const result = validateImplementacion(body);
  return result.ok ? null : result.field;
};

describe('validateImplementacion', () => {
  it('acepta lo mínimo y deja vacío lo opcional', () => {
    const result = validateImplementacion(valid);
    expect(result).toMatchObject({
      ok: true,
      value: { name: 'Ana Pérez', email: 'ana@example.com', phone: '', tool: 'claude', modality: 'virtual', workshop: false },
    });
  });

  it('pide nombre, correo válido y empresa', () => {
    expect(fieldOf({ ...valid, name: 'A' })).toBe('name');
    expect(fieldOf({ ...valid, email: 'ana@' })).toBe('email');
    expect(fieldOf({ ...valid, business: '' })).toBe('business');
  });

  it('el WhatsApp es opcional, pero si viene tiene que ser un número', () => {
    expect(fieldOf({ ...valid, phone: 'abc' })).toBe('phone');
    expect(fieldOf({ ...valid, phone: '+57 300 123 4567' })).toBeNull();
  });

  it('las tareas van de 20 a 600 caracteres, contando un emoji como uno', () => {
    expect(fieldOf({ ...valid, tasks: 'x'.repeat(19) })).toBe('tasks');
    expect(fieldOf({ ...valid, tasks: '📊'.repeat(IMPL_TASKS_MAX) })).toBeNull();
    expect(fieldOf({ ...valid, tasks: '📊'.repeat(IMPL_TASKS_MAX + 1) })).toBe('tasks');
  });

  it('solo acepta las herramientas y modalidades de la lista', () => {
    expect(fieldOf({ ...valid, tool: 'copilot' })).toBe('tool');
    expect(fieldOf({ ...valid, modality: 'grupal' })).toBe('modality');
  });

  it('sin la autorización de datos marcada no pasa', () => {
    expect(fieldOf({ ...valid, accepted: false })).toBe('accepted');
    expect(fieldOf({ ...valid, accepted: 'true' })).toBe('accepted');
  });

  it('quita los signos < y > de lo que escribe el visitante', () => {
    const result = validateImplementacion({
      ...valid,
      name: 'Ana <script>',
      tasks: 'Cotizar <b>todo</b> a mano cada semana.',
    });
    expect(result.ok && result.value.name).toBe('Ana script');
    expect(result.ok && result.value.tasks).toBe('Cotizar btodo/b a mano cada semana.');
  });

  it('el abono del taller solo cuenta si llega marcado de verdad', () => {
    const marked = validateImplementacion({ ...valid, workshop: true });
    const text = validateImplementacion({ ...valid, workshop: 'on' });
    expect(marked.ok && marked.value.workshop).toBe(true);
    expect(text.ok && text.value.workshop).toBe(false);
  });
});

describe('nota de precio, filas y asunto', () => {
  it('individual: el precio completo', () => {
    expect(implementacionPriceNote({ modality: 'virtual', workshop: false })).toContain('$2.900.000');
  });

  it('con el taller de Arkhē: descuenta el abono', () => {
    const note = implementacionPriceNote({ modality: 'presencial', workshop: true });
    expect(note).toContain('$2.650.000');
    expect(note).toContain('$250.000');
  });

  it('equipo: su precio, sin abono aunque venga marcado', () => {
    const note = implementacionPriceNote({ modality: 'equipo', workshop: true });
    expect(note).toContain('$4.800.000');
    expect(note).not.toContain('$250.000');
  });

  it('las filas llevan lo que Omar necesita para responder', () => {
    const result = validateImplementacion({ ...valid, phone: '3001234567' });
    if (!result.ok) throw new Error('debía validar');
    const rows = Object.fromEntries(implementacionRows(result.value));
    expect(rows).toMatchObject({
      Nombre: 'Ana Pérez',
      Correo: 'ana@example.com',
      WhatsApp: '3001234567',
      'Empresa o actividad': 'Constructora Pérez',
      'Herramienta de IA': 'Claude',
      Modalidad: 'Virtual',
    });
    expect(rows['Tareas que más tiempo quitan']).toContain('cotizaciones');
    expect(rows['Precio que aplica']).toContain('$2.900.000');
  });

  it('el mensaje de respaldo saluda y lleva todas las filas, listo para pegar en un correo', () => {
    const result = validateImplementacion({ ...valid, workshop: true });
    if (!result.ok) throw new Error('debía validar');
    const message = implementacionMessage(result.value);
    expect(message.startsWith('Hola Omar, quiero pedir la llamada de 15 minutos del curso uno a uno.')).toBe(true);
    expect(message).toContain('Nombre: Ana Pérez');
    expect(message).toContain('Correo: ana@example.com');
    expect(message).toContain('Tareas que más tiempo quitan: Armar cotizaciones en Excel');
    expect(message).toContain('$2.650.000');
  });

  it('el asunto dice curso, modalidad y empresa, y no pasa de 160 caracteres', () => {
    const result = validateImplementacion({ ...valid, business: '🏗️'.repeat(60) });
    if (!result.ok) throw new Error('debía validar');
    const subject = implementacionSubject(result.value);
    expect(subject.startsWith('Curso uno a uno · Virtual · ')).toBe(true);
    expect(Array.from(subject).length).toBeLessThanOrEqual(160);
  });
});

const call = (body: unknown, contentType = 'application/json') =>
  POST({
    request: new Request('http://localhost/api/implementacion', {
      method: 'POST',
      headers: { 'content-type': contentType },
      body: JSON.stringify(body),
    }),
    clientAddress: '127.0.0.1',
  } as never);

describe('POST /api/implementacion', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    for (const key of Object.keys(secrets)) delete secrets[key];
    fetchMock.mockReset();
    limitMock.mockReset();
    limitMock.mockResolvedValue({ success: true });
    vi.stubGlobal('fetch', fetchMock);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('sin RESEND_API_KEY responde 503 con el correo de respaldo', async () => {
    const response = await call(valid);
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ fallbackEmail: 'omaraalvarezo@gmail.com' });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('sin la llave de correo no gasta el cupo de envíos de esa conexión', async () => {
    await call(valid);
    expect(limitMock).not.toHaveBeenCalled();
  });

  it('pasado el cupo de la hora responde 429 y no envía', async () => {
    secrets.RESEND_API_KEY = 're_test';
    limitMock.mockResolvedValue({ success: false });
    const response = await call(valid);
    expect(response.status).toBe(429);
    expect(limitMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('responde 400 con el campo cuando algo no valida', async () => {
    const response = await call({ ...valid, modality: 'grupal' });
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ field: 'modality' });
  });

  it('con el honeypot lleno responde 200 y no envía nada', async () => {
    secrets.RESEND_API_KEY = 're_test';
    const response = await call({ ...valid, website: 'spam' });
    expect(response.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('rechaza lo que no llega como JSON', async () => {
    secrets.RESEND_API_KEY = 're_test';
    const response = await call(valid, 'text/plain');
    expect(response.status).toBe(415);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('envía la solicitud al correo de Omar con asunto, filas y reply_to', async () => {
    secrets.RESEND_API_KEY = 're_test';
    fetchMock.mockResolvedValue(new Response('{}', { status: 200 }));
    const response = await call({
      ...valid,
      phone: '+57 300 123 4567',
      tasks: 'Cotizar en Excel & perseguir reportes cada semana.',
      workshop: true,
    });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });

    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe('https://api.resend.com/emails');
    const sent = JSON.parse(init.body);
    expect(sent.to).toEqual(['omaraalvarezo@gmail.com']);
    expect(sent.reply_to).toBe('ana@example.com');
    expect(sent.subject).toBe('Curso uno a uno · Virtual · Constructora Pérez');
    expect(sent.text).toContain('Nueva solicitud del curso uno a uno');
    expect(sent.text).toContain('Tareas que más tiempo quitan: Cotizar en Excel & perseguir reportes cada semana.');
    expect(sent.text).toContain('WhatsApp: +57 300 123 4567');
    expect(sent.text).toContain('$2.650.000');
    expect(sent.html).toContain('Cotizar en Excel &amp; perseguir');
    expect(init.headers['Idempotency-Key']).toMatch(/^implementacion-[0-9a-f]{64}$/);
  });

  it('el mismo envío da la misma llave y otra modalidad da otra', async () => {
    secrets.RESEND_API_KEY = 're_test';
    fetchMock.mockResolvedValue(new Response('{}', { status: 200 }));
    await call(valid);
    await call(valid);
    await call({ ...valid, modality: 'presencial' });
    const keys = fetchMock.mock.calls.map(([, init]) => init.headers['Idempotency-Key']);
    expect(keys[0]).toBe(keys[1]);
    expect(keys[2]).not.toBe(keys[0]);
  });

  it('si Resend falla responde 502 con fallbackEmail', async () => {
    secrets.RESEND_API_KEY = 're_test';
    fetchMock.mockResolvedValue(new Response('{}', { status: 500 }));
    const response = await call(valid);
    expect(response.status).toBe(502);
    expect(await response.json()).toMatchObject({ fallbackEmail: 'omaraalvarezo@gmail.com' });
  });
});
