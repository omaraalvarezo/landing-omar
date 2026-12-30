import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { categoryLabel, getCategories, getTools } from '../src/lib/directory';
import {
  CATEGORY_SEO,
  DIRECTORY_INDEX,
  HUBS,
  TASK_LINKS,
  categorySeo,
  answerParts,
  answerPlain,
  CITABLE_ANSWERS,
  clipMeta,
  pageTitle,
  sentences,
  toolMeta,
  toolNextLinks,
  toolPageTitle,
} from '../src/lib/directory-seo';

function frontmatter(text: string): Record<string, string> {
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  const data: Record<string, string> = {};
  if (!match) return data;
  for (const line of match[1].split('\n')) {
    if (line.startsWith(' ') || line.startsWith('-')) continue;
    const index = line.indexOf(':');
    if (index < 0) continue;
    let value = line.slice(index + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    data[line.slice(0, index).trim()] = value;
  }
  return data;
}

describe('SEO del directorio', () => {
  const pages = [
    { id: 'indice', ...DIRECTORY_INDEX },
    ...getCategories().map((category) => ({ id: category.slug, ...categorySeo(category.slug) })),
    ...Object.entries(HUBS).map(([id, seo]) => ({ id, ...seo })),
  ];

  it('títulos y párrafos de respuesta son únicos y caben', () => {
    const titles = pages.map((page) => page.title);
    const leads = pages.map((page) => page.lead);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(leads).size).toBe(leads.length);
    for (const page of pages) {
      expect(page.title.length, page.id).toBeGreaterThan(24);
      expect(page.title.length, `${page.id}: ${page.title}`).toBeLessThanOrEqual(60);
      expect(page.lead.length, page.id).toBeGreaterThanOrEqual(80);
      expect(page.lead.length, `${page.id}: ${page.lead}`).toBeLessThanOrEqual(320);
      const meta = clipMeta(page.lead);
      expect(meta.length, `${page.id}: ${meta}`).toBeGreaterThanOrEqual(70);
      expect(meta.length, `${page.id}: ${meta}`).toBeLessThanOrEqual(155);
      expect(page.lead.startsWith(meta.replace(/…$/, '')) || meta === page.lead, page.id).toBe(true);
    }
  });

  it('las preguntas frecuentes del índice y de cada categoría responden en una a tres frases', () => {
    const withFaqs = pages.filter((page) => page.faqs?.length);
    expect(withFaqs.map((page) => page.id).sort()).toEqual(['indice', ...getCategories().map((category) => category.slug)].sort());
    for (const page of withFaqs) {
      const faqs = page.faqs ?? [];
      expect(faqs.length, page.id).toBeGreaterThanOrEqual(3);
      expect(faqs.length, page.id).toBeLessThanOrEqual(8);
      expect(new Set(faqs.map((faq) => faq.q)).size).toBe(faqs.length);
      for (const faq of faqs) {
        expect(faq.q.endsWith('?'), faq.q).toBe(true);
        expect(faq.q.length).toBeGreaterThanOrEqual(12);
        const count = sentences(faq.a).length;
        expect(count, faq.a).toBeGreaterThanOrEqual(1);
        expect(count, faq.a).toBeLessThanOrEqual(3);
        expect(faq.a.length).toBeGreaterThanOrEqual(40);
        expect(faq.a).not.toMatch(/%|por ciento/i);
        for (const part of answerParts(faq.a)) {
          if (!part.href) continue;
          expect(part.href, faq.q).not.toMatch(/[.,;:]$/);
          expect(part.text.endsWith('.'), faq.q).toBe(false);
        }
      }
    }
  });

  it('las categorías relacionadas existen y no apuntan a sí mismas', () => {
    const slugs = new Set(getCategories().map((category) => category.slug));
    expect(Object.keys(CATEGORY_SEO).sort()).toEqual([...slugs].sort());
    for (const category of getCategories()) {
      const seo = categorySeo(category.slug);
      expect(seo.related.length).toBeGreaterThanOrEqual(2);
      for (const related of seo.related) {
        expect(related).not.toBe(category.slug);
        expect(slugs.has(related)).toBe(true);
      }
    }
  });

  it('el título visible conserva el sufijo de la sección', () => {
    const suffixes: Record<string, string> = {
      para: ' — guía para pymes',
      noticias: ' — noticia',
      prompts: ' — prompts para pymes',
      semana: ' — herramienta de la semana',
      comparar: ' — comparativa',
      alternativas: ' — alternativas',
      casos: ' — caso de uso',
      tendencias: ' — tendencias',
    };
    for (const [column, suffix] of Object.entries(suffixes)) {
      for (const file of readdirSync(join('src/content', column)).filter((name) => name.endsWith('.md'))) {
        const data = frontmatter(readFileSync(join('src/content', column, file), 'utf8'));
        const documentTitle = pageTitle(data.title, suffix);
        expect(documentTitle, `${column}/${file}`).toBe(`${data.title}${suffix}`);
        expect(documentTitle.length, `${column}/${file}: ${documentTitle}`).toBeLessThanOrEqual(60);
      }
    }
  });

  it('la ficha enlaza solo páginas internas que existen', () => {
    const seen = new Set<string>();
    for (const tool of getTools()) {
      const links = toolNextLinks(tool.slug, tool.categoria);
      expect(links.length).toBeLessThanOrEqual(4);
      for (const link of links) {
        expect(link.href.startsWith('/')).toBe(true);
        expect(link.label.length).toBeGreaterThan(8);
        seen.add(link.href);
      }
    }
    expect(seen.has('/herramientas-ia/para/responder-whatsapp')).toBe(true);
    expect(seen.has('/herramientas-ia/para/detailing')).toBe(true);
    expect(seen.has('/herramientas-ia/para/contenido-para-redes')).toBe(true);
    expect(seen.has('/herramientas-ia/para/barberias')).toBe(true);
    expect(seen.has('/herramientas-ia/para/lavanderias')).toBe(true);
    expect(seen.has('/herramientas-ia/para/talleres-de-carros')).toBe(true);
    expect(seen.has('/herramientas-ia/para/cobrar')).toBe(true);
    expect(seen.has('/herramientas-ia/para/armar-una-propuesta')).toBe(true);
    expect(seen.has('/herramientas-ia/para/talleres-de-celulares')).toBe(true);
    expect(seen.has('/herramientas-ia/para/droguerias')).toBe(true);
    expect(seen.has('/herramientas-ia/para/atender-clientes')).toBe(true);
    expect(seen.has('/herramientas-ia/para/consultorios-odontologicos')).toBe(true);
    expect(seen.has('/herramientas-ia/para/salones-de-belleza')).toBe(true);
    expect(seen.has('/sistemas/detailing')).toBe(true);
    expect(seen.has('/herramientas-ia/kit')).toBe(true);
    for (const tool of getTools()) {
      const title = toolPageTitle(tool.slug, tool.nombre, categoryLabel(tool.categoria));
      expect(title.length, tool.slug).toBeLessThanOrEqual(60);
      expect(title.length, tool.slug).toBeGreaterThan(24);
    }
    for (const href of seen) {
      if (href === '/sistemas' || href === '/sistemas/detailing') {
        expect(readFileSync(href === '/sistemas' ? 'src/pages/sistemas/index.astro' : 'src/content/sistemas/detailing.md', 'utf8').length).toBeGreaterThan(0);
        continue;
      }
      if (href.startsWith('/herramientas-ia/para/')) {
        expect(readFileSync(join('src/content/para', `${href.replace('/herramientas-ia/para/', '')}.md`), 'utf8').length).toBeGreaterThan(0);
        continue;
      }
      const page = href.replace('/herramientas-ia', 'src/pages/herramientas-ia');
      const file = existsSync(`${page}/index.astro`) ? `${page}/index.astro` : `${page}.astro`;
      expect(readFileSync(file, 'utf8').length).toBeGreaterThan(0);
    }
  });

  it('los enlaces para elegir apuntan a páginas que existen', () => {
    const hrefs = TASK_LINKS.map((link) => link.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
    for (const link of TASK_LINKS) {
      expect(link.note.length).toBeGreaterThan(40);
      if (link.href.startsWith('/herramientas-ia/categoria/')) {
        expect(slugsOfCategories()).toContain(link.href.replace('/herramientas-ia/categoria/', ''));
        continue;
      }
      if (link.href.startsWith('/herramientas-ia/para/')) {
        const slug = link.href.replace('/herramientas-ia/para/', '');
        expect(readFileSync(join('src/content/para', `${slug}.md`), 'utf8').length).toBeGreaterThan(0);
        continue;
      }
      const page = link.href.replace('/herramientas-ia', 'src/pages/herramientas-ia');
      expect(readFileSync(`${page}/index.astro`, 'utf8').length).toBeGreaterThan(0);
    }
  });

  it('la meta de una ficha no se alarga con un sufijo y el título de sección se recorta', () => {
    expect(clipMeta('Frase corta y completa.')).toBe('Frase corta y completa.');
    expect(clipMeta(`${'ChatGPT y Respond.io sirven para la misma tarea de una pyme. '.repeat(4)}Sobra.`)).toContain('Respond.io');
    expect(clipMeta('El modelo es el Haiku 5.5. En prompts cortos baja el precio de la API y deja la ficha para el día en que Anthropic lo publicó, con la fuente al lado y sin convertir esa tarifa en una promesa.')).toContain('5.5');
    const long = `${'Una frase larga. '.repeat(20)}Segunda idea que ya no cabe en el resultado de búsqueda porque sigue y sigue.`;
    expect(clipMeta(long).length).toBeLessThanOrEqual(155);
    expect(pageTitle('Título corto', ' — guía para pymes')).toBe('Título corto — guía para pymes');
    expect(pageTitle('La búsqueda de Google sube los enlaces dentro de la respuesta', ' — noticias IA para pymes')).toBe(
      'La búsqueda de Google sube los enlaces dentro de la respuesta',
    );

    const metas = getTools().map((tool) => toolMeta(tool.desc, categoryLabel(tool.categoria)));
    expect(new Set(metas).size).toBe(metas.length);
    for (const [index, meta] of metas.entries()) {
      expect(meta.length, getTools()[index]?.slug).toBeGreaterThanOrEqual(70);
      expect(meta.length).toBeLessThanOrEqual(155);
    }
  });

  it('las metas de las guías quedan en 155 caracteres sin cortar la primera frase útil', () => {
    const columns = ['para', 'noticias', 'prompts', 'semana', 'comparar', 'alternativas', 'casos', 'tendencias'];
    const metas = new Map<string, string>();
    for (const column of columns) {
      for (const file of readdirSync(join('src/content', column)).filter((name) => name.endsWith('.md'))) {
        const data = frontmatter(readFileSync(join('src/content', column, file), 'utf8'));
        const meta = clipMeta(data.description);
        expect(meta.length, file).toBeLessThanOrEqual(155);
        expect(meta.length, file).toBeGreaterThanOrEqual(70);
        expect(meta.endsWith('…'), `${file}: ${meta}`).toBe(false);
        const previous = metas.get(meta);
        expect(previous, `${column}/${file} repite la meta de ${previous}`).toBeUndefined();
        metas.set(meta, `${column}/${file}`);
        expect(data.description.length, file).toBeGreaterThanOrEqual(80);
        expect(data.description.length, file).toBeLessThanOrEqual(320);
        if (column === 'para') {
          const count = data.description.trim().split(/\s+/).filter(Boolean).length;
          expect(count, `${file}: ${count} palabras`).toBeGreaterThanOrEqual(40);
          expect(count, `${file}: ${count} palabras`).toBeLessThanOrEqual(60);
        }
      }
    }
  });

  it('las respuestas citables salen de las preguntas del índice y de las categorías', () => {
    expect(CITABLE_ANSWERS.length).toBeGreaterThanOrEqual(4);
    expect(CITABLE_ANSWERS.length).toBeLessThanOrEqual(29);
    expect(new Set(CITABLE_ANSWERS.map((item) => item.q)).size).toBe(CITABLE_ANSWERS.length);
    for (const item of CITABLE_ANSWERS) {
      expect(item.href.startsWith('/herramientas-ia')).toBe(true);
      expect(item.a).not.toMatch(/%|por ciento/i);
      expect(sentences(item.a).length).toBeGreaterThanOrEqual(1);
      expect(sentences(item.a).length).toBeLessThanOrEqual(3);
      const parts = answerParts(item.a);
      expect(parts.map((part) => part.text).join('')).toBe(item.a.replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '$1'));
      expect(answerPlain(item.a)).not.toMatch(/\[[^\]]+\]\(https:\/\//);
    }
    expect(CITABLE_ANSWERS.some((item) => item.a.includes('https://www.acelerapyme.gob.es/'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.a.includes('https://www.kitdigital.red.es/'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.a.includes('https://sence.gob.cl/'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.a.includes('https://blog.google/'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.href === '/herramientas-ia/para/responder-whatsapp' || item.a.includes('/herramientas-ia/para/responder-whatsapp'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.q.includes('WhatsApp de mi negocio de noche'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.q.includes('taller mecánico'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.a.includes('https://www.canva.com/pro/transparent-images/'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.a.includes('https://www.canva.com/features/vectorizer/'))).toBe(true);
    expect(CITABLE_ANSWERS.filter((item) => item.a.startsWith('La mejor herramienta de IA gratis')).length).toBeGreaterThanOrEqual(3);
    expect(CITABLE_ANSWERS.some((item) => item.a.includes('https://www.camara.es/'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.a.includes('https://www.acelerapyme.gob.es/recursos/infografia/'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.q.includes('manos ocupadas'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.q.includes('contexto de mi negocio'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.a.includes('/herramientas-ia/para/armar-una-propuesta'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.q.includes('fuera de horario'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.q.includes('latonería'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.q.includes('vive en Excel'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.q.includes('taller de celulares'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.a.includes('/herramientas-ia/para/latoneria-y-enderezado'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.a.includes('/herramientas-ia/para/talleres-de-celulares'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.q.includes('datos de clientes'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.q.includes('papel o en Excel'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.q.includes('llamadas de voz las 24 horas'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.q.includes('taller o un detailing'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.q.includes('elija la hora de la cita'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.q.includes('Quillbot'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.a.includes('/herramientas-ia/para/detailing'))).toBe(true);
    expect(CITABLE_ANSWERS.some((item) => item.a.includes('/herramientas-ia/comparar/calendly-vs-whatsapp'))).toBe(true);
  });

  it('una URL suelta no se lleva la puntuación final ni un paréntesis de cierre sin pareja', () => {
    const raw =
      'Ve https://example.com/a. Luego https://example.com/b, https://example.com/c; https://example.com/d: y (https://example.com/e). La ficha https://en.wikipedia.org/wiki/Foo_(bar) queda.';
    const parts = answerParts(raw);
    expect(parts.map((part) => part.text).join('')).toBe(raw);
    expect(parts.filter((part) => part.href).map((part) => part.href)).toEqual([
      'https://example.com/a',
      'https://example.com/b',
      'https://example.com/c',
      'https://example.com/d',
      'https://example.com/e',
      'https://en.wikipedia.org/wiki/Foo_(bar)',
    ]);

    const labeled = answerParts(
      'según [Acelerapyme (Kit Digital, soluciones digitales)](https://www.acelerapyme.gob.es/kit-digital/soluciones-digitales). Con datos.',
    );
    expect(labeled.find((part) => part.href)?.text).toBe('Acelerapyme (Kit Digital, soluciones digitales)');
    expect(labeled.find((part) => part.href)?.href).toBe('https://www.acelerapyme.gob.es/kit-digital/soluciones-digitales');
    expect(labeled.map((part) => part.text).join('')).toBe(
      'según Acelerapyme (Kit Digital, soluciones digitales). Con datos.',
    );
    expect(
      answerPlain(
        'según [Acelerapyme (Kit Digital, soluciones digitales)](https://www.acelerapyme.gob.es/kit-digital/soluciones-digitales). Con datos.',
      ),
    ).toBe(
      'según Acelerapyme (Kit Digital, soluciones digitales) (https://www.acelerapyme.gob.es/kit-digital/soluciones-digitales). Con datos.',
    );
  });
});

function slugsOfCategories(): string[] {
  return getCategories().map((category) => category.slug);
}
