// Curso uno a uno (`/implementacion`): precios y reglas del formulario.
// El navegador y `POST /api/implementacion` validan con la misma función, y la página, el JSON-LD
// y el correo leen los montos de aquí: ninguno se escribe a mano en otro archivo.
import { CONTACT_LIMITS, isContactEmail, isContactPhone } from './consulting';
import { formatCop } from './money';
import { multiLine, singleLine } from './waitlist';

export const IMPL_PRICE = {
  individual: 2_900_000,
  equipo: 4_800_000,
  abonoTaller: 250_000,
} as const;

export const IMPL_TOOLS = ['chatgpt', 'claude', 'gemini', 'ninguna'] as const;
export type ImplTool = (typeof IMPL_TOOLS)[number];
export const IMPL_TOOL_LABELS: Record<ImplTool, string> = {
  chatgpt: 'ChatGPT',
  claude: 'Claude',
  gemini: 'Gemini',
  ninguna: 'Ninguna paga todavía',
};

export const IMPL_MODALITIES = ['presencial', 'virtual', 'equipo'] as const;
export type ImplModality = (typeof IMPL_MODALITIES)[number];
export const IMPL_MODALITY_LABELS: Record<ImplModality, string> = {
  presencial: 'Presencial en Arkhē, Cúcuta',
  virtual: 'Virtual',
  equipo: 'Equipo de hasta 3 personas',
};

export const IMPL_TASKS_MIN = 20;
export const IMPL_TASKS_MAX = 600;
const SUBJECT_MAX = 160;

export interface ImplementacionInput {
  name: string;
  email: string;
  phone: string;
  business: string;
  tasks: string;
  tool: ImplTool;
  modality: ImplModality;
  workshop: boolean;
}

type Failure = { ok: false; field: keyof ImplementacionInput | 'accepted'; error: string };

const fail = (field: Failure['field'], error: string): Failure => ({ ok: false, field, error });

const text = (body: Record<string, unknown>, key: string) => {
  const value = body[key];
  return typeof value === 'string' ? value : '';
};

const stripAngles = (value: string) => value.replace(/[<>]/g, '');

// Largo por punto de código: un emoji cuenta como un carácter, igual que lo ve quien escribe.
const length = (value: string) => Array.from(value).length;

const isTool = (value: unknown): value is ImplTool =>
  typeof value === 'string' && (IMPL_TOOLS as readonly string[]).includes(value);

const isModality = (value: unknown): value is ImplModality =>
  typeof value === 'string' && (IMPL_MODALITIES as readonly string[]).includes(value);

export function validateImplementacion(
  body: Record<string, unknown>,
): { ok: true; value: ImplementacionInput } | Failure {
  const name = stripAngles(singleLine(text(body, 'name')));
  const email = singleLine(text(body, 'email'));
  const phone = singleLine(text(body, 'phone'));
  const business = stripAngles(singleLine(text(body, 'business')));
  const tasks = stripAngles(multiLine(text(body, 'tasks')));
  const { tool, modality } = body;

  if (length(name) < 2) return fail('name', 'Escribe tu nombre.');
  if (length(name) > CONTACT_LIMITS.name) {
    return fail('name', `Tu nombre es muy largo (máximo ${CONTACT_LIMITS.name} caracteres).`);
  }
  if (!isContactEmail(email)) return fail('email', 'Revisa tu correo: no parece válido.');
  if (phone && (!isContactPhone(phone) || phone.length > CONTACT_LIMITS.phone)) {
    return fail('phone', 'Revisa tu WhatsApp: usa solo números, espacios o guiones (7 a 15 dígitos).');
  }
  if (length(business) < 2) return fail('business', 'Cuéntame qué empresa o actividad tienes.');
  if (length(business) > CONTACT_LIMITS.business) {
    return fail('business', `Ese nombre es muy largo (máximo ${CONTACT_LIMITS.business} caracteres).`);
  }
  if (length(tasks) < IMPL_TASKS_MIN) {
    return fail('tasks', `Cuéntame 2 o 3 tareas que te quitan tiempo (mínimo ${IMPL_TASKS_MIN} caracteres).`);
  }
  if (length(tasks) > IMPL_TASKS_MAX) {
    return fail('tasks', `Resúmelo un poco: máximo ${IMPL_TASKS_MAX} caracteres.`);
  }
  if (!isTool(tool)) return fail('tool', 'Elige la herramienta que usas hoy.');
  if (!isModality(modality)) return fail('modality', 'Elige cómo prefieres las sesiones.');
  if (body.accepted !== true) {
    return fail('accepted', 'Marca la autorización de datos para poder responderte.');
  }

  return {
    ok: true,
    value: { name, email, phone, business, tasks, tool, modality, workshop: body.workshop === true },
  };
}

/** El precio que le aplica a esta solicitud. El abono del taller no se suma al precio de equipo. */
export function implementacionPriceNote(
  value: Pick<ImplementacionInput, 'modality' | 'workshop'>,
): string {
  if (value.modality === 'equipo') {
    return `${formatCop(IMPL_PRICE.equipo)} COP (equipo de hasta 3 personas)`;
  }
  if (value.workshop) {
    return `${formatCop(IMPL_PRICE.individual - IMPL_PRICE.abonoTaller)} COP (con el abono de ${formatCop(IMPL_PRICE.abonoTaller)} del taller en Arkhē)`;
  }
  return `${formatCop(IMPL_PRICE.individual)} COP (pago único, 50/50)`;
}

/** Filas de la solicitud, con etiquetas neutras: sirven en el correo a Omar y en el mensaje que copia el visitante. */
export function implementacionRows(value: ImplementacionInput): Array<[string, string]> {
  return [
    ['Nombre', value.name],
    ['Correo', value.email],
    ['WhatsApp', value.phone || '—'],
    ['Empresa o actividad', value.business],
    ['Tareas que más tiempo quitan', value.tasks],
    ['Herramienta de IA', IMPL_TOOL_LABELS[value.tool]],
    ['Modalidad', IMPL_MODALITY_LABELS[value.modality]],
    ['Taller de IA en Arkhē', value.workshop ? 'Sí' : 'No'],
    ['Precio que aplica', implementacionPriceNote(value)],
  ];
}

/** El mensaje completo en texto: va en el `mailto:` de respaldo y en «Copiar el mensaje». */
export function implementacionMessage(value: ImplementacionInput): string {
  return [
    'Hola Omar, quiero pedir la llamada de 15 minutos del curso uno a uno.',
    '',
    ...implementacionRows(value).map(([label, cell]) => `${label}: ${cell}`),
  ].join('\n');
}

export function implementacionSubject(value: ImplementacionInput): string {
  // Recorte por punto de código: partir un emoji deja un surrogate suelto.
  return Array.from(`Curso uno a uno · ${IMPL_MODALITY_LABELS[value.modality]} · ${value.business}`)
    .slice(0, SUBJECT_MAX)
    .join('');
}
