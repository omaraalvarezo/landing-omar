// Formatos y gráficos SVG estáticos para los PDF de «Planea tu 2027 con IA».
// Gráficos de una sola escala, etiquetas directas y colores validados contra el fondo del PDF.

export const COLOR = {
  ink: '#131118',
  bone: '#FFF8EA',
  papel: '#FFFDF8',
  coral: '#FF6B45',
  purple: '#C79AFF',
  cobalt: '#4B5FE3',
  lime: '#C8FF3D',
  sky: '#BDD9D8',
  gris: '#6B6670',
  linea: '#E4DED2',
  // Serie categórica validada (orden fijo): favorable, base, adverso.
  favorable: '#2F9E8F',
  base: '#4B5FE3',
  adverso: '#E0532E',
  negativo: '#E0532E',
  positivo: '#4B5FE3',
};

export const esc = (s) => String(s ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const sep = (entero) => entero.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/** Número con separador de miles «.» y decimales con «,». */
export function num(n, dec = 0) {
  const neg = n < 0;
  const [e, d] = Math.abs(n).toFixed(dec).split('.');
  return `${neg ? '−' : ''}${sep(e)}${d ? ',' + d : ''}`;
}
/** Pesos colombianos: $1.250.000 */
export const cop = (n) => (n < 0 ? '−$' : '$') + num(Math.abs(Math.round(n)));
/** Monto en miles de pesos → millones con un decimal: 105.191 → «105,2». */
export const mill = (miles, dec = 1) => num(miles / 1000, dec);
/** Monto en miles de pesos → «$105,2 millones». */
export const millTxt = (miles, dec = 1) => `${miles < 0 ? '−' : ''}$${num(Math.abs(miles) / 1000, dec)} millones`;
export const pct = (x, dec = 1) => `${num(x * 100, dec)}%`;

const t = (x, y, txt, { size = 11, anchor = 'start', weight = 400, fill = COLOR.ink, font = 'Plex' } = {}) =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size}" text-anchor="${anchor}" font-weight="${weight}" fill="${fill}" class="${font}">${esc(txt)}</text>`;

function envolver(w, h, cuerpo, titulo) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(titulo)}" xmlns="http://www.w3.org/2000/svg">${cuerpo}</svg>`;
}

/** Rectángulo con extremo de datos redondeado (4px) y anclado a la base. */
function barra(x, y, w, h, fill, horizontal, positivo = true) {
  const r = Math.min(4, Math.abs(horizontal ? h : w) / 2, Math.abs(horizontal ? w : h));
  if (horizontal) {
    // Redondea el extremo derecho si positivo, el izquierdo si negativo.
    const x0 = x, x1 = x + w;
    return positivo
      ? `<path d="M${x0} ${y}H${x1 - r}Q${x1} ${y} ${x1} ${y + r}V${y + h - r}Q${x1} ${y + h} ${x1 - r} ${y + h}H${x0}Z" fill="${fill}"/>`
      : `<path d="M${x1} ${y}H${x0 + r}Q${x0} ${y} ${x0} ${y + r}V${y + h - r}Q${x0} ${y + h} ${x0 + r} ${y + h}H${x1}Z" fill="${fill}"/>`;
  }
  const y0 = y, y1 = y + h;
  return positivo
    ? `<path d="M${x} ${y1}V${y0 + r}Q${x} ${y0} ${x + r} ${y0}H${x + w - r}Q${x + w} ${y0} ${x + w} ${y0 + r}V${y1}Z" fill="${fill}"/>`
    : `<path d="M${x} ${y0}V${y1 - r}Q${x} ${y1} ${x + r} ${y1}H${x + w - r}Q${x + w} ${y1} ${x + w} ${y1 - r}V${y0}Z" fill="${fill}"/>`;
}

/**
 * Barras horizontales con etiqueta directa. items: [{ etiqueta, valor, destacado? }].
 * formato: función para el texto del valor. referencia: línea vertical opcional { valor, etiqueta }.
 */
export function barrasH(items, { titulo, formato = (v) => num(v, 2), referencia, ancho = 680, alto_fila = 26, max } = {}) {
  const izq = 250, der = 70, arriba = referencia ? 22 : 6;
  const h = arriba + items.length * alto_fila + 8;
  const minV = Math.min(0, ...items.map((i) => i.valor));
  const maxV = max ?? Math.max(...items.map((i) => i.valor), referencia?.valor ?? 0);
  const esc_ = (v) => izq + ((v - minV) / (maxV - minV)) * (ancho - izq - der);
  let s = '';
  items.forEach((it, i) => {
    const y = arriba + i * alto_fila;
    const x0 = esc_(0), x1 = esc_(it.valor);
    const fill = it.color ?? (it.valor < 0 ? COLOR.negativo : it.destacado ? COLOR.coral : COLOR.cobalt);
    s += t(izq - 10, y + alto_fila / 2 + 4, it.etiqueta, { anchor: 'end', size: 11.5 });
    s += barra(Math.min(x0, x1), y + 5, Math.abs(x1 - x0), alto_fila - 10, fill, true, it.valor >= 0);
    s += t((it.valor >= 0 ? x1 + 6 : x1 - 6), y + alto_fila / 2 + 4, formato(it.valor), { anchor: it.valor >= 0 ? 'start' : 'end', size: 11, weight: 600, font: 'Mono' });
  });
  s += `<line x1="${esc_(0)}" x2="${esc_(0)}" y1="${arriba}" y2="${h - 6}" stroke="${COLOR.gris}" stroke-width="1"/>`;
  if (referencia) {
    const xr = esc_(referencia.valor);
    s += `<line x1="${xr}" x2="${xr}" y1="${arriba - 4}" y2="${h - 6}" stroke="${COLOR.ink}" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    s += t(xr, arriba - 8, referencia.etiqueta, { anchor: 'middle', size: 10.5, weight: 600 });
  }
  return envolver(ancho, h, s, titulo);
}

/**
 * Columnas verticales (admite negativos). items: [{ etiqueta, valor, etiquetaValor? , color? }].
 */
export function columnas(items, { titulo, formato = (v) => num(v, 1), ancho = 680, alto = 230, mostrarValores = true, valoresSolo } = {}) {
  const izq = 10, der = 10, arriba = 22, abajo = 28;
  const vals = items.map((i) => i.valor);
  const minV = Math.min(0, ...vals), maxV = Math.max(0, ...vals);
  const yv = (v) => arriba + ((maxV - v) / (maxV - minV || 1)) * (alto - arriba - abajo);
  const paso = (ancho - izq - der) / items.length;
  const anchoBarra = Math.min(46, paso * 0.62);
  let s = `<line x1="${izq}" x2="${ancho - der}" y1="${yv(0)}" y2="${yv(0)}" stroke="${COLOR.gris}" stroke-width="1"/>`;
  items.forEach((it, i) => {
    const cx = izq + paso * i + paso / 2;
    const y0 = yv(0), y1 = yv(it.valor);
    const fill = it.color ?? (it.valor < 0 ? COLOR.negativo : COLOR.cobalt);
    s += barra(cx - anchoBarra / 2, Math.min(y0, y1), anchoBarra, Math.max(1, Math.abs(y1 - y0)), fill, false, it.valor >= 0);
    const mostrar = mostrarValores && (!valoresSolo || valoresSolo.includes(i));
    if (mostrar) s += t(cx, it.valor >= 0 ? y1 - 5 : y1 + 13, it.etiquetaValor ?? formato(it.valor), { anchor: 'middle', size: 10, weight: 600, font: 'Mono' });
    s += t(cx, alto - 9, it.etiqueta, { anchor: 'middle', size: 10.5, fill: COLOR.gris });
  });
  return envolver(ancho, alto, s, titulo);
}

/** Línea escalonada (tasa de política). puntos: [{ etiqueta, valor }] en orden. */
export function escalones(puntos, { titulo, formato = (v) => num(v, 2) + '%', ancho = 680, alto = 200, min, max } = {}) {
  const izq = 16, der = 60, arriba = 24, abajo = 30;
  const vals = puntos.map((p) => p.valor);
  const minV = min ?? Math.min(...vals) - 0.5, maxV = max ?? Math.max(...vals) + 0.5;
  const xv = (i) => izq + (i / (puntos.length - 1)) * (ancho - izq - der);
  const yv = (v) => arriba + ((maxV - v) / (maxV - minV)) * (alto - arriba - abajo);
  let d = `M${xv(0)} ${yv(vals[0])}`;
  for (let i = 1; i < puntos.length; i++) d += `H${xv(i)}V${yv(vals[i])}`;
  let s = `<path d="${d}" fill="none" stroke="${COLOR.cobalt}" stroke-width="2.5"/>`;
  puntos.forEach((p, i) => {
    s += `<circle cx="${xv(i)}" cy="${yv(p.valor)}" r="4.5" fill="${COLOR.cobalt}" stroke="${COLOR.papel}" stroke-width="2"/>`;
    // El último valor va a la derecha del punto (hay margen `der`) para no chocar con el anterior.
    const ultimo = i === puntos.length - 1;
    s += t(xv(i) + (ultimo ? 7 : 0), yv(p.valor) - (ultimo ? 4 : 10), formato(p.valor), { anchor: i === 0 || ultimo ? 'start' : 'middle', size: 10.5, weight: 600, font: 'Mono' });
    s += t(xv(i), alto - 10, p.etiqueta, { anchor: i === 0 ? 'start' : i === puntos.length - 1 ? 'end' : 'middle', size: 10.5, fill: COLOR.gris });
  });
  return envolver(ancho, alto, s, titulo);
}

/** Gráfico de puntos por institución sobre una escala común. filas: [{ etiqueta, valor, nota? }]. */
export function puntos(filas, { titulo, formato = (v) => num(v, 1) + '%', ancho = 680, min, max, alto_fila = 24, marcas = [] } = {}) {
  const izq = 230, der = 60, arriba = 24;
  const h = arriba + filas.length * alto_fila + 10;
  const vals = filas.map((f) => f.valor);
  const minV = min ?? Math.min(...vals) - 0.3, maxV = max ?? Math.max(...vals) + 0.3;
  const xv = (v) => izq + ((v - minV) / (maxV - minV)) * (ancho - izq - der);
  let s = '';
  for (const m of marcas) {
    s += `<line x1="${xv(m.valor)}" x2="${xv(m.valor)}" y1="${arriba - 6}" y2="${h - 6}" stroke="${COLOR.linea}" stroke-width="1"/>`;
    s += t(xv(m.valor), arriba - 10, m.etiqueta, { anchor: 'middle', size: 9.5, fill: COLOR.gris, font: 'Mono' });
  }
  filas.forEach((f, i) => {
    const y = arriba + i * alto_fila + alto_fila / 2;
    s += `<line x1="${izq}" x2="${ancho - der}" y1="${y}" y2="${y}" stroke="${COLOR.linea}" stroke-width="1"/>`;
    s += t(izq - 10, y + 4, f.etiqueta, { anchor: 'end', size: 11 });
    s += `<circle cx="${xv(f.valor)}" cy="${y}" r="6" fill="${f.color ?? COLOR.cobalt}" stroke="${COLOR.papel}" stroke-width="2"/>`;
    s += t(xv(f.valor) + 11, y + 4, formato(f.valor), { size: 10.5, weight: 600, font: 'Mono' });
  });
  return envolver(ancho, h, s, titulo);
}

/**
 * Barras apiladas horizontales para comparar composiciones (p. ej. costo de un trabajador 2026 vs 2027).
 * filas: [{ etiqueta, partes: [{ nombre, valor }] }]; colores por nombre de parte, en orden fijo.
 */
export function apiladas(filas, { titulo, colores, formatoTotal = cop, ancho = 680, alto_fila = 40 } = {}) {
  const izq = 70, der = 110, arriba = 8;
  const nombres = filas[0].partes.map((p) => p.nombre);
  const h = arriba + filas.length * alto_fila + 34;
  const maxT = Math.max(...filas.map((f) => f.partes.reduce((s, p) => s + p.valor, 0)));
  const k = (ancho - izq - der) / maxT;
  let s = '';
  filas.forEach((f, i) => {
    const y = arriba + i * alto_fila;
    let x = izq;
    s += t(izq - 10, y + alto_fila / 2 + 2, f.etiqueta, { anchor: 'end', size: 12, weight: 600 });
    f.partes.forEach((p, j) => {
      const w = p.valor * k;
      const ultimo = j === f.partes.length - 1;
      s += ultimo
        ? barra(x, y + 6, Math.max(0, w), alto_fila - 16, colores[j], true)
        : `<rect x="${x}" y="${y + 6}" width="${Math.max(0, w - 2)}" height="${alto_fila - 16}" fill="${colores[j]}"/>`;
      x += w;
    });
    s += t(x + 8, y + alto_fila / 2 + 2, formatoTotal(f.partes.reduce((a, p) => a + p.valor, 0)), { size: 11, weight: 600, font: 'Mono' });
  });
  // Leyenda en una fila.
  let lx = izq;
  const ly = h - 14;
  nombres.forEach((n, j) => {
    s += `<rect x="${lx}" y="${ly - 9}" width="10" height="10" rx="2" fill="${colores[j]}"/>`;
    s += t(lx + 14, ly, n, { size: 10, fill: COLOR.gris });
    lx += 14 + n.length * 5.6 + 16;
  });
  return envolver(ancho, h, s, titulo);
}

/** Saldo de caja mensual con varias series como líneas (una escala). series: [{ nombre, color, valores[] }]. */
export function lineas(series, etiquetas, { titulo, formato = (v) => mill(v), ancho = 680, alto = 240, cero = true } = {}) {
  const izq = 14, der = 120, arriba = 18, abajo = 28;
  const todos = series.flatMap((s) => s.valores);
  const minV = Math.min(cero ? 0 : Infinity, ...todos), maxV = Math.max(0, ...todos);
  const xv = (i) => izq + (i / (etiquetas.length - 1)) * (ancho - izq - der);
  const yv = (v) => arriba + ((maxV - v) / (maxV - minV || 1)) * (alto - arriba - abajo);
  let s = '';
  if (minV < 0) {
    s += `<rect x="${izq}" y="${yv(0)}" width="${ancho - izq - der}" height="${yv(minV) - yv(0)}" fill="${COLOR.negativo}" opacity="0.07"/>`;
  }
  s += `<line x1="${izq}" x2="${ancho - der}" y1="${yv(0)}" y2="${yv(0)}" stroke="${COLOR.gris}" stroke-width="1"/>`;
  s += t(ancho - der + 4, yv(0) + 4, '0', { size: 10, fill: COLOR.gris, font: 'Mono' });
  etiquetas.forEach((e, i) => { s += t(xv(i), alto - 9, e, { anchor: 'middle', size: 10, fill: COLOR.gris }); });
  for (const se of series) {
    const d = se.valores.map((v, i) => `${i ? 'L' : 'M'}${xv(i).toFixed(1)} ${yv(v).toFixed(1)}`).join('');
    s += `<path d="${d}" fill="none" stroke="${se.color}" stroke-width="2.2" ${se.punteada ? 'stroke-dasharray="5 4"' : ''}/>`;
    se.valores.forEach((v, i) => {
      s += `<circle cx="${xv(i)}" cy="${yv(v)}" r="3.2" fill="${se.color}" stroke="${COLOR.papel}" stroke-width="1.5"/>`;
    });
    const ult = se.valores.length - 1;
    s += t(xv(ult) + 8, yv(se.valores[ult]) + 4 + (se.desplazarEtiqueta ?? 0), se.nombre, { size: 10.5, weight: 600 });
    for (const i of se.marcar ?? []) {
      s += t(xv(i), yv(se.valores[i]) + (se.valores[i] < 0 ? 16 : -8), formato(se.valores[i]), { anchor: 'middle', size: 10, weight: 600, font: 'Mono' });
    }
  }
  return envolver(ancho, alto, s, titulo);
}
