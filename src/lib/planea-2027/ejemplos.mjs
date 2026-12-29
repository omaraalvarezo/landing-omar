// Dos empresas FICTICIAS para la guía «Planea tu 2027 con IA». Ningún dato sale de Enzo Motorsport,
// de Arkhē ni de un cliente: nombres, precios, costos y volúmenes son inventados y redondos a propósito.
// Montos de la config en pesos por unidad (precios y costos) o en MILES de pesos (gastos, saldos).
import { simular, resumenAnio, equilibrio, costoUnitario } from './empresa.mjs';
import { costoMensual, horasAnio } from './laboral.mjs';

const r = Math.round;
const IVA = 0.19;

/** Escenarios 2027 del ejemplo: supuestos propios, no pronósticos. Coinciden con el PDF de contexto. */
export const ESCENARIOS = {
  // Favorable: PIB cerca de 2,6% (Banco Mundial), inflación 4,8% (BanRep IPM), dólar cerca de 3.300 (EME dic 2026)
  // y recortes de tasa desde el primer semestre.
  favorable: { id: 'favorable', nombre: 'Favorable', volumen: 1.03, proveedoresDelta: -0.01, fx: -0.05, tasaDelta: -0.015, ipcArriendo: 0.066, energia: 0.06, ipc: 0.048 },
  // Base: PIB cerca de 1,7% (BanRep, OCDE), inflación 5,3% (EME a dic 2027), dólar estable en el promedio de 2026
  // (EME: 3.445 a fin de 2027) y tasa de política sin cambio en el promedio del año.
  base: { id: 'base', nombre: 'Base', volumen: 1.01, proveedoresDelta: 0, fx: 0, tasaDelta: 0, ipcArriendo: 0.068, energia: 0.09, ipc: 0.053 },
  // Adverso: ventas en volumen 8% abajo, dólar 15% más caro, dos alzas adicionales de tasa y la inflación pegada
  // en el nivel de noviembre de 2026 (6,6%).
  adverso: { id: 'adverso', nombre: 'Adverso', volumen: 0.92, proveedoresDelta: 0.025, fx: 0.15, tasaDelta: 0.02, ipcArriendo: 0.071, energia: 0.13, ipc: 0.066 },
};
const BASE2026 = { volumen: 1, proveedoresDelta: 0, fx: 0, tasaDelta: 0, ipcArriendo: 0, energia: 0, ipc: 0 };

const ESTACIONALIDAD_FERRETERIA = [0.86, 0.9, 1.0, 0.96, 1.02, 0.97, 0.99, 1.04, 1.0, 1.05, 1.08, 1.13];
const ESTACIONALIDAD_DETAILING = [0.84, 0.88, 0.97, 0.95, 1.0, 1.04, 1.02, 0.98, 0.96, 1.0, 1.1, 1.26];

/**
 * Balance de apertura al 1 ene 2026, coherente con un 2025 «estable»: mismas cantidades con
 * precios y volumen más bajos. Devuelve cartera y proveedores ya repartidos por mes de cobro/pago.
 */
function apertura(cfg, { caja, activoFijo, rentaPorPagar, deflactor }) {
  const ventas2025 = (m) =>
    cfg.productos.reduce((s, p) => s + cfg.unidadesBase[p.id] * cfg.estacionalidad[m - 1] * p.precio[2026], 0) / 1000 / deflactor;
  const costo2025 = (m) =>
    cfg.productos.reduce((s, p) => s + cfg.unidadesBase[p.id] * cfg.estacionalidad[m - 1] * p.costo[2026], 0) / 1000 / deflactor;
  const cobrosPendientes = new Map();
  const plan = cfg.cobro.credito;
  for (let k = 1; k <= plan.length; k++) {
    const mes2025 = 13 - k;
    const credito = r(ventas2025(mes2025) * (1 + IVA)) - r(r(ventas2025(mes2025) * (1 + IVA)) * cfg.cobro.contado);
    plan.forEach((f, j) => {
      const destino = -k + j;
      if (destino >= 0) cobrosPendientes.set(destino, (cobrosPendientes.get(destino) ?? 0) + r(credito * f));
    });
  }
  const pagosPendientes = new Map();
  const comprasDic = r(costo2025(12) * (1 + IVA));
  cfg.pagoProveedores.forEach((f, j) => {
    const destino = -1 + j;
    if (destino >= 0) pagosPendientes.set(destino, (pagosPendientes.get(destino) ?? 0) + r(comprasDic * f));
  });
  const enero2026 = cfg.productos.reduce((s, p) => s + cfg.unidadesBase[p.id] * cfg.estacionalidad[0] * p.costo[2026], 0) / 1000;
  const novDic = ventas2025(11) + ventas2025(12);
  return {
    caja,
    activoFijo,
    rentaPorPagar,
    inventario: r(cfg.coberturaInventario * enero2026),
    cartera: [...cobrosPendientes.values()].reduce((s, v) => s + v, 0),
    proveedores: [...pagosPendientes.values()].reduce((s, v) => s + v, 0),
    ivaPorPagar: r(IVA * (novDic - (costo2025(11) + costo2025(12)))),
    icaPorPagar: r((cfg.ica ?? 0) * novDic),
    cobrosPendientes: [...cobrosPendientes.entries()],
    pagosPendientes: [...pagosPendientes.entries()],
  };
}

/** Precio que conserva el margen bruto % del producto con el costo de reposición del escenario base. */
export function precioConservaMargen(p, redondeo) {
  const margen = (p.precio[2026] - p.costo[2026]) / p.precio[2026];
  const costo = costoUnitario(p, 2027, ESCENARIOS.base);
  return Math.ceil(costo / (1 - margen) / redondeo) * redondeo;
}

// ------------------------------------------------------------------ Ejemplo B: ferretería
export function ferreteria() {
  const productos = [
    { id: 'cemento', nombre: 'Cemento gris (bulto 50 kg)', precio: { 2026: 33000 }, costo: { 2026: 28400 }, importado: 0, aumentoLocal: 0.07, politica: 'pesos' },
    { id: 'pintura', nombre: 'Pintura tipo 1 (galón)', precio: { 2026: 86000 }, costo: { 2026: 56500 }, importado: 0, aumentoLocal: 0.065, politica: 'margen' },
    { id: 'electrico', nombre: 'Material eléctrico (rollo de cable)', precio: { 2026: 120000 }, costo: { 2026: 84000 }, importado: 0.4, aumentoLocal: 0.05, aumentoExterno: 0.02, politica: 'margen' },
    { id: 'herramienta', nombre: 'Herramienta manual (unidad promedio)', precio: { 2026: 52000 }, costo: { 2026: 33500 }, importado: 0.7, aumentoLocal: 0.04, aumentoExterno: 0.02, politica: 'margen' },
    { id: 'tornilleria', nombre: 'Tornillería y fijaciones (paquete)', precio: { 2026: 9000 }, costo: { 2026: 4600 }, importado: 0.5, aumentoLocal: 0.05, aumentoExterno: 0.02, politica: 'margen' },
  ];
  const cfg = {
    id: 'ferreteria',
    nombre: 'Ferretería del ejemplo S.A.S.',
    productos,
    unidadesBase: { cemento: 1100, pintura: 320, electrico: 255, herramienta: 420, tornilleria: 1550 },
    estacionalidad: ESTACIONALIDAD_FERRETERIA,
    iva: IVA,
    // Contado 55% (efectivo, transferencia y datáfono); crédito 45% a contratistas: pactado a 30 días,
    // en la práctica 40% se cobra al mes siguiente y 60% al subsiguiente (unos 48 días).
    cobro: { contado: 0.55, credito: [0, 0.4, 0.6] },
    datafono: { participacion: 0.25, comision: 0.0285 },
    // Cliente nuevo que el dueño quiere tomar desde febrero: una constructora que paga a 60 días.
    clienteNuevo: { desdeMes: 2, descuento: 0.04, cobro: [0, 0, 1], unidades: { cemento: 260, electrico: 45 } },
    coberturaInventario: 2.3, // meses del costo de ventas siguiente (≈ 70 días)
    pagoProveedores: [0, 1], // a 30 días
    factorEnero2028: 1.05,
    nomina: [
      { cargo: 'Vendedor de mostrador', salario: { 2025: 'smmlv', 2026: 'smmlv', 2027: 'smmlv' }, arl: 'I' },
      { cargo: 'Auxiliar de bodega', salario: { 2025: 'smmlv', 2026: 'smmlv', 2027: 'smmlv' }, arl: 'II' },
      { cargo: 'Conductor de domicilios', salario: { 2025: 'smmlv', 2026: 'smmlv', 2027: 'smmlv' }, arl: 'IV' },
      { cargo: 'Administradora', salario: { 2025: 2200000, 2026: 2400000, 2027: 2600000 }, arl: 'I' },
    ],
    exonerado: true,
    gastos: [
      { id: 'arriendo', nombre: 'Arriendo de local y bodega', grupo: 'admin', mensual2026: 6200, aumento: 'ipcArriendo', desdeMes: 2 },
      { id: 'servicios', nombre: 'Energía, agua e internet', grupo: 'admin', mensual2026: 1150, aumento: 'energia' },
      { id: 'contabilidad', nombre: 'Contador y software', grupo: 'admin', mensual2026: 1300, aumento: 'ipc' },
      { id: 'seguros', nombre: 'Seguros', grupo: 'admin', mensual2026: 380, aumento: 'ipc' },
      { id: 'mantenimiento', nombre: 'Mantenimiento del vehículo', grupo: 'admin', mensual2026: 450, aumento: 'ipc' },
      { id: 'otros', nombre: 'Otros gastos', grupo: 'admin', mensual2026: 700, aumento: 'ipc' },
      { id: 'publicidad', nombre: 'Publicidad', grupo: 'comercial', mensual2026: 600, aumento: 0 },
    ],
    gastosVariables: [{ id: 'transporte', nombre: 'Combustible y peajes de domicilios', grupo: 'comercial', pctVentas: 0.011 }],
    ica: 0.007, // tarifa de EJEMPLO: la fija cada municipio
    depreciacionMes: 1100,
    credito: { saldo: 90000, tasaEA: 0.205, plazoMeses: 30 },
    tarifaRenta: 0.35,
    cuotasRenta: [5, 7], // EJEMPLO: las fechas reales dependen del calendario y del NIT
    retiros: { 2026: 5000, 2027: 5500 },
    base2026: BASE2026,
  };
  cfg.apertura = apertura(cfg, { caja: 55000, activoFijo: 70000, rentaPorPagar: 24000, deflactor: 1.055 * 1.02 });
  cfg.precios2027 = Object.fromEntries(
    productos.map((p) => {
      if (p.politica === 'pesos') {
        // Producto gancho: conserva el margen en pesos por unidad, no el porcentaje.
        const costo = costoUnitario(p, 2027, ESCENARIOS.base);
        return [p.id, Math.ceil((costo + (p.precio[2026] - p.costo[2026])) / 100) * 100];
      }
      return [p.id, precioConservaMargen(p, p.precio[2026] >= 50000 ? 1000 : 100)];
    }),
  );
  return cfg;
}

// ------------------------------------------------------------------ Ejemplo A: detailing
export function detailing() {
  const productos = [
    { id: 'lavado', nombre: 'Lavado detallado', precio: { 2026: 85000 }, costo: { 2026: 9000 }, horas: 1.5, importado: 0, aumentoLocal: 0.06, competencia: 95000 },
    { id: 'interior', nombre: 'Limpieza interior profunda', precio: { 2026: 240000 }, costo: { 2026: 28000 }, horas: 4, importado: 0, aumentoLocal: 0.06, competencia: 290000 },
    { id: 'pulida', nombre: 'Pulida y encerado', precio: { 2026: 360000 }, costo: { 2026: 45000 }, horas: 5, importado: 0.3, aumentoLocal: 0.06, aumentoExterno: 0.02, competencia: 420000 },
    { id: 'ceramico', nombre: 'Corrección de pintura + cerámico 2 años', precio: { 2026: 1450000 }, costo: { 2026: 290000 }, horas: 16, importado: 0.6, aumentoLocal: 0.05, aumentoExterno: 0.03, comisionVenta: 0.05, competencia: 1600000 },
  ];
  const cfg = {
    id: 'detailing',
    nombre: 'Estudio de detailing del ejemplo S.A.S.',
    productos,
    unidadesBase: { lavado: 150, interior: 30, pulida: 18, ceramico: 6 },
    estacionalidad: ESTACIONALIDAD_DETAILING,
    iva: IVA,
    // Casi todo se cobra al entregar el carro; 8% son flotas de empresas a 30 días.
    cobro: { contado: 0.92, credito: [0, 1] },
    datafono: { participacion: 0.6, comision: 0.0285 },
    coberturaInventario: 0.6,
    pagoProveedores: [0, 1],
    factorEnero2028: 1.05,
    nomina: [
      { cargo: 'Detailer 1', salario: { 2025: 'smmlv', 2026: 'smmlv', 2027: 'smmlv' }, arl: 'II', directa: true },
      { cargo: 'Detailer 2', salario: { 2025: 'smmlv', 2026: 'smmlv', 2027: 'smmlv' }, arl: 'II', directa: true },
      { cargo: 'Detailer 3', salario: { 2025: 'smmlv', 2026: 'smmlv', 2027: 'smmlv' }, arl: 'II', directa: true },
      { cargo: 'Detailer 4', salario: { 2025: 'smmlv', 2026: 'smmlv', 2027: 'smmlv' }, arl: 'II', directa: true },
      { cargo: 'Asesora de servicio', salario: { 2025: 2000000, 2026: 2300000, 2027: 2500000 }, arl: 'I' },
    ],
    exonerado: true,
    gastos: [
      { id: 'arriendo', nombre: 'Arriendo de la bodega', grupo: 'admin', mensual2026: 4200, aumento: 'ipcArriendo', desdeMes: 3 },
      { id: 'servicios', nombre: 'Energía y agua', grupo: 'admin', mensual2026: 1300, aumento: 'energia' },
      { id: 'contabilidad', nombre: 'Contador y software', grupo: 'admin', mensual2026: 900, aumento: 'ipc' },
      { id: 'seguros', nombre: 'Seguros', grupo: 'admin', mensual2026: 300, aumento: 'ipc' },
      { id: 'otros', nombre: 'Otros gastos', grupo: 'admin', mensual2026: 600, aumento: 'ipc' },
      { id: 'publicidad', nombre: 'Pauta y contenido', grupo: 'comercial', mensual2026: 1200, aumento: 0 },
    ],
    gastosVariables: [],
    ica: 0.007,
    depreciacionMes: 900,
    inversiones: [{ anio: 2027, mes: 3, monto: 14000, vidaMeses: 60, nombre: 'Segunda hidrolavadora y pulidoras' }],
    credito: { saldo: 0, tasaEA: 0, plazoMeses: 0 },
    tarifaRenta: 0.35,
    cuotasRenta: [5, 7],
    retiros: { 2026: 3500, 2027: 3500 },
    base2026: BASE2026,
  };
  cfg.apertura = apertura(cfg, { caja: 22000, activoFijo: 45000, rentaPorPagar: 9000, deflactor: 1.06 * 1.02 });
  cfg.precios2027 = {}; // se fijan con la metodología de precios (preciosDetailing)
  return cfg;
}

/**
 * Metodología de precios por servicio (detailing): costo por hora productiva de los detailers,
 * margen bruto objetivo, comisiones sobre la base real (precio con IVA para el datáfono) y techo de
 * la competencia. Devuelve la tabla completa que muestra la guía.
 */
export function preciosDetailing(cfg, legal, { margenObjetivo = 0.55, ocupacion = 0.78 } = {}) {
  const horas = horasAnio(2027, legal.jornada[2027]);
  const detailers = cfg.nomina.filter((t) => t.cargo.startsWith('Detailer'));
  const costoAnualDetailers = detailers.reduce(
    (s, t) => s + costoMensual({ salario: legal[2027].smmlv, smmlv: legal[2027].smmlv, auxilio: legal[2027].auxilio, tasas: legal.tasas, claseArl: t.arl, exonerado: cfg.exonerado, regimen: legal[2027].exoneracion }).costoAnual,
    0,
  );
  const horasProductivas = detailers.length * horas.disponibles * ocupacion;
  const costoHora = costoAnualDetailers / horasProductivas;
  const comisionDatafonoSobreNeto = cfg.datafono.participacion * cfg.datafono.comision * (1 + IVA); // la comisión se cobra sobre el precio con IVA

  const filas = cfg.productos.map((p) => {
    const insumos2026 = p.costo[2026];
    const insumos2027 = costoUnitario(p, 2027, ESCENARIOS.base);
    const comisionVenta = p.comisionVenta ?? 0;
    const tasaComisiones = comisionDatafonoSobreNeto + comisionVenta;
    const manoObra = p.horas * costoHora;
    const costoDirecto2027 = insumos2027 + manoObra;
    const precioActual = p.precio[2026];
    const variable2026 = insumos2026 + precioActual * tasaComisiones;
    const margenBrutoActual = (precioActual - (insumos2026 + manoObra / 1.11)) / precioActual; // mano de obra 2026 ≈ 2027 / 1,11
    const margenContribucionActual = (precioActual - variable2026) / precioActual;
    // Precio neto para el margen bruto objetivo DESPUÉS de comisiones: P = C / (1 − m − c)
    const precioObjetivo = costoDirecto2027 / (1 - margenObjetivo - tasaComisiones);
    const redondear = (x) => Math.ceil(x / 5000) * 5000;
    const recomendado = Math.min(redondear(precioObjetivo), redondear(p.competencia * 0.98));
    const variable2027 = insumos2027 + recomendado * tasaComisiones;
    const margenResultante = (recomendado - costoDirecto2027 - recomendado * tasaComisiones) / recomendado;
    // Prueba de volumen: cuánto puedo dejar de vender con el precio nuevo y ganar lo mismo que con el
    // precio viejo, ya con los costos de 2027. Aplica si el precio viejo todavía deja contribución.
    const cmViejo = precioActual - (insumos2027 + precioActual * tasaComisiones);
    const cmNuevo = recomendado - variable2027;
    const perdidaVolumenMax = cmViejo > 0 && cmNuevo > 0 ? 1 - cmViejo / cmNuevo : null;
    return {
      id: p.id, nombre: p.nombre, horas: p.horas,
      precioActual, precioConIvaActual: r(precioActual * (1 + IVA)),
      insumos2026: r(insumos2026), insumos2027: r(insumos2027), manoObra: r(manoObra), costoDirecto2027: r(costoDirecto2027),
      margenBrutoActual, margenContribucionActual,
      precioObjetivo: r(precioObjetivo), competencia: p.competencia, recomendado,
      precioConIvaRecomendado: r(recomendado * (1 + IVA)),
      incrementoPesos: recomendado - precioActual, incrementoPct: recomendado / precioActual - 1,
      margenResultante, perdidaVolumenMax, tasaComisiones,
      limitadoPorCompetencia: redondear(precioObjetivo) > redondear(p.competencia * 0.98),
    };
  });
  return { horas, costoHora: r(costoHora), costoAnualDetailers, horasProductivas: r(horasProductivas), ocupacion, margenObjetivo, filas };
}

/** Corre un ejemplo completo en los tres escenarios. */
export function correr(cfg, legal, cambios = {}) {
  const out = {};
  for (const esc of Object.values(ESCENARIOS)) {
    const sim = simular(cfg, esc, legal, cambios);
    out[esc.id] = { sim, r2026: resumenAnio(sim, 2026), r2027: resumenAnio(sim, 2027), eq2027: equilibrio(sim, 2027, cfg.tarifaRenta) };
  }
  return out;
}
