import { describe, expect, it } from 'vitest';
import {
  IMPL_TASKS_MAX,
  implementacionPriceNote,
  implementacionRows,
  implementacionSubject,
  validateImplementacion,
} from '../src/lib/implementacion';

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
      'Herramienta que usa hoy': 'Claude',
      Modalidad: 'Virtual',
    });
    expect(rows['Tareas que más tiempo le quitan']).toContain('cotizaciones');
    expect(rows['Referencia de precio']).toContain('$2.900.000');
  });

  it('el asunto dice curso, modalidad y empresa, y no pasa de 160 caracteres', () => {
    const result = validateImplementacion({ ...valid, business: '🏗️'.repeat(60) });
    if (!result.ok) throw new Error('debía validar');
    const subject = implementacionSubject(result.value);
    expect(subject.startsWith('Curso uno a uno · Virtual · ')).toBe(true);
    expect(Array.from(subject).length).toBeLessThanOrEqual(160);
  });
});
