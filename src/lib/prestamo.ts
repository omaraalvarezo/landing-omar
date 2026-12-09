// Cuenta de préstamo con interés diario. Cálculo puro: sin red ni reloj adentro.
// Reglas (diseño 2026-12-09-cuenta-prestamo):
// - Interés simple por tramo: capital × tasa diaria × días, redondeado al peso al cerrar el tramo.
// - El interés no genera interés (Código Civil, art. 2235).
// - Cada abono paga primero el interés pendiente y luego capital (art. 1653).
// - Lo que sobre después de saldar todo queda como saldo a favor.

/** Usura vigente en diciembre de 2026 (Superfinanciera). Ninguna tasa puede pasarla. */
export const USURA_EA = 0.2927;

export type Movimiento =
  | { id: string; tipo: 'abono'; fecha: string; monto: number; nota: string; creadoEn: string }
  | { id: string; tipo: 'anulacion'; fecha: string; anula: string; motivo: string; creadoEn: string };

export interface Prestamo {
  version: 1;
  id: string;
  deudor: string;
  capitalInicial: number;
  /** Interés causado antes del acuerdo nuevo. Se cobra, pero no genera interés. */
  interesAnterior: number;
  fechaInicio: string;
  /** Tasa efectiva anual como fracción: 0.1512 = 15,12% E.A. */
  tasaEA: number;
  tasaFuente: string;
  tasaConsultada: string;
  accessTokenHash: string;
  movimientos: Movimiento[];
  creadoEn: string;
}

export interface Fila {
  id: string;
  tipo: 'inicio' | 'abono';
  fecha: string;
  monto: number;
  nota: string;
  /** Días del tramo que cierra este movimiento. */
  dias: number;
  /** Interés causado en ese tramo. */
  interesCausado: number;
  aInteres: number;
  aCapital: number;
  aFavor: number;
  capitalDespues: number;
  interesPendienteDespues: number;
  anulado: { fecha: string; motivo: string } | null;
}

export interface Cuenta {
  filas: Fila[];
  capital: number;
  /** Interés por pagar hoy, incluido lo que corre desde el último movimiento. */
  interesPendiente: number;
  saldo: number;
  saldoAFavor: number;
  interesPorDia: number;
  /** Días e interés del tramo abierto: del último movimiento a hoy. */
  diasCorriendo: number;
  interesCorriendo: number;
}

const FECHA = /^(\d{4})-(\d{2})-(\d{2})$/;
const DIA_MS = 86_400_000;

export function esFecha(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const match = FECHA.exec(value);
  if (!match) return false;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return date.toISOString().slice(0, 10) === value;
}

function utc(fecha: string): number {
  const [y, m, d] = fecha.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

export function diasEntre(desde: string, hasta: string): number {
  return Math.round((utc(hasta) - utc(desde)) / DIA_MS);
}

export function tasaDiaria(ea: number): number {
  return Math.pow(1 + ea, 1 / 365) - 1;
}

export function hoyBogota(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Bogota',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** 2026-12-09 → «9 dic 2026». */
export function fechaCorta(fecha: string): string {
  return new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(utc(fecha)))
    .replace(/\./g, '');
}

/** 0.1512 → «15,12%». */
export function porcentaje(fraccion: number, decimales = 2): string {
  return `${(fraccion * 100).toFixed(decimales).replace('.', ',')}%`;
}

type Datos = Pick<Prestamo, 'capitalInicial' | 'interesAnterior' | 'fechaInicio' | 'tasaEA' | 'movimientos'>;

export function calcularCuenta(prestamo: Datos, hoy: string): Cuenta {
  const diaria = tasaDiaria(prestamo.tasaEA);
  const anulaciones = new Map<string, { fecha: string; motivo: string }>();
  for (const mov of prestamo.movimientos) {
    if (mov.tipo === 'anulacion' && !anulaciones.has(mov.anula)) {
      anulaciones.set(mov.anula, { fecha: mov.fecha, motivo: mov.motivo });
    }
  }

  const abonos = prestamo.movimientos
    .filter((mov): mov is Extract<Movimiento, { tipo: 'abono' }> => mov.tipo === 'abono')
    .sort((a, b) => a.fecha.localeCompare(b.fecha) || a.creadoEn.localeCompare(b.creadoEn));

  let capital = prestamo.capitalInicial;
  let interes = prestamo.interesAnterior;
  let aFavor = 0;
  let desde = prestamo.fechaInicio;

  const filas: Fila[] = [
    {
      id: 'inicio',
      tipo: 'inicio',
      fecha: prestamo.fechaInicio,
      monto: 0,
      nota: '',
      dias: 0,
      interesCausado: 0,
      aInteres: 0,
      aCapital: 0,
      aFavor: 0,
      capitalDespues: capital,
      interesPendienteDespues: interes,
      anulado: null,
    },
  ];

  for (const mov of abonos) {
    const anulado = anulaciones.get(mov.id) ?? null;
    if (anulado) {
      filas.push({
        id: mov.id, tipo: 'abono', fecha: mov.fecha, monto: mov.monto, nota: mov.nota,
        dias: 0, interesCausado: 0, aInteres: 0, aCapital: 0, aFavor: 0,
        capitalDespues: capital, interesPendienteDespues: interes, anulado,
      });
      continue;
    }

    const dias = Math.max(0, diasEntre(desde, mov.fecha));
    const causado = Math.round(capital * diaria * dias);
    interes += causado;
    const aInteres = Math.min(mov.monto, interes);
    const aCapital = Math.min(mov.monto - aInteres, capital);
    const sobra = mov.monto - aInteres - aCapital;
    interes -= aInteres;
    capital -= aCapital;
    aFavor += sobra;
    if (mov.fecha > desde) desde = mov.fecha;

    filas.push({
      id: mov.id, tipo: 'abono', fecha: mov.fecha, monto: mov.monto, nota: mov.nota,
      dias, interesCausado: causado, aInteres, aCapital, aFavor: sobra,
      capitalDespues: capital, interesPendienteDespues: interes, anulado: null,
    });
  }

  const diasCorriendo = Math.max(0, diasEntre(desde, hoy));
  const interesCorriendo = Math.round(capital * diaria * diasCorriendo);
  const interesPendiente = interes + interesCorriendo;

  return {
    filas,
    capital,
    interesPendiente,
    saldo: capital + interesPendiente,
    saldoAFavor: aFavor,
    interesPorDia: Math.round(capital * diaria),
    diasCorriendo,
    interesCorriendo,
  };
}
