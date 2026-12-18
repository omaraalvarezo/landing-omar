// Piezas compartidas por las dos plantillas: registro de datos, estados, cajas y portada.
import { esc } from './ui.mjs';

export const ESTADOS = {
  observado: { clase: 'observado', txt: 'observado' },
  preliminar: { clase: 'preliminar', txt: 'preliminar' },
  'norma vigente': { clase: 'norma', txt: 'norma vigente' },
  'anuncio pendiente de formalización': { clase: 'anuncio', txt: 'anuncio pendiente' },
  'proyección institucional': { clase: 'proyeccion', txt: 'proyección' },
  'supuesto propio': { clase: 'supuesto', txt: 'supuesto propio' },
  'ejemplo hipotético': { clase: 'ejemplo', txt: 'ejemplo' },
  pendiente: { clase: 'pendiente', txt: 'pendiente' },
};

export const estado = (e) => {
  const x = ESTADOS[e];
  if (!x) throw new Error(`Estado desconocido: ${e}`);
  return `<span class="est ${x.clase}">${x.txt}</span>`;
};

/** Acceso al registro con verificación: una cifra que no está en datos.json rompe la construcción. */
export function registro(datos) {
  const porId = new Map(datos.datos.map((d) => [d.id, d]));
  const get = (id) => {
    const d = porId.get(id);
    if (!d) throw new Error(`No existe el dato «${id}» en datos.json`);
    return d;
  };
  return {
    get,
    v: (id) => esc(get(id).valor),
    fuente: (id, texto) => {
      const d = get(id);
      const t = esc(texto ?? d.institucion);
      return d.enlace ? `<a href="${esc(d.enlace)}">${t}</a>` : t;
    },
    est: (id) => estado(get(id).estado),
    todos: datos.datos,
  };
}

export const caja = (tipo, titulo, cuerpo, extra = '') => `<div class="caja ${tipo} ${extra}"><p class="t">${esc(titulo)}</p>${cuerpo}</div>`;

export const banda = (letra, rotulo) => `<div class="banda"><span class="letra">${esc(letra)}</span><span class="rotulo">${esc(rotulo)}</span></div>`;

/** Mapa 4C simplificado para la portada (código, no imagen). */
export const mapa4c = `<svg class="cuatro" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="100" cy="100" r="78" fill="none" stroke="#3A3540" stroke-width="1.5" stroke-dasharray="3 5"/>
  <circle cx="100" cy="22" r="16" fill="#FF6B45"/>
  <circle cx="178" cy="100" r="16" fill="#C79AFF"/>
  <circle cx="100" cy="178" r="16" fill="#4B5FE3"/>
  <circle cx="22" cy="100" r="16" fill="#C8FF3D"/>
  <circle cx="100" cy="100" r="30" fill="none" stroke="#FFF8EA" stroke-width="2"/>
  <text x="100" y="106" text-anchor="middle" font-size="17" font-weight="800" fill="#FFF8EA" font-family="Bricolage Grotesque Variable">2027</text>
</svg>`;

export function portada({ etiqueta, titulo, sub, chips = [], fecha }) {
  return `<section class="portada">
  <div class="marca">omar <b>•</b> álvarez</div>
  ${mapa4c}
  <p class="etiqueta">${esc(etiqueta)}</p>
  <h1>${titulo}</h1>
  <p class="sub">${sub}</p>
  <div class="chips">${chips.map((c) => `<span>${esc(c)}</span>`).join('')}</div>
  <div class="pie">
    <div><strong>Por Omar Álvarez</strong>Cúcuta, Colombia · omaralvarezo.co/2027</div>
    <div style="text-align:right">Cifras con corte al<br>${esc(fecha)}</div>
  </div>
</section>`;
}

export function documento({ titulo, css, cuerpo }) {
  return `<!doctype html><html lang="es-CO"><head><meta charset="utf-8"><title>${esc(titulo)}</title>
<meta name="author" content="Omar Álvarez"><style>${css}</style></head><body>${cuerpo}</body></html>`;
}
