// Reúne TODAS las cifras calculadas que muestran los PDF y la página. Las plantillas solo formatean:
// si una cifra cambia (por ejemplo, el decreto del mínimo), se cambia en los JSON y se regenera todo.
import { costoMensual, horasAnio, calendarioCaja, festivosColombia } from './laboral.mjs';
import { ferreteria, detailing, preciosDetailing, correr, ESCENARIOS } from './ejemplos.mjs';
import { simular, resumenAnio } from './empresa.mjs';
import { pruebasEstres, palancasCaja, flujo13Semanas, estimarDiciembre, capacidadDetailing } from './analisis.mjs';

const r = Math.round;

function trabajador(legal, anio, { salario = 'smmlv', claseArl = 'I', exonerado = true } = {}) {
  const { smmlv, auxilio } = legal[anio];
  return costoMensual({ salario: salario === 'smmlv' ? smmlv : salario, smmlv, auxilio, tasas: legal.tasas, claseArl, exonerado });
}

export function calcularLaboral(legal, { ocupacion = 0.8 } = {}) {
  const h26 = horasAnio(2026, legal.jornada[2026]);
  const h27 = horasAnio(2027, legal.jornada[2027]);
  const perfiles = [
    { id: 'minI', nombre: 'Mínimo, oficina o mostrador (ARL I), empresa exonerada', opts: { claseArl: 'I' } },
    { id: 'minIV', nombre: 'Mínimo, conductor o taller pesado (ARL IV), exonerada', opts: { claseArl: 'IV' } },
    { id: 'minNoExo', nombre: 'Mínimo, ARL I, empleador NO exonerado', opts: { claseArl: 'I', exonerado: false } },
  ].map((p) => {
    const a = trabajador(legal, 2026, p.opts);
    const b = trabajador(legal, 2027, p.opts);
    return {
      ...p, c2026: a, c2027: b,
      delta: b.costoMensual - a.costoMensual,
      deltaPct: b.costoMensual / a.costoMensual - 1,
      horaPagada2026: a.costoAnual / h26.pagadas,
      horaPagada2027: b.costoAnual / h27.pagadas,
      horaProductiva2026: a.costoAnual / (h26.disponibles * ocupacion),
      horaProductiva2027: b.costoAnual / (h27.disponibles * ocupacion),
    };
  });

  const base = perfiles[0];
  const nominas = [1, 3, 5, 10, 20].map((n) => ({
    n,
    mes2026: n * base.c2026.costoMensual,
    mes2027: n * base.c2027.costoMensual,
    anio2026: n * base.c2026.costoAnual,
    anio2027: n * base.c2027.costoAnual,
    deltaMes: n * base.delta,
    deltaAnio: n * (base.c2027.costoAnual - base.c2026.costoAnual),
  }));

  // Calendario de caja de 2027 para 10 trabajadores de mínimo (ARL I, exonerada).
  const cal = calendarioCaja(base.c2027, base.c2026).map((m) => ({
    ...m,
    salarioAuxilio: m.salarioAuxilio * 10, aportes: m.aportes * 10, prima: m.prima * 10,
    cesantias: m.cesantias * 10, intereses: m.intereses * 10, total: m.total * 10,
  }));

  // Salarios por encima del mínimo (2027, ARL I, exonerada) y techo del cambio propuesto a la exoneración.
  const smmlv27 = legal[2027].smmlv;
  // Texto conciliado del Congreso (21 dic 2026, art. 23): sobre el exceso de 3 SMMLV, salud 15%, ICBF 5% y
  // SENA 3%. Está pendiente de sanción: la guía lo muestra como escenario, no como norma.
  const tasasRescate = legal.rescate.saludExceso + legal.rescate.icbfExceso + legal.rescate.senaExceso;
  const otrosSalarios = [2500000, 4500000, 8000000, 15000000].map((salario) => {
    const c = trabajador(legal, 2027, { salario });
    const excedente = Math.max(0, salario - 3 * smmlv27);
    return {
      salario, c,
      recibeAuxilio: c.auxilio > 0,
      rescate: c.exonerado ? r(excedente * tasasRescate) : 0,
    };
  });

  const horaOrdinaria2027 = smmlv27 / 210;
  const recargos = [
    { concepto: 'Hora ordinaria diurna (salario ÷ 210)', factor: 1 },
    { concepto: 'Hora extra diurna (+25%)', factor: 1.25 },
    { concepto: 'Hora ordinaria nocturna, 7:00 p. m.–6:00 a. m. (+35%)', factor: 1.35 },
    { concepto: 'Hora extra nocturna (+75%)', factor: 1.75 },
    { concepto: 'Hora dominical o festiva, ene–jun 2027 (+90%)', factor: 1.9 },
    { concepto: 'Hora dominical o festiva, desde jul 2027 (+100%)', factor: 2 },
  ].map((x) => ({ ...x, valor: horaOrdinaria2027 * x.factor }));

  return {
    smmlv: { 2026: legal[2026].smmlv, 2027: smmlv27 },
    auxilio: { 2026: legal[2026].auxilio, 2027: legal[2027].auxilio },
    horas: { 2026: h26, 2027: h27 }, ocupacion,
    festivos2027: festivosColombia(2027),
    perfiles, nominas, calendario10: cal, otrosSalarios, recargos, horaOrdinaria2027,
    tresSmmlv2027: 3 * smmlv27,
    tasasRescate,
    // Lo que sube un trabajador de mínimo si el empleador pierde la exoneración (salud, ICBF y SENA).
    sinExoneracion: trabajador(legal, 2027, { exonerado: false }).costoMensual - trabajador(legal, 2027).costoMensual,
  };
}

export function calcularEjemplos(legal) {
  // Ejemplo B: ferretería (cadena completa y caso de utilidad con déficit de caja).
  const b = ferreteria();
  const resB = correr(b, legal);
  const simBase = resB.base.sim;
  const sinCliente = simular(b, { ...ESCENARIOS.base, sinClienteNuevo: true }, legal);
  const costo1Min = trabajador(legal, 2027, { claseArl: 'I' }).costoMensual;
  const estres = pruebasEstres(b, legal, { costoTrabajadorExtra: costo1Min });
  const palancas = palancasCaja(b, legal);
  const semanas = flujo13Semanas(simBase);
  const conPalancas = simular(b, ESCENARIOS.base, legal, Object.assign({}, ...[
    { clienteNuevo: { ...b.clienteNuevo, cobro: [0.5, 0, 0.5] } },
    { cobro: { ...b.cobro, credito: [0, 0.7, 0.3] } },
    { pagoProveedores: [0, 0.5, 0.5] },
    { coberturaInventario: 1.9 },
  ]));


  // Ejemplo A: detailing (servicios, capacidad, costo por hora productiva).
  const a = detailing();
  const preciosA = preciosDetailing(a, legal);
  for (const f of preciosA.filas) a.precios2027[f.id] = f.recomendado;
  const resA = correr(a, legal);
  const capacidad = capacidadDetailing(resA.base.sim, a, legal);

  // Estimación de diciembre con cifras del ejemplo B (ventas en miles de pesos).
  const ventasMes = (sim, anio, m) => sim.meses.find((x) => x.anio === anio && x.mes === m).er.ventas;
  const dic = estimarDiciembre(ventasMes(simBase, 2026, 11), r(ventasMes(simBase, 2026, 11) / 1.072), r(ventasMes(simBase, 2026, 12) / 1.072));

  return {
    escenarios: ESCENARIOS,
    ferreteria: { cfg: b, res: resB, sinCliente: { sim: sinCliente, r2027: resumenAnio(sinCliente, 2027) }, estres, palancas, semanas, conPalancas: resumenAnio(conPalancas, 2027), diciembre: dic },
    detailing: { cfg: a, res: resA, precios: preciosA, capacidad },
  };
}

/**
 * «Qué significa para mis precios»: tres estructuras de costo típicas (participación de cada costo en el
 * precio de venta, supuesto propio) y el alza de costo de cada rubro por escenario. Devuelve el alza de
 * precio necesaria para conservar el margen en % y para conservar el margen en pesos.
 */
export function calcularEstructuras(laboral) {
  const manoObraMin = laboral.perfiles[0].deltaPct; // costo de un trabajador de mínimo 2027 vs 2026
  // Alzas de costo por rubro (supuesto propio por escenario, apoyado en el registro de datos).
  const alzas = {
    favorable: { manoObra: manoObraMin, insumosLocales: 0.035, importados: -0.03, alimentos: 0.045, arriendo: 0.066, energia: 0.06, otros: 0.048 },
    base: { manoObra: manoObraMin, insumosLocales: 0.045, importados: 0.02, alimentos: 0.06, arriendo: 0.068, energia: 0.09, otros: 0.053 },
    adverso: { manoObra: manoObraMin, insumosLocales: 0.065, importados: 0.17, alimentos: 0.085, arriendo: 0.071, energia: 0.13, otros: 0.066 },
  };
  const estructuras = [
    { id: 'servicio', nombre: 'Servicio con mucha mano de obra (taller, estética, mantenimiento)', partes: { manoObra: 0.38, insumosLocales: 0.1, importados: 0.05, arriendo: 0.08, energia: 0.04, otros: 0.08 }, margen: 0.27 },
    { id: 'comercio', nombre: 'Comercio de bienes (ferretería, repuestos, tienda)', partes: { insumosLocales: 0.42, importados: 0.26, manoObra: 0.08, arriendo: 0.05, energia: 0.01, otros: 0.05 }, margen: 0.13 },
    { id: 'restaurante', nombre: 'Restaurante o cafetería', partes: { alimentos: 0.33, manoObra: 0.27, arriendo: 0.1, energia: 0.05, otros: 0.1 }, margen: 0.15 },
  ];
  return {
    alzas,
    filas: estructuras.map((e) => {
      const costo = Object.values(e.partes).reduce((a, b) => a + b, 0);
      const porEscenario = Object.fromEntries(Object.entries(alzas).map(([k, a]) => {
        const costoNuevo = Object.entries(e.partes).reduce((s, [rubro, w]) => s + w * (1 + a[rubro]), 0);
        const alzaCosto = costoNuevo / costo - 1;
        return [k, {
          alzaCosto,
          // Conservar el margen en %: el precio sube lo mismo que el costo total.
          precioMargenPct: alzaCosto,
          // Conservar el margen en pesos: el precio sube solo el aumento de costo en pesos.
          precioMargenPesos: costoNuevo - costo,
          // Si no sube precios: margen resultante.
          margenSinSubir: 1 - costoNuevo,
        }];
      }));
      return { ...e, costo, porEscenario };
    }),
  };
}

export function calcularTodo(legal) {
  const laboral = calcularLaboral(legal);
  return { laboral, ejemplos: calcularEjemplos(legal), estructuras: calcularEstructuras(laboral) };
}
