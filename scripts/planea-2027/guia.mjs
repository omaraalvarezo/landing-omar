// PDF 2 · «PLANEA TU NEGOCIO PARA 2027 CON IA — Guía paso a paso».
// Los prompts salen de src/data/planea-2027/prompts/*.md (los mismos que usa la página web).
// Los ejemplos son empresas ficticias calculadas por código (src/lib/planea-2027/), no negocios reales.
import { esc, num, cop, pct, mill, COLOR, columnas, lineas } from './ui.mjs';
import { caja, portada, documento } from './comun.mjs';
import modelos from '../../src/data/planea-2027/modelos.json' with { type: 'json' };
import { costoUnitario } from '../../src/lib/planea-2027/empresa.mjs';

const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const M = (miles) => `$${mill(miles)} M`; // miles de pesos → «$1.816,7 M»
const Mfirm = (miles) => (miles < 0 ? '−' : '') + M(Math.abs(miles));

export const PASOS = [
  [1, 'Reúne tu información'],
  [2, 'Protege tus datos'],
  [3, 'Carga los documentos y pega el prompt maestro'],
  [4, 'Valida tus números'],
  [5, 'Calcula tus precios'],
  [6, 'Arma el presupuesto 2027'],
  [7, 'Proyecta tu flujo de caja'],
  [8, 'Pon tu plan a prueba'],
  [9, 'Convierte todo en un plan de acción'],
];

export function htmlGuia({ prompts, calc, legal, paginas = {}, css, corte }) {
  const consulta = new Intl.DateTimeFormat('es-CO', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(modelos.consulta));
  const ej = calc.ejemplos;
  const F = ej.ferreteria, D = ej.detailing, ESC = ej.escenarios;
  const pag = (k) => paginas[k] ?? '–';

  const promptBloque = (titulo, texto, { corto = true, id, anexo = false } = {}) => `
  <div class="prompt-cab"${id ? ` id="${id}"` : ''}><span class="t">${esc(titulo)}</span><span class="d">copia desde aquí · ${num(texto.split(/\s+/).length)} palabras</span></div>
  <div class="prompt${corto ? ' corto' : ''}${anexo ? ' anexo' : ''}">${esc(texto.trim())}</div>`;

  const paso = (n, cuerpo) => {
    const titulo = PASOS.find((p) => p[0] === n)[1];
    // Cada paso (encabezado, explicación y prompt) va entero en una página: nunca queda un título huérfano.
    return `<div class="bloque-paso"><div class="paso" id="paso-${n}"><span class="num">${n}</span><div class="cuerpo"><p class="kicker">Paso ${n} de 9</p><h2>${esc(titulo)}</h2></div></div>${cuerpo}</div>`;
  };

  // ---------------------------------------------------------------- Portada e inicio
  const inicio = `${portada({
    etiqueta: 'Guía práctica · gratis · edición diciembre 2026',
    titulo: 'Planea tu negocio para <em>2027</em> con IA',
    sub: 'Guía paso a paso para calcular tus precios, presupuesto, rentabilidad y flujo de caja con ChatGPT, Claude o Gemini, sin fórmulas raras y sin entregar tus datos a nadie.',
    chips: ['9 pasos', 'Prompts listos', '2 ejemplos resueltos', 'Excel con fórmulas'],
    fecha: corte,
  })}
<section>
  <p class="kicker">Antes de empezar</p>
  <h2>Lo que vas a tener al final</h2>
  <div class="cols2">
    <ul class="checklist">
      <li>Precios de 2027 calculados producto por producto.</li>
      <li>Presupuesto mensual de 2027 en tres escenarios.</li>
      <li>Flujo de caja mensual y de las primeras 13 semanas.</li>
    </ul>
    <ul class="checklist">
      <li>Pruebas de estrés: qué pasa si vendes menos o te pagan tarde.</li>
      <li>Plan de acción a 30, 60 y 90 días.</li>
      <li>Un Excel con fórmulas para seguirlo cada mes.</li>
    </ul>
  </div>
  <p>Reserva dos o tres horas. En <a href="https://omaralvarezo.co/2027">omaralvarezo.co/2027</a> descarga el PDF 1 «Colombia 2027» para adjuntarlo al chat. Este PDF 2 es para que tú lo consultes. Ambos son gratis.</p>
  <p><strong>Para practicar,</strong> descarga los <a href="https://omaralvarezo.co/resources/planea-2027/datos-de-practica.txt">datos de práctica</a> y pasa al paso 3. Cuando la IA pregunte, responde «Sí, usa los datos ficticios. Haz las etapas 0 a 3 con los supuestos del PDF de contexto y deja pendiente lo que falte». Compara los precios sin IVA con la página ${pag('ejA')}. Abre otro chat para tu negocio.</p>
  <p><strong>Para tu negocio,</strong> empieza en el paso 1. El prompt maestro del paso 3 ya incluye los pasos 4 a 9. Usa las instrucciones individuales solo si necesitas retomar uno de ellos.</p>
  <ol class="indice">
    ${PASOS.map(([n, t]) => `<li><span class="l">${n}</span><a href="#paso-${n}">${esc(t)}</a><span class="p">${pag(`paso${n}`)}</span></li>`).join('')}
    <li><span class="l">A</span><a href="#ejemplo-a">Ejemplo resuelto: estudio de detailing</a><span class="p">${pag('ejA')}</span></li>
    <li><span class="l">B</span><a href="#ejemplo-b">Ejemplo resuelto: ferretería con inventario</a><span class="p">${pag('ejB')}</span></li>
    <li><span class="l">+</span><a href="#maestro">Anexo: prompt maestro completo</a><span class="p">${pag('maestro')}</span></li>
  </ol>
  ${caja('alerta', 'La IA se equivoca con los números', `<p>Los modelos de lenguaje suman mal a veces, inventan datos que faltan y suenan seguros aunque no lo estén. Por eso los prompts les exigen mostrar fórmulas, marcar el origen de cada cifra y comprobar las sumas. Tú revisas lo que te entregan. Las decisiones tributarias y laborales las confirmas con tu contador.</p>`)}
</section>`;

  // ---------------------------------------------------------------- Pasos 1 a 3
  const p1 = `<section style="margin-top:16pt">${paso(1, `
  <p>Entre más completa la información, mejor el resultado. No tiene que estar perfecta: la IA te va a preguntar lo que falte.</p>
  <div class="cols2">
    <div><h4>Ruta completa (tienes contabilidad)</h4><ul class="checklist">
      <li>Estado de resultados de 2025 y de enero a noviembre de 2026, <strong>mes por mes</strong>.</li>
      <li>Balance general a la fecha más reciente.</li>
      <li>Cartera por edades: quién te debe y desde cuándo.</li>
      <li>Inventario valorizado y su rotación.</li>
      <li>Cuentas por pagar y plazos con proveedores.</li>
      <li>Nómina: cargos, salarios, ARL y horas extra.</li>
      <li>Créditos: saldo, tasa, cuota y plazo.</li>
      <li>Lista de precios, costos unitarios y ventas por producto.</li>
      <li>Precios de tres competidores.</li>
    </ul></div>
    <div><h4>Ruta simple (no tienes estados financieros)</h4><ul class="checklist">
      <li>Ventas de cada mes de 2026, aunque salgan del cuaderno o del extracto.</li>
      <li>Lista de gastos fijos del mes: arriendo, servicios, nómina, cuotas.</li>
      <li>Tus 5 a 10 productos o servicios principales con precio y costo.</li>
      <li>Cuánto te deben y cuánto debes hoy.</li>
      <li>Cuánto sacas cada mes para ti.</li>
    </ul>
    ${caja('nota', 'Diciembre todavía no ha cerrado', `<p>Si no tienes diciembre de 2026, no lo estimes como el promedio del año. Usa el patrón del año pasado: <span class="formula">dic 2026 ≈ nov 2026 × (dic 2025 ÷ nov 2025)</span>. Así respetas la temporada.</p>`)}
    </div>
  </div>
  ${caja('decision', 'Separa la plata de la empresa de la tuya', `<p>Si pagas gastos personales con la cuenta del negocio, sácalos antes de empezar o márcalos como «retiros del dueño». Si no, la IA va a calcular precios para cubrir tu mercado.</p>`)}`)}
  <div style="margin-top:14pt">${paso(2, `
  <p>Los asistentes de IA guardan lo que les subes según la configuración de tu cuenta. Antes de cargar cualquier archivo:</p>
  <ul class="checklist">
    <li>Quita NIT, cédulas, direcciones y números de cuenta.</li>
    <li>Cambia nombres de clientes y empleados por «Cliente A», «Cargo 1».</li>
    <li>No subas contraseñas, extractos completos ni documentos de identidad.</li>
    <li>Revisa en la configuración de privacidad de tu herramienta la opción para que tus conversaciones no se usen para entrenar modelos.</li>
    <li>Si es una cuenta de la empresa, confirma la política de datos con quien la administra.</li>
  </ul>
  <p class="pequeno">Ni esta guía ni omaralvarezo.co reciben tus archivos: todo pasa entre tú y la herramienta de IA que elijas.</p>`)}</div>
</section>
<section style="margin-top:14pt">${paso(3, `
  <p>${esc(modelos.recomendacion)}</p>
  <table>
    <thead><tr><th>Plan</th><th>Precio al mes</th><th>Modelo</th><th>Ajuste recomendado</th></tr></thead>
    <tbody>${modelos.opciones.map(opcion => `<tr>
      <td><a href="${esc(opcion.tarifa)}">${esc(opcion.plan)}</a></td><td>${esc(opcion.precio)}</td>
      <td><a href="${esc(opcion.ayuda)}">${esc(opcion.modelo)}</a></td><td><strong>${esc(opcion.ajuste)}</strong></td>
    </tr>`).join('')}</tbody>
  </table>
  <p class="pequeno">Consulta del ${esc(consulta)}. Confirma el precio en tu cuenta. <a href="https://omaralvarezo.co/herramientas-ia/recursos/planea-2027#configurar-ia">Cómo elegir el modelo y el nivel en cada app</a>.</p>
  <ol>
    <li>Abre un chat nuevo y toca el nombre del modelo. Usa Medio para ordenar archivos y Alto para calcular. Si Astra solo ofrece Ligero y Medio, usa Medio y pide una etapa a la vez.</li>
    <li>Toca «+» o «Adjuntar». En Descargas elige el PDF 1 y agrega los datos de práctica o tus cifras sin datos personales (Excel, CSV o PDF). Si la IA no abre un archivo, pega la tabla.</li>
    <li>En <a href="https://omaralvarezo.co/herramientas-ia/recursos/planea-2027#prompt-maestro">omaralvarezo.co/2027</a> toca «Copiar prompt». Pega el texto en el chat y pulsa Enviar. Confirma qué archivos leyó y responde sus preguntas. Si te falta un dato, di «no sé».</li>
  </ol>
  <p>El chat empieza con preguntas (etapa 0). Revisa cada resultado y responde, por ejemplo, «Acepto el supuesto 1. Deja el 2 pendiente y explícame cómo lo calculaste».</p>
  <p>Si el chat se alarga, pide «Resume en una tabla lo que validamos y los supuestos que aprobé». En un chat nuevo, adjunta el resumen y los archivos y pega el prompt del paso donde ibas.</p>`)}
  ${paso(4, `
  <p>Antes de proyectar, la IA tiene que entender tus números y avisarte si algo no cuadra: totales que no suman, gastos duplicados, retiros mezclados con gastos.</p>
  ${promptBloque('Paso 4 · etapa 1 del chat', prompts.paso4)}
  <ul class="checklist"><li>¿Marcó cada cifra como [REAL] o [ESTIMADO]?</li><li>¿Te mostró cómo estimó diciembre?</li><li>¿Te avisó de algo raro en tus números?</li></ul>`)}
</section>`;

  // ---------------------------------------------------------------- Pasos 5 a 9
  const p5a9 = `<section style="margin-top:14pt">${paso(5, `
  <p>Escoge un producto y revisa su costo, las comisiones y cuánto te queda al venderlo. Repite la cuenta con cada producto antes de aceptar los precios.</p>
  ${promptBloque('Paso 5 · etapas 2 y 3 del chat', prompts.paso5)}
  <div class="bloque-formula">Precio neto para un margen m = costo ÷ (1 − m)<br>Con comisiones c sobre el precio = costo ÷ (1 − m − c)<br>Volumen que puedes perder sin ganar menos = 1 − contribución vieja ÷ contribución nueva</div>`)}
  <div style="margin-top:12pt">${paso(6, `
  <p>El presupuesto traduce tus precios en ventas, costos y utilidad de cada mes, en tres escenarios.</p>
  ${promptBloque('Paso 6 · etapa 4 del chat', prompts.paso6)}
  <ul class="checklist"><li>¿Separó el efecto del precio y el del volumen?</li><li>¿Revisó si tienes capacidad para vender lo que proyecta?</li><li>¿Te dio una tabla con todos los supuestos?</li></ul>`)}
  </div><div style="margin-top:12pt">${paso(7, `
  <p>Busca la primera semana en que te falte plata. Verifica que el saldo final de cada mes sea el inicial del siguiente.</p>
  ${promptBloque('Paso 7 · etapa 5 del chat', prompts.paso7)}`)}</div>
  <div style="margin-top:12pt">${paso(8, `
  <p>Si te pagan 15 días tarde, ¿todavía te alcanza para la nómina? Compara el saldo más bajo con el del plan original.</p>
  ${promptBloque('Paso 8 · etapa 6 del chat', prompts.paso8)}`)}
  </div><div style="margin-top:12pt">${paso(9, `
  ${promptBloque('Paso 9 · etapa 7 del chat', prompts.paso9)}
  ${caja('decision', 'Pide el Excel', `<p>Descarga el Excel. Cambia una venta en una copia y verifica que se actualicen las fórmulas. Si la IA no crea archivos, pide «Dame las tablas separadas por tabulaciones y dime dónde va cada fórmula». Pega cada tabla en la celda A1 de una hoja vacía. Elige una acción para esta semana.</p>`)}`)}</div>
</section>`;

  // ---------------------------------------------------------------- Ejemplo A · detailing
  const P = D.precios;
  const resA = (k) => D.res[k].r2027;
  const ejA = `<section class="salto" id="ejemplo-a">
  <p class="kicker">Ejemplo A · empresa ficticia</p>
  <h2>Estudio de detailing: precio por hora productiva</h2>
  <p>Cuatro detailers de salario mínimo y una asesora. Vende lavados, limpiezas de interior, pulidas y cerámicos. Ventas de 2026: ${M(D.res.base.r2026.er.ventas)} sin IVA. <span class="pequeno">Empresa inventada para la guía. No corresponde a ningún negocio real.</span></p>
  <h3>1. Cuánto cuesta una hora que sí se vende</h3>
  <div class="bloque-formula">Costo anual de 4 detailers en 2027 = ${cop(P.costoAnualDetailers)}<br>Horas pagadas por persona = ${num(P.horas.pagadas)} − festivos ${num(P.horas.festivos)} − vacaciones ${num(P.horas.vacaciones)} = ${num(P.horas.disponibles)} disponibles<br>Horas productivas = 4 × ${num(P.horas.disponibles)} × ${pct(P.ocupacion, 0)} de ocupación = ${num(P.horasProductivas)}<br>Costo por hora productiva = ${cop(P.costoAnualDetailers)} ÷ ${num(P.horasProductivas)} = <strong>${cop(P.costoHora)}</strong></div>
  <h3>2. Precio por servicio (margen bruto objetivo ${pct(P.margenObjetivo, 0)}, después de comisiones)</h3>
  <table class="compacta">
    <colgroup><col style="width:19%"></colgroup>
    <thead><tr><th>Servicio</th><th class="n">Costo directo 2027</th><th class="n">Precio 2026</th><th class="n">Precio objetivo</th><th class="n">Competencia</th><th class="n">Precio 2027</th><th class="n">Alza</th><th class="n">Margen</th><th class="n">Volumen que aguanta</th></tr></thead>
    <tbody>${P.filas.map((f) => `<tr><td>${esc(f.nombre)} <span class="pequeno">(${num(f.horas, 1)} h)</span></td><td class="n">${cop(f.costoDirecto2027)}<span class="sub">${cop(f.insumos2027)} + MO ${cop(f.manoObra)}</span></td><td class="n">${cop(f.precioActual)}</td><td class="n">${cop(f.precioObjetivo)}</td><td class="n">${cop(f.competencia)}</td><td class="n"><strong>${cop(f.recomendado)}</strong>${f.limitadoPorCompetencia ? ' *' : ''}</td><td class="n">${pct(f.incrementoPct)}</td><td class="n">${pct(f.margenResultante)}</td><td class="n">−${pct(f.perdidaVolumenMax)}</td></tr>`).join('')}</tbody>
  </table>
  <p class="pequeno">Precios sin IVA. Costo directo = insumos + mano de obra (MO = horas × costo por hora productiva). Comisiones: datáfono ${pct(D.cfg.datafono.comision, 2)} sobre el precio con IVA en el ${pct(D.cfg.datafono.participacion, 0)} de las ventas, y 5% de comisión de venta en cerámicos. * El precio que piden los costos supera a la competencia: se queda un poco por debajo del mercado y el margen baja. «Volumen que aguanta»: cuánto puede caer la cantidad vendida con el precio nuevo sin ganar menos que con el precio viejo y los costos de 2027.</p>
  ${caja('decision', 'Lo que decide el dueño', `<ul>
    <li><strong>Lavado y cerámico</strong> no llegan al margen objetivo sin salirse del mercado. La salida no es subir más: es bajar horas por servicio, armar paquetes o mover clientes al interior y la pulida, que sí dejan ${pct(P.margenObjetivo, 0)}.</li>
    <li><strong>Diciembre pide ${num(D.capacidad[11].demanda)} horas y hay ${num(D.capacidad[11].disponibles)}</strong> (${pct(D.capacidad[11].ocupacion, 0)}). O agenda desde noviembre, o paga horas extra a ${cop(legal[2027].smmlv / 210 * 1.25)} la hora diurna, o contrata temporal.</li>
  </ul>`)}
  <div class="cols2">
    <div>${`<figure><div class="titulo">Ocupación de los detailers en 2027 (escenario base)</div>${columnas(D.capacidad.map((c, i) => ({ etiqueta: MES[i], valor: c.ocupacion * 100, color: c.ocupacion > 1 ? COLOR.coral : c.ocupacion >= 0.9 ? COLOR.purple : COLOR.cobalt })), { titulo: 'Ocupación', formato: (v) => num(v, 0) + '%', ancho: 340, alto: 125, valoresSolo: [0, 5, 10, 11] })}<figcaption>Horas vendidas ÷ horas disponibles. En coral, el mes que supera el 100%.</figcaption></figure>`}</div>
    <div><table class="compacta"><thead><tr><th>2027</th><th class="n" style="color:${COLOR.favorable}">Fav.</th><th class="n" style="color:${COLOR.base}">Base</th><th class="n" style="color:${COLOR.adverso}">Adv.</th></tr></thead><tbody>
      <tr><td>Ventas</td>${['favorable', 'base', 'adverso'].map((k) => `<td class="n">${M(resA(k).er.ventas)}</td>`).join('')}</tr>
      <tr><td>Margen bruto</td>${['favorable', 'base', 'adverso'].map((k) => `<td class="n">${pct(resA(k).margenBruto)}</td>`).join('')}</tr>
      <tr><td>Utilidad neta</td>${['favorable', 'base', 'adverso'].map((k) => `<td class="n">${M(resA(k).er.utilidadNeta)}</td>`).join('')}</tr>
      <tr><td>Caja mínima</td>${['favorable', 'base', 'adverso'].map((k) => `<td class="n">${Mfirm(resA(k).cajaMinima)}</td>`).join('')}</tr>
      <tr><td>Caja a diciembre</td>${['favorable', 'base', 'adverso'].map((k) => `<td class="n">${Mfirm(resA(k).cajaFinal)}</td>`).join('')}</tr>
    </tbody></table>
    <p class="pequeno">2026: utilidad neta ${M(D.res.base.r2026.er.utilidadNeta)}. Equilibrio 2027: ${M(D.res.base.eq2027.ventasEquilibrioMes)} de ventas al mes. Cobra casi todo de contado, así que la caja acompaña a la utilidad.</p></div>
  </div>
</section>`;

  // ---------------------------------------------------------------- Ejemplo B · ferretería
  const prods = F.cfg.productos.map((p) => {
    const c27 = costoUnitario(p, 2027, ESC.base);
    const p27 = F.cfg.precios2027[p.id];
    return { ...p, c27, p27, m26: (p.precio[2026] - p.costo[2026]) / p.precio[2026], m27: (p27 - c27) / p27 };
  });
  const rb = F.res.base, r26 = rb.r2026.er, r27 = rb.r2027.er;
  const cajas = (k) => F.res[k].sim.meses.filter((m) => m.anio === 2027).map((m) => m.caja.cajaFinal);
  const sinCli = F.sinCliente.sim.meses.filter((m) => m.anio === 2027).map((m) => m.caja.cajaFinal);
  const fila = (n, a, b, cls = '') => `<tr class="${cls}"><td>${n}</td><td class="n">${M(a)}</td><td class="n">${M(b)}</td><td class="n">${pct(b / a - 1)}</td></tr>`;
  const sem = F.semanas.semanas;
  const entradas = (s) => Object.values(s.porConcepto).filter((v) => v > 0).reduce((a, b) => a + b, 0);
  const salidas = (s) => Object.values(s.porConcepto).filter((v) => v < 0).reduce((a, b) => a + b, 0);
  const marzo = rb.sim.meses.find((m) => m.anio === 2027 && m.mes === 3).caja;
  const estresSel = F.estres.filter((_, i) => [0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13].includes(i));

  const ejB = `<section class="salto" id="ejemplo-b">
  <p class="kicker">Ejemplo B · empresa ficticia · cadena completa</p>
  <h2>Ferretería: gana más plata y se queda sin caja</h2>
  <p>Cuatro personas en nómina, 55% de las ventas de contado y 45% a crédito a contratistas, inventario de unos 70 días y un crédito de ${M(F.cfg.credito.saldo)} al ${pct(F.cfg.credito.tasaEA)} E.A. En febrero de 2027 quiere tomar una constructora que compra ${num(F.cfg.clienteNuevo.unidades.cemento)} bultos de cemento al mes con ${pct(F.cfg.clienteNuevo.descuento, 0)} de descuento y paga a 60 días. <span class="pequeno">Empresa inventada para la guía. Cifras en millones de pesos sin IVA.</span></p>
  <h3>1. Costos y precios producto por producto</h3>
  <table class="compacta">
    <thead><tr><th>Producto</th><th class="n">Costo 2026</th><th class="n">Costo 2027</th><th class="n">Precio 2026</th><th class="n">Precio 2027</th><th class="n">Alza</th><th class="n">Margen 2026</th><th class="n">Margen 2027</th><th>Criterio</th></tr></thead>
    <tbody>${prods.map((p) => `<tr><td>${esc(p.nombre)}</td><td class="n">${cop(p.costo[2026])}</td><td class="n">${cop(p.c27)}</td><td class="n">${cop(p.precio[2026])}</td><td class="n"><strong>${cop(p.p27)}</strong></td><td class="n">${pct(p.p27 / p.precio[2026] - 1)}</td><td class="n">${pct(p.m26)}</td><td class="n">${pct(p.m27)}</td><td>${p.politica === 'pesos' ? 'gancho: conserva margen en pesos' : 'conserva margen %'}</td></tr>`).join('')}</tbody>
  </table>
  <h3>2. Presupuesto y utilidad (escenario base)</h3>
  <div class="cols2">
    <table class="compacta"><thead><tr><th></th><th class="n">2026</th><th class="n">2027</th><th class="n">Var.</th></tr></thead><tbody>
      ${fila('Ventas', r26.ventas, r27.ventas)}
      ${fila('Costo de ventas', r26.costoVentas, r27.costoVentas)}
      ${fila('Utilidad bruta', r26.utilidadBruta, r27.utilidadBruta, 'total')}
      ${fila('Nómina', r26.nomina, r27.nomina)}
      ${fila('Administración y ventas', r26.admin + r26.comercial + r26.otros, r27.admin + r27.comercial + r27.otros)}
      ${fila('EBITDA', r26.ebitda, r27.ebitda, 'total')}
      ${fila('Depreciación e intereses', r26.depreciacion + r26.intereses, r27.depreciacion + r27.intereses)}
      ${fila('Impuesto de renta (35%)', r26.impuesto, r27.impuesto)}
      ${fila('Utilidad neta', r26.utilidadNeta, r27.utilidadNeta, 'total')}
    </tbody></table>
    <div>
      <p>La utilidad neta sube ${pct(r27.utilidadNeta / r26.utilidadNeta - 1, 0)}: los precios cubren los costos y la constructora aporta ${M(r27.ventasCliente)} de ventas. El punto de equilibrio es ${M(rb.eq2027.ventasEquilibrioMes)} al mes y la ferretería vende en promedio ${M(r27.ventas / 12)}.</p>
      <p><strong>Escenarios 2027:</strong> utilidad neta de ${M(F.res.favorable.r2027.er.utilidadNeta)} en el favorable, ${M(r27.utilidadNeta)} en el base y ${M(F.res.adverso.r2027.er.utilidadNeta)} en el adverso. En los tres gana plata.</p>
    </div>
  </div>
  <h3>3. La caja cuenta otra historia</h3>
  <figure><div class="titulo">Saldo de caja al cierre de cada mes de 2027 (millones de pesos)</div>${lineas([
    { nombre: 'Favorable', color: COLOR.favorable, valores: cajas('favorable') },
    { nombre: 'Base', color: COLOR.base, valores: cajas('base'), marcar: [2, 4] },
    { nombre: 'Adverso', color: COLOR.adverso, valores: cajas('adverso'), marcar: [11] },
    { nombre: 'Base sin constructora', color: COLOR.gris, valores: sinCli, punteada: true, desplazarEtiqueta: -6 },
  ], MES, { titulo: 'Caja 2027', alto: 230, formato: (v) => num(v / 1000, 1) })}<figcaption>Franja coral: caja negativa, es decir, sobregiro o pagos que no se pueden hacer. Cálculo del ejemplo, escenario base con y sin el cliente nuevo.</figcaption></figure>
  <p>En el escenario base la caja se vuelve negativa en marzo (${Mfirm(marzo.cajaFinal)}) y toca fondo en ${esc(rb.r2027.mesCajaMinima)} (${Mfirm(rb.r2027.cajaMinima)}). ¿Por qué, si gana más? Porque la constructora paga a 60 días mientras la ferretería le paga al proveedor a 30; porque más ventas piden más inventario; y porque en mayo y julio se paga la renta de 2026. Sin la constructora, la caja nunca baja de ${Mfirm(F.sinCliente.r2027.cajaMinima)}.</p>
  <h3>4. Las primeras 13 semanas</h3>
  <table class="compacta">
    <thead><tr><th>Semana</th><th>Fechas</th><th class="n">Inicial</th><th class="n">Entradas</th><th class="n">Salidas</th><th class="n">Final</th></tr></thead>
    <tbody>${sem.map((s) => `<tr${s.final < 0 ? ' class="neg"' : ''}><td>${s.semana}</td><td>${esc(s.desde)} – ${esc(s.hasta)}</td><td class="n">${M(s.inicial)}</td><td class="n">${M(entradas(s))}</td><td class="n">−${M(-salidas(s))}</td><td class="n v">${Mfirm(s.final)}</td></tr>`).join('')}</tbody>
  </table>
  <p class="pequeno">Reparto semanal del flujo mensual con reglas fijas: nómina el 15 y el 30, PILA en los primeros días hábiles, arriendo el día 5, proveedores según su fecha. La semana 13 cierra en ${Mfirm(F.semanas.controlMarzo.calculado)}, igual que el cierre de marzo del flujo mensual: las dos tablas cuadran.</p>
  <h3>5. Pruebas de estrés</h3>
  <table class="compacta">
    <thead><tr><th>Qué pasa si…</th><th class="n">Utilidad neta 2027</th><th class="n">Caja mínima</th><th>Mes</th><th>Primer déficit</th></tr></thead>
    <tbody>${estresSel.map((e) => `<tr><td>${esc(e.nombre)}</td><td class="n">${M(e.utilidadNeta)}</td><td class="n${e.cajaMinima < 0 ? ' neg' : ''}">${Mfirm(e.cajaMinima)}</td><td>${esc(e.mesCajaMinima)}</td><td>${esc(e.primerDeficit ?? '—')}</td></tr>`).join('')}</tbody>
  </table>
  <h3>6. Palancas de caja</h3>
  <table class="compacta">
    <thead><tr><th>Palanca</th><th class="n">Caja mínima</th><th class="n">Mejora</th><th class="n">Caja a diciembre</th></tr></thead>
    <tbody>${F.palancas.map((p) => `<tr${p.id === 'todas' ? ' class="total"' : ''}><td>${esc(p.nombre)}</td><td class="n${p.cajaMinima < 0 ? ' neg' : ''}">${Mfirm(p.cajaMinima)}</td><td class="n">${p.mejoraCajaMinima ? '+' + M(p.mejoraCajaMinima) : '—'}</td><td class="n">${Mfirm(p.cajaFinal)}</td></tr>`).join('')}</tbody>
  </table>
  ${caja('decision', '7. Decisiones del dueño', `<ol>
    <li><strong>Toma la constructora, pero no a 60 días.</strong> Con 50% de anticipo la caja mínima mejora ${M(F.palancas.find((p) => p.id === 'anticipo').mejoraCajaMinima)}.</li>
    <li><strong>Negocia 45 días con los proveedores</strong> antes de febrero: es la palanca más fuerte (+${M(F.palancas.find((p) => p.id === 'proveedores').mejoraCajaMinima)}).</li>
    <li><strong>Baja el inventario de 70 a 57 días</strong> en herramienta y tornillería, que rotan lento.</li>
    <li><strong>Ten una línea de crédito aprobada</strong> por el tamaño del peor mes del adverso, aunque no la uses.</li>
    <li><strong>Revisa la caja cada lunes</strong> con la tabla de 13 semanas. Si en marzo vas peor que el base, frena compras.</li>
  </ol>`)}
  <p class="pequeno">Todas las cifras de los ejemplos se calcularon con un programa y se comprobaron: el estado de resultados, el flujo de caja y el balance cuadran mes a mes en los tres escenarios.</p>
</section>`;

  // ---------------------------------------------------------------- Errores comunes + anexo
  const errores = `<section style="margin-top:16pt">
  <p class="kicker">Antes de decidir</p>
  <h2>Ocho errores que la IA comete (y cómo pillarlos)</h2>
  <table>
    <thead><tr><th>Error</th><th>Cómo lo detectas</th></tr></thead>
    <tbody>
      <tr><td>Suma vacaciones encima del salario.</td><td>Un trabajador de mínimo le da ${cop(calc.laboral.perfiles[0].c2027.costoMensual + calc.laboral.perfiles[0].c2027.provisionVacaciones)} o más al mes. Con la norma vigente, ARL clase I y empresa exonerada son ${cop(calc.laboral.perfiles[0].c2027.costoMensual)}.</td></tr>
      <tr><td>Suma como costo los descuentos del trabajador.</td><td>Aparece «salud 4%» o «pensión 4%» como gasto de la empresa.</td></tr>
      <tr><td>Calcula diciembre como el promedio del año.</td><td>Diciembre sale igual a cualquier otro mes.</td></tr>
      <tr><td>Sube todo con el mismo porcentaje.</td><td>Todos los precios suben ${pct(legal[2027].smmlv / legal[2026].smmlv - 1)} o el IPC.</td></tr>
      <tr><td>Confunde margen con recargo.</td><td>Para ganar 30%, multiplica el costo por 1,3 en vez de dividir por 0,7.</td></tr>
      <tr><td>Cuenta dos veces la mano de obra.</td><td>La mete en el costo de cada servicio y otra vez en los gastos fijos.</td></tr>
      <tr><td>Mete el IVA en tus ventas.</td><td>Tus ventas proyectadas incluyen el 19% que le pagas a la DIAN.</td></tr>
      <tr><td>Inventa un dato que faltaba.</td><td>Aparece una cifra sin [REAL], [ESTIMADO], [SUPUESTO] ni [FUENTE], o usa una [PROPUESTA] que no aprobaste.</td></tr>
    </tbody>
  </table>
  ${caja('oscura', 'Lo que la IA no reemplaza', `<p>Tu contador valida impuestos, régimen y nómina. Tu abogado, contratos y temas laborales. Tu banco, el crédito. La IA te ayuda a llegar a esas conversaciones con números claros y preguntas concretas. Si quieres revisarlo conmigo, anótate en la lista de espera: <a style="color:inherit" href="https://omaralvarezo.co/lista">omaralvarezo.co/lista</a>.</p>
  <p><strong>Planear no es adivinar: es decidir antes.</strong> Si haces esto en enero, vuelve en abril con tus números reales del primer trimestre y repite los pasos 6 a 9. Un presupuesto sirve si lo comparas cada mes.</p>`)}
</section>
<section class="salto" id="maestro">
  <p class="kicker">Anexo</p>
  <h2>Prompt maestro completo</h2>
  <p>Si al copiarlo se cuelan números de página, cópialo desde <a href="https://omaralvarezo.co/2027">omaralvarezo.co/2027</a>. Corte: ${esc(corte)}. Ejemplos ficticios. Información general, no asesoría contable, tributaria, laboral ni financiera personalizada.</p>
  ${promptBloque('Prompt maestro · versión 1.1', prompts.maestro, { corto: false, anexo: true })}
</section>`;

  // El aviso legal va en la entrada del anexo: la guía no lleva contraportada para quedar en 14 páginas o menos.
  const final = `<section class="final">
  <p class="kicker" style="color:#BDD9D8">Antes de cerrar</p>
  <h2>Planear no es adivinar. Es decidir <em>antes</em>.</h2>
  <p>Si haces esto en enero, vuelve en abril con tus números reales del primer trimestre y repite los pasos 6 a 9. Un presupuesto sirve si lo comparas cada mes.</p>
  <p>Los dos documentos y el prompt están gratis en <a href="https://omaralvarezo.co/2027">omaralvarezo.co/2027</a>.</p>
  <div class="pie">Omar Álvarez · Cúcuta · Opero Enzo Motorsport y Arkhē y construyo los sistemas con los que los manejo.<br>Cifras con corte al ${esc(corte)}. Los ejemplos son empresas ficticias. Esto es información general, no asesoría contable, tributaria, laboral ni financiera personalizada.</div>
</section>`;

  return documento({ titulo: 'Planea tu negocio para 2027 con IA — Guía paso a paso', css, cuerpo: inicio + p1 + p5a9 + ejA + ejB + errores });
}
