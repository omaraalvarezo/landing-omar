// Simulador mensual de una empresa ficticia: estado de resultados, balance y flujo de caja.
// Todo va en MILES de pesos y en enteros: cada línea se redondea una vez y los totales salen de
// sumar líneas ya redondeadas, así las tablas del PDF cuadran al peso mostrado.
//
// Invariantes que prueban los tests (tests/planea-2027.test.ts):
//   1. Activo = Pasivo + Patrimonio en cada cierre de mes.
//   2. Caja final de un mes = caja inicial del siguiente.
//   3. Variación de caja (método directo) = utilidad + partidas sin efectivo − cambios de capital
//      de trabajo − capital de deuda − retiros (método indirecto).
import { costoMensual } from './laboral.mjs';

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
export const nombreMes = (m) => MESES[m - 1];
const r = Math.round;
const miles = (pesos) => r(pesos / 1000);
const suma = (arr) => arr.reduce((s, v) => s + v, 0);

/** Costo unitario de reposición del año según escenario. */
export function costoUnitario(prod, anio, esc) {
  const base = prod.costo[2026];
  if (anio === 2026) return base;
  const imp = prod.importado ?? 0;
  const local = (prod.aumentoLocal ?? 0) + (esc.proveedoresDelta ?? 0);
  const externo = (1 + (prod.aumentoExterno ?? 0)) * (1 + (esc.fx ?? 0)) - 1;
  return base * ((1 - imp) * (1 + local) + imp * (1 + externo));
}

/** Nómina del año en pesos por componente (todos los cargos). */
export function nominaAnio(config, anio, legal) {
  const L = legal[anio];
  const items = config.nomina.map((t) =>
    costoMensual({
      salario: t.salario[anio] === 'smmlv' ? L.smmlv : t.salario[anio],
      smmlv: L.smmlv,
      auxilio: L.auxilio,
      tasas: legal.tasas,
      claseArl: t.arl,
      exonerado: config.exonerado,
      regimen: L.exoneracion,
    }),
  );
  const s = (f) => suma(items.map(f));
  return {
    items,
    salarioAuxilio: miles(s((i) => i.salario + i.auxilio)),
    aportes: miles(s((i) => i.sumaAportes)),
    prima: miles(s((i) => i.prestaciones.prima)),
    cesantias: miles(s((i) => i.prestaciones.cesantias)),
    intereses: miles(s((i) => i.prestaciones.interesesCesantias)),
  };
}

const PAGO_IVA = new Set([1, 3, 5, 7, 9, 11]); // bimestres vencidos (ejemplo)

/**
 * Simula 2026 (año base, «real» del ejemplo) y 2027 (escenario) seguidos.
 * @param {object} config  empresa
 * @param {object} esc     escenario 2027 (favorable/base/adverso o una prueba de estrés)
 * @param {object} legal   valores laborales del registro (2025, 2026, 2027 y tasas)
 * @param {object} [cambios] palancas de decisión (cobro, proveedores, inventario, etc.)
 */
export function simular(config, esc, legal, cambios = {}) {
  const c = { ...config, ...cambios };
  const meses = [];

  // ---------- Precios 2027: se fijan en enero con el escenario base y no cambian por escenario.
  const precios = {};
  for (const p of c.productos) {
    precios[p.id] = { 2026: p.precio[2026], 2027: esc.preciosCongelados ? p.precio[2026] : c.precios2027[p.id] };
  }

  // ---------- Unidades por mes.
  const unidades = (p, anio, m) => {
    const base = c.unidadesBase[p.id] * c.estacionalidad[m - 1];
    const vol = anio === 2026 ? 1 : esc.volumen;
    return r(base * vol);
  };
  const unidadesCliente = (p, anio, m) => {
    const cl = c.clienteNuevo;
    if (!cl || anio !== 2027 || m < cl.desdeMes || esc.sinClienteNuevo) return 0;
    if (esc.clienteHastaMes && m > esc.clienteHastaMes) return 0;
    return cl.unidades[p.id] ?? 0;
  };

  const ventasMes = (anio, m) => {
    let normal = 0;
    let cliente = 0;
    let costo = 0;
    let horas = 0;
    let comisiones = 0;
    for (const p of c.productos) {
      const u = unidades(p, anio, m);
      const uc = unidadesCliente(p, anio, m);
      const pr = precios[p.id][anio];
      const cu = costoUnitario(p, anio, esc);
      normal += u * pr;
      cliente += uc * pr * (1 - (c.clienteNuevo?.descuento ?? 0));
      costo += (u + uc) * cu;
      horas += (u + uc) * (p.horas ?? 0);
      comisiones += (u + uc) * pr * (p.comisionVenta ?? 0);
    }
    return { normal: miles(normal), cliente: miles(cliente), costo: miles(costo), horas, comisiones: miles(comisiones) };
  };

  const nomina = { 2026: nominaAnio(c, 2026, legal), 2027: nominaAnio(c, 2027, legal) };
  // Mano de obra directa (p. ej. detailers): va al costo de ventas, no a la línea de nómina.
  const cDirecta = { ...c, nomina: c.nomina.filter((t) => t.directa) };
  const directa = cDirecta.nomina.length
    ? { 2026: nominaAnio(cDirecta, 2026, legal), 2027: nominaAnio(cDirecta, 2027, legal) }
    : null;
  const mesNomina = (n) => n.salarioAuxilio + n.aportes + n.prima + n.cesantias + n.intereses;
  const nominaPrevia = nominaAnio(c, 2025, legal);

  // ---------- Balance de apertura al 1 de enero de 2026 (derivado de 2025, ver config.apertura).
  const ap = c.apertura;
  const iva = c.iva;
  const b = {
    caja: ap.caja,
    cartera: ap.cartera,
    inventario: ap.inventario,
    activoFijo: ap.activoFijo,
    proveedores: ap.proveedores,
    ivaPorPagar: ap.ivaPorPagar,
    icaPorPagar: ap.icaPorPagar,
    rentaPorPagar: ap.rentaPorPagar,
    rentaAnioAnterior: 0,
    aportesPorPagar: nominaPrevia.aportes,
    primaPorPagar: 0,
    cesantiasPorPagar: 0,
    cesantiasPorConsignar: nominaPrevia.cesantias * 12,
    interesesPorPagar: 0,
    interesesPorConsignar: nominaPrevia.intereses * 12,
    deuda: c.credito?.saldo ?? 0,
    financiacionNueva: 0,
  };
  // El patrimonio inicial es lo que cuadra el balance de apertura.
  const activo0 = b.caja + b.cartera + b.inventario + b.activoFijo;
  const pasivo0 = b.proveedores + b.ivaPorPagar + b.icaPorPagar + b.rentaPorPagar + b.aportesPorPagar + b.cesantiasPorConsignar + b.interesesPorConsignar + b.deuda;
  b.patrimonio = activo0 - pasivo0;

  // Cobros pendientes por mes futuro (índice absoluto de mes) y pagos a proveedores pendientes.
  const cobros = new Map(ap.cobrosPendientes ?? []);
  const pagosProv = new Map(ap.pagosPendientes ?? []);
  const add = (map, k, v) => map.set(k, (map.get(k) ?? 0) + v);

  let tasaEA = c.credito?.tasaEA ?? 0;
  let plazo = c.credito?.plazoMeses ?? 0;
  const deprCapex = [];

  for (let idx = 0; idx < 24; idx++) {
    const anio = idx < 12 ? 2026 : 2027;
    const m = (idx % 12) + 1;
    const e = anio === 2026 ? c.base2026 : esc;
    const nom = nomina[anio];

    // Cierre de año: lo causado de cesantías e intereses pasa a «por consignar».
    if (m === 1 && anio === 2027) {
      b.cesantiasPorConsignar += b.cesantiasPorPagar;
      b.cesantiasPorPagar = 0;
      b.interesesPorConsignar += b.interesesPorPagar;
      b.interesesPorPagar = 0;
      b.rentaAnioAnterior = b.rentaPorPagar;
      if (esc.tasaDelta) tasaEA = c.credito.tasaEA + esc.tasaDelta;
    }
    if (m === 1 && anio === 2026) b.rentaAnioAnterior = b.rentaPorPagar;

    // ----- Ventas y costos
    const v = ventasMes(anio, m);
    const ventas = v.normal + v.cliente;
    const costoMercancia = v.costo;

    // Inventario objetivo: cobertura × costo de ventas del mes siguiente.
    const sig = idx + 1 < 24 ? ventasMes(idx + 1 < 12 ? 2026 : 2027, ((idx + 1) % 12) + 1).costo : r(costoMercancia * (c.factorEnero2028 ?? 1));
    const invFinal = r((c.coberturaInventario ?? 0) * sig);
    const compras = costoMercancia + invFinal - b.inventario;
    const comprasConIva = r(compras * (1 + iva));

    // ----- Gastos
    const gastosFijos = c.gastos.map((g) => {
      let monto = g.mensual2026;
      if (anio === 2027) {
        const aum = typeof g.aumento === 'string' ? e[g.aumento] : g.aumento;
        if (m >= (g.desdeMes ?? 1)) monto = g.mensual2026 * (1 + (aum ?? 0));
      }
      return { ...g, monto: r(monto) };
    });
    const ventasNormConIva = r(v.normal * (1 + iva));
    const datafono = r(ventasNormConIva * (c.datafono?.participacion ?? 0) * (c.datafono?.comision ?? 0));
    const variables = (c.gastosVariables ?? []).map((g) => ({ ...g, monto: r(ventas * g.pctVentas) }));
    const ica = r(ventas * (c.ica ?? 0));
    const contratacion = anio === 2027 && esc.contratacionExtra ? miles(esc.contratacionExtra) : 0;

    const nominaTotal = mesNomina(nom) + contratacion;
    const manoObraDirecta = directa ? mesNomina(directa[anio]) : 0;
    const nominaMes = nominaTotal - manoObraDirecta;
    const costoVentas = costoMercancia + manoObraDirecta;
    const admin = suma(gastosFijos.filter((g) => g.grupo === 'admin').map((g) => g.monto));
    const comercial = suma(gastosFijos.filter((g) => g.grupo === 'comercial').map((g) => g.monto)) + datafono + v.comisiones + suma(variables.filter((g) => g.grupo === 'comercial').map((g) => g.monto));
    const otros = ica + suma(variables.filter((g) => g.grupo !== 'comercial').map((g) => g.monto));

    // Depreciación (activos iniciales + inversiones del año).
    for (const k of c.inversiones ?? []) if (k.anio === anio && k.mes === m) deprCapex.push(k);
    const depreciacion = (c.depreciacionMes ?? 0) + suma(deprCapex.map((k) => r(k.monto / k.vidaMeses)));

    // Crédito: tasa efectiva anual → mensual, cuota francesa sobre el saldo y plazo restante.
    let intereses = 0;
    let capital = 0;
    if (b.deuda > 0 && plazo > 0) {
      const im = (1 + tasaEA) ** (1 / 12) - 1;
      const cuota = (b.deuda * im) / (1 - (1 + im) ** -plazo);
      intereses = r(b.deuda * im);
      capital = Math.min(b.deuda, r(cuota) - intereses);
      plazo -= 1;
    }

    const gastosVariablesMes = datafono + v.comisiones + suma(variables.map((g) => g.monto)) + ica;
    const gastosFijosMes = suma(gastosFijos.map((g) => g.monto));
    const utilidadBruta = ventas - costoVentas;
    const ebitda = utilidadBruta - nominaMes - admin - comercial - otros;
    const utilidadOperacional = ebitda - depreciacion;
    const uai = utilidadOperacional - intereses;
    const impuesto = r(uai * (c.tarifaRenta ?? 0));
    const utilidadNeta = uai - impuesto;

    // ----- Caja: cobros
    const contadoConIva = r(ventasNormConIva * c.cobro.contado);
    const creditoConIva = ventasNormConIva - contadoConIva;
    const plan = c.cobro.credito; // fracciones por mes de rezago [m0, m1, m2, ...]
    // Meses extra de rezago (prueba de estrés). 0,5 = medio mes: la mitad se corre un mes.
    const rezago = esc.rezagoCobro ?? 0;
    const repartir = (total, fracciones) => {
      let asignado = 0;
      fracciones.forEach((f, k) => {
        const monto = k === fracciones.length - 1 ? total - asignado : r(total * f);
        asignado += monto;
        const lo = Math.floor(rezago);
        const parte = rezago - lo;
        const corrido = r(monto * parte);
        add(cobros, idx + k + lo, monto - corrido);
        if (corrido) add(cobros, idx + k + lo + 1, corrido);
      });
    };
    repartir(creditoConIva, plan);
    const clienteConIva = r(v.cliente * (1 + iva));
    if (clienteConIva > 0) repartir(clienteConIva, c.clienteNuevo.cobro);

    const recaudoCartera = cobros.get(idx) ?? 0;
    cobros.delete(idx);

    // Pagos a proveedores según plazo.
    const planProv = c.pagoProveedores;
    let asignadoP = 0;
    planProv.forEach((f, k) => {
      const monto = k === planProv.length - 1 ? comprasConIva - asignadoP : r(comprasConIva * f);
      asignadoP += monto;
      add(pagosProv, idx + k, monto);
    });
    const pagoProveedores = pagosProv.get(idx) ?? 0;
    pagosProv.delete(idx);

    // ----- Impuestos: IVA y ICA bimestrales vencidos; renta del año anterior en dos cuotas.
    const ivaGenerado = ventasNormConIva - v.normal + (clienteConIva - v.cliente);
    const ivaDescontable = comprasConIva - compras;
    let pagoIva = 0;
    let pagoIca = 0;
    if (PAGO_IVA.has(m)) {
      pagoIva = Math.max(0, b.ivaPorPagar);
      pagoIca = Math.max(0, b.icaPorPagar);
    }
    let pagoRenta = 0;
    if (c.cuotasRenta.includes(m) && b.rentaAnioAnterior > 0) {
      const primera = r(b.rentaAnioAnterior / c.cuotasRenta.length);
      pagoRenta = m === c.cuotasRenta[c.cuotasRenta.length - 1] ? b.rentaAnioAnterior - primera * (c.cuotasRenta.length - 1) : primera;
    }

    // ----- Nómina en caja
    const pagoSalarios = nom.salarioAuxilio + contratacion;
    const pagoAportes = b.aportesPorPagar;
    const pagoPrima = m === 6 || m === 12 ? b.primaPorPagar + nom.prima : 0;
    const pagoCesantias = m === 2 ? b.cesantiasPorConsignar : 0;
    const pagoInteresesCes = m === 1 ? b.interesesPorConsignar : 0;

    const pagoGastos = suma(gastosFijos.map((g) => g.monto)) + datafono + v.comisiones + suma(variables.map((g) => g.monto));
    const capex = suma((c.inversiones ?? []).filter((k) => k.anio === anio && k.mes === m).map((k) => k.monto));
    const retiros = c.retiros[anio];

    const entradas = { contado: contadoConIva, cartera: recaudoCartera, financiacion: 0 };
    const salidas = {
      proveedores: pagoProveedores,
      salarios: pagoSalarios,
      seguridadSocial: pagoAportes,
      prestaciones: pagoPrima + pagoCesantias + pagoInteresesCes,
      arriendo: suma(gastosFijos.filter((g) => g.id === 'arriendo').map((g) => g.monto)),
      otrosGastos: pagoGastos - suma(gastosFijos.filter((g) => g.id === 'arriendo').map((g) => g.monto)),
      impuestos: pagoIva + pagoIca + pagoRenta,
      intereses,
      capital,
      inversiones: capex,
      retiros,
    };
    const totalEntradas = suma(Object.values(entradas));
    const totalSalidas = suma(Object.values(salidas));
    const flujoNeto = totalEntradas - totalSalidas;
    const cajaInicial = b.caja;
    const cajaFinal = cajaInicial + flujoNeto;

    // ----- Actualizar balance
    const antes = { ...b };
    b.caja = cajaFinal;
    b.cartera += ventasNormConIva - contadoConIva + clienteConIva - recaudoCartera;
    b.inventario = invFinal;
    b.activoFijo += capex - depreciacion;
    b.proveedores += comprasConIva - pagoProveedores;
    b.ivaPorPagar += ivaGenerado - ivaDescontable - pagoIva;
    b.icaPorPagar += ica - pagoIca;
    b.rentaAnioAnterior -= pagoRenta;
    b.rentaPorPagar += impuesto - pagoRenta;
    b.aportesPorPagar = nom.aportes;
    b.primaPorPagar = pagoPrima > 0 ? 0 : b.primaPorPagar + nom.prima;
    b.cesantiasPorPagar += nom.cesantias;
    if (m === 2) b.cesantiasPorConsignar = 0;
    b.interesesPorPagar += nom.intereses;
    if (m === 1) b.interesesPorConsignar = 0;
    b.deuda -= capital;
    b.patrimonio += utilidadNeta - retiros;

    const activo = b.caja + b.cartera + b.inventario + b.activoFijo;
    const pasivo =
      b.proveedores + b.ivaPorPagar + b.icaPorPagar + b.rentaPorPagar + b.aportesPorPagar + b.primaPorPagar +
      b.cesantiasPorPagar + b.cesantiasPorConsignar + b.interesesPorPagar + b.interesesPorConsignar + b.deuda + b.financiacionNueva;

    // Método indirecto (para la prueba de conciliación).
    const indirecto =
      utilidadNeta + depreciacion -
      (b.cartera - antes.cartera) - (b.inventario - antes.inventario) +
      (b.proveedores - antes.proveedores) + (b.ivaPorPagar - antes.ivaPorPagar) + (b.icaPorPagar - antes.icaPorPagar) +
      (b.rentaPorPagar - antes.rentaPorPagar) + (b.aportesPorPagar - antes.aportesPorPagar) + (b.primaPorPagar - antes.primaPorPagar) +
      (b.cesantiasPorPagar + b.cesantiasPorConsignar - antes.cesantiasPorPagar - antes.cesantiasPorConsignar) +
      (b.interesesPorPagar + b.interesesPorConsignar - antes.interesesPorPagar - antes.interesesPorConsignar) -
      capital - capex - retiros;

    meses.push({
      idx, anio, mes: m, etiqueta: `${nombreMes(m)} ${anio}`,
      unidadesHoras: v.horas,
      er: { ventas, ventasNormales: v.normal, ventasCliente: v.cliente, costoVentas, utilidadBruta, nomina: nominaMes, admin, comercial, otros, ebitda, depreciacion, utilidadOperacional, intereses, uai, impuesto, utilidadNeta },
      caja: { cajaInicial, entradas, salidas, totalEntradas, totalSalidas, flujoNeto, cajaFinal },
      balance: { ...b, activo, pasivo, descuadre: activo - pasivo - b.patrimonio },
      indirecto,
      compras,
      split: { variables: costoMercancia + gastosVariablesMes, fijos: nominaTotal + gastosFijosMes + depreciacion + intereses },
    });
  }
  return { meses, precios, nomina };
}

/** Resumen anual de un año simulado. */
export function resumenAnio(sim, anio) {
  const ms = sim.meses.filter((x) => x.anio === anio);
  const tot = (k) => suma(ms.map((x) => x.er[k]));
  const er = Object.fromEntries(Object.keys(ms[0].er).map((k) => [k, tot(k)]));
  const cajas = ms.map((x) => x.caja.cajaFinal);
  const min = Math.min(...cajas);
  const mesMin = ms[cajas.indexOf(min)];
  const primerDeficit = ms.find((x) => x.caja.cajaFinal < 0);
  return {
    er,
    margenBruto: er.utilidadBruta / er.ventas,
    margenEbitda: er.ebitda / er.ventas,
    margenOperacional: er.utilidadOperacional / er.ventas,
    margenNeto: er.utilidadNeta / er.ventas,
    cajaInicial: ms[0].caja.cajaInicial,
    cajaFinal: ms[11].caja.cajaFinal,
    cajaMinima: min,
    mesCajaMinima: mesMin.etiqueta,
    primerDeficit: primerDeficit ? primerDeficit.etiqueta : null,
    deficitMaximo: Math.max(0, -min),
    flujoNetoAnual: ms[11].caja.cajaFinal - ms[0].caja.cajaInicial,
  };
}

/**
 * Punto de equilibrio por el método de contribución (el que no duplica costos fijos):
 * variables = costo de ventas + comisiones + datáfono + gastos que dependen de la venta + ICA.
 * fijos = nómina + gastos fijos + depreciación + intereses.
 */
export function equilibrio(sim, anio, tarifaRenta = 0, utilidadNetaObjetivo = 0) {
  const ms = sim.meses.filter((x) => x.anio === anio);
  const ventas = suma(ms.map((x) => x.er.ventas));
  const variables = suma(ms.map((x) => x.split.variables));
  const fijos = suma(ms.map((x) => x.split.fijos));
  const razonContribucion = (ventas - variables) / ventas;
  const uaiObjetivo = utilidadNetaObjetivo / (1 - tarifaRenta);
  return {
    ventas, variables, fijos, razonContribucion,
    ventasEquilibrioAnual: r(fijos / razonContribucion),
    ventasEquilibrioMes: r(fijos / razonContribucion / 12),
    ventasObjetivoAnual: r((fijos + uaiObjetivo) / razonContribucion),
    ventasObjetivoMes: r((fijos + uaiObjetivo) / razonContribucion / 12),
  };
}
