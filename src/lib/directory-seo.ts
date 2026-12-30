import { categoryPath, getCategories } from './directory';

/** Frases completas. No corta en decimales ni en nombres como Respond.io. */
export function sentences(text: string): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const parts: string[] = [];
  let start = 0;
  for (const match of clean.matchAll(/[.!?](?=\s+[A-ZÁÉÍÓÚÑ¿])/g)) {
    const end = (match.index ?? 0) + 1;
    parts.push(clean.slice(start, end).trim());
    start = end;
    while (clean[start] === ' ') start += 1;
  }
  const tail = clean.slice(start).trim();
  if (tail) parts.push(tail);
  return parts;
}

function clipLongSentence(sentence: string, max: number): string {
  const window = sentence.slice(0, max - 1);
  const breaks = [window.lastIndexOf('; '), window.lastIndexOf(': '), window.lastIndexOf(', ')];
  const at = Math.max(...breaks);
  if (at >= 80) return `${window.slice(0, at).replace(/[ ,:;]+$/u, '')}.`;
  const space = window.lastIndexOf(' ');
  const base = (space >= 80 ? window.slice(0, space) : window).replace(/[ ,:;]+$/u, '');
  return `${base}…`;
}

/** Meta description que cabe en el resultado de búsqueda. El párrafo visible puede ser más largo. */
export function clipMeta(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;

  const parts = sentences(clean);
  if (parts[0] && parts[0].length <= max) {
    let acc = '';
    for (const sentence of parts) {
      const next = acc ? `${acc} ${sentence}` : sentence;
      if (next.length > max) break;
      acc = next;
    }
    return acc;
  }
  return clipLongSentence(parts[0] || clean, max);
}

/** La ficha corta gana contexto de categoría sin inventar funciones. */
export function toolMeta(desc: string, category: string): string {
  const clean = desc.replace(/\s+/g, ' ').trim();
  const label = category.charAt(0).toLowerCase() + category.slice(1);
  if (clean.length >= 90) return clipMeta(clean);
  return clipMeta(`${clean} Está en el directorio de IA para ${label} de una pyme.`);
}

/** Quita el sufijo de sección cuando el título ya no cabe en el resultado. */
export function pageTitle(title: string, suffix: string, max = 60): string {
  const withSuffix = `${title}${suffix}`;
  return withSuffix.length <= max ? withSuffix : title;
}

export interface DirectoryFaq {
  q: string;
  a: string;
}

export interface DirectoryPageSeo {
  title: string;
  lead: string;
  faqs?: DirectoryFaq[];
}

export interface CategorySeo extends DirectoryPageSeo {
  related: string[];
  faqs: DirectoryFaq[];
}

/** Misma respuesta en el índice y en automatización. El enlace con etiqueta es [texto](https://...). */
const KIT_DIGITAL_ANSWER =
  'Este sitio no convoca la ayuda: en España el Kit Digital de Red.es incluye gestión de clientes con IA y gestión de procesos con IA, exclusivas de los segmentos IV y V según [Acelerapyme (Kit Digital, soluciones digitales)](https://www.acelerapyme.gob.es/kit-digital/soluciones-digitales). Con datos al 23 nov 2026, la portada de [Kit Digital](https://www.kitdigital.red.es/) cuenta 74 acuerdos de clientes con IA y 164 de procesos con IA, frente a 95.150 de gestión de clientes y 263.606 de gestión de procesos.';

export const DIRECTORY_INDEX: DirectoryPageSeo = {
  title: 'Herramientas de IA para pymes en Latinoamérica',
  lead:
    'Directorio en español de IA para una pyme en Latinoamérica. Elige por la tarea —atender, seguir un lead o automatizar— y lee qué no hace cada ficha. Si apenas la pruebas, abre una sola.',
  faqs: [
    {
      q: '¿Qué es este directorio de herramientas de IA?',
      a: 'Es una lista en español de herramientas para pymes, con la tarea que cubre cada una, lo que no hace y el enlace al sitio oficial. No es un ranking ni un catálogo de agentes.',
    },
    {
      q: '¿Para quién es el directorio?',
      a: 'Para quien opera una pyme en Latinoamérica y tiene que escoger una herramienta sin armar un proyecto largo. También sirve si el equipo apenas está probando y quiere una sola tarea para empezar.',
    },
    {
      q: '¿Cómo elijo una herramienta de IA?',
      a: 'Elige la tarea, no la marca: atención al cliente si el chat se repite, ventas y CRM si se pierde el seguimiento, automatización si copias un dato a mano. En la ficha, lee lo que no hace.',
    },
    {
      q: '¿Por qué tantas pymes la prueban y pocas la usan en el trabajo?',
      a: 'Porque un chat suelto no entra en la operación. Sirve cuando queda atado a una tarea que ya se repite, como la respuesta de siempre o el seguimiento. Esta página no publica una tasa de adopción.',
    },
    {
      q: '¿Hay ayudas públicas para digitalizar una pyme con IA?',
      a: KIT_DIGITAL_ANSWER,
    },
    {
      q: '¿Puedo automatizar la atención y el seguimiento de leads?',
      a: 'Sí, en lo que ya tiene respuesta escrita: atención al cliente cubre el chat y WhatsApp, y ventas y CRM cubre el seguimiento. Una persona sigue cerrando quejas, precios y excepciones.',
    },
      {
        q: '¿Hay formación gratis de IA para una pyme en Latinoamérica?',
        a: 'En Chile, la nota de [SENCE](https://sence.gob.cl/personas/noticias/sence-abre-2670-becas-gratuitas-en-programacion-datos-ciberseguridad-cloud-e-inteligencia-artificial) abre becas laborales con planes de inteligencia artificial: postula la persona que cumple los requisitos de esa página, no la empresa, hasta el 15 de diciembre. En Colombia, el [blog de Google](https://blog.google/intl/es-419/noticias-de-la-empresa/15-aniversario-google-colombia/) del 26 nov 2026 anuncia apoyos de Google.org por más de un millón de dólares en cuatro líneas, y una de ellas, con CENIA y la Fundación Futuro del Trabajo, capacitará a cerca de 15.000 pymes; el aliado local todavía no está anunciado. Este sitio no inscribe a nadie.',
      },
      {
        q: '¿Hay un programa de las Cámaras de Comercio para que una pyme pruebe IA?',
        a: 'El 15 dic 2026 la [Cámara de España](https://www.camara.es/camara-de-comercio-de-ceuta-impulsa-junto-la-camara-de-espana-el-programa-nacional-camaras-ia-para) presentó Cámaras IA: un piloto con 60 pymes, en Ceuta y otras catorce cámaras, para diagnosticar necesidades y diseñar soluciones. Esa nota no publica plazo, precio ni una convocatoria abierta. Este sitio no inscribe a nadie.',
      },
    ],
  };

export const CATEGORY_SEO: Record<string, CategorySeo> = {
  asistentes: {
    title: 'Asistentes de IA para pymes: cuál elegir',
    lead:
      'Un asistente sirve para redactar, resumir y ordenar ideas en una pyme. Esta lista es para usarlo en una tarea, no para abrir cuatro cuentas. En el navegador mira ChatGPT, Claude o Gemini; si ya trabajas en Microsoft 365, mira Copilot.',
    related: ['escritura', 'atencion-al-cliente', 'productividad'],
    faqs: [
      {
        q: '¿Qué asistente de IA le sirve a una pyme?',
        a: 'El que puedes abrir esta semana y atar a un borrador, un resumen o una lista. ChatGPT, Claude y Gemini cubren el chat. Microsoft Copilot entra si el trabajo ya está en Microsoft 365.',
      },
      {
        q: '¿Conviene pagar varios asistentes a la vez?',
        a: 'No al principio. Una cuenta basta para ver si el equipo la usa. La segunda se justifica cuando la primera no cubre el formato o el lugar donde ya trabajas.',
      },
      {
        q: '¿El asistente atiende solo a los clientes?',
        a: 'Deja el borrador, no la decisión: el precio, la queja y el dato que no está escrito los cierra una persona. Para el chat con el cliente, sigue en atención al cliente.',
      },
      {
        q: '¿Usar IA en una pyme es solo abrir un chat?',
        a: 'No: el chat redacta o resume, y también hay correctores, video, imagen, CRM y flujos que pasan un dato de una app a otra. La prueba es una tarea de esta semana, no cuatro cuentas abiertas.',
      },
      {
        q: '¿Crear agentes de IA es un oficio que una pyme debe contratar?',
        a: 'Hay pymes que buscan a alguien para armar un agente de una tarea repetida. Aquí un agente es una herramienta del directorio con reglas que tú escribiste. No cierra el precio ni la queja, y no sustituye leer la ficha.',
      },
      {
        q: '¿Qué datos de clientes no debo pegar en ChatGPT o Claude?',
        a: 'No pegues nombres, teléfonos, placas, historias clínicas ni claves. El borrador usa la lista de servicios y los precios que tú escribiste, sin el dato de la persona. Notion o el CRM guardan el siguiente paso, y el chat no lo recuerda solo.',
      },
      {
        q: '¿Cómo empieza con IA una pyme que todavía anota en papel o en Excel?',
        a: 'Empieza por una tarea que ya está escrita: el horario, el precio de hoy o el aviso de listo. ChatGPT o Claude redactan con ese dato, y la hoja o Notion guardan el estado. No abras varias cuentas ni pegues la cartera completa.',
      },
    ],
  },
  investigacion: {
    title: 'IA para investigar antes de vender en pymes',
    lead:
      'Investigar con IA, aquí, es leer fuentes antes de vender o de decidir. Sirve a quien llega a la llamada con un borrador, no con un dato inventado. Perplexity busca y cita; Gemini Notebook trabaja sobre los archivos que tú le pasas.',
    related: ['ventas-y-crm', 'asistentes'],
    faqs: [
      {
        q: '¿Qué uso para investigar un prospecto?',
        a: 'Perplexity, si necesitas fuentes públicas con cita, y Gemini Notebook, si el material ya lo tienes tú. Las dos dejan un borrador y ninguna confirma sola que el cliente exista o pueda pagar.',
      },
      {
        q: '¿Puedo fiarme de lo que resume la IA?',
        a: 'No como dato final. Sirve para llegar más rápido a la fuente. Antes de repetirlo en una llamada, abre el enlace o el archivo y contrasta el punto que vas a usar.',
      },
      {
        q: '¿La investigación reemplaza al CRM?',
        a: 'Arma el contexto de la llamada, no el seguimiento. El siguiente paso vive en ventas y CRM: si no lo anotas, la lectura se pierde.',
      },
    ],
  },
  diseno: {
    title: 'Herramientas de IA para diseño en pymes',
    lead:
      'El diseño con IA sirve para armar una pieza, quitar un fondo o probar una imagen sin un estudio. Es para quien publica en redes o en una ficha de producto. Canva y Firefly cubren la pieza; Photoroom, remove.bg y Pixelcut, la foto; Midjourney explora, no deja el logo.',
    related: ['video', 'e-commerce', 'escritura'],
    faqs: [
      {
        q: '¿Qué herramienta de diseño miro primero?',
        a: 'Canva, si necesitas la pieza del día; Photoroom, remove.bg o Pixelcut, si la foto es de un producto; Adobe Firefly, si ya trabajas en Adobe. Midjourney explora una imagen y no deja el logo ni la marca listos.',
      },
      {
        q: '¿Puedo publicar la imagen tal como sale?',
        a: 'Solo si una persona la revisó. Mira que no haya un texto torcido, una marca ajena o un antes que no fotografiaste. La herramienta no sabe qué puede salir con el nombre del negocio.',
      },
      {
        q: '¿El diseño reemplaza al video?',
        a: 'Aquí se arma la imagen fija, no el clip. Si el trabajo es un video, sigue en esa categoría; si falta el texto, un asistente redacta el borrador y diseño lo monta.',
      },
      {
        q: '¿Cuál es la mejor herramienta de IA gratis para un letrero de una pyme?',
        a: 'La mejor herramienta de IA gratis para un letrero con texto que vas a leer es Ideogram, porque el plan gratis existe y la portada del 23 nov 2026 lo describe como generador con texto legible. En ese plan lo generado queda público: no subas un dato de un cliente ni uses la imagen como foto de un trabajo.',
      },
      {
        q: '¿Canva quita el fondo y pasa una foto a PNG o a vector?',
        a: 'El 9 dic 2026, la [página de Canva Pro](https://www.canva.com/pro/transparent-images/) describe quitar el fondo y guardar la imagen como PNG transparente, y la [página de vectorizar](https://www.canva.com/features/vectorizer/) describe Vectorify, que pasa un JPG o un PNG a SVG. Este directorio no publica el precio de esos pasos ni si entran en el plan gratis. La pieza con una foto real está en [contenido para redes](https://omaralvarezo.co/herramientas-ia/para/contenido-para-redes).',
      },
    ],
  },
  video: {
    title: 'Herramientas de IA para video en pymes',
    lead:
      'El video con IA sirve para editar un clip que ya grabaste o para generar uno corto con guion propio. Es para quien publica seguido y no tiene editor de planta. Empieza por CapCut o Descript si ya tienes el material.',
    related: ['voz', 'diseno'],
    faqs: [
      {
        q: '¿Edito un video grabado o genero uno nuevo?',
        a: 'Si ya está grabado, CapCut o Descript. Si hay que generarlo, HeyGen, Synthesia o Higgsfield. Empieza por el material que ya tienes: suele salir más fiel al negocio.',
      },
      {
        q: '¿Estas herramientas publican el video?',
        a: 'No publican: entregan el archivo o el corte, y quién lo sube lo decides tú. Revisa caras, marcas y promesas antes de publicarlo.',
      },
      {
        q: '¿La voz del video está en esta categoría?',
        a: 'No: la locución está en voz, con ElevenLabs, y aquí se edita o se genera el video. Si solo falta una voz sobre un guion, no abras varias cuentas de video.',
      },
      {
        q: '¿Cuál es la mejor herramienta de IA gratis para los clips de un taller?',
        a: 'La mejor herramienta de IA gratis para partir en clips un video de taller o detailing que ya grabaste es OpusClip, porque el 23 nov 2026 su plan gratis cuesta 0 dólares al mes, trae 60 créditos y exporta con marca de agua. CapCut hace el corte en el teléfono, Canva arma la imagen del antes y el después, y ninguna ficha publica un trabajo que no hiciste.',
      },
    ],
  },
  voz: {
    title: 'IA de voz para pymes: locución y audio',
    lead:
      'La voz con IA, en esta lista, locuta un texto que ya escribiste o deja oír mejor una llamada. ElevenLabs locuta un guion. Krisp cancela el ruido y deja notas. El video completo está en video; el chat, en atención.',
    related: ['video', 'atencion-al-cliente'],
    faqs: [
      {
        q: '¿Qué herramienta de voz hay en el directorio?',
        a: 'ElevenLabs locuta un guion que ya escribiste. Krisp cancela el ruido de la llamada y deja notas sin meter un bot a la reunión. Ninguna de las dos confirma una cita ni un precio.',
      },
      {
        q: '¿Puedo usar la voz de un cliente o de alguien del equipo?',
        a: 'No sin permiso. Usa una voz de la herramienta o una voz que esa persona autorizó. No clones la voz de alguien del equipo para ahorrarte el aviso.',
      },
      {
        q: '¿La voz reemplaza la atención por WhatsApp?',
        a: 'No: la atención escrita está en atención al cliente y la voz sirve para un audio o un video con guion. Quien escribe sigue necesitando una respuesta, no una locución.',
      },
      {
        q: '¿Un agente de voz IA atiende las llamadas de un taller fuera de horario?',
        a: 'Fuera de horario, WhatsApp Business puede dejar el saludo y la ausencia con el horario y la dirección que ya escribiste. Chatbase, en la ficha del 21 dic 2026, describe voz y telefonía en Basic; eso no diagnostica una urgencia ni confirma un precio, y la llamada la cierra una persona. Krisp cancela el ruido de una llamada que alguien del taller ya tomó, y no es un contestador.',
      },
      {
        q: '¿Qué herramienta de IA sirve para que un taller reciba llamadas de voz las 24 horas?',
        a: 'En este directorio no hay una recepcionista de voz que diagnostique o confirme un precio a cualquier hora. WhatsApp Business deja el horario y la dirección que ya escribiste, y Chatbase, en la ficha del 21 dic 2026, describe voz en Basic. Krisp solo limpia una llamada que alguien ya tomó, y la llamada la cierra una persona.',
      },
    ],
  },
  automatizacion: {
    title: 'IA para automatizar tareas de una pyme',
    lead:
      'Automatizar, aquí, es conectar dos herramientas para no copiar un dato a mano. Sirve cuando el mismo paso se repite: un aviso, un registro, un seguimiento. Zapier y Make arman el flujo sin código; n8n, si quieres tenerlo contigo.',
    related: ['atencion-al-cliente', 'ventas-y-crm', 'productividad'],
    faqs: [
      {
        q: '¿Qué automatizo primero en una pyme?',
        a: 'El paso que ya está escrito y se repite: pasar un formulario a una hoja, avisar que algo quedó listo o dejar un seguimiento. No automatices lo que todavía no sabes hacer a mano.',
      },
      {
        q: '¿Elijo Zapier, Make o n8n?',
        a: 'Zapier o Make, si quieres armar el flujo sin código, y n8n si prefieres guardarlo contigo. Los tres conectan apps y ninguno decide la excepción ni el descuento.',
      },
      {
        q: '¿La automatización contesta sola al cliente?',
        a: 'Puede enviar un aviso que ya aprobaste. La queja, el precio y lo que no está escrito siguen con una persona, en atención al cliente.',
      },
      {
        q: '¿Hay plataformas con IA que conectan pymes que compran y pymes que venden?',
        a: 'Existen plataformas que ofrecen emparejar a quien compra con quien vende. Este directorio no las ficha si no están en la lista, y ninguna herramienta de aquí cierra la compra sola. Antes de cargar precios, confirma quién ve el dato y quién cobra la comisión.',
      },
      {
        q: '¿Sirve la herramienta de IA que lanzó una agencia de mi ciudad?',
        a: 'Sirve si resuelve una tarea que ya haces, igual que cualquier ficha de esta lista. Lee qué no hace, quién guarda los datos y qué pasa si la agencia deja de operarla. El nombre IA no alcanza para elegirla.',
      },
      {
        q: '¿Qué riesgo hay si conecto una IA a los datos de mi pyme?',
        a: 'La [infografía de Acelera pyme](https://www.acelerapyme.gob.es/recursos/infografia/conectar-los-datos-de-tu-empresa-una-ia-los-riesgos-que-asumes-sin-saberlo-y) del 20 nov 2026 dice que esa IA también lee clientes, contratos y facturas, y que los planes Business, Team o Enterprise no entrenan por defecto. Pide además mirar dónde se guardan, si el conector solo lee o también modifica, quién más accede y si hay registro. No pegues claves ni datos de clientes en un chat personal.',
      },
      {
        q: '¿Hay ayudas públicas para digitalizar una pyme con IA?',
        a: KIT_DIGITAL_ANSWER,
      },
      {
        q: '¿Cómo paso una pyme que vive en Excel a flujos por WhatsApp?',
        a: 'Empieza por una fila que ya existe: el horario, el pedido o el aviso de listo, escrito en la hoja. WhatsApp Business, Wati o Respond.io envían ese dato si ya está escrito, y Zapier o Make pasan la fila cuando el paso se hace a mano. El precio y la excepción siguen con una persona.',
      },
    ],
  },
  'atencion-al-cliente': {
    title: 'IA para atención al cliente en pymes',
    lead:
      'La atención con IA sirve para contestar lo que ya está escrito: horario, dirección, estado. Es para el negocio cuyo chat repite la misma pregunta. En el sitio, Tidio, Intercom Fin o Chatbase; en WhatsApp, ManyChat, Respond.io, WhatsApp Business, Wati o Treble.',
    related: ['ventas-y-crm', 'automatizacion'],
    faqs: [
      {
        q: '¿Qué herramienta uso para atender clientes?',
        a: 'Tidio o Intercom Fin, si escriben en el sitio; ManyChat, Respond.io, WhatsApp Business o Treble, si escriben por WhatsApp. Empieza por uno solo. Treble es la API, no la app gratis.',
      },
      {
        q: '¿El bot puede cerrar una queja o un precio?',
        a: 'Esas salen a una persona: el bot cubre la respuesta que ya aprobaste. Si el dato no está escrito, tiene que decir que lo revisa alguien y no inventarlo.',
      },
      {
        q: '¿Atiendo y hago seguimiento con la misma herramienta?',
        a: 'La atención contesta y el seguimiento del contacto está en ventas y CRM. Si hay que pasar un dato de una app a otra, mira automatización.',
      },
      {
        q: '¿La IA hace más rápidos los ataques a una pyme?',
        a: 'Un correo, un WhatsApp o una factura falsa se pueden redactar más rápido con un modelo. Este sitio no publica una cifra de incidentes. Confirma por otro canal un cambio de cuenta y no pegues claves ni datos de clientes en el chat.',
      },
      {
        q: '¿Un agente de IA contesta el teléfono de una pyme?',
        a: 'En esta lista el agente contesta el sitio o WhatsApp con horario, dirección y estado que ya escribiste. No levanta el teléfono: el precio, la queja y la llamada los cierra una persona. El canal escrito está en [responder WhatsApp](https://omaralvarezo.co/herramientas-ia/para/responder-whatsapp).',
      },
      {
        q: '¿Qué herramienta de IA sirve para responder WhatsApp de mi negocio de noche?',
        a: 'WhatsApp Business trae mensajes de saludo y de ausencia; ManyChat o Respond.io envían el horario, la dirección y el estado que ya escribiste. La ausencia no confirma la cita: el precio, la queja y la hora los cierra una persona. La guía está en [responder WhatsApp](https://omaralvarezo.co/herramientas-ia/para/responder-whatsapp).',
      },
      {
        q: '¿Un agente de IA contesta el WhatsApp mientras el mecánico tiene las manos ocupadas?',
        a: 'WhatsApp Business, ManyChat o Respond.io pueden enviar el horario, la dirección y el estado que ya escribiste, mientras nadie puede soltar la herramienta. No diagnostican el carro ni confirman la hora: eso lo cierra quien ve la bahía. La guía está en [talleres de carros](https://omaralvarezo.co/herramientas-ia/para/talleres-de-carros).',
      },
      {
        q: '¿Cómo automatizo la atención de un taller de celulares con IA?',
        a: 'WhatsApp Business puede pedir el modelo y el daño, y Notion guarda el estado cuando alguien abrió el equipo. El chat no cambia una pantalla, no pide la clave en el primer mensaje y no da el celular por listo. La guía está en [talleres de celulares](https://omaralvarezo.co/herramientas-ia/para/talleres-de-celulares).',
      },
    ],
  },
  'ventas-y-crm': {
    title: 'IA para ventas y seguimiento de leads',
    lead:
      'Ventas y CRM sirve para no perder el siguiente mensaje de un contacto. Es para quien cotiza y después se le olvida el seguimiento. HubSpot ordena el pipeline; Apollo.io ayuda con la lista; el perfil de Google junta reseñas.',
    related: ['atencion-al-cliente', 'automatizacion', 'investigacion'],
    faqs: [
      {
        q: '¿Cómo sigo un lead sin perderlo?',
        a: 'Anota el siguiente paso en un CRM, no en la memoria: HubSpot cubre el pipeline y Apollo.io ayuda a armar la lista. El perfil de Google muestra el negocio y las reseñas, no el seguimiento.',
      },
      {
        q: '¿La herramienta de ventas cierra la venta?',
        a: 'Ordena el contacto y el recordatorio; el precio y el sí los das tú. Si antes de llamar quieres leer fuentes, usa investigación y contrasta lo que salga.',
      },
      {
        q: '¿El seguimiento es lo mismo que la atención?',
        a: 'La atención contesta lo que ya está escrito y el seguimiento es el mensaje de después de una cotización o una visita. Si se te olvida, el hueco está aquí, no en el chat.',
      },
      {
        q: '¿Cómo puede un taller mecánico usar IA para cotizaciones?',
        a: 'ChatGPT redacta la cotización con lo que el taller ya revisó y el precio que tú escribes; no diagnostica el carro. Notion guarda el estado, HubSpot el seguimiento y ManyChat avisa por WhatsApp si ese estado ya está escrito. La guía está en [talleres de carros](https://omaralvarezo.co/herramientas-ia/para/talleres-de-carros).',
      },
      {
        q: '¿Cómo le doy a ChatGPT o a Claude el contexto de mi negocio?',
        a: 'No conocen tu lista de precios ni tu cartera: el contexto es el texto, la hoja o el archivo que tú pegas, y un precio que no está ahí no se queda. HubSpot o Notion guardan el siguiente paso y [armar una propuesta](https://omaralvarezo.co/herramientas-ia/para/armar-una-propuesta) usa esas notas; el chat no cierra la venta. Antes de conectar el CRM o el correo, mira las comprobaciones de la [infografía de Acelera pyme](https://www.acelerapyme.gob.es/recursos/infografia/conectar-los-datos-de-tu-empresa-una-ia-los-riesgos-que-asumes-sin-saberlo-y).',
      },
      {
        q: '¿Puedo valorar un golpe de latonería con fotos e IA?',
        a: 'Las fotos sirven para un borrador: ChatGPT redacta con los paneles que una persona ya anotó y el precio de tu lista. El jefe de taller revisa el golpe antes de enviar el monto, y una foto oscura o de lejos no cierra la valoración. La guía está en [latonería y enderezado](https://omaralvarezo.co/herramientas-ia/para/latoneria-y-enderezado).',
      },
      {
        q: '¿Qué herramienta sirve para avisar por correo a clientes de un taller o un detailing?',
        a: 'Mailchimp manda un correo a quien ya dejó su dirección, y el 28 dic 2026 Free llega a 250 contactos. El aviso lo revisa una persona y no inventa un paquete ni un precio. El seguimiento del carro sigue en [detailing](https://omaralvarezo.co/herramientas-ia/para/detailing).',
      },
    ],
  },
  productividad: {
    title: 'IA de productividad para una pyme',
    lead:
      'Productividad con IA es dejar por escrito lo que hoy vive en la memoria: una nota, un formulario, una propuesta. Notion guarda; Jotform recoge; Gamma presenta; Otter.ai, Fireflies.ai y Fathom transcriben. Elige el hueco, no todas.',
    related: ['asistentes', 'automatizacion', 'escritura'],
    faqs: [
      {
        q: '¿Qué herramienta de productividad abro primero?',
        a: 'La del hueco que ya te cuesta: Notion si se pierde el documento, Jotform si el dato no queda anotado, Gamma si hay que presentar, y Otter.ai, Fireflies.ai o Fathom si la reunión no deja acta.',
      },
      {
        q: '¿Una nota de IA reemplaza el criterio?',
        a: 'Deja el texto ordenado para que alguien lo lea; el precio, el plazo y lo que se prometió los confirmas tú. Si el borrador todavía no existe, empieza por un asistente.',
      },
      {
        q: '¿Esto pasa el dato de una app a otra?',
        a: 'No por sí solo. Aquí se escribe y se guarda. Si el mismo dato hay que pasarlo a otra herramienta, el puente está en automatización.',
      },
      {
        q: '¿Qué herramienta de IA sirve para la contabilidad de una pyme?',
        a: 'Este directorio no ficha un programa de contabilidad: la guía para cobrar deja el monto y la marca de pagada en una persona, y un chat solo ordena cifras que tú pegas. Las notas de ChatGPT del 18 nov 2026 describen un plugin que concilia movimientos y redacta asientos desde tus registros, en la app de escritorio, y en Enterprise lo aprueba un administrador, según las [notas de publicación de ChatGPT](https://help.openai.com/en/articles/6825453-chatgpt-release-notes).',
      },
      {
        q: '¿Qué herramienta sirve para que el cliente elija la hora de la cita?',
        a: 'Calendly deja que el cliente elija un cupo en una página, y el 28 dic 2026 el plan Free deja un tipo de evento. La hora no confirma un diagnóstico ni un precio: eso lo cierra una persona. Si la cita se cierra en el chat, mira [WhatsApp Business](https://omaralvarezo.co/herramientas-ia/whatsapp-business) y [Calendly o WhatsApp](https://omaralvarezo.co/herramientas-ia/comparar/calendly-vs-whatsapp).',
      },
    ],
  },
  'desarrollo-web': {
    title: 'IA para el sitio web de una pyme',
    lead:
      'Desarrollo web con IA sirve para sacar una página cuando no hay un equipo de programación. Es para un negocio que necesita presencia, no una plataforma a medida. En esta lista están Lovable y Framer. El texto y el precio los sigues definiendo tú.',
    related: ['diseno', 'e-commerce', 'atencion-al-cliente'],
    faqs: [
      {
        q: '¿Puedo armar el sitio de la pyme sin programar?',
        a: 'Lovable y Framer están para publicar una página sin un equipo de desarrollo. El texto, lo que cobras y el dominio no los inventa la herramienta.',
      },
      {
        q: '¿La página atiende sola al cliente?',
        a: 'Publica, no atiende: quien contesta el mensaje está en atención al cliente y quien sigue el contacto, en ventas y CRM. El sitio sin ese paso solo deja el aviso.',
      },
      {
        q: '¿Qué reviso antes de publicar la página?',
        a: 'El texto de lo que sí ofreces, un medio de contacto que lees y que el precio, si aparece, sea el que cobras. La herramienta puede armar el diseño. No confirma que el negocio esté bien descrito.',
      },
    ],
  },
  escritura: {
    title: 'IA para escribir textos de una pyme',
    lead:
      'Esta categoría corrige o traduce un texto que ya tienes. Grammarly revisa la redacción; DeepL traduce. Si todavía no hay borrador, empieza por un asistente y vuelve aquí para la revisión. Ninguna de las dos inventa la oferta.',
    related: ['asistentes', 'productividad'],
    faqs: [
      {
        q: '¿Uso Grammarly o un asistente para escribir?',
        a: 'El asistente arma el borrador, Grammarly lo corrige y DeepL lo traduce. Si abres el corrector sin texto, no tienes qué revisar.',
      },
      {
        q: '¿El corrector puede inventar una oferta?',
        a: 'Su trabajo es la redacción de un texto que ya escribiste: la oferta, el precio y la promesa los pones tú. Si cambia el sentido, deja tu frase.',
      },
      {
        q: '¿Traducir con DeepL alcanza para publicar?',
        a: 'Alcanza como borrador. Léelo en el idioma de salida antes de usarlo con un cliente. Un término de tu oficio puede quedar raro aunque la frase se vea bien.',
      },
      {
        q: '¿Cuál es la mejor herramienta de IA gratis para corregir un mensaje en español?',
        a: 'La mejor herramienta de IA gratis para corregir un mensaje que ya escribiste en español es LanguageTool, porque la versión gratis marca ortografía y puntuación simple y no arma la lista de precios. Si una sugerencia cambia un número, un material o una hora, no la aceptes.',
      },
      {
        q: '¿Puedo pasar por Quillbot un mensaje con datos de un cliente?',
        a: 'Pega el servicio, la hora y el precio, no el teléfono ni la placa. Quillbot reescribe un texto que tú ya escribiste y no cambia un monto. Si una sugerencia mueve un número, no la aceptes.',
      },
    ],
  },
  'e-commerce': {
    title: 'IA para una tienda en línea de pyme',
    lead:
      'E-commerce con IA, aquí, es la ayuda dentro de la tienda, no un canal nuevo. Sirve si ya vendes en Shopify. La ficha es Sidekick de Shopify: puede dejar un borrador, no el precio ni el catálogo. La foto del producto sigue en diseño.',
    related: ['diseno', 'ventas-y-crm'],
    faqs: [
      {
        q: '¿Qué herramienta de tienda en línea hay aquí?',
        a: 'Sidekick de Shopify ayuda dentro de Shopify a redactar y a hacer tareas del admin. No arma el catálogo ni decide el precio, y si no vendes en Shopify esta categoría no cubre otra plataforma.',
      },
      {
        q: '¿La IA escribe la ficha del producto?',
        a: 'Puede dejar un borrador. El material, la talla, la compatibilidad y el precio los confirmas tú. La foto se trabaja en diseño, con Photoroom si hace falta.',
      },
      {
        q: '¿Dónde veo un caso y no una receta?',
        a: 'En la sección de casos, con la fuente al lado. Sirve para ver cómo otra empresa usó una herramienta. No es un catálogo de agentes ni un plan para copiar en tu tienda.',
      },
    ],
  },
};

export const HUBS: Record<string, DirectoryPageSeo> = {
  guias: {
    title: 'Guías de IA para pymes en Latinoamérica',
    lead:
      'Guías en español para usar una herramienta de IA en una tarea de pyme: atender, cobrar, publicar o seguir un contacto. Cada una nombra fichas del directorio y dice qué no hace. No es un curso.',
  },
  para: {
    title: 'IA para una tarea concreta de tu pyme',
    lead:
      'Elige la tarea —atender, cobrar, cotizar o publicar— y la guía nombra herramientas del directorio, los pasos y lo que no conviene automatizar. Talleres y detailing van primero.',
  },
  noticias: {
    title: 'Noticias de IA para pymes, con fuente',
    lead:
      'Notas de IA para quien opera una pyme. Cada una dice qué cambió, qué significa para el negocio y enlaza la fuente. Si la cifra no está en esa página, aquí no aparece.',
  },
  prompts: {
    title: 'Prompts de IA por rol para pymes',
    lead:
      'Prompts para practicar ventas, atención, contenido y finanzas con tu equipo. Se copian y se adaptan. No son una capacitación ni prometen un resultado.',
  },
  semana: {
    title: 'Herramienta de IA de la semana para pymes',
    lead:
      'Una ficha del directorio por semana, con cinco pasos para probarla en una tarea real. Sirve para elegir una herramienta, no para coleccionar cuentas.',
  },
  comparar: {
    title: 'Comparar herramientas de IA para pymes',
    lead:
      'Dos fichas del directorio, frente a frente, con la fecha de la fuente oficial. Sirve para elegir una. No hay puntaje ni un ganador inventado.',
  },
  alternativas: {
    title: 'Alternativas de IA cuando una no encaja',
    lead:
      'Si una herramienta no es la pieza, aquí hay otras fichas del mismo directorio. Cada lista dice para qué caso y la fecha en que se armó. No son equivalentes entre sí.',
  },
  casos: {
    title: 'Casos de uso de IA en negocios, con fuente',
    lead:
      'Un uso real, contado con la fuente al lado, para ver qué hizo otra empresa. No es un catálogo de agentes ni una receta para copiar en tu pyme.',
  },
  tendencias: {
    title: 'Tendencias de IA del mes para pymes',
    lead:
      'Lo que cambió este mes para una pyme que usa IA, sacado de las fuentes enlazadas. No hay conteos de redes ni de foros que nadie midió aquí.',
  },
};

export interface TaskLink {
  href: string;
  label: string;
  note: string;
}

export const TASK_LINKS: TaskLink[] = [
  {
    href: categoryPath('atencion-al-cliente'),
    label: 'Atención al cliente',
    note: 'Chat, WhatsApp y respuestas que ya están escritas. La queja y el precio siguen con una persona.',
  },
  {
    href: categoryPath('ventas-y-crm'),
    label: 'Ventas y CRM',
    note: 'Seguimiento del contacto después de cotizar o responder. La herramienta no cierra la venta.',
  },
  {
    href: categoryPath('automatizacion'),
    label: 'Automatización',
    note: 'Pasar un dato de una app a otra cuando el paso ya se hace a mano.',
  },
  {
    href: categoryPath('asistentes'),
    label: 'Asistentes',
    note: 'Un chat para redactar o resumir. Una cuenta basta para empezar.',
  },
  {
    href: '/herramientas-ia/para/atender-clientes',
    label: 'Atender clientes',
    note: 'Guía para las preguntas que ya tienen respuesta, en el sitio o en WhatsApp.',
  },
  {
    href: '/herramientas-ia/para/responder-whatsapp',
    label: 'Responder WhatsApp',
    note: 'Guía para el canal de WhatsApp Business, con una persona para lo que el bot no cierra.',
  },
  {
    href: '/herramientas-ia/para/cobrar',
    label: 'Cobrar',
    note: 'Guía para el mensaje de una factura vencida. No inventa un descuento ni un plazo.',
  },
  {
    href: '/herramientas-ia/guias',
    label: 'Guías',
    note: 'Tareas, noticias con fuente, prompts, comparativas y casos.',
  },
  {
    href: '/herramientas-ia/prompts',
    label: 'Prompts',
    note: 'Textos para adaptar en ventas, atención, contenido y finanzas. No son un curso.',
  },
  {
    href: '/herramientas-ia/para/talleres-de-carros',
    label: 'Talleres de carros',
    note: 'Guía para cotizar con lo que el taller ya revisó. El chat redacta y no diagnostica el carro.',
  },
  {
    href: '/herramientas-ia/para/detailing',
    label: 'Detailing',
    note: 'Guía para la cita, el paquete y la foto de antes y después. El chat no inventa una reseña.',
  },
  {
    href: '/herramientas-ia/para/barberias',
    label: 'Barberías',
    note: 'Guía para la cita y el mensaje de ausencia. La hora la confirma quien ve la silla.',
  },
  {
    href: '/herramientas-ia/para/lavanderias',
    label: 'Lavanderías',
    note: 'Guía para el ticket y el aviso de listo. No promete que una mancha salga ni publica la ropa.',
  },
  {
    href: '/herramientas-ia/para/contenido-para-redes',
    label: 'Contenido para redes',
    note: 'Guía para la pieza del día con Canva o CapCut y una foto del trabajo que sí existe.',
  },
];

export interface AnswerPart {
  text: string;
  href?: string;
}

/** Quita del final . , ; : y un ) que no abre dentro de la propia URL. */
function splitUrlTail(raw: string): { href: string; tail: string } {
  let href = raw;
  let tail = '';
  while (href.length > 'https://'.length) {
    const last = href[href.length - 1];
    if (last === '.' || last === ',' || last === ';' || last === ':') {
      tail = last + tail;
      href = href.slice(0, -1);
      continue;
    }
    if (last === ')') {
      let open = 0;
      let close = 0;
      for (const char of href) {
        if (char === '(') open += 1;
        else if (char === ')') close += 1;
      }
      if (close > open) {
        tail = last + tail;
        href = href.slice(0, -1);
        continue;
      }
    }
    break;
  }
  return { href, tail };
}

function linkable(href: string): boolean {
  return /^https:\/\/[^\s./]/.test(href);
}

/** Vuelve clicable una URL https. [etiqueta](https://...) usa la etiqueta como texto.
 *  Una URL suelta no arrastra la puntuación final ni un paréntesis de cierre sin pareja. */
export function answerParts(text: string): AnswerPart[] {
  const parts: AnswerPart[] = [];
  const labeledOrUrl = /\[([^\]\n]+)\]\((https:\/\/[^)\s]+)\)|https:\/\/\S+/g;
  let last = 0;
  for (const match of text.matchAll(labeledOrUrl)) {
    const index = match.index ?? 0;
    if (index > last) parts.push({ text: text.slice(last, index) });
    if (match[1] !== undefined && match[2] !== undefined) {
      const { href, tail } = splitUrlTail(match[2]);
      if (linkable(href)) parts.push({ text: match[1], href });
      else parts.push({ text: match[1] });
      if (tail) parts.push({ text: tail });
      last = index + match[0].length;
      continue;
    }
    const raw = match[0];
    const { href, tail } = splitUrlTail(raw);
    if (linkable(href)) parts.push({ text: href, href });
    else parts.push({ text: href });
    if (tail) parts.push({ text: tail });
    last = index + raw.length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  if (!parts.length) parts.push({ text });
  return parts;
}

/** Texto plano para schema y llms.txt: la etiqueta queda y la URL sale del href, con la puntuación fuera. */
export function answerPlain(text: string): string {
  return answerParts(text)
    .map((part) => (part.href && part.text !== part.href ? `${part.text} (${part.href})` : part.text))
    .join('');
}

export interface CitableAnswer {
  q: string;
  a: string;
  href: string;
}

const CITABLE_SOURCES: { href: string; q: string }[] = [
  { href: '/herramientas-ia', q: '¿Hay ayudas públicas para digitalizar una pyme con IA?' },
  { href: categoryPath('asistentes'), q: '¿Usar IA en una pyme es solo abrir un chat?' },
  { href: categoryPath('asistentes'), q: '¿Crear agentes de IA es un oficio que una pyme debe contratar?' },
  { href: categoryPath('automatizacion'), q: '¿Hay plataformas con IA que conectan pymes que compran y pymes que venden?' },
  { href: categoryPath('automatizacion'), q: '¿Sirve la herramienta de IA que lanzó una agencia de mi ciudad?' },
  { href: categoryPath('atencion-al-cliente'), q: '¿La IA hace más rápidos los ataques a una pyme?' },
  { href: categoryPath('diseno'), q: '¿Cuál es la mejor herramienta de IA gratis para un letrero de una pyme?' },
  { href: categoryPath('video'), q: '¿Cuál es la mejor herramienta de IA gratis para los clips de un taller?' },
  { href: categoryPath('escritura'), q: '¿Cuál es la mejor herramienta de IA gratis para corregir un mensaje en español?' },
  { href: categoryPath('productividad'), q: '¿Qué herramienta de IA sirve para la contabilidad de una pyme?' },
  { href: '/herramientas-ia', q: '¿Hay formación gratis de IA para una pyme en Latinoamérica?' },
  { href: categoryPath('atencion-al-cliente'), q: '¿Un agente de IA contesta el teléfono de una pyme?' },
  { href: categoryPath('atencion-al-cliente'), q: '¿Qué herramienta de IA sirve para responder WhatsApp de mi negocio de noche?' },
  { href: categoryPath('ventas-y-crm'), q: '¿Cómo puede un taller mecánico usar IA para cotizaciones?' },
  { href: categoryPath('diseno'), q: '¿Canva quita el fondo y pasa una foto a PNG o a vector?' },
  { href: '/herramientas-ia', q: '¿Hay un programa de las Cámaras de Comercio para que una pyme pruebe IA?' },
  { href: categoryPath('atencion-al-cliente'), q: '¿Un agente de IA contesta el WhatsApp mientras el mecánico tiene las manos ocupadas?' },
  { href: categoryPath('ventas-y-crm'), q: '¿Cómo le doy a ChatGPT o a Claude el contexto de mi negocio?' },
  { href: categoryPath('automatizacion'), q: '¿Qué riesgo hay si conecto una IA a los datos de mi pyme?' },
  { href: categoryPath('voz'), q: '¿Un agente de voz IA atiende las llamadas de un taller fuera de horario?' },
  { href: categoryPath('ventas-y-crm'), q: '¿Puedo valorar un golpe de latonería con fotos e IA?' },
  { href: categoryPath('automatizacion'), q: '¿Cómo paso una pyme que vive en Excel a flujos por WhatsApp?' },
  { href: categoryPath('atencion-al-cliente'), q: '¿Cómo automatizo la atención de un taller de celulares con IA?' },
  { href: categoryPath('asistentes'), q: '¿Qué datos de clientes no debo pegar en ChatGPT o Claude?' },
  { href: categoryPath('asistentes'), q: '¿Cómo empieza con IA una pyme que todavía anota en papel o en Excel?' },
  { href: categoryPath('voz'), q: '¿Qué herramienta de IA sirve para que un taller reciba llamadas de voz las 24 horas?' },
  { href: categoryPath('ventas-y-crm'), q: '¿Qué herramienta sirve para avisar por correo a clientes de un taller o un detailing?' },
  { href: categoryPath('productividad'), q: '¿Qué herramienta sirve para que el cliente elija la hora de la cita?' },
  { href: categoryPath('escritura'), q: '¿Puedo pasar por Quillbot un mensaje con datos de un cliente?' },
];

function faqAnswer(href: string, q: string): string {
  const pool = href === '/herramientas-ia' ? (DIRECTORY_INDEX.faqs ?? []) : (CATEGORY_SEO[href.replace('/herramientas-ia/categoria/', '')]?.faqs ?? []);
  const found = pool.find((item) => item.q === q);
  if (!found) throw new Error(`FAQ citable ausente: ${q}`);
  return found.a;
}

export const CITABLE_ANSWERS: CitableAnswer[] = CITABLE_SOURCES.map((item) => ({
  q: item.q,
  a: faqAnswer(item.href, item.q),
  href: item.href,
}));

const DETAILING_TOOLS = new Set(['capcut', 'canva', 'chatgpt', 'manychat', 'notion', 'n8n']);

/** Enlaces internos de la ficha. Solo páginas que existen; máximo cuatro. */
export function toolNextLinks(slug: string, categoria: string): { href: string; label: string }[] {
  const links: { href: string; label: string }[] = [];
  const seen = new Set<string>();
  const add = (href: string, label: string) => {
    if (seen.has(href) || links.length >= 4) return;
    seen.add(href);
    links.push({ href, label });
  };
  if (categoria === 'atencion-al-cliente' || slug === 'kommo') {
    add('/herramientas-ia/para/responder-whatsapp', 'Responder WhatsApp');
  }
  if (DETAILING_TOOLS.has(slug)) {
    add('/herramientas-ia/para/detailing', 'Guía de detailing');
    add('/sistemas/detailing', 'Sistema de detailing');
    add('/herramientas-ia/kit', 'Kit para talleres');
  } else if (categoria === 'atencion-al-cliente' || slug === 'kommo') {
    add('/herramientas-ia/para/atender-clientes', 'Atender clientes');
    if (slug === 'whatsapp-business' || slug === 'respond-io' || slug === 'chatbase' || slug === 'wati') {
      add('/herramientas-ia/para/talleres-de-carros', 'Guía de talleres');
    } else {
      add('/herramientas-ia/prompts-gratis', 'PDF de prompts');
    }
  }
  if (slug === 'chatbase' || slug === 'wati') {
    add('/herramientas-ia/para/talleres-de-celulares', 'Taller de celulares');
  }
  if (slug === 'krisp') {
    add('/herramientas-ia/para/talleres-de-carros', 'Guía de talleres');
    add('/herramientas-ia/para/atender-clientes', 'Atender clientes');
    add('/herramientas-ia/para/responder-whatsapp', 'Responder WhatsApp');
  }
  if (categoria === 'ventas-y-crm' && slug !== 'kommo') {
    add('/herramientas-ia/para/talleres-de-carros', 'Guía de talleres');
    add('/sistemas', 'Sistemas por oficio');
    add('/herramientas-ia/para/responder-whatsapp', 'Responder WhatsApp');
  }
  if (slug === 'kommo') {
    add('/herramientas-ia/para/talleres-de-carros', 'Guía de talleres');
  }
  if (categoria === 'diseno' || slug === 'capcut') {
    add('/herramientas-ia/para/contenido-para-redes', 'Contenido para redes');
  }
  if (slug === 'photoroom') {
    add('/herramientas-ia/para/lavanderias', 'Guía de lavanderías');
  }
  if (slug === 'whatsapp-business' || slug === 'respond-io') {
    add('/herramientas-ia/para/barberias', 'Citas de barbería');
  }
  if (slug === 'chatgpt' || slug === 'notion' || slug === 'n8n') {
    add('/herramientas-ia/para/talleres-de-carros', 'Guía de talleres');
  }
  if (slug === 'siigo' || slug === 'alegra') {
    add('/herramientas-ia/para/cobrar', 'Cobrar lo ya escrito');
    add('/herramientas-ia/para/cafeterias', 'Carta de una cafetería');
    add('/herramientas-ia/para/droguerias', 'Lista de una droguería');
  }
  if (slug === 'claude' || slug === 'tldv') {
    add('/herramientas-ia/para/armar-una-propuesta', 'Armar una propuesta');
    add('/herramientas-ia/para/investigar-antes-de-vender', 'Investigar antes de vender');
  }
  if (slug === 'calendly') {
    add('/herramientas-ia/para/consultorios-odontologicos', 'Cita del consultorio');
    add('/herramientas-ia/para/salones-de-belleza', 'Cita del salón');
    add('/herramientas-ia/para/responder-whatsapp', 'Responder WhatsApp');
    add('/herramientas-ia/para/atender-clientes', 'Atender clientes');
  }
  if (slug === 'quillbot') {
    add('/herramientas-ia/para/atender-clientes', 'Atender clientes');
    add('/herramientas-ia/para/talleres-de-carros', 'Guía de talleres');
    add('/herramientas-ia/para/contenido-para-redes', 'Contenido para redes');
    add('/herramientas-ia/prompts-gratis', 'PDF de prompts');
  }
  if (slug === 'mailchimp') {
    add('/herramientas-ia/para/detailing', 'Guía de detailing');
    add('/herramientas-ia/para/cobrar', 'Cobrar lo ya escrito');
    add('/herramientas-ia/para/talleres-de-carros', 'Guía de talleres');
  }
  return links;
}

/** Título de la ficha. Los tres cortos nombran la tarea; el resto conserva la categoría. */
export function toolPageTitle(slug: string, nombre: string, categoriaLabel: string): string {
  const specific: Record<string, string> = {
    canva: 'Canva: quitar fondo, PNG y vector',
    capcut: 'CapCut: cortar el video que ya grabaste',
    'respond-io': 'Respond.io: WhatsApp con respuestas escritas',
    siigo: 'Siigo: facturar lo que ya cobraste',
    krea: 'Krea: imagen y video en un sitio',
    tldv: 'tl;dv: notas de la reunión',
    chatbase: 'Chatbase: el horario, no el precio',
    wati: 'Wati: el mismo chat del equipo',
    krisp: 'Krisp: la llamada sin el ruido',
    calendly: 'Calendly: el cupo que una persona confirma',
    quillbot: 'Quillbot: reescribe sin tocar el precio',
    mailchimp: 'Mailchimp: correo a quien ya aceptó',
  };
  const fallback = `${nombre}: IA para ${categoriaLabel.toLowerCase()} en pymes`;
  const title = specific[slug] ?? fallback;
  return title.length <= 60 ? title : fallback;
}

export function categorySeo(slug: string): CategorySeo {
  const seo = CATEGORY_SEO[slug];
  if (!seo) throw new Error(`SEO ausente para la categoría ${slug}`);
  return seo;
}

export function hubSeo(key: string): DirectoryPageSeo {
  const seo = HUBS[key];
  if (!seo) throw new Error(`SEO ausente para la sección ${key}`);
  return seo;
}

function assertDirectorySeo(): void {
  const slugs = getCategories().map((category) => category.slug);
  for (const slug of slugs) {
    if (!CATEGORY_SEO[slug]) throw new Error(`SEO ausente para la categoría ${slug}`);
  }
  for (const key of Object.keys(CATEGORY_SEO)) {
    if (!slugs.includes(key)) throw new Error(`SEO de categoría desconocida: ${key}`);
  }
  for (const [slug, seo] of Object.entries(CATEGORY_SEO)) {
    for (const related of seo.related) {
      if (related === slug || !slugs.includes(related)) {
        throw new Error(`Categoría relacionada inválida: ${slug} → ${related}`);
      }
    }
  }
}

assertDirectorySeo();
