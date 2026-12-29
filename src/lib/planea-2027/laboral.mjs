// Costo laboral de un trabajador en Colombia: causado, provisión y desembolso.
// Módulo puro (sin E/S). Lo usan los PDF de «Planea tu 2027 con IA» y sus pruebas.
// Las tasas y los valores del mínimo vienen de src/data/planea-2027/datos.json: aquí no se
// escribe ninguna cifra normativa a mano.

/** Redondeo al peso, como se liquida. */
export const peso = (n) => Math.round(n);

/**
 * Festivos de Colombia (Ley 51 de 1983 y fechas religiosas móviles).
 * Devuelve fechas ISO (YYYY-MM-DD) ya trasladadas al lunes cuando la ley lo ordena.
 */
export function festivosColombia(year) {
  // Domingo de Pascua (algoritmo de Meeus/Jones/Butcher).
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  const pascua = new Date(Date.UTC(year, month - 1, day));

  const fecha = (mm, dd) => new Date(Date.UTC(year, mm - 1, dd));
  const masDias = (base, n) => new Date(base.getTime() + n * 86400000);
  const alLunes = (dt) => {
    const dow = dt.getUTCDay(); // 0 domingo, 1 lunes
    const add = dow === 1 ? 0 : (8 - dow) % 7;
    return masDias(dt, add);
  };

  const fijos = [fecha(1, 1), fecha(5, 1), fecha(7, 20), fecha(8, 7), fecha(12, 8), fecha(12, 25)];
  const trasladables = [
    fecha(1, 6), fecha(3, 19), fecha(6, 29), fecha(8, 15), fecha(10, 12), fecha(11, 1), fecha(11, 11),
  ].map(alLunes);
  const religiosos = [masDias(pascua, -3), masDias(pascua, -2)]; // jueves y viernes santo
  const moviles = [masDias(pascua, 43), masDias(pascua, 64), masDias(pascua, 71)]; // Ascensión, Corpus, Sagrado Corazón (lunes)

  return [...fijos, ...trasladables, ...religiosos, ...moviles]
    .map((dt) => dt.toISOString().slice(0, 10))
    .sort();
}

/** Jornada máxima semanal vigente en una fecha según el cronograma del registro. */
export function jornadaEn(iso, cronograma) {
  let horas = cronograma[0].horas;
  for (const tramo of cronograma) if (iso >= tramo.desde) horas = tramo.horas;
  return horas;
}

/**
 * Horas del año para un trabajador de tiempo completo que labora de lunes a sábado.
 * - pagadas: horas de jornada máxima de todo el año (incluye festivos y vacaciones, que se pagan).
 * - festivos: horas de jornada que caen en festivos de lunes a sábado (pagadas, no trabajadas).
 * - vacaciones: 15 días hábiles a la jornada diaria del año (pagadas, no trabajadas).
 * - disponibles: pagadas − festivos − vacaciones.
 */
export function horasAnio(year, cronograma, diasVacaciones = 15) {
  const festivos = new Set(festivosColombia(year));
  let pagadas = 0;
  let enFestivo = 0;
  let diasLaborables = 0;
  for (let t = Date.UTC(year, 0, 1); t < Date.UTC(year + 1, 0, 1); t += 86400000) {
    const dt = new Date(t);
    const dow = dt.getUTCDay();
    if (dow === 0) continue; // domingo: descanso
    const iso = dt.toISOString().slice(0, 10);
    const diaria = jornadaEn(iso, cronograma) / 6;
    pagadas += diaria;
    if (festivos.has(iso)) enFestivo += diaria;
    else diasLaborables += 1;
  }
  const diariaFinal = jornadaEn(`${year}-12-31`, cronograma) / 6;
  const vacaciones = diasVacaciones * diariaFinal;
  return {
    pagadas: Math.round(pagadas),
    festivos: Math.round(enFestivo),
    vacaciones: Math.round(vacaciones),
    disponibles: Math.round(pagadas - enFestivo - vacaciones),
    diasLaborables,
    festivosLunesASabado: [...festivos].filter((iso) => new Date(`${iso}T00:00:00Z`).getUTCDay() !== 0).length,
  };
}

/**
 * Costo mensual de un trabajador.
 * @param {object} p
 * @param {number} p.salario         salario mensual
 * @param {number} p.smmlv           salario mínimo del año
 * @param {number} p.auxilio         auxilio de transporte del año
 * @param {object} p.tasas           tasas del registro (salud, pension, caja, icbf, sena, arl{I..V}, interesesCesantias)
 * @param {string} [p.claseArl='I']
 * @param {boolean} [p.exonerado=true] empleador con exoneración del art. 114-1 E.T.
 * @param {object} [p.regimen]       exoneración del año (laboral.json). Con `hastaSmmlv` (desde 2027,
 *                                   Ley 2646 art. 23) no paga salud, ICBF ni SENA hasta ese tope y
 *                                   sobre el exceso paga tarifas marginales. Sin él: exonerado
 *                                   por debajo de 10 SMMLV.
 */
export function costoMensual({ salario, smmlv, auxilio, tasas, claseArl = 'I', exonerado = true, regimen }) {
  const recibeAuxilio = salario <= 2 * smmlv;
  const aux = recibeAuxilio ? auxilio : 0;
  const baseAportes = salario; // el auxilio no es base de aportes
  const basePrestaciones = salario + aux; // el auxilio sí es base de prima y cesantías
  const marginal = exonerado && regimen?.hastaSmmlv ? regimen : null;
  const exo = marginal ? true : exonerado && salario < 10 * smmlv;
  const exceso = marginal ? Math.max(0, salario - marginal.hastaSmmlv * smmlv) : 0;
  const aporte = (tasa, tasaExceso) => {
    if (marginal) return peso(exceso * tasaExceso);
    return exo ? 0 : peso(baseAportes * tasa);
  };

  const aportes = {
    salud: aporte(tasas.salud, marginal?.saludExceso),
    pension: peso(baseAportes * tasas.pension),
    arl: peso(baseAportes * tasas.arl[claseArl]),
    caja: peso(baseAportes * tasas.caja),
    icbf: aporte(tasas.icbf, marginal?.icbfExceso),
    sena: aporte(tasas.sena, marginal?.senaExceso),
  };
  const prestaciones = {
    prima: peso(basePrestaciones / 12),
    cesantias: peso(basePrestaciones / 12),
    interesesCesantias: peso((basePrestaciones / 12) * tasas.interesesCesantias),
  };
  // Vacaciones: 15 días hábiles por año sobre el salario (sin auxilio). Es una PROVISIÓN:
  // el salario de esos días ya está dentro de los 12 salarios del año, así que no se suma
  // encima del costo de caja. Se muestra aparte para que la contabilidad cuadre.
  const provisionVacaciones = peso((salario * 15) / 360);

  const sumaAportes = Object.values(aportes).reduce((s, v) => s + v, 0);
  const sumaPrestaciones = Object.values(prestaciones).reduce((s, v) => s + v, 0);
  const costoMensualCaja = salario + aux + sumaAportes + sumaPrestaciones;
  return {
    salario,
    auxilio: aux,
    aportes,
    sumaAportes,
    prestaciones,
    sumaPrestaciones,
    provisionVacaciones,
    exonerado: exo,
    /** Salario + auxilio + aportes + prima + cesantías + intereses. Sin dotación. */
    costoMensual: costoMensualCaja,
    costoAnual: costoMensualCaja * 12,
    /** Lo que se le descuenta al trabajador: NO es costo adicional del empleador.
     *  Vale hasta 3 SMMLV: desde 2027 la salud del trabajador sube por encima de ese tope. */
    descuentoTrabajador: peso(salario * tasas.saludTrabajador) + peso(salario * tasas.pensionTrabajador),
    factorSobreSalario: costoMensualCaja / salario,
  };
}

/**
 * Calendario de pagos de UN año de nómina para caja (meses 1..12), con los rezagos legales:
 * prima en junio y diciembre; cesantías del año anterior en febrero; intereses en enero;
 * aportes por PILA el mes siguiente (aquí: mes siguiente; el de diciembre sale en enero del otro año).
 * @param {ReturnType<typeof costoMensual>} actual  costo del año que se planea
 * @param {ReturnType<typeof costoMensual>} anterior costo del año anterior (para cesantías e intereses que se pagan en este año)
 */
export function calendarioCaja(actual, anterior) {
  const meses = Array.from({ length: 12 }, (_, i) => ({ mes: i + 1, salarioAuxilio: 0, aportes: 0, prima: 0, cesantias: 0, intereses: 0 }));
  for (const m of meses) {
    m.salarioAuxilio = actual.salario + actual.auxilio;
    m.aportes = m.mes === 1 ? anterior.sumaAportes : actual.sumaAportes; // PILA de diciembre se paga en enero
    if (m.mes === 6 || m.mes === 12) m.prima = actual.prestaciones.prima * 6;
    if (m.mes === 2) m.cesantias = anterior.prestaciones.cesantias * 12;
    if (m.mes === 1) m.intereses = anterior.prestaciones.interesesCesantias * 12;
    m.total = m.salarioAuxilio + m.aportes + m.prima + m.cesantias + m.intereses;
  }
  return meses;
}
