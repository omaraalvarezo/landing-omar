// Construye los dos PDF de «Planea tu 2027 con IA», el prompt maestro en texto y las portadas en PNG.
// Uso: npm run planea:pdf   (requiere Chrome y poppler: pdftotext, pdftoppm)
// Fuente única de cifras: src/data/planea-2027/datos.json (registro) y laboral.json; cálculos en
// src/lib/planea-2027/. Para actualizar cifras, edita esos archivos y vuelve a correr este script.
// También escribe la imagen para redes (og.png) y src/data/planea-2027/publicacion.json, que la
// página web lee para mostrar páginas, peso y fecha de corte sin escribirlos a mano.
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { abrirChrome } from './cdp.mjs';
import { htmlContexto, SECCIONES } from './contexto.mjs';
import { htmlGuia, PASOS } from './guia.mjs';
import { calcularTodo } from '../../src/lib/planea-2027/calculos.mjs';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const SALIDA = join(RAIZ, 'public/resources/planea-2027');
const leerJson = (p) => JSON.parse(readFileSync(join(RAIZ, p), 'utf8'));

const datos = leerJson('src/data/planea-2027/datos.json');
const legal = leerJson('src/data/planea-2027/laboral.json');
const calc = calcularTodo(legal);
const corte = datos.corte;

const leerPrompt = (n) => readFileSync(join(RAIZ, 'src/data/planea-2027/prompts', `${n}.md`), 'utf8').trim();
const prompts = {
  maestro: leerPrompt('maestro'),
  paso4: leerPrompt('paso4-validar'),
  paso5: leerPrompt('paso5-precios'),
  paso6: leerPrompt('paso6-presupuesto'),
  paso7: leerPrompt('paso7-caja'),
  paso8: leerPrompt('paso8-estres'),
  paso9: leerPrompt('paso9-plan'),
};

// Fuentes self-hosted del sitio (Fontsource), embebidas en el PDF por Chrome.
const nm = (p) => pathToFileURL(join(RAIZ, 'node_modules', p)).href;
const fuente = (familia, archivo, extra = '') => `@font-face { font-family: '${familia}'; src: url('${nm(archivo)}') format('woff2'); font-display: block; ${extra} }`;
const FUENTES = [
  fuente('Bricolage Grotesque Variable', '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2', 'font-weight: 200 800; font-stretch: 75% 100%;'),
  fuente('Bricolage Grotesque Variable', '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-ext-standard-normal.woff2', 'font-weight: 200 800; font-stretch: 75% 100%; unicode-range: U+0100-024F, U+1E00-1EFF;'),
  fuente('IBM Plex Sans Variable', '@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-standard-normal.woff2', 'font-weight: 100 700; font-stretch: 85% 100%;'),
  fuente('IBM Plex Sans Variable', '@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-ext-standard-normal.woff2', 'font-weight: 100 700; font-stretch: 85% 100%; unicode-range: U+0100-024F, U+1E00-1EFF;'),
  ...[400, 500, 600, 700].map((w) => fuente('IBM Plex Mono', `@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-${w}-normal.woff2`, `font-weight: ${w};`)),
].join('\n');
const css = readFileSync(join(RAIZ, 'scripts/planea-2027/estilos.css'), 'utf8').replace('{{FUENTES}}', FUENTES);

const tmp = mkdtempSync(join(tmpdir(), 'planea-2027-'));
const paginasPdf = (archivo) => Number(/Pages:\s+(\d+)/.exec(execFileSync('pdfinfo', [archivo], { encoding: 'utf8' }))[1]);
const textoPagina = (archivo, n) => execFileSync('pdftotext', ['-f', String(n), '-l', String(n), '-layout', archivo, '-'], { encoding: 'utf8' });

/** Busca en qué página aparece cada marcador (insensible a mayúsculas). Salta portada e índice. */
function ubicar(archivo, marcadores, desde = 3) {
  const total = paginasPdf(archivo);
  const out = {};
  const textos = [];
  for (let n = 1; n <= total; n++) textos[n] = textoPagina(archivo, n).toLocaleLowerCase('es');
  for (const [clave, texto] of Object.entries(marcadores)) {
    const t = texto.toLocaleLowerCase('es');
    for (let n = desde; n <= total; n++) if (textos[n].includes(t)) { out[clave] = n; break; }
    if (!out[clave]) throw new Error(`No encontré «${texto}» en ${archivo}`);
  }
  return out;
}

async function imprimir(chrome, html, nombre) {
  const archivoHtml = join(tmp, `${nombre}.html`);
  writeFileSync(archivoHtml, html);
  // Ventana del ancho de A4 (96 ppp): con una más ancha, Chrome reduce todo el contenido al imprimir.
  const p = await chrome.pagina(pathToFileURL(archivoHtml).href, { ancho: 794, alto: 1123 });
  const pdf = await p.pdf();
  await p.cerrar();
  const archivoPdf = join(tmp, `${nombre}.pdf`);
  writeFileSync(archivoPdf, pdf);
  return archivoPdf;
}

const chrome = await abrirChrome();
try {
  mkdirSync(SALIDA, { recursive: true });

  // PDF 1 · contexto (dos pasadas para el índice)
  const marcas1 = Object.fromEntries(SECCIONES.map(([l, n]) => [l, `Sección ${l} · ${n}`]));
  let pdf1 = await imprimir(chrome, htmlContexto({ datos, calc, legal, css, corte }), 'contexto');
  const pag1 = ubicar(pdf1, marcas1);
  pdf1 = await imprimir(chrome, htmlContexto({ datos, calc, legal, css, corte, paginas: pag1 }), 'contexto');
  const pag1b = ubicar(pdf1, marcas1);
  if (JSON.stringify(pag1) !== JSON.stringify(pag1b)) throw new Error('El índice del PDF 1 cambió entre pasadas');

  // PDF 2 · guía
  const marcas2 = {
    ...Object.fromEntries(PASOS.map(([n]) => [`paso${n}`, `Paso ${n} de 9`])),
    ejA: 'Ejemplo A · empresa ficticia',
    ejB: 'Ejemplo B · empresa ficticia',
    maestro: 'Prompt maestro · versión 1.1',
  };
  let pdf2 = await imprimir(chrome, htmlGuia({ prompts, calc, legal, css, corte }), 'guia');
  const pag2 = ubicar(pdf2, marcas2);
  pdf2 = await imprimir(chrome, htmlGuia({ prompts, calc, legal, css, corte, paginas: pag2 }), 'guia');
  const pag2b = ubicar(pdf2, marcas2);
  if (JSON.stringify(pag2) !== JSON.stringify(pag2b)) throw new Error('El índice del PDF 2 cambió entre pasadas');

  const destino1 = join(SALIDA, 'colombia-2027-contexto-economico.pdf');
  const destino2 = join(SALIDA, 'planea-tu-negocio-2027-con-ia.pdf');
  writeFileSync(destino1, readFileSync(pdf1));
  writeFileSync(destino2, readFileSync(pdf2));
  writeFileSync(join(SALIDA, 'prompt-maestro-planea-2027.txt'), prompts.maestro + '\n');
  // Empresa ficticia para probar el prompt sin datos propios: es el ejemplo A de la guía.
  writeFileSync(join(SALIDA, 'datos-de-practica.txt'), readFileSync(join(RAIZ, 'src/data/planea-2027/practica.txt')));
  // Registro completo para adjuntar a la IA: texto separado por tabulaciones, una fila por dato.
  const columnasFicha = ['indicador', 'valor', 'unidad', 'periodo', 'estado', 'institucion', 'publicado', 'consultado', 'enlace', 'aplicacion'];
  const limpiar = (x) => String(x ?? '').replace(/[\t\n]+/g, ' ');
  writeFileSync(join(SALIDA, 'datos-colombia-2027.txt'), [
    `DATOS PARA PLANEAR 2027 · omaralvarezo.co/2027 · corte: ${corte}`,
    'Estados: observado, preliminar, norma vigente, anuncio pendiente de formalización, proyección institucional, supuesto propio, pendiente.',
    '',
    columnasFicha.join('\t'),
    ...datos.datos.map((d) => columnasFicha.map((c) => limpiar(d[c])).join('\t')),
  ].join('\n') + '\n');

  // Portadas para la página web (PNG de la primera página).
  for (const [pdf, nombre] of [[destino1, 'portada-contexto'], [destino2, 'portada-guia']]) {
    execFileSync('pdftoppm', ['-f', '1', '-l', '1', '-r', '96', '-png', '-singlefile', pdf, join(SALIDA, nombre)]);
  }

  // Imagen para compartir (Open Graph, 1200 × 630).
  const ogHtml = join(tmp, 'og.html');
  writeFileSync(ogHtml, `<!doctype html><html lang="es"><meta charset="utf-8"><style>${css}
    html, body { margin: 0; width: 1200px; height: 630px; background: #131118; overflow: hidden; }
    .og { position: relative; box-sizing: border-box; width: 1200px; height: 630px; padding: 64px 72px; color: #FFF8EA; font-family: 'IBM Plex Sans Variable', sans-serif; }
    .og .marca { font-family: 'IBM Plex Mono'; font-size: 22px; font-weight: 600; letter-spacing: .02em; }
    .og .marca b { color: #C8FF3D; }
    .og h1 { margin: 70px 0 0; max-width: 820px; font-family: 'Bricolage Grotesque Variable'; font-stretch: 84%; font-weight: 760; font-size: 84px; line-height: .95; letter-spacing: -.02em; }
    .og h1 em { font-style: normal; color: #C8FF3D; }
    .og .sub { position: absolute; left: 72px; bottom: 64px; font-family: 'IBM Plex Mono'; font-size: 22px; letter-spacing: .06em; text-transform: uppercase; color: #BDD9D8; }
    .og .anillo { position: absolute; right: 70px; top: 150px; width: 300px; height: 300px; border: 2px dashed rgba(255,248,234,.28); border-radius: 50%; }
    .og .c { position: absolute; width: 58px; height: 58px; border-radius: 50%; }
    .og .anio { position: absolute; right: 165px; top: 245px; width: 110px; height: 110px; border: 3px solid #FFF8EA; border-radius: 50%; display: grid; place-items: center; font-family: 'Bricolage Grotesque Variable'; font-weight: 760; font-size: 34px; }
  </style><div class="og"><p class="marca">omar <b>•</b> álvarez</p>
    <h1>¿Cuánto deberías subir tus precios en <em>2027</em>?</h1>
    <p class="sub">Gratis · 2 PDF + prompt maestro · omaralvarezo.co/2027</p>
    <div class="anillo"></div><div class="anio">2027</div>
    <span class="c" style="right:191px;top:121px;background:#FF6B45"></span>
    <span class="c" style="right:41px;top:271px;background:#C79AFF"></span>
    <span class="c" style="right:191px;top:421px;background:#4B5FE3"></span>
    <span class="c" style="right:341px;top:271px;background:#C8FF3D"></span>
  </div></html>`);
  const og = await chrome.pagina(pathToFileURL(ogHtml).href, { ancho: 1200, alto: 630 });
  writeFileSync(join(SALIDA, 'og.png'), await og.captura({ x: 0, y: 0, width: 1200, height: 630 }));
  await og.cerrar();

  // Lo que la página web muestra de cada archivo.
  const peso = (f) => statSync(f).size;
  writeFileSync(join(RAIZ, 'src/data/planea-2027/publicacion.json'), JSON.stringify({
    corte,
    edicion: datos.version,
    contexto: { paginas: paginasPdf(destino1), bytes: peso(destino1) },
    guia: { paginas: paginasPdf(destino2), bytes: peso(destino2) },
    prompt: { palabras: prompts.maestro.split(/\s+/).filter(Boolean).length },
    datos: { filas: datos.datos.length },
  }, null, 2) + '\n');

  console.log(`PDF 1: ${paginasPdf(destino1)} páginas · índice ${JSON.stringify(pag1b)}`);
  console.log(`PDF 2: ${paginasPdf(destino2)} páginas · índice ${JSON.stringify(pag2b)}`);
  if (process.env.PLANEA_HTML) {
    writeFileSync(join(process.env.PLANEA_HTML, 'contexto.html'), readFileSync(join(tmp, 'contexto.html')));
    writeFileSync(join(process.env.PLANEA_HTML, 'guia.html'), readFileSync(join(tmp, 'guia.html')));
  }
} finally {
  await chrome.cerrar();
  rmSync(tmp, { recursive: true, force: true });
}
