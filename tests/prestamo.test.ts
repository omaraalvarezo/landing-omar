import { describe, expect, it } from 'vitest';
import { calcularCuenta, diasEntre, hoyBogota, tasaDiaria, type Movimiento } from '../src/lib/prestamo';

const base = {
  capitalInicial: 5_000_000,
  interesAnterior: 50_000,
  fechaInicio: '2026-12-01',
  tasaEA: 0.1512,
};

function abono(id: string, fecha: string, monto: number): Movimiento {
  return { id, tipo: 'abono', fecha, monto, nota: '', creadoEn: `${fecha}T12:00:00.000Z` };
}

describe('tasa y fechas', () => {
  it('convierte 15,12% E.A. a tasa diaria compuesta', () => {
    expect(tasaDiaria(0.1512)).toBeCloseTo(0.0003858, 7);
  });

  it('cuenta días calendario, incluido el 29 de febrero', () => {
    expect(diasEntre('2026-12-01', '2026-12-10')).toBe(9);
    expect(diasEntre('2028-02-28', '2028-03-01')).toBe(2);
  });

  it('da la fecha de Bogotá aunque en UTC ya sea el día siguiente', () => {
    expect(hoyBogota(new Date('2026-12-10T03:00:00Z'))).toBe('2026-12-09');
  });
});

describe('calcularCuenta', () => {
  it('reproduce el ejemplo del diseño', () => {
    const cuenta = calcularCuenta({ ...base, movimientos: [abono('a1', '2026-12-10', 1_000_000)] }, '2026-12-19');
    const fila = cuenta.filas.find((f) => f.id === 'a1')!;
    expect(fila.interesCausado).toBe(17_363);
    expect(fila.aInteres).toBe(67_363);
    expect(fila.aCapital).toBe(932_637);
    expect(cuenta.capital).toBe(4_067_363);
    expect(cuenta.interesCorriendo).toBe(14_124);
    expect(cuenta.interesPendiente).toBe(14_124);
    expect(cuenta.saldo).toBe(4_081_487);
    expect(cuenta.interesPorDia).toBe(1_569);
  });

  it('sin abonos, el interés anterior no genera interés', () => {
    const cuenta = calcularCuenta({ ...base, movimientos: [] }, '2026-12-10');
    expect(cuenta.interesPendiente).toBe(50_000 + 17_363);
    expect(cuenta.saldo).toBe(5_000_000 + 67_363);
  });

  it('dos abonos el mismo día: el segundo tramo no causa interés', () => {
    const cuenta = calcularCuenta(
      { ...base, movimientos: [abono('a1', '2026-12-10', 500_000), abono('a2', '2026-12-10', 500_000)] },
      '2026-12-10',
    );
    expect(cuenta.filas.find((f) => f.id === 'a2')!.interesCausado).toBe(0);
    expect(cuenta.capital).toBe(4_067_363);
  });

  it('un abono menor que el interés no baja capital y deja el faltante pendiente', () => {
    const cuenta = calcularCuenta({ ...base, movimientos: [abono('a1', '2026-12-10', 30_000)] }, '2026-12-10');
    expect(cuenta.capital).toBe(5_000_000);
    expect(cuenta.interesPendiente).toBe(67_363 - 30_000);
  });

  it('un abono que supera la deuda deja saldo a favor y para el interés', () => {
    const cuenta = calcularCuenta({ ...base, movimientos: [abono('a1', '2026-12-10', 6_000_000)] }, '2027-01-10');
    expect(cuenta.capital).toBe(0);
    expect(cuenta.interesPendiente).toBe(0);
    expect(cuenta.saldo).toBe(0);
    expect(cuenta.saldoAFavor).toBe(6_000_000 - 5_067_363);
    expect(cuenta.interesPorDia).toBe(0);
    expect(cuenta.interesCorriendo).toBe(0);
  });

  it('un abono anulado sale del cálculo pero queda en la tabla', () => {
    const movimientos: Movimiento[] = [
      abono('a1', '2026-12-10', 1_000_000),
      { id: 'n1', tipo: 'anulacion', fecha: '2026-12-11', anula: 'a1', motivo: 'mal digitado', creadoEn: '2026-12-11T12:00:00.000Z' },
    ];
    const cuenta = calcularCuenta({ ...base, movimientos }, '2026-12-10');
    expect(cuenta.capital).toBe(5_000_000);
    const fila = cuenta.filas.find((f) => f.id === 'a1')!;
    expect(fila.anulado).toEqual({ fecha: '2026-12-11', motivo: 'mal digitado' });
    expect(fila.aCapital).toBe(0);
  });

  it('ordena por fecha aunque los abonos se registren desordenados', () => {
    const cuenta = calcularCuenta(
      { ...base, movimientos: [abono('a2', '2026-12-15', 100_000), abono('a1', '2026-12-10', 1_000_000)] },
      '2026-12-15',
    );
    expect(cuenta.filas.filter((f) => f.tipo === 'abono').map((f) => f.id)).toEqual(['a1', 'a2']);
  });
});
