import type { APIRoute } from 'astro';
import { categoryPath, getCategories, getTools } from '../lib/directory';
import { answerPlain, categorySeo, CITABLE_ANSWERS, clipMeta, DIRECTORY_INDEX, hubSeo, TASK_LINKS } from '../lib/directory-seo';
import {
  alternativesPath,
  casePath,
  comparePath,
  guideSections,
  newsPath,
  paraPath,
  promptsPath,
  publishedAlternatives,
  publishedCases,
  publishedComparisons,
  publishedNews,
  publishedPara,
  publishedPrompts,
  publishedSistemas,
  publishedTrends,
  publishedWeeks,
  SITE,
  sistemaPath,
  trendPath,
  weekPath,
} from '../lib/editorial';

function line(title: string, path: string, description: string) {
  return `- [${title}](${SITE}${path}): ${description.replace(/\s+/g, ' ').trim()}`;
}

function datedTools(date: string) {
  return getTools()
    .filter((tool) => tool.added === date)
    .map((tool) => line(tool.nombre, `/herramientas-ia/${tool.slug}`, clipMeta(tool.desc)))
    .join('\n');
}

export const GET: APIRoute = async () => {
  const [sections, paras, news, prompts, weeks, comparisons, alternatives, cases, trends, sistemas] = await Promise.all([
    guideSections(),
    publishedPara(),
    publishedNews(),
    publishedPrompts(),
    publishedWeeks(),
    publishedComparisons(),
    publishedAlternatives(),
    publishedCases(),
    publishedTrends(),
    publishedSistemas(),
  ]);

  const categories = getCategories();
  const tools = getTools();
  const datedPages = (date: string) =>
    [
      ...paras.filter((entry) => entry.data.published === date).map((entry) => line(entry.data.title, paraPath(entry.id), clipMeta(entry.data.description))),
      ...news.filter((entry) => entry.data.published === date).map((entry) => line(entry.data.title, newsPath(entry.id), clipMeta(entry.data.description))),
      ...prompts.filter((entry) => entry.data.published === date).map((entry) => line(entry.data.title, promptsPath(entry.id), clipMeta(entry.data.description))),
      ...weeks.filter((entry) => entry.data.published === date).map((entry) => line(entry.data.title, weekPath(entry.id), clipMeta(entry.data.description))),
      ...comparisons.filter((entry) => entry.data.published === date).map((entry) => line(entry.data.title, comparePath(entry.id), clipMeta(entry.data.description))),
      ...alternatives.filter((entry) => entry.data.published === date).map((entry) => line(entry.data.title, alternativesPath(entry.id), clipMeta(entry.data.description))),
    ].join('\n');
  const hubLead = new Map<string, string>([
    [paraPath(), hubSeo('para').lead],
    [newsPath(), hubSeo('noticias').lead],
    [promptsPath(), hubSeo('prompts').lead],
    [weekPath(), hubSeo('semana').lead],
    [comparePath(), hubSeo('comparar').lead],
    [alternativesPath(), hubSeo('alternativas').lead],
    [casePath(), hubSeo('casos').lead],
    [trendPath(), hubSeo('tendencias').lead],
  ]);
  const body = `# Omar Álvarez — herramientas de IA para pymes

> ${DIRECTORY_INDEX.lead} El primer párrafo de cada guía es la respuesta directa, en 40 a 60 palabras. Las cifras citan la fuente y la fecha. No hay llamada gratuita ni paquetes de consultoría en estas páginas; hoy no se ofrecen sesiones ni instalaciones, solo una lista de espera. Las fichas de LanguageTool, VEED y Recraft se revisaron el 16 nov 2026. Las de Ideogram, OpusClip y Runway, el 23 nov 2026. Las de Metricool, Kommo y Brevo, el 30 nov 2026. Las de Leadsales y Alegra, el 7 dic 2026. Las de Siigo, Krea y tl;dv, el 14 dic 2026. Las de Chatbase, Wati y Krisp, el 21 dic 2026. Las de Calendly, Quillbot y Mailchimp, el 28 dic 2026. El 9 dic 2026, la página de Canva Pro describe quitar el fondo y un PNG transparente, y Vectorify pasa un JPG o PNG a SVG; este sitio no publica el precio. El 16 dic 2026, Cámaras IA es un piloto de la Cámara de España con 60 pymes y no una convocatoria abierta. El 23 dic 2026, fuera de horario un taller deja el horario escrito y una persona cierra la llamada; las fotos de latonería dejan un borrador que revisa el jefe de taller. El 30 dic 2026, una pyme que anota en papel o en Excel empieza por una tarea ya escrita; no se pegan nombres, teléfonos ni placas en el chat; y este directorio no lista una recepcionista de voz que confirme un precio a cualquier hora.

## Fichas revisadas el 28 dic 2026

${datedTools('2026-12-28')}

## Páginas del 28 dic 2026

${datedPages('2026-12-28')}

## Fichas revisadas el 21 dic 2026

${datedTools('2026-12-21')}

## Páginas del 21 dic 2026

${datedPages('2026-12-21')}

## Fichas revisadas el 14 dic 2026

${datedTools('2026-12-14')}

## Páginas del 14 dic 2026

${datedPages('2026-12-14')}

## Respuestas directas

${CITABLE_ANSWERS.map((item) => `- **${item.q}** ${answerPlain(item.a)} Página: ${SITE}${item.href}.`).join('\n')}

## Fichas revisadas el 7 dic 2026

${datedTools('2026-12-07')}

## Páginas del 7 dic 2026

${datedPages('2026-12-07')}

## Fichas revisadas el 30 nov 2026

${datedTools('2026-11-30')}

## Páginas del 30 nov 2026

${datedPages('2026-11-30')}

## Fichas revisadas el 23 nov 2026

${datedTools('2026-11-23')}

## Páginas del 23 nov 2026

${datedPages('2026-11-23')}

## Fichas revisadas el 16 nov 2026

${datedTools('2026-11-16')}

## Para elegir

${TASK_LINKS.map((link) => line(link.label, link.href, link.note)).join('\n')}

## Sistemas

${line('Sistemas', sistemaPath(), 'Los sistemas con los que Omar opera Enzo Motorsport, por oficio, para montarlos con herramientas que ya existen. Pago único.')}
${sistemas.map((entry) => line(entry.data.title, sistemaPath(entry.id), entry.data.description)).join('\n')}

## Directorio

${line('Herramientas de IA', '/herramientas-ia', DIRECTORY_INDEX.lead)}
${line('PDF de prompts', '/herramientas-ia/prompts-gratis', 'Cuarenta prompts para talleres, detailing y pymes. El PDF se entrega después del correo.')}
${line('Kit de IA', '/herramientas-ia/kit', 'Prompts, mensajes de WhatsApp, flujos y CSV. Pago único en COP.')}
${line('Calculadoras', '/herramientas-ia/recursos', 'Ahorro, reseñas y cotizador de detailing. Los números los escribe el visitante.')}
${line('Planea tu 2027 con IA', '/herramientas-ia/recursos/planea-2027', 'Dos PDF gratis: contexto económico de Colombia 2027 con fuentes y una guía con prompts para precios, presupuesto y flujo de caja.')}
${line('Calculadora de ahorro', '/herramientas-ia/recursos/ahorro', 'Tiempo y dinero a partir de minutos, frecuencia y costo por hora escritos por el visitante.')}
${line('Respuestas a reseñas', '/herramientas-ia/recursos/resenas', 'Plantillas en el navegador. No usan una API de modelo.')}
${line('Cotizador de detailing', '/herramientas-ia/recursos/cotizador-detailing', 'Suma de precios escritos por el visitante. Sin tarifas precargadas.')}
${line('Destacar una herramienta', '/herramientas-ia/destacar', 'Planes de listado en COP. El pago no publica solo.')}
${categories.map((category) => line(category.label, categoryPath(category.slug), categorySeo(category.slug).lead)).join('\n')}
${tools.map((tool) => line(tool.nombre, `/herramientas-ia/${tool.slug}`, tool.desc)).join('\n')}

## Guías

${line('Guías', '/herramientas-ia/guias', hubSeo('guias').lead)}
${sections.map((section) => line(section.label, section.href, hubLead.get(section.href) ?? section.text)).join('\n')}
${paras.map((entry) => line(entry.data.title, paraPath(entry.id), entry.data.description)).join('\n')}
${news.map((entry) => line(entry.data.title, newsPath(entry.id), entry.data.description)).join('\n')}
${prompts.map((entry) => line(entry.data.title, promptsPath(entry.id), entry.data.description)).join('\n')}
${weeks.map((entry) => line(entry.data.title, weekPath(entry.id), entry.data.description)).join('\n')}
${comparisons.map((entry) => line(entry.data.title, comparePath(entry.id), entry.data.description)).join('\n')}
${alternatives.map((entry) => line(entry.data.title, alternativesPath(entry.id), entry.data.description)).join('\n')}
${cases.map((entry) => line(entry.data.title, casePath(entry.id), entry.data.description)).join('\n')}
${trends.map((entry) => line(entry.data.title, trendPath(entry.id), entry.data.description)).join('\n')}

## Opcional

- [RSS](${SITE}/herramientas-ia/rss.xml): novedades de las guías.
- [Curso uno a uno de IA](${SITE}/implementacion): 3 semanas uno a uno con Omar para dejar 3 tareas del negocio funcionando con IA sobre archivos reales. Presencial en Cúcuta o virtual.
- [Lista de espera](${SITE}/#contacto): instalaciones y sesiones no están abiertas hoy; anotarse no tiene costo ni compromiso.
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
