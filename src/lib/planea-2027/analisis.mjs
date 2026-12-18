// Análisis sobre los ejemplos: pruebas de estrés, palancas de caja, flujo semanal de 13 semanas,
// estimación de diciembre y capacidad. Todo se recalcula desde el simulador: el PDF no trae
// ninguna cifra escrita a mano.
import { simular, resumenAnio, nombreMes } from './empresa.mjs';
import { ESCENARIOS } from './ejemplos.mjs';
import { horasAnio } from './laboral.mjs';

const r = Math.round;

/** Pruebas de estrés individuales y combinadas sobre el escenario base. */
export function pruebasEstres(cfg, legal, { costoTrabajadorExtra }) {
  const base = ESCENARIOS.base;
  const casos = [
    { id: 'base', nombre: 'Escenario base (referencia)', esc: base },
    { id: 'ventas10', nombre: 'Ventas −10% (volumen)', esc: { ...base, volumen: base.volumen * 0.9 } },
    { id: 'ventas20', nombre: 'Ventas −20% (volumen)', esc: { ...base, volumen: base.volumen * 0.8 } },
    { id: 'prov5', nombre: 'Proveedores +5 puntos', esc: { ...base, proveedoresDelta: 0.05 } },
    { id: 'prov10', nombre: 'Proveedores +10 puntos', esc: { ...base, proveedoresDelta: 0.1 } },
    { id: 'usd10', nombre: 'Dólar +10% sobre el base', esc: { ...base, fx: (1 + base.fx) * 1.1 - 1 } },
    { id: 'usd25', nombre: 'Dólar +25% sobre el base', esc: { ...base, fx: (1 + base.fx) * 1.25 - 1 } },
    { id: 'tasa3', nombre: 'Tasa del crédito +3 puntos', esc: { ...base, tasaDelta: 0.03 } },
    { id: 'cobro15', nombre: 'Clientes pagan 15 días más tarde', esc: { ...base, rezagoCobro: 0.5 } },
    { id: 'cobro30', nombre: 'Clientes pagan 30 días más tarde', esc: { ...base, rezagoCobro: 1 } },
    { id: 'pierde', nombre: 'Pierde la constructora en julio', esc: { ...base, clienteHastaMes: 6 } },
    { id: 'contrata', nombre: 'Contrata una persona más (mínimo)', esc: { ...base, contratacionExtra: costoTrabajadorExtra } },
    { id: 'sinTraslado', nombre: 'No puede subir precios', esc: { ...base, preciosCongelados: true } },
    {
      id: 'combinado',
      nombre: 'Combinado: ventas −10%, proveedores +5, tasa +3 y cobro 30 días tarde',
      esc: { ...base, volumen: base.volumen * 0.9, proveedoresDelta: 0.05, tasaDelta: 0.03, rezagoCobro: 1 },
    },
  ];
  const ref = resumenAnio(simular(cfg, base, legal), 2027);
  return casos.map((caso) => {
    const res = resumenAnio(simular(cfg, caso.esc, legal), 2027);
    return {
      id: caso.id,
      nombre: caso.nombre,
      utilidadNeta: res.er.utilidadNeta,
      deltaUtilidad: res.er.utilidadNeta - ref.er.utilidadNeta,
      cajaMinima: res.cajaMinima,
      mesCajaMinima: res.mesCajaMinima,
      primerDeficit: res.primerDeficit,
      cajaFinal: res.cajaFinal,
    };
  });
}

/** Palancas de caja: qué pasa con la caja mínima si se cambia cobro, proveedores o inventario. */
export function palancasCaja(cfg, legal) {
  const base = ESCENARIOS.base;
  const opciones = [
    { id: 'base', nombre: 'Plan base (sin cambios)', cambios: {} },
    { id: 'anticipo', nombre: 'Constructora: 50% de anticipo y 50% a 60 días', cambios: { clienteNuevo: { ...cfg.clienteNuevo, cobro: [0.5, 0, 0.5] } } },
    { id: 'cartera', nombre: 'Cartera de contratistas: de ~48 a ~39 días', cambios: { cobro: { ...cfg.cobro, credito: [0, 0.7, 0.3] } } },
    { id: 'proveedores', nombre: 'Proveedores: de 30 a 45 días', cambios: { pagoProveedores: [0, 0.5, 0.5] } },
    { id: 'inventario', nombre: 'Inventario: de 2,3 a 1,9 meses (≈70 a ≈57 días)', cambios: { coberturaInventario: 1.9 } },
  ];
  opciones.push({
    id: 'todas',
    nombre: 'Las cuatro juntas',
    cambios: Object.assign({}, ...opciones.slice(1).map((o) => o.cambios)),
  });
  const ref = resumenAnio(simular(cfg, base, legal), 2027);
  return opciones.map((o) => {
    const res = resumenAnio(simular(cfg, base, legal, o.cambios), 2027);
    return {
      id: o.id,
      nombre: o.nombre,
      cajaMinima: res.cajaMinima,
      mesCajaMinima: res.mesCajaMinima,
      mejoraCajaMinima: res.cajaMinima - ref.cajaMinima,
      cajaFinal: res.cajaFinal,
      utilidadNeta: res.er.utilidadNeta,
    };
  });
}

/**
 * Flujo de caja semanal de las primeras 13 semanas de 2027, armado desde los totales mensuales con
 * reglas de fecha explícitas. La suma de los días 1 a 90 (ene–mar) es igual al flujo mensual.
 */
export const REGLAS_SEMANA = {
  contado: 'parejo',
  cartera: 'parejo',
  proveedores: 'parejo',
  otrosGastos: 'parejo',
  salarios: 'quincenas',
  seguridadSocial: 10,
  arriendo: 5,
  intereses: 15,
  capital: 15,
  inversiones: 10,
  retiros: 'ultimo',
  impuestos: 20,
  prestaciones: 'prestaciones',
};

export function flujo13Semanas(sim) {
  const meses2027 = sim.meses.filter((x) => x.anio === 2027);
  const diasMes = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const inicioMes = diasMes.map((_, i) => diasMes.slice(0, i).reduce((s, d) => s + d, 0)); // día 0-indexado
  const totalDias = 91; // 13 semanas: 1 ene a 1 abr
  const filas = {};
  const poner = (concepto, dia, monto) => {
    if (dia >= totalDias || !monto) return;
    filas[concepto] ??= new Array(totalDias).fill(0);
    filas[concepto][dia] += monto;
  };
  const repartirParejo = (concepto, mesIdx, monto, signo) => {
    const d = diasMes[mesIdx];
    let asignado = 0;
    for (let k = 0; k < d; k++) {
      const parte = k === d - 1 ? monto - asignado : r(monto / d);
      asignado += parte;
      poner(concepto, inicioMes[mesIdx] + k, signo * parte);
    }
  };
  for (let mi = 0; mi < 4; mi++) {
    const mes = meses2027[mi];
    const { entradas, salidas } = mes.caja;
    for (const [k, v] of Object.entries(entradas)) if (v) repartirParejo(k, mi, v, 1);
    for (const [k, v] of Object.entries(salidas)) {
      if (!v) continue;
      const regla = REGLAS_SEMANA[k];
      const base = inicioMes[mi];
      if (regla === 'parejo') repartirParejo(k, mi, v, -1);
      else if (regla === 'quincenas') { const mitad = r(v / 2); poner(k, base + 14, -mitad); poner(k, base + diasMes[mi] - 1, -(v - mitad)); }
      else if (regla === 'ultimo') poner(k, base + diasMes[mi] - 1, -v);
      else if (regla === 'prestaciones') poner(k, base + (mi === 0 ? 30 : mi === 1 ? 13 : diasMes[mi] - 1), -v); // intereses 31 ene, cesantías 14 feb, prima fin de mes
      else poner(k, base + regla - 1, -v);
    }
  }
  const conceptos = Object.keys(filas);
  const semanas = [];
  let caja = meses2027[0].caja.cajaInicial;
  for (let s = 0; s < 13; s++) {
    const desde = s * 7;
    const hasta = desde + 7;
    const porConcepto = Object.fromEntries(conceptos.map((c) => [c, filas[c].slice(desde, hasta).reduce((a, b) => a + b, 0)]));
    const neto = Object.values(porConcepto).reduce((a, b) => a + b, 0);
    const inicial = caja;
    caja += neto;
    const fecha = (dia) => { let m = 0; while (m < 11 && dia >= inicioMes[m + 1]) m++; return `${dia - inicioMes[m] + 1} ${nombreMes(m + 1)}`; };
    semanas.push({ semana: s + 1, desde: fecha(desde), hasta: fecha(hasta - 1), inicial, porConcepto, neto, final: caja });
  }
  // Control: caja acumulada al día 90 = caja final de marzo.
  let alDia90 = meses2027[0].caja.cajaInicial;
  for (const c of conceptos) alDia90 += filas[c].slice(0, 90).reduce((a, b) => a + b, 0);
  return { semanas, controlMarzo: { calculado: alDia90, mensual: meses2027[2].caja.cajaFinal } };
}

/**
 * Estimación de diciembre cuando falta el cierre: noviembre real × (diciembre/noviembre del año
 * anterior). Nunca «promedio de once meses × 12».
 */
export function estimarDiciembre(nov2026, nov2025, dic2025) {
  const factor = dic2025 / nov2025;
  return { factor, estimado: r(nov2026 * factor) };
}

/** Horas que pide la demanda frente a las horas disponibles de los detailers, por mes. */
export function capacidadDetailing(sim, cfg, legal, anio = 2027) {
  const horas = horasAnio(anio, legal.jornada[anio]);
  const detailers = cfg.nomina.filter((t) => t.directa).length;
  const disponiblesMes = (detailers * horas.disponibles) / 12;
  return sim.meses
    .filter((x) => x.anio === anio)
    .map((x) => ({ mes: x.etiqueta, demanda: r(x.unidadesHoras), disponibles: r(disponiblesMes), ocupacion: x.unidadesHoras / disponiblesMes }));
}
