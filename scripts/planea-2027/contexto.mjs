// PDF 1 · «COLOMBIA 2027 — El contexto económico que necesitas para planear tu negocio».
// Toda cifra sale de datos.json (registro con fuente y estado) o de calculos.mjs (aritmética verificable).
import { esc, num, cop, pct, COLOR, barrasH, columnas, escalones, puntos, apiladas } from './ui.mjs';
import { registro, caja, banda, portada, documento, estado } from './comun.mjs';

const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const v = (s) => Number(String(s).replace(/\./g, '').replace(',', '.').replace('−', '-'));

export const FICHA_IDS = ['ipc_anual', 'ipc_ytd', 'inf_servicios', 'inf_bienes', 'inf_regulados', 'ipc_alimentos', 'ipc_restaurantes', 'ipc_electricidad', 'ipc_arriendo', 'ipp_nacional', 'ipp_importados', 'icoced',
  'pib_anual', 'pib_ytd', 'consumo_hogares', 'emc_sin_vehiculos', 'icc', 'desempleo', 'desempleo_cucuta',
  'tpm', 'tpm_decision_dic', 'comercial_ordinario', 'productivo', 'usura', 'trm', 'eme_trm',
  'banrep_pib27', 'banrep_inf27', 'eme_inf26', 'eme_inf27', 'eme_tasa',
  'smmlv26', 'smmlv27', 'aux26', 'aux27', 'decreto27', 'jornada', 'dominical100', 'exoneracion', 'exoneracion_rescate',
  'uvt26', 'uvt27', 'retencion_bases', 'ley_rescate', 'acpm_cucuta', 'ictc'];

export const SECCIONES = [
  ['A', 'Resumen ejecutivo'],
  ['B', 'Panorama macroeconómico'],
  ['C', 'Lo que pasa en tu sector y en tus costos'],
  ['D', 'Salario mínimo y costo laboral 2027'],
  ['E', 'Impuestos y obligaciones'],
  ['F', 'Tres escenarios para 2027'],
  ['G', 'Qué significa para tus precios'],
  ['H', 'Ficha de datos para tu IA'],
  ['I', 'Referencias, método y límites'],
];

export function htmlContexto({ datos, calc, legal, paginas = {}, css, corte }) {
  const R = registro(datos);
  const L = calc.laboral;
  const E = calc.estructuras;
  const ESC = calc.ejemplos.escenarios;
  const p0 = L.perfiles[0];
  const pag = (l) => paginas[l] ?? '–';

  const sec = (letra, cuerpo) => {
    const nombre = SECCIONES.find((s) => s[0] === letra)[1];
    return `<section class="seccion${'ADI'.includes(letra) ? ' nueva' : ''}" id="sec-${letra}">${banda(letra, `Sección ${letra} · ${nombre}`)}${cuerpo}</section>`;
  };
  const fig = (titulo, svg, pie) => `<figure><div class="titulo">${esc(titulo)}</div>${svg}<figcaption>${pie}</figcaption></figure>`;

  // ---------------------------------------------------------------- Portada e índice
  const inicio = `${portada({
    etiqueta: 'Contexto económico · edición diciembre 2026',
    titulo: 'Colombia <em>2027</em>',
    sub: 'El contexto económico que necesitas para planear tu negocio: precios, salario mínimo, tasas, dólar, impuestos y tres escenarios, con cada cifra fechada y enlazada a su fuente.',
    chips: ['IPC · PIB · empleo', 'Costo laboral 2027', 'Escenarios', 'Ficha para tu IA'],
    fecha: corte,
  })}
<section>
  <p class="kicker">Cómo usar este documento</p>
  <h2>Primero el contexto, después tus números</h2>
  <p class="lead">Este PDF no te dice cuánto vas a vender. Te dice qué está pasando afuera para que tus supuestos de 2027 no salgan de la intuición. El segundo documento, <a href="https://omaralvarezo.co/2027">«Planea tu negocio para 2027 con IA»</a>, te lleva paso a paso a convertir esto en precios, presupuesto y flujo de caja.</p>
  <ol class="indice">
    ${SECCIONES.map(([l, n]) => `<li><span class="l">${l}</span><a href="#sec-${l}">${esc(n)}</a><span class="p">${pag(l)}</span></li>`).join('')}
  </ol>
  <h3>Cada cifra trae su estado</h3>
  <p>No es lo mismo un dato que ya pasó que una norma, un anuncio o un pronóstico. Por eso cada cifra lleva una etiqueta:</p>
  <table class="tabla-mini">
    <thead><tr><th>Etiqueta</th><th>Qué significa</th><th>Cómo usarla</th></tr></thead>
    <tbody>
      <tr><td>${estado('observado')}</td><td>Dato publicado por la entidad oficial.</td><td>Úsala como punto de partida.</td></tr>
      <tr><td>${estado('preliminar')}</td><td>Dato oficial que la entidad todavía puede revisar.</td><td>Úsala, pero espera cambios pequeños.</td></tr>
      <tr><td>${estado('norma vigente')}</td><td>Ley, decreto o resolución ya publicada. Algunas reglas empiezan a regir en 2027.</td><td>Obligatoria. Confirma detalles con tu contador o abogado.</td></tr>
      <tr><td>${estado('anuncio pendiente de formalización')}</td><td>Anunciado o aprobado a medias; falta decreto, sanción o resolución.</td><td>Presupuesta con ella y vuelve a revisarla antes de liquidar.</td></tr>
      <tr><td>${estado('proyección institucional')}</td><td>Pronóstico de BanRep, FMI, OCDE, una calificadora o una encuesta.</td><td>Úsala para armar escenarios, no como promesa.</td></tr>
      <tr><td>${estado('supuesto propio')}</td><td>Cálculo o supuesto mío, explicado en el texto.</td><td>Cámbialo si tus datos dicen otra cosa.</td></tr>
      <tr><td>${estado('pendiente')}</td><td>No estaba publicado al corte.</td><td>Búscalo en la fuente antes de decidir.</td></tr>
    </tbody>
  </table>
  ${caja('alerta', 'Corte de información', `<p>Las cifras tienen corte al ${esc(corte)}. Ya incluyen los decretos del salario mínimo y del auxilio 2027, la UVT 2027 y la Ley 2646 de 2026 (Ley de Rescate). Ese día faltaban el IPC de diciembre y el calendario tributario completo de 2027. Antes de liquidar la nómina de enero o de firmar un contrato, revisa la versión más reciente en <a href="https://omaralvarezo.co/2027">omaralvarezo.co/2027</a>.</p><p>Esto es información general para planear. No reemplaza a tu contador, tu abogado ni tu banco.</p>`)}

</section>`;

  // ---------------------------------------------------------------- A · Resumen ejecutivo
  const tile = (cls, valor, nota, fuente) => `<div class="cifra ${cls}"><div class="v">${valor}</div><div class="n">${nota}</div><div class="f">${fuente}</div></div>`;
  const A = sec('A', `
  <h2>2027 llega con costos que suben más rápido que la demanda</h2>
  <p class="lead">La economía casi se frenó en el tercer trimestre, la inflación volvió a subir, el crédito sigue caro y la nómina de salario mínimo cuesta ${pct(p0.deltaPct)} más. Ese es el problema de 2027: vender lo mismo cuesta más, y el cliente no tiene más plata para pagarlo.</p>
  <div class="cifras">
    ${tile('c1', `${R.v('ipc_anual')}%`, 'Inflación anual a noviembre. Hace un año era 5,30%.', 'DANE · observado')}
    ${tile('c2', `${R.v('pib_anual')}%`, 'Crecimiento del PIB en el III trimestre de 2026. En el II fue 3,6%.', 'DANE · preliminar')}
    ${tile('c3', `+${num(L.smmlv[2027] / L.smmlv[2026] * 100 - 100, 1)}%`, `Salario mínimo 2027: ${cop(L.smmlv[2027])}. Costo total de un trabajador: +${pct(p0.deltaPct)}.`, 'Decreto 1985 · norma')}
    ${tile('c4', `${R.v('tpm')}%`, 'Tasa del Banco de la República desde el 21 de diciembre. Subió 3,25 puntos en 2026.', 'BanRep · observado')}
    ${tile('c1', `$${R.v('trm')}`, 'Dólar (TRM) del 21 de diciembre. Bajó 8,3% en el año.', 'Superfinanciera · observado')}
    ${tile('c2', '1,5–2,6%', 'Rango de pronósticos de PIB 2027. El centro está cerca de 1,7–1,8%.', 'Varias fuentes · proyección')}
  </div>
  <h3>Seis decisiones que no deberías aplazar</h3>
  <ol>
    <li><strong>Planea con demanda débil.</strong> El PIB creció ${R.v('pib_anual')}% en el tercer trimestre y cayó ${R.v('pib_trimestral').replace('−', '')}% frente al anterior. La confianza del consumidor pasó a ${R.v('icc')}. Si tu plan de 2027 depende de vender mucho más volumen, ponle una prueba de estrés.</li>
    <li><strong>Calcula tus costos rubro por rubro.</strong> La inflación total es ${R.v('ipc_anual')}%, pero los servicios suben ${R.v('inf_servicios')}%, la electricidad ${R.v('ipc_electricidad')}% y los bienes apenas ${R.v('inf_bienes')}%. Tu inflación no es la del país: es la de tu mezcla de costos.</li>
    <li><strong>No subas todo con el mismo porcentaje.</strong> Subir todo 10,1% porque subió el mínimo te puede dejar caro en lo que compite por precio y barato en lo que se come tu mano de obra. Calcula por producto o servicio (sección G y la guía).</li>
    <li><strong>Cuida la caja antes que la utilidad.</strong> Con crédito comercial a ${R.v('comercial_ordinario')}% E.A. y productivo a ${R.v('productivo')}%, financiar cartera o inventario de más sale caro. Una empresa puede ganar plata en el papel y quedarse sin efectivo en mayo.</li>
    <li><strong>Ajusta la nómina a las reglas nuevas.</strong> El mínimo 2027 ya salió por decreto y la Ley 2646 cambia desde enero quién está exonerado y cuánto se paga sobre salarios de más de 3 SMMLV. La inflación, el dólar y las tasas de 2027 siguen siendo pronósticos.</li>
    <li><strong>Ten un plan para el dólar.</strong> El peso se fortaleció en 2026, pero el déficit externo llegó a ${R.v('cuenta_corriente').replace('−', '')}% del PIB. Si importas, presupuesta un escenario con el dólar 15% más caro.</li>
  </ol>
  ${caja('decision', 'Qué hacer esta semana', `<ul class="checklist">
    <li>Saca tu estado de resultados de 2026 por mes, aunque diciembre sea estimado.</li>
    <li>Lista tus 10 costos más grandes y busca en este documento cuánto suben.</li>
    <li>Liquida la nómina de enero con el mínimo del decreto y revisa si pagas salarios de más de 3 SMMLV.</li>
    <li>Abre la guía «Planea tu negocio para 2027 con IA» y sigue el paso 1.</li>
  </ul>`)}`);

  // ---------------------------------------------------------------- B · Panorama
  const divisiones = [
    ['Restaurantes y hoteles', 'ipc_restaurantes'], ['Alimentos', 'ipc_alimentos'], ['Educación', 'ipc_educacion'], ['Salud', 'ipc_salud'],
    ['Muebles y hogar', 'ipc_muebles'], ['Alojamiento, agua, luz y gas', 'ipc_alojamiento'], ['Bebidas alcohólicas y tabaco', 'ipc_alcohol'],
    ['Recreación y cultura', 'ipc_recreacion'], ['Bienes y servicios diversos', 'ipc_diversos'], ['Transporte', 'ipc_transporte'],
    ['Información y comunicación', 'ipc_comunicacion'], ['Prendas de vestir y calzado', 'ipc_vestuario'],
  ].map(([etiqueta, id]) => ({ etiqueta, valor: v(R.get(id).valor) }));
  const subclases = [
    ['Administración de copropiedad', 'ipc_copropiedad'], ['Electricidad', 'ipc_electricidad'], ['Transporte urbano', 'ipc_transporte_urbano'],
    ['Comidas en restaurantes', 'ipc_comidas_mesa'], ['Arriendo de vivienda', 'ipc_arriendo'],
  ].map(([etiqueta, id]) => ({ etiqueta, valor: v(R.get(id).valor), destacado: true }));

  const tablaDatos = (ids) => `<table><thead><tr><th>Indicador</th><th class="n">Valor</th><th>Periodo</th><th>Estado</th><th>Qué significa para tu negocio</th></tr></thead><tbody>
    ${ids.map((id) => { const d = R.get(id); return `<tr><td>${R.fuente(id, d.indicador)}</td>${/^[−\-+]?[\d.,]+( \/ [−\-+]?[\d.,]+)?$/.test(d.valor) ? `<td class="n">${esc(d.valor)}${d.unidad.startsWith('%') ? '%' : ' <span class="sub">' + esc(d.unidad) + '</span>'}</td>` : `<td class="vt">${esc(d.valor)}${d.unidad && d.unidad !== '—' && !d.unidad.startsWith('%') ? ' <span class="pequeno">' + esc(d.unidad) + '</span>' : ''}</td>`}<td class="nowrap">${esc(d.periodo)}</td><td>${R.est(id)}</td><td>${esc(d.aplicacion)}</td></tr>`; }).join('')}
  </tbody></table>`;

  const B = sec('B', `
  <h2>La economía: precios arriba, actividad casi quieta</h2>
  <h3>Inflación: volvió a subir y está en los servicios</h3>
  <p>La inflación anual llegó a ${R.v('ipc_anual')}% en noviembre (${R.fuente('ipc_anual', 'DANE')}), 1,32 puntos más que hace un año. En el año corrido va ${R.v('ipc_ytd')}% y falta diciembre, que el DANE publica a comienzos de enero. Lo que más pesa en tu negocio no es el promedio sino la mezcla: los servicios sin alimentos ni regulados suben ${R.v('inf_servicios')}%, los regulados ${R.v('inf_regulados')}% y los bienes ${R.v('inf_bienes')}% (${R.fuente('inf_servicios', 'BanRep, con datos del DANE')}).</p>
  ${fig('IPC por divisiones de gasto · variación anual a noviembre de 2026 (%)', barrasH(divisiones, { titulo: 'IPC por divisiones', formato: (x) => num(x, 2), referencia: { valor: v(R.get('ipc_anual').valor), etiqueta: `Total ${R.v('ipc_anual')}%` } }), `Fuente: ${R.fuente('ipc_anual', 'DANE, boletín técnico IPC noviembre 2026')}. Dato observado.`)}
  ${fig('Subclases que más afectan los costos de una empresa · variación anual (%)', barrasH(subclases, { titulo: 'Subclases del IPC', formato: (x) => num(x, 2) }), `Fuente: ${R.fuente('ipc_electricidad', 'DANE, boletín IPC noviembre 2026, cuadro 6')}. El arriendo del IPC es de vivienda: el DANE no publica un índice de locales comerciales.`)}
  <p>Los precios al productor también cambiaron de dirección: el IPP de producción nacional pasó de −1,45% a ${R.v('ipp_nacional')}% anual, empujado por minería y agro. La industria casi no sube (${R.v('ipp_industria')}%) y los importados siguen más baratos que hace un año (${R.v('ipp_importados')}%), aunque en noviembre subieron 2,39% en el mes (${R.fuente('ipp_nacional', 'DANE, IPP noviembre 2026')}).</p>

  <h3>Actividad: el tercer trimestre fue un frenazo</h3>
  <div class="cols2">
    <div>${fig('PIB · variación anual por trimestre de 2026 (%)', columnas([
      { etiqueta: 'I trim', valor: v(R.get('pib_i').valor) }, { etiqueta: 'II trim', valor: v(R.get('pib_ii').valor) }, { etiqueta: 'III trim', valor: v(R.get('pib_anual').valor), color: COLOR.coral },
    ], { titulo: 'PIB 2026', ancho: 330, alto: 190 }), `Fuente: ${R.fuente('pib_anual', 'DANE, PIB III trimestre 2026')}. Preliminar.`)}</div>
    <div>
      <p>El PIB creció ${R.v('pib_anual')}% anual y cayó ${R.v('pib_trimestral').replace('−', '')}% frente al trimestre anterior. El año corrido va en ${R.v('pib_ytd')}%. El indicador mensual (ISE) de octubre dio ${R.v('ise')}%: el cuarto trimestre arrancó igual de plano.</p>
      <p>Ojo con el crecimiento en pesos: el PIB nominal subió ${R.v('pib_nominal')}%. Si tus ventas en pesos crecen 6%, puede que vendas las mismas unidades a precios más altos.</p>
    </div>
  </div>
  ${tablaDatos(['consumo_hogares', 'fbkf', 'importaciones', 'pib_comercio', 'pib_alojamiento', 'pib_industria', 'pib_edificaciones', 'emc_sin_vehiculos', 'emmet', 'ems_restaurantes', 'ems_personal'])}

  <h3>Empleo y confianza</h3>
  ${tablaDatos(['desempleo', 'desempleo_desest', 'ocupados', 'desempleo_cucuta', 'informalidad', 'informalidad_cucuta', 'icc', 'icco', 'ici'])}

  <h3>Tasas de interés y crédito</h3>
  <div class="cols2">
    <div>${fig('Tasa de política monetaria en 2026 (% E.A.)', escalones([
      { etiqueta: '2025', valor: 9.25 }, { etiqueta: 'feb', valor: 10.25 }, { etiqueta: 'abr', valor: 11.25 }, { etiqueta: 'jul', valor: 12 }, { etiqueta: 'oct', valor: 12.25 }, { etiqueta: '21 dic', valor: 12.5 },
    ], { titulo: 'Tasa de política', ancho: 330, alto: 180, min: 8.5, max: 13 }), `Fuente: ${R.fuente('tpm_trayectoria', 'BanRep, serie 59')} y ${R.fuente('tpm_decision_dic', 'comunicado del 18 de diciembre')}.`)}</div>
    <div>
      <p>El Banco de la República subió su tasa de 9,25% a 12,25% entre febrero y octubre de 2026, y el 18 de diciembre la llevó a ${R.v('tpm')}%, por mayoría. La inflación de noviembre (6,6%), los alimentos y los regulados pesaron en la decisión. ${caja('alerta', 'Decisión del 18 de diciembre', `<p>${esc(R.get('tpm_decision_dic').valor)}. ${esc(R.get('tpm_decision_dic').aplicacion)}</p>`)}</p>
    </div>
  </div>
  ${tablaDatos(['colocacion', 'comercial_ordinario', 'consumo_tasa', 'productivo', 'ibr_on', 'ibc', 'usura', 'eme_tasa'])}

  <h3>Dólar</h3>
  <p>La TRM del 21 de diciembre fue ${R.v('trm')} pesos (${R.fuente('trm', 'Superintendencia Financiera')}). En 2026 el peso se fortaleció ${R.v('trm_ytd').replace('−', '')}% y el dólar osciló entre ${R.v('trm_rango').replace(' / ', ' y ')}: 750 pesos de rango en un año. La encuesta de BanRep espera ${R.v('eme_trm')} a fin de 2027, pero el déficit de cuenta corriente subió a ${R.v('cuenta_corriente').replace('−', '')}% del PIB y la Reserva Federal volvió a subir su tasa (${R.v('fed')}%). Si importas o debes en dólares, trabaja con un rango, no con un número.</p>

  <h3>Finanzas públicas y riesgo país</h3>
  ${tablaDatos(['moodys', 'fitch', 'sp', 'deficit_fitch', 'deficit_mfmp', 'tes10', 'carf42', 'ley_rescate', 'pgn2027'])}
  <p>Para una pyme el riesgo soberano se traduce en tres cosas: tasas largas altas (los TES a 10 años rondan 13%), más impuestos (cerca de 70% del ajuste propuesto es tributario) y menos contratación pública (la inversión es solo 14% del presupuesto 2027). No necesitas seguir cada calificación; necesitas saber que el crédito barato no está a la vuelta de la esquina.</p>

  <h3>Qué esperan las instituciones para 2027</h3>
  <div class="cols2">
    <div>${fig('PIB 2027 · pronóstico por institución (%)', puntos([
      { etiqueta: 'Fitch (dic)', valor: v(R.get('fitch_pib27').valor) }, { etiqueta: 'BanRep (nov)', valor: v(R.get('banrep_pib27').valor) },
      { etiqueta: 'OCDE (dic)', valor: v(R.get('ocde_pib27').valor) }, { etiqueta: 'Analistas EOF (nov)', valor: v(R.get('eof_pib27').valor) },
      { etiqueta: 'FMI (oct)', valor: v(R.get('fmi_pib27').valor) }, { etiqueta: 'Banco Mundial (oct)', valor: v(R.get('bm_pib27').valor) },
    ], { titulo: 'PIB 2027', ancho: 330, min: 1, max: 3, marcas: [{ valor: 1, etiqueta: '1%' }, { valor: 2, etiqueta: '2%' }, { valor: 3, etiqueta: '3%' }] }), 'Proyecciones institucionales. FMI y Banco Mundial cerraron antes del dato del III trimestre.')}</div>
    <div>${fig('Inflación 2027 · pronóstico por institución (%)', puntos([
      { etiqueta: 'BanRep, fin de año', valor: v(R.get('banrep_inf27').valor) }, { etiqueta: 'Analistas EME, fin de año', valor: v(R.get('eme_inf27').valor) },
      { etiqueta: 'Fitch, fin de año', valor: v(R.get('fitch_inf27').valor) }, { etiqueta: 'FMI, promedio', valor: v(R.get('fmi_inf27').valor) },
      { etiqueta: 'OCDE, promedio', valor: v(R.get('ocde_inf27').valor) },
    ], { titulo: 'Inflación 2027', ancho: 330, min: 4, max: 6.5, marcas: [{ valor: 4, etiqueta: '4%' }, { valor: 5, etiqueta: '5%' }, { valor: 6, etiqueta: '6%' }] }), 'Fin de año y promedio anual no se comparan directo. Para indexar contratos, usa la EME (5,26%).')}</div>
  </div>
  ${caja('decision', 'Lectura para tu presupuesto', `<p>Para el escenario base de 2027 tomo PIB de 1,7% (BanRep), inflación de 5,3% a fin de año (analistas) y tasa de política sin cambio en el promedio del año. La sección F explica los tres escenarios.</p>`)}`);

  // ---------------------------------------------------------------- C · Micro
  const C = sec('C', `
  <h2>Tu sector y tus costos: dónde mirar</h2>
  <p class="lead">El país promedia; tu negocio no. Esta tabla te dice qué dato mirar según lo que vendes y qué pregunta le tienes que hacer a tu presupuesto.</p>
  <table>
    <thead><tr><th>Tipo de negocio</th><th>Dato de hoy</th><th>Pregunta para tu 2027</th></tr></thead>
    <tbody>
      <tr><td><strong>Comercio de bienes</strong> (ferretería, repuestos, tienda)</td><td>Ventas minoristas sin vehículos +${R.v('emc_sin_vehiculos')}% real; bienes +${R.v('inf_bienes')}%; importados ${R.v('ipp_importados')}%.</td><td>¿Puedo subir precio si mis bienes casi no suben en el mercado? ¿Cuánto inventario financio a ${R.v('comercial_ordinario')}%?</td></tr>
      <tr><td><strong>Restaurantes y cafés</strong></td><td>Precios +${R.v('ipc_comidas_mesa')}%; volumen del sector −4,4%; ingresos nominales +${R.v('ems_restaurantes')}%.</td><td>¿Estoy vendiendo menos platos a precio más alto? ¿Cuánto pesa la mano de obra en cada plato?</td></tr>
      <tr><td><strong>Talleres y servicios técnicos</strong></td><td>Servicios +${R.v('inf_servicios')}%; costo de un trabajador de mínimo +${pct(p0.deltaPct)}; energía +${R.v('ipc_electricidad')}%.</td><td>¿Cuánto me cuesta una hora productiva y cuántas horas vendo de verdad?</td></tr>
      <tr><td><strong>Servicios profesionales y B2B</strong></td><td>PIB de actividades profesionales +${R.v('pib_profesionales')}%; confianza industrial ${R.v('ici')}.</td><td>¿Mis clientes empresas van a recortar? ¿Cobro por hora, por proyecto o por resultado?</td></tr>
      <tr><td><strong>Transporte y logística</strong></td><td>ICTC +${R.v('ictc')}%; ACPM Cúcuta +5,03% en el año; peajes con el IPC de 2026.</td><td>¿Mis fletes tienen cláusula de ajuste por combustible?</td></tr>
      <tr><td><strong>Construcción y remodelación</strong></td><td>Edificaciones ${R.v('pib_edificaciones')}%; ICOCED +${R.v('icoced')}% (mano de obra +14,12%).</td><td>¿Cotizo obras a precio fijo con costos que suben 8%?</td></tr>
      <tr><td><strong>Belleza, estética y bienestar</strong></td><td>Servicios +${R.v('inf_servicios')}%; ingreso de los hogares bajo presión (confianza ${R.v('icc')}).</td><td>¿Qué servicio es de primera necesidad para mi cliente y cuál puede aplazar?</td></tr>
    </tbody>
  </table>

  <h3>Costos de insumos y servicios</h3>
  ${tablaDatos(['ipc_electricidad', 'bolsa_energia', 'gasolina_cucuta', 'acpm_cucuta', 'gasolina_bogota', 'combustibles27', 'ictc', 'peajes', 'ipc_arriendo', 'arriendo_vivienda', 'ipc_copropiedad', 'icoced', 'ipc_transporte_urbano'])}
  ${caja('alerta', 'El arriendo del local no sigue una ley', `<p>El tope de reajuste del arriendo de vivienda es el IPC del año anterior (${R.fuente('arriendo_vivienda', 'Ley 820 de 2003')}). Para locales comerciales no hay tope legal: manda tu contrato. El IPC de 2026 lo publica el DANE a comienzos de enero; la encuesta de BanRep lo espera cerca de ${R.v('eme_inf26')}%.</p>`)}

  <h3>Seis conceptos que vas a usar en la guía</h3>
  <div class="cols2">
    <div><h4>Capacidad</h4><p>Cuánto puedes producir o atender con la gente y los equipos que tienes. Si diciembre pide más horas de las que tienes, vender más cuesta horas extra o un turno nuevo.</p></div>
    <div><h4>Elasticidad del precio</h4><p>Cuánto cae lo que vendes cuando subes el precio. No la adivines: mira qué pasó la última vez que subiste y qué cobra tu competencia.</p></div>
    <div><h4>Mezcla de ventas</h4><p>Qué parte de tus ventas viene de cada producto. Dos negocios con las mismas ventas pueden ganar muy distinto si uno vende más de lo que deja margen.</p></div>
    <div><h4>Punto de equilibrio</h4><p>Las ventas que cubren todos los costos fijos con la contribución de cada venta. Se calcula: costos fijos ÷ (1 − costos variables ÷ ventas).</p></div>
    <div><h4>Costo de reposición</h4><p>Lo que te cuesta volver a comprar lo que vendes hoy. Si fijas precio con el costo viejo, financias al cliente con tu margen.</p></div>
    <div><h4>Capital de trabajo</h4><p>La plata atrapada en cartera e inventario menos lo que te financian los proveedores. Si crece más rápido que tu utilidad, la caja se seca.</p></div>
  </div>`);

  // ---------------------------------------------------------------- D · Laboral
  const filaC = (n, a, b, nota = '') => `<tr><td>${n}${nota ? ` <span class="pequeno">${nota}</span>` : ''}</td><td class="n">${cop(a)}</td><td class="n">${cop(b)}</td><td class="n">${cop(b - a)}</td></tr>`;
  const a26 = p0.c2026, a27 = p0.c2027;
  const D = sec('D', `
  <h2>Salario mínimo y costo laboral 2027</h2>
  <p class="lead">Este es el capítulo que más mueve los números de una pyme de servicios. Aquí está lo que cambia, cuánto cuesta de verdad un trabajador y cuándo sale la plata de la caja.</p>
  <table>
    <thead><tr><th>Concepto</th><th class="n">2026</th><th class="n">2027</th><th class="n">Cambio</th><th>Estado 2027</th></tr></thead>
    <tbody>
      <tr><td>${R.fuente('smmlv27', 'Salario mínimo mensual')}</td><td class="n">${cop(L.smmlv[2026])}</td><td class="n">${cop(L.smmlv[2027])}</td><td class="n">+${cop(L.smmlv[2027] - L.smmlv[2026])} (+${num((L.smmlv[2027] / L.smmlv[2026] - 1) * 100, 1)}%)</td><td>${R.est('smmlv27')}</td></tr>
      <tr><td>${R.fuente('aux27', 'Auxilio de transporte')}</td><td class="n">${cop(L.auxilio[2026])}</td><td class="n">${cop(L.auxilio[2027])}</td><td class="n">+${cop(L.auxilio[2027] - L.auxilio[2026])} (+${num((L.auxilio[2027] / L.auxilio[2026] - 1) * 100, 2)}%)</td><td>${R.est('aux27')}</td></tr>
      <tr><td>Salario + auxilio</td><td class="n">${cop(L.smmlv[2026] + L.auxilio[2026])}</td><td class="n">${cop(L.smmlv[2027] + L.auxilio[2027])}</td><td class="n">+${cop(L.smmlv[2027] + L.auxilio[2027] - L.smmlv[2026] - L.auxilio[2026])}</td><td>${R.est('aux27')}</td></tr>
      <tr><td>Tope para recibir auxilio (2 SMMLV)</td><td class="n">${cop(2 * L.smmlv[2026])}</td><td class="n">${cop(2 * L.smmlv[2027])}</td><td class="n"></td><td>${estado('supuesto propio')}</td></tr>
      <tr><td>${R.fuente('jornada', 'Jornada máxima semanal')}</td><td class="n">44 h → 42 h (15 jul)</td><td class="n">42 h</td><td class="n">sin cambio</td><td>${R.est('jornada')}</td></tr>
      <tr><td>Valor de la hora ordinaria (salario ÷ 210)</td><td class="n">${cop(L.smmlv[2026] / 210)}</td><td class="n">${cop(L.horaOrdinaria2027)}</td><td class="n"></td><td>${estado('supuesto propio')}</td></tr>
      <tr><td>${R.fuente('integral27', 'Salario integral mínimo (13 SMMLV)')}</td><td class="n">${cop(13 * L.smmlv[2026])}</td><td class="n">${cop(13 * L.smmlv[2027])}</td><td class="n"></td><td>${R.est('integral27')}</td></tr>
    </tbody>
  </table>
  ${caja('alerta', 'Dos cambios que entran el 1 de enero', `<p><strong>1. El mínimo y el auxilio.</strong> Los ${R.fuente('smmlv27', 'Decretos 1985')} y ${R.fuente('aux27', '1986')} del 23 de diciembre fijan ${cop(L.smmlv[2027])} y ${cop(L.auxilio[2027])}.</p>
  <p><strong>2. La exoneración de aportes.</strong> La ${R.fuente('rescate_aportes', 'Ley 2646 de 2026, art. 23')}, deja la exoneración de salud, ICBF y SENA solo para quien gana hasta 3 SMMLV (${cop(L.tresSmmlv2027)} en 2027). Sobre el exceso se paga salud ${num(legal[2027].exoneracion.saludExceso * 100)}%, ICBF ${num(legal[2027].exoneracion.icbfExceso * 100)}% y SENA ${num(legal[2027].exoneracion.senaExceso * 100)}%. Si eres persona natural, solo la tienes con 2 a 5 trabajadores. Abajo te muestro cuánto pesa.</p>`)}

  <h3>Cuánto cuesta un trabajador de salario mínimo</h3>
  <p>Empresa exonerada por el artículo 114-1 del Estatuto Tributario (sociedad declarante de renta, o persona natural con dos o más trabajadores en 2026 y de dos a cinco en 2027), ARL clase I, sin horas extra ni dotación. Cifras mensuales.</p>
  <table>
    <thead><tr><th>Concepto</th><th class="n">2026</th><th class="n">2027</th><th class="n">Diferencia</th></tr></thead>
    <tbody>
      ${filaC('Salario', a26.salario, a27.salario)}
      ${filaC('Auxilio de transporte', a26.auxilio, a27.auxilio, 'no es base de aportes')}
      ${filaC('Pensión 12%', a26.aportes.pension, a27.aportes.pension)}
      ${filaC('ARL clase I 0,522%', a26.aportes.arl, a27.aportes.arl)}
      ${filaC('Caja de compensación 4%', a26.aportes.caja, a27.aportes.caja)}
      ${filaC('Salud 8,5%, ICBF 3%, SENA 2%', 0, 0, 'exonerados')}
      ${filaC('Prima (salario + auxilio) ÷ 12', a26.prestaciones.prima, a27.prestaciones.prima)}
      ${filaC('Cesantías (salario + auxilio) ÷ 12', a26.prestaciones.cesantias, a27.prestaciones.cesantias)}
      ${filaC('Intereses de cesantías 12% anual', a26.prestaciones.interesesCesantias, a27.prestaciones.interesesCesantias)}
      <tr class="total"><td>Costo mensual para la empresa</td><td class="n">${cop(a26.costoMensual)}</td><td class="n">${cop(a27.costoMensual)}</td><td class="n">+${cop(a27.costoMensual - a26.costoMensual)} (+${pct(p0.deltaPct, 2)})</td></tr>
      <tr class="sub"><td>Costo anual (× 12)</td><td class="n">${cop(a26.costoAnual)}</td><td class="n">${cop(a27.costoAnual)}</td><td class="n">+${cop(a27.costoAnual - a26.costoAnual)}</td></tr>
      <tr class="sub"><td>Provisión de vacaciones (informativa, ya incluida)</td><td class="n">${cop(a26.provisionVacaciones)}</td><td class="n">${cop(a27.provisionVacaciones)}</td><td class="n"></td></tr>
      <tr class="sub"><td>Descuento al trabajador, salud 4% + pensión 4% (no es costo tuyo)</td><td class="n">${cop(a26.descuentoTrabajador)}</td><td class="n">${cop(a27.descuentoTrabajador)}</td><td class="n"></td></tr>
    </tbody>
  </table>
  ${caja('nota', 'Por qué no sumo las vacaciones ni los descuentos', `<p><strong>Vacaciones:</strong> los 15 días hábiles de descanso ya se pagan dentro de los 12 salarios del año. Si sumas la provisión encima, cuentas dos veces el mismo salario. Solo es un costo adicional si tienes que pagar un reemplazo mientras el titular descansa, si las compensas en dinero o si calculas el costo por mes realmente trabajado. Por eso aparece aparte.</p>
  <p><strong>Descuentos del trabajador:</strong> el 4% de salud y el 4% de pensión salen del salario del empleado. Tú los retienes y los pagas en la PILA, pero no aumentan tu costo.</p>
  <p><strong>Causado, provisionado y pagado:</strong> la prima se causa todos los meses (contabilidad), se provisiona cada mes (${cop(a27.prestaciones.prima)} por persona) y se paga en junio y diciembre (caja). Para la utilidad mira lo causado; para la caja, lo pagado.</p>`)}

  <h3>Según el riesgo y la exoneración</h3>
  <table>
    <thead><tr><th>Perfil (salario mínimo)</th><th class="n">2026 / mes</th><th class="n">2027 / mes</th><th class="n">Alza</th><th class="n">Hora pagada 2027</th><th class="n">Hora productiva 2027</th></tr></thead>
    <tbody>${L.perfiles.map((p) => `<tr><td>${esc(p.nombre)}</td><td class="n">${cop(p.c2026.costoMensual)}</td><td class="n">${cop(p.c2027.costoMensual)}</td><td class="n">+${pct(p.deltaPct, 2)}</td><td class="n">${cop(p.horaPagada2027)}</td><td class="n">${cop(p.horaProductiva2027)}</td></tr>`).join('')}</tbody>
  </table>
  <p class="pequeno">Hora pagada = costo anual ÷ ${num(L.horas[2027].pagadas)} horas pagadas en 2027 (42 h semanales de lunes a sábado). Hora productiva = costo anual ÷ (${num(L.horas[2027].disponibles)} horas disponibles × ${pct(L.ocupacion, 0)} de ocupación). Las horas disponibles descuentan ${num(L.horas[2027].festivos)} horas de festivos y ${num(L.horas[2027].vacaciones)} de vacaciones. La ocupación de 80% es un supuesto: usa la tuya.</p>

  <h3>Tu nómina de salario mínimo: 1, 3, 5, 10 y 20 personas</h3>
  <table>
    <thead><tr><th class="n">Personas</th><th class="n">Costo mensual 2026</th><th class="n">Costo mensual 2027</th><th class="n">Más al mes</th><th class="n">Costo anual 2027</th><th class="n">Más al año</th></tr></thead>
    <tbody>${L.nominas.map((n) => `<tr><td class="n">${n.n}</td><td class="n">${cop(n.mes2026)}</td><td class="n">${cop(n.mes2027)}</td><td class="n">${cop(n.deltaMes)}</td><td class="n">${cop(n.anio2027)}</td><td class="n">${cop(n.deltaAnio)}</td></tr>`).join('')}</tbody>
  </table>
  <p class="pequeno">ARL clase I, empresa exonerada, sin horas extra, recargos ni dotación. Cálculo propio sobre el salario del decreto.</p>

  <h3>Cuándo sale la plata: el calendario de caja de la nómina</h3>
  ${fig('Desembolso mensual de 2027 para 10 personas de salario mínimo (millones de pesos)', columnas(L.calendario10.map((m, i) => ({ etiqueta: MES[i], valor: m.total / 1e6, color: [0, 1, 5, 11].includes(i) ? COLOR.coral : COLOR.cobalt })), { titulo: 'Calendario de caja de la nómina', formato: (x) => num(x, 1), alto: 200 }), 'Enero: salarios + PILA de diciembre + intereses de cesantías. Febrero: cesantías de 2026 al fondo (antes del 15). Junio y diciembre: prima. Cálculo propio.')}
  <p>Un mes normal sale ${cop(L.calendario10[2].total)}. Febrero sale ${cop(L.calendario10[1].total)}: ${pct(L.calendario10[1].total / L.calendario10[2].total - 1, 0)} más. Si tu presupuesto reparte las prestaciones en doce cuotas iguales, tu utilidad mensual está bien pero tu caja de febrero no.</p>

  <h3>Salarios por encima del mínimo y la Ley de Rescate</h3>
  <table>
    <thead><tr><th class="n">Salario 2027</th><th>Auxilio</th><th class="n">Costo mensual 2027</th><th class="n">Factor</th><th class="n">De eso, lo que suma la Ley 2646</th></tr></thead>
    <tbody>${L.otrosSalarios.map((o) => `<tr><td class="n">${cop(o.salario)}</td><td>${o.recibeAuxilio ? 'sí' : 'no'}</td><td class="n">${cop(o.c.costoMensual)}</td><td class="n">${num(o.c.factorSobreSalario, 2)}</td><td class="n">${o.sumaLey ? cop(o.sumaLey) : '—'}</td></tr>`).join('')}</tbody>
  </table>
  <p class="pequeno">Desde el 1 de enero de 2027: exoneración de salud, ICBF y SENA hasta 3 SMMLV (${cop(L.tresSmmlv2027)}); sobre el exceso, salud ${num(legal[2027].exoneracion.saludExceso * 100)}%, ICBF ${num(legal[2027].exoneracion.icbfExceso * 100)}% y SENA ${num(legal[2027].exoneracion.senaExceso * 100)}% (Ley 2646, art. 23). La última columna compara con la regla de 2026, que exoneraba el salario completo por debajo de 10 SMMLV.</p>
  <p><strong>Si eres persona natural con 6 o más trabajadores,</strong> desde 2027 pierdes la exoneración: cada trabajador de mínimo te cuesta ${cop(L.sinExoneracion)} más al mes (salud 8,5%, ICBF 3% y SENA 2%). Revísalo con tu contador antes de enero.</p>

  <h3>Horas extra, recargos y festivos</h3>
  <table>
    <thead><tr><th>Concepto</th><th class="n">Factor</th><th class="n">Valor por hora 2027</th></tr></thead>
    <tbody>${L.recargos.map((x) => `<tr><td>${esc(x.concepto)}</td><td class="n">${num(x.factor, 2)}</td><td class="n">${cop(x.valor)}</td></tr>`).join('')}</tbody>
  </table>
  <p class="pequeno">Trabajador de salario mínimo. El divisor 210 sale de 42 h ÷ 6 días × 30; la circular que lo fijaba fue derogada (${R.fuente('extras', 'Res. MinTrabajo 2708 de 2026')}), así que úsalo como cálculo de referencia. Tope de horas extra: 2 al día y 12 a la semana. El recargo dominical sube a 100% desde el 1 de julio de 2027 (${R.fuente('dominical100', 'Ley 2466, art. 14')}); hay una demanda admitida sin fallo. El trabajo nocturno empieza a las 7:00 p. m.</p>
  <p><strong>Festivos de 2027</strong> (Ley 51 de 1983, cálculo propio): ${L.festivos2027.map((f) => { const [, m, d] = f.split('-'); return `${Number(d)} ${MES[Number(m) - 1]}`; }).join(' · ')}. Son 18 festivos, todos de lunes a sábado: ${num(L.horas[2027].festivos)} horas pagadas sin producción.</p>

  <h3>Aportes y prestaciones: la tabla de referencia</h3>
  ${tablaDatos(['salud_emp', 'pension_emp', 'arl', 'caja', 'sena_icbf', 'exoneracion', 'exoneracion_rescate', 'prima', 'cesantias', 'intereses_ces', 'dotacion', 'pila_plazo', 'reforma_pensional', 'nocturno', 'dominical90', 'dominical100', 'ugpp_indep'])}
  ${caja('decision', 'Antes de la nómina de enero', `<ul class="checklist">
    <li>Liquida con el mínimo y el auxilio de los Decretos 1985 y 1986 de 2026.</li>
    <li>Revisa con tu contador si sigues exonerado y cuánto pagas sobre salarios de más de 3 SMMLV.</li>
    <li>Si contratas por prestación de servicios, prepara la retención de aportes desde el 1 de abril.</li>
    <li>Revisa la clase de riesgo de cada cargo en tu ARL.</li>
    <li>Ajusta turnos que pasen de las 7:00 p. m. y domingos del segundo semestre.</li>
    <li>Prepara el software de nómina para la reforma pensional (pagos desde abril de 2027).</li>
  </ul>`)}`);

  // ---------------------------------------------------------------- E · Impuestos
  const Esec = sec('E', `
  <h2>Impuestos y obligaciones: lo que cambia y lo que hay que validar</h2>
  <p class="lead">Aquí no te voy a decir cuánto vas a pagar: eso depende de tu régimen, tu actividad y tu municipio. Te digo qué revisar y con qué cifras arrancar.</p>
  ${tablaDatos(['uvt26', 'uvt27', 'calendario', 'renta_pj', 'iva', 'consumo', 'tope_iva', 'gmf', 'simple', 'retencion_bases', 'pos', 'nomina_e', 'ica_cucuta'])}
  ${caja('nota', 'UVT: no mezcles años', `<p>Las declaraciones que presentas en 2027 sobre el año 2026 (como la renta) usan la UVT 2026 de ${cop(52374)}. Las retenciones, topes y sanciones de operaciones de 2027 usan la UVT 2027, que es de ${cop(55673)} (+6,30%, Resolución DIAN 000045 de 2026).</p>`)}
  <h3>Cuándo sale la plata para impuestos</h3>
  <p>El ${R.fuente('calendario', 'Decreto 2229 de 2023')} fija la estructura de plazos desde 2024. La DIAN ya publicó los vencimientos de enero de 2027; el calendario del año completo no había salido al corte. Para tu flujo de caja:</p>
  <ul>
    <li><strong>Renta de sociedades que no son grandes contribuyentes:</strong> declaración y primera cuota en mayo; segunda cuota en julio.</li>
    <li><strong>IVA bimestral</strong> (ingresos de 92.000 UVT o más): el mes siguiente a cada bimestre. <strong>Cuatrimestral:</strong> mayo, septiembre y enero.</li>
    <li><strong>Retención en la fuente:</strong> todos los meses.</li>
    <li><strong>SIMPLE:</strong> anticipos bimestrales y declaración anual en abril.</li>
    <li><strong>ICA:</strong> según el calendario de tu municipio. El de Cúcuta para 2027 no estaba publicado.</li>
  </ul>
  <h3>Ley 2646 de 2026 (Ley de Rescate): lo que toca a tu empresa</h3>
  ${tablaDatos(['ley_rescate', 'rescate_aportes', 'rescate_natural', 'rescate_contratistas', 'rescate_sobretasa', 'rescate_simple', 'rescate_licores'])}
  ${caja('alerta', 'Ya es ley, pero no todo empieza el mismo día', `<p>Se sancionó y publicó el 24 de diciembre de 2026 (Diario Oficial 53.733). La exoneración y el SIMPLE nuevos rigen desde el 1 de enero de 2027, la retención de aportes a contratistas desde el 1 de abril y el IVA de 19% a licores cuatro meses después de publicada. En renta, los cambios aplican desde el año gravable 2027. Como cualquier ley, puede ser demandada ante la Corte Constitucional.</p>`)}
  <h3>Qué validar con tu contador según tu caso</h3>
  <table>
    <thead><tr><th>Si eres…</th><th>Revisa</th></tr></thead>
    <tbody>
      <tr><td><strong>Sociedad en régimen ordinario</strong></td><td>Si tu nómina tiene salarios de más de 3 SMMLV. Si tu renta líquida llega a 38.000 UVT (sobretasa de 5 puntos). Periodicidad del IVA y fechas de las cuotas de renta. Desde 2027: descontar de la renta el 50% del ICA y del 4 por mil, en vez de restarlos como gasto.</td></tr>
      <tr><td><strong>Empresa en el SIMPLE</strong></td><td>Tu tarifa nueva para tu grupo de actividad; el tope sube a 130.000 UVT. Fechas de anticipos. Si te conviene seguir o volver al ordinario.</td></tr>
      <tr><td><strong>Persona natural comerciante</strong></td><td>Tus ingresos frente a 3.500 UVT para seguir como no responsable de IVA. La obligación de facturar o expedir POS electrónico. El régimen preferencial de ICA si aplica en tu municipio.</td></tr>
      <tr><td><strong>Restaurante o bar</strong></td><td>Consumo del 8% frente al SIMPLE. El IVA de 19% a licores, cuatro meses después del 24 de diciembre. El tope de 5 UVT del POS.</td></tr>
      <tr><td><strong>Agente retenedor</strong></td><td>Bases de 2 y 10 UVT (Decreto 572 de 2025) y el fallo pendiente del Consejo de Estado. Las bases del ICA de tu municipio.</td></tr>
      <tr><td><strong>Empleador</strong></td><td>Nómina electrónica mensual. Desde 2027: aportes sobre salarios de más de 3 SMMLV y más descuento de salud a esos trabajadores. Desde abril: aportes de tus contratistas y reforma pensional.</td></tr>
    </tbody>
  </table>`);

  // ---------------------------------------------------------------- F · Escenarios
  const fila = (n, f, b, a, nota) => `<tr><td>${n}</td><td class="n" style="white-space:normal">${f}</td><td class="n" style="white-space:normal">${b}</td><td class="n" style="white-space:normal">${a}</td><td class="pequeno">${nota}</td></tr>`;
  const F = sec('F', `
  <h2>Tres escenarios para 2027</h2>
  <p class="lead">Un presupuesto con un solo escenario es una apuesta. Con tres, sabes qué pasa si las cosas salen mejor, igual o peor, y qué harías en cada caso.</p>
  <table>
    <colgroup><col style="width:24%"><col style="width:12%"><col style="width:12%"><col style="width:12%"><col></colgroup>
    <thead><tr><th>Supuesto</th><th class="n" style="color:${COLOR.favorable}">Favorable</th><th class="n" style="color:${COLOR.base}">Base</th><th class="n" style="color:${COLOR.adverso}">Adverso</th><th>De dónde sale</th></tr></thead>
    <tbody>
      ${fila('Crecimiento del PIB 2027', '2,6%', '1,7%', '0,5% o menos', 'Banco Mundial / BanRep y OCDE / repetir el III trimestre de 2026')}
      ${fila('Inflación a diciembre de 2027', pct(ESC.favorable.ipc), pct(ESC.base.ipc), pct(ESC.adverso.ipc), 'BanRep IPM / encuesta EME / quedarse en el nivel de noviembre de 2026')}
      ${fila('IPC de 2026 (reajustes de enero)', pct(ESC.favorable.ipcArriendo), pct(ESC.base.ipcArriendo), pct(ESC.adverso.ipcArriendo), 'Rango de expectativas para el dato que publica el DANE en enero')}
      ${fila('Tasa de política, promedio de 2027', '≈ 11,00%', '≈ 12,50%', '≈ 14,50%', 'Recortes desde el primer semestre / sin cambio desde el 12,50% de diciembre / dos alzas más')}
      ${fila('Dólar frente al promedio de 2026 (3.461)', pct(ESC.favorable.fx, 0), 'sin cambio', '+' + pct(ESC.adverso.fx, 0), 'EME dic 2026 (3.300) / EME 2027 (3.445) / choque externo')}
      ${fila('Energía eléctrica', '+' + pct(ESC.favorable.energia, 0), '+' + pct(ESC.base.energia, 0), '+' + pct(ESC.adverso.energia, 0), 'Supuesto propio con el IPC de electricidad (11,15%) y la bolsa')}
      ${fila('Salario mínimo', '+10,1%', '+10,1%', '+10,1%', 'Decreto 1985 de 2026: igual en los tres')}
      ${fila('Volumen de ventas de una pyme típica', '+' + pct(ESC.favorable.volumen - 1, 0), '+' + pct(ESC.base.volumen - 1, 0), pct(ESC.adverso.volumen - 1, 0), 'Supuesto propio: ajústalo a tu historia')}
      ${fila('Aportes sobre más de 3 SMMLV', 'aplican', 'aplican', 'aplican', 'Ley 2646 de 2026: igual en los tres')}
    </tbody>
  </table>
  <h3>Cómo los armé</h3>
  <p>El escenario base sigue el centro de las proyecciones institucionales publicadas en noviembre y diciembre, después del dato del PIB del tercer trimestre. El favorable toma el extremo optimista de esas mismas fuentes. El adverso no es una catástrofe: es repetir el tercer trimestre de 2026 con un dólar más caro, dos alzas de tasa y una inflación que no baja. Ninguno de los tres es un pronóstico mío; son rangos razonables para que pruebes tu negocio.</p>
  ${caja('decision', 'Qué hacer con los tres escenarios', `<ol>
    <li>Arma tu presupuesto en el base.</li>
    <li>Corre el adverso y mira dos cosas: tu utilidad y tu caja mínima.</li>
    <li>Escribe hoy qué harías si a marzo vas por el adverso: qué gasto paras, qué precio revisas, qué crédito pides.</li>
    <li>Usa el favorable para decidir qué inversión haces solo si se da.</li>
  </ol>`)}`);

  // ---------------------------------------------------------------- G · Precios
  const G = sec('G', `
  <h2>Qué significa para tus precios</h2>
  <p class="lead">Tu precio no tiene que subir lo que subió el mínimo ni lo que subió el IPC. Tiene que cubrir lo que suben <em>tus</em> costos, en la proporción en que pesan en <em>tu</em> precio.</p>
  <p>Tomé tres estructuras de costo típicas (supuesto propio) y les apliqué el alza de cada rubro en cada escenario. Mano de obra de salario mínimo: +${pct(p0.deltaPct)}. Insumos locales, importados, alimentos, arriendo, energía y otros: según los supuestos de la sección F.</p>
  <table>
    <thead><tr><th>Estructura (peso de cada costo en el precio)</th><th class="n">Margen hoy</th><th class="n">Alza de costos (base)</th><th class="n">Subir para conservar el margen %</th><th class="n">Subir para conservar el margen en pesos</th><th class="n">Margen si no subes</th></tr></thead>
    <tbody>${E.filas.map((f) => `<tr><td><strong>${esc(f.nombre)}</strong><br><span class="pequeno">${Object.entries(f.partes).map(([k, w]) => `${{ manoObra: 'mano de obra', insumosLocales: 'insumos locales', importados: 'importados', alimentos: 'alimentos', arriendo: 'arriendo', energia: 'energía', otros: 'otros' }[k]} ${pct(w, 0)}`).join(' · ')}</span></td><td class="n">${pct(1 - f.costo, 0)}</td><td class="n">${pct(f.porEscenario.base.alzaCosto)}</td><td class="n">${pct(f.porEscenario.base.precioMargenPct)}</td><td class="n">${pct(f.porEscenario.base.precioMargenPesos)}</td><td class="n">${pct(f.porEscenario.base.margenSinSubir)}</td></tr>`).join('')}</tbody>
  </table>
  <table>
    <thead><tr><th>Alza de precio para conservar el margen %</th><th class="n" style="color:${COLOR.favorable}">Favorable</th><th class="n" style="color:${COLOR.base}">Base</th><th class="n" style="color:${COLOR.adverso}">Adverso</th></tr></thead>
    <tbody>${E.filas.map((f) => `<tr><td>${esc(f.nombre.split(' (')[0])}</td><td class="n">${pct(f.porEscenario.favorable.precioMargenPct)}</td><td class="n">${pct(f.porEscenario.base.precioMargenPct)}</td><td class="n">${pct(f.porEscenario.adverso.precioMargenPct)}</td></tr>`).join('')}</tbody>
  </table>
  <h3>Tres lecturas</h3>
  <ol>
    <li><strong>El servicio con mucha mano de obra es el que más presión tiene:</strong> necesita cerca de ${pct(E.filas[0].porEscenario.base.precioMargenPct, 0)} para quedar igual, aunque el IPC esperado sea ${pct(ESC.base.ipc)}.</li>
    <li><strong>El comercio de bienes tiene poco espacio:</strong> su costo sube ${pct(E.filas[1].porEscenario.base.alzaCosto)} en el base, pero en el adverso, con el dólar caro, salta a ${pct(E.filas[1].porEscenario.adverso.alzaCosto)}. Con un margen de ${pct(1 - E.filas[1].costo, 0)}, no subir precio en el adverso lo deja en ${pct(E.filas[1].porEscenario.adverso.margenSinSubir)}.</li>
    <li><strong>Conservar el margen en pesos pide menos alza que conservarlo en %.</strong> Es una opción válida para productos gancho o muy comparados, siempre que el volumen aguante. La guía te enseña a hacer la prueba de volumen.</li>
  </ol>
  ${caja('decision', 'La regla', `<p>Precio que conserva el margen: <span class="formula">precio = costo nuevo ÷ (1 − margen − comisiones)</span>. Calcúlalo producto por producto, compáralo con tu competencia y decide. No subas por decreto: sube por cuentas.</p>`)}`);

  // ---------------------------------------------------------------- H · Ficha para IA
  // La ficha impresa trae los datos que más usan los prompts; el registro completo va en el archivo de texto.
  const fichaIds = FICHA_IDS;
  const H = sec('H', `
  <h2>Ficha estructurada para tu IA</h2>
  <p class="lead">Copia esta tabla y pégala en ChatGPT, Claude o Gemini junto con el prompt maestro de la guía. Está hecha para que la IA la lea sin confundirse: una fila por dato, con su estado y su fuente.</p>
  <p class="pequeno">Corte: ${esc(corte)}. Aquí van los ${FICHA_IDS.length} datos que más usan los prompts. El registro completo, con ${R.todos.length} datos, enlaces y fechas de publicación, está en texto plano en <a href="https://omaralvarezo.co/2027">omaralvarezo.co/2027</a>, listo para adjuntar a tu IA.</p>
  <table class="compacta ficha">
    <colgroup><col style="width:21%"><col style="width:10%"><col style="width:8%"><col style="width:9%"><col style="width:9%"><col style="width:12%"><col></colgroup>
    <thead><tr><th>Indicador</th><th class="n">Valor</th><th>Unidad</th><th>Periodo</th><th>Estado</th><th>Fuente</th><th>Aplicación empresarial</th></tr></thead>
    <tbody>${fichaIds.map((id) => { const d = R.get(id); return `<tr><td>${esc(d.indicador)}</td><td class="${/^[−\-+]?[\d.,]+$/.test(d.valor) ? 'n' : 'vt'}">${esc(d.valor)}</td><td>${esc(d.unidad)}</td><td>${esc(d.periodo)}</td><td>${esc(d.estado === 'anuncio pendiente de formalización' ? 'anuncio pendiente' : d.estado)}</td><td>${R.fuente(id)}</td><td>${esc(d.aplicacion)}</td></tr>`; }).join('')}</tbody>
  </table>
  <h3>Escenarios para la IA</h3>
  <table class="compacta">
    <thead><tr><th>Variable</th><th class="n">Favorable</th><th class="n">Base</th><th class="n">Adverso</th><th>Tipo</th></tr></thead>
    <tbody>
      <tr><td>Volumen de ventas 2027 frente a 2026</td><td class="n">${pct(ESC.favorable.volumen - 1, 0)}</td><td class="n">${pct(ESC.base.volumen - 1, 0)}</td><td class="n">${pct(ESC.adverso.volumen - 1, 0)}</td><td>supuesto propio</td></tr>
      <tr><td>Inflación general 2027</td><td class="n">${pct(ESC.favorable.ipc)}</td><td class="n">${pct(ESC.base.ipc)}</td><td class="n">${pct(ESC.adverso.ipc)}</td><td>proyección institucional</td></tr>
      <tr><td>Reajuste de arriendos e indexados (IPC 2026)</td><td class="n">${pct(ESC.favorable.ipcArriendo)}</td><td class="n">${pct(ESC.base.ipcArriendo)}</td><td class="n">${pct(ESC.adverso.ipcArriendo)}</td><td>proyección institucional</td></tr>
      <tr><td>Energía eléctrica</td><td class="n">${pct(ESC.favorable.energia, 0)}</td><td class="n">${pct(ESC.base.energia, 0)}</td><td class="n">${pct(ESC.adverso.energia, 0)}</td><td>supuesto propio</td></tr>
      <tr><td>Dólar frente al promedio de 2026</td><td class="n">${pct(ESC.favorable.fx, 0)}</td><td class="n">${pct(ESC.base.fx, 0)}</td><td class="n">${pct(ESC.adverso.fx, 0)}</td><td>supuesto propio</td></tr>
      <tr><td>Tasa de los créditos variables (puntos frente a hoy)</td><td class="n">${num(ESC.favorable.tasaDelta * 100, 1)}</td><td class="n">${num(ESC.base.tasaDelta * 100, 1)}</td><td class="n">+${num(ESC.adverso.tasaDelta * 100, 1)}</td><td>supuesto propio</td></tr>
      <tr><td>Costo de un trabajador de salario mínimo</td><td class="n">+${pct(p0.deltaPct)}</td><td class="n">+${pct(p0.deltaPct)}</td><td class="n">+${pct(p0.deltaPct)}</td><td>cálculo sobre el decreto</td></tr>
    </tbody>
  </table>`);

  // ---------------------------------------------------------------- I · Referencias
  const porUrl = new Map();
  for (const d of R.todos) {
    if (!d.enlace) continue;
    if (!porUrl.has(d.enlace)) porUrl.set(d.enlace, { institucion: d.institucion, items: [] });
    porUrl.get(d.enlace).items.push(d.indicador);
  }
  const refs = [...porUrl.entries()];
  const I = sec('I', `
  <h2>Referencias, método y límites</h2>
  <h3>Método</h3>
  <ul>
    <li>Fuentes primarias primero: DANE, Banco de la República, Superintendencia Financiera, Presidencia, Congreso, DIAN, CREG, MinTrabajo, MinSalud, CARF, Fedesarrollo, FMI, Banco Mundial, OCDE, Reserva Federal y las tres calificadoras. La prensa solo aparece cuando la fuente original no estaba disponible y está marcada así.</li>
    <li>Las consultas se hicieron entre el 18 y el 28 de diciembre de 2026, hora de Colombia. El registro completo trae la fecha de cada una.</li>
    <li>Los cálculos (costo laboral, horas, escenarios, estructuras de precio) los hice con un programa que se puede volver a correr. Si cambia una cifra, se regenera el documento completo.</li>
    <li>banrep.gov.co bloquea la consulta automática; sus datos se tomaron de las series estadísticas oficiales y de su repositorio institucional.</li>
  </ul>
  <h3>Límites</h3>
  <ul>
    <li>No incluye el IPC de diciembre de 2026 ni el calendario DIAN 2027 completo (solo estaba enero): no existían al corte.</li>
    <li>La Ley 2646 todavía puede tener reglamentos o demandas que cambien cómo se aplica.</li>
    <li>El DANE no publica un índice de arriendos comerciales; el dato de arriendo es de vivienda.</li>
    <li>Las tarifas del ICA por actividad deben confirmarse en el acuerdo de cada municipio.</li>
    <li>Las estructuras de costo y los escenarios son supuestos propios para ilustrar el método. Tu negocio tiene los suyos.</li>
  </ul>
  <h3>Qué cambió frente a la versión anterior de este informe</h3>
  <ul>
    <li>El foco pasó del riesgo soberano a las decisiones de una empresa: costos, precios, nómina y caja.</li>
    <li>Se separaron las finanzas de la empresa de las personales.</li>
    <li>El costo laboral ahora incluye auxilio, prestaciones, intereses, ARL por clase, exoneración, recargos y calendario de caja, sin duplicar vacaciones ni sumar descuentos del trabajador.</li>
    <li>Se corrigió la fecha de la tasa de 12,25% (rige desde el 1 de octubre; el 3 de noviembre fue la vigencia de la decisión de mantenerla).</li>
    <li>Se corrigió una referencia que llevaba a un documento de un banco en lugar de la calificadora y caracteres dañados en los nombres de las agencias.</li>
    <li>Se agregó una metodología de precios por estructura de costo, la ficha para IA y una guía aparte paso a paso.</li>
  </ul>
  <h3>Fuentes (${refs.length} enlaces)</h3>
  <ol class="refs">${refs.map(([url, x]) => `<li><strong>${esc(x.institucion)}</strong> — ${esc(x.items.slice(0, 2).join('; '))}${x.items.length > 2 ? '…' : ''}. <a class="url" href="${esc(url)}">${esc(url)}</a></li>`).join('')}</ol>
  `);

  const final = `<section class="final">
  <p class="kicker" style="color:#BDD9D8">Siguiente paso</p>
  <h2>Ahora pon <em>tus</em> números.</h2>
  <p>La guía «Planea tu negocio para 2027 con IA» te lleva en nueve pasos de tu estado de resultados de 2026 a tus precios, tu presupuesto y tu flujo de caja de 2027, con prompts listos para copiar.</p>
  <p>Descárgala gratis en <a href="https://omaralvarezo.co/2027">omaralvarezo.co/2027</a>.</p>
  <p>¿Quieres revisarlo conmigo? Anótate en la lista de espera: <a href="https://omaralvarezo.co/lista">omaralvarezo.co/lista</a>. Te escribo cuando abra un cupo.</p>
  <div class="pie">Omar Álvarez · Cúcuta · Opero Enzo Motorsport y Arkhē y construyo los sistemas con los que los manejo.<br>Corte de cifras: ${esc(corte)}. Información general, no asesoría tributaria, laboral ni financiera personalizada.</div>
</section>`;

  return documento({ titulo: 'Colombia 2027 — El contexto económico que necesitas para planear tu negocio', css, cuerpo: inicio + A + B + C + D + Esec + F + G + H + I + final });
}
