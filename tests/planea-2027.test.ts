// «Planea tu 2027 con IA»: cálculos laborales, ejemplos que cuadran, registro de datos con fuente,
// archivos publicados y la ruta /2027. Si cambias una cifra en datos.json o laboral.json, corre
// `npm run planea:pdf` y luego estos tests.
import { describe, expect, it } from 'vitest';
import { calcularTodo } from '../src/lib/planea-2027/calculos.mjs';
import { detailing } from '../src/lib/planea-2027/ejemplos.mjs';
import datos from '../src/data/planea-2027/datos.json';
import laboral from '../src/data/planea-2027/laboral.json';
import publicacion from '../src/data/planea-2027/publicacion.json';
import { SHORT_LINKS, shortLinkRedirects } from '../src/lib/short-links';

// El motor es .mjs sin tipos: en el test se lee como datos sueltos.
const calc: any = calcularTodo(laboral);
const L = calc.laboral;
// Archivos publicados, leídos por Vite (sin node:fs, que el tsconfig del sitio no tipa).
const publicados = import.meta.glob('../public/resources/planea-2027/*', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;
const archivo = (nombre: string) => publicados[`../public/resources/planea-2027/${nombre}`];
const fuenteMaestro = Object.values(
  import.meta.glob('../src/data/planea-2027/prompts/maestro.md', { query: '?raw', import: 'default', eager: true }),
)[0] as string;
const pagina = Object.values(
  import.meta.glob('../src/pages/herramientas-ia/recursos/planea-2027.astro', { query: '?raw', import: 'default', eager: true }),
)[0] as string;
const ESTADOS = new Set([
  'observado',
  'preliminar',
  'norma vigente',
  'anuncio pendiente de formalización',
  'proyección institucional',
  'supuesto propio',
  'ejemplo hipotético',
  'pendiente',
]);

describe('costo laboral 2026 → 2027', () => {
  it('usa el mínimo y el auxilio del registro', () => {
    expect(L.smmlv).toEqual({ 2026: 1750905, 2027: 1927746 });
    expect(L.auxilio).toEqual({ 2026: 249095, 2027: 294254 });
  });

  it('el costo mensual de un trabajador de mínimo (ARL I, exonerado) es el publicado', () => {
    const min = L.perfiles.find((p: { id: string }) => p.id === 'minI')!;
    expect(min.c2026.costoMensual).toBe(2642619);
    expect(min.c2027.costoMensual).toBe(2933057);
  });

  it('no suma la provisión de vacaciones ni los descuentos del trabajador al costo', () => {
    for (const perfil of L.perfiles) {
      for (const c of [perfil.c2026, perfil.c2027]) {
        const suma = c.salario + c.auxilio + c.sumaAportes + c.sumaPrestaciones;
        expect(c.costoMensual).toBe(suma);
        expect(c.provisionVacaciones).toBeGreaterThan(0);
        expect(c.costoAnual).toBe(c.costoMensual * 12);
      }
    }
  });

  it('la empresa exonerada no paga salud, ICBF ni SENA por quien gana menos de 10 mínimos', () => {
    const min = L.perfiles.find((p: { id: string }) => p.id === 'minI')!;
    expect(min.c2027.aportes.salud).toBe(0);
    expect(min.c2027.aportes.icbf).toBe(0);
    expect(min.c2027.aportes.sena).toBe(0);
  });

  it('las nóminas de 1, 3, 5, 10 y 20 personas escalan exacto', () => {
    const base = L.nominas[0];
    expect(L.nominas.map((n: { n: number }) => n.n)).toEqual([1, 3, 5, 10, 20]);
    for (const n of L.nominas) {
      expect(n.mes2027).toBe(base.mes2027 * n.n);
      expect(n.mes2026).toBe(base.mes2026 * n.n);
      expect(n.anio2027).toBe(n.mes2027 * 12);
    }
    expect(L.nominas[3].mes2027).toBe(29330570);
  });

  it('las horas de 2027 descuentan festivos y vacaciones', () => {
    expect(L.horas['2027']).toMatchObject({ pagadas: 2191, festivos: 126, vacaciones: 105, disponibles: 1960 });
    expect(L.horas['2027'].pagadas - L.horas['2027'].festivos - L.horas['2027'].vacaciones).toBe(1960);
    expect(L.festivos2027).toHaveLength(18);
  });

  it('el desembolso de nómina tiene picos en febrero (cesantías) y en junio y diciembre (prima)', () => {
    const totales = L.calendario10.map((m: { total: number }) => m.total);
    const normal = totales[2];
    expect(totales[1]).toBeGreaterThan(normal);
    expect(totales[5]).toBeGreaterThan(normal);
    expect(totales[11]).toBeGreaterThan(normal);
  });

  it('desde 2027 la exoneración llega a 3 mínimos y sobre el exceso paga tarifas marginales', () => {
    expect(L.tresSmmlv2027).toBe(3 * 1927746);
    const caro = L.otrosSalarios.find((o: { salario: number }) => o.salario === 8000000)!;
    const exceso = 8000000 - 3 * 1927746;
    expect(caro.c.aportes.salud).toBe(Math.round(exceso * 0.15));
    expect(caro.c.aportes.icbf).toBe(Math.round(exceso * 0.05));
    expect(caro.c.aportes.sena).toBe(Math.round(exceso * 0.03));
    // Con la regla de 2026 no pagaba nada de eso: toda la diferencia es la ley.
    expect(caro.sumaLey).toBeGreaterThan(0);
    const bajo = L.otrosSalarios.find((o: { salario: number }) => o.salario === 4500000)!;
    expect(bajo.sumaLey).toBe(0);
  });

  it('un empleador no exonerado paga 13,5% más por un trabajador de mínimo', () => {
    // Persona natural con 6 o más trabajadores.
    expect(Math.abs(L.sinExoneracion - 1927746 * 0.135)).toBeLessThanOrEqual(1);
  });
});

describe('ejemplos ficticios: estados, caja y balance cuadran', () => {
  const casos = [
    ['ferretería', calc.ejemplos.ferreteria.res],
    ['detailing', calc.ejemplos.detailing.res],
  ] as const;

  for (const [nombre, res] of casos) {
    for (const esc of ['favorable', 'base', 'adverso'] as const) {
      it(`${nombre} · ${esc}: cada mes cuadra`, () => {
        const meses = res[esc].sim.meses;
        expect(meses.length).toBe(24);
        meses.forEach((m: any, i: number) => {
          const er = m.er;
          expect(er.utilidadBruta).toBe(er.ventas - er.costoVentas);
          expect(er.ebitda).toBe(er.utilidadBruta - er.nomina - er.admin - er.comercial - er.otros);
          expect(er.utilidadNeta).toBe(er.uai - er.impuesto);
          expect(m.caja.flujoNeto).toBe(m.caja.totalEntradas - m.caja.totalSalidas);
          expect(m.caja.cajaFinal).toBe(m.caja.cajaInicial + m.caja.flujoNeto);
          expect(m.indirecto).toBe(m.caja.flujoNeto);
          expect(m.balance.descuadre).toBe(0);
          if (i > 0) expect(m.caja.cajaInicial).toBe(meses[i - 1].caja.cajaFinal);
        });
      });
    }
  }

  it('la ferretería gana plata y aun así se queda sin caja en el escenario base', () => {
    const base = calc.ejemplos.ferreteria.res.base.r2027;
    expect(base.er.utilidadNeta).toBeGreaterThan(0);
    expect(base.cajaMinima).toBeLessThan(0);
    expect(base.primerDeficit).toBe('mar 2027');
  });

  it('las palancas de caja devuelven la caja mínima a positivo', () => {
    expect(calc.ejemplos.ferreteria.conPalancas.cajaMinima).toBeGreaterThan(0);
  });
});

describe('estructuras de costo', () => {
  it('el alza para conservar el margen % es igual al alza del costo', () => {
    for (const fila of calc.estructuras.filas) {
      const partes = Object.values(fila.partes as Record<string, number | undefined>).map((x) => x ?? 0).reduce((a, b) => a + b, 0);
      expect(partes + fila.margen).toBeCloseTo(1, 10);
      for (const esc of ['favorable', 'base', 'adverso'] as const) {
        const r = fila.porEscenario[esc];
        expect(r.precioMargenPct).toBeCloseTo(r.alzaCosto, 12);
        expect(r.precioMargenPesos).toBeLessThan(r.precioMargenPct);
      }
    }
  });
});

describe('registro de datos', () => {
  const filas = datos.datos as Record<string, string>[];

  it('ids únicos y todos los campos del brief', () => {
    const ids = filas.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const d of filas) {
      for (const campo of ['indicador', 'valor', 'unidad', 'periodo', 'publicado', 'consultado', 'institucion', 'enlace', 'estado', 'aplicacion']) {
        expect(d[campo], `${d.id}.${campo}`).toBeDefined();
      }
      expect(ESTADOS.has(d.estado), `${d.id}: estado «${d.estado}»`).toBe(true);
    }
  });

  it('todo dato no propio tiene enlace a su fuente (https, salvo la Secretaría del Senado, que solo sirve http)', () => {
    for (const d of filas) {
      if (d.estado === 'supuesto propio' || d.estado === 'ejemplo hipotético' || d.estado === 'pendiente') continue;
      const url = new URL(d.enlace);
      if (url.protocol === 'http:') expect(url.hostname, d.id).toMatch(/(^|\.)secretariasenado\.gov\.co$/);
      else expect(url.protocol, d.id).toBe('https:');
    }
  });

  it('cada fila dice cuándo se consultó, y lo pendiente se revisó el día del corte', () => {
    expect(datos.corte).toBe('28 de diciembre de 2026');
    for (const d of filas) expect(['2026-12-18', '2026-12-19', '2026-12-21', '2026-12-28'], d.id).toContain(d.consultado);
    const revisadas = ['smmlv27', 'aux27', 'decreto27', 'uvt27', 'calendario', 'ley_rescate', 'rescate_aportes', 'rescate_natural', 'rescate_contratistas'];
    for (const id of revisadas) expect(filas.find((d) => d.id === id)?.consultado, id).toBe(datos.version);
  });

  it('trae la decisión de BanRep del 18 de diciembre', () => {
    const porId = Object.fromEntries(filas.map((d) => [d.id, d]));
    expect(porId.tpm.valor).toBe('12,50');
    expect(porId.tpm_decision_dic.estado).toBe('observado');
    expect(porId.tpm_decision_dic.enlace).toMatch(/^https:\/\/www\.banrep\.gov\.co\//);
  });

  it('el mínimo, el auxilio, la UVT y la Ley 2646 aparecen como norma, con su acto', () => {
    const porId = Object.fromEntries(filas.map((d) => [d.id, d]));
    for (const id of ['smmlv27', 'aux27', 'uvt27', 'ley_rescate', 'rescate_aportes']) expect(porId[id].estado, id).toBe('norma vigente');
    expect(porId.smmlv27.institucion).toContain('Decreto 1985');
    expect(porId.aux27.institucion).toContain('Decreto 1986');
    expect(porId.calendario.estado).toBe('pendiente');
  });

  it('habla de tú, no de usted', () => {
    const texto = filas.map((d) => d.aplicacion).join(' ');
    expect(texto).not.toMatch(/\b(Presupueste|Revise|Confírmel[ao]|Compare|búsquel[ao]|su contador)\b/);
  });
});

describe('archivos publicados', () => {
  const archivos = [
    'colombia-2027-contexto-economico.pdf',
    'planea-tu-negocio-2027-con-ia.pdf',
    'prompt-maestro-planea-2027.txt',
    'datos-colombia-2027.txt',
    'datos-de-practica.txt',
    'portada-contexto.png',
    'portada-guia.png',
    'og.png',
  ];

  it('existen y no están vacíos', () => {
    for (const f of archivos) {
      expect(archivo(f), f).toBeDefined();
      expect(archivo(f).length, f).toBeGreaterThan(1000);
    }
  });

  it('los PDF son PDF y quedan en el rango de páginas pedido', () => {
    for (const f of archivos.filter((a) => a.endsWith('.pdf'))) expect(archivo(f).slice(0, 5)).toBe('%PDF-');
    expect(publicacion.contexto.paginas).toBeGreaterThanOrEqual(15);
    expect(publicacion.contexto.paginas).toBeLessThanOrEqual(25);
    expect(publicacion.guia.paginas).toBeGreaterThanOrEqual(8);
    expect(publicacion.guia.paginas).toBeLessThanOrEqual(14);
  });

  it('los datos de práctica son los del ejemplo A de la guía', () => {
    const texto = archivo('datos-de-practica.txt');
    expect(texto).toContain('EMPRESA FICTICIA');
    for (const p of (detailing() as any).productos) {
      for (const n of [p.precio[2026], p.competencia]) {
        expect(texto, p.id).toContain(`$${new Intl.NumberFormat('es-CO').format(n)}`);
      }
    }
  });

  it('el prompt en texto es el mismo del repositorio', () => {
    expect(archivo('prompt-maestro-planea-2027.txt').trim()).toBe(fuenteMaestro.trim());
  });

  it('el prompt maestro es autocontenido y no deja inventar cifras', () => {
    for (const regla of ['[REAL]', '[ESTIMADO]', '[PROPUESTA]', '[SUPUESTO]', '[FUENTE · estado]', 'pendiente', 'Excel', 'tabulaciones']) {
      expect(fuenteMaestro, regla).toContain(regla);
    }
  });
});

describe('enlace corto /2027', () => {
  it('existe y lleva a la página con ref', () => {
    expect(SHORT_LINKS.some((l) => l.slug === '2027')).toBe(true);
    expect(shortLinkRedirects()['/2027']).toEqual({
      status: 302,
      destination: '/herramientas-ia/recursos/planea-2027?ref=2027',
    });
  });

  it('la página existe y no tiene formulario ni pide correo', () => {
    expect(pagina).not.toMatch(/<form\b/);
    expect(pagina).not.toMatch(/type="email"/);
    expect(pagina).not.toMatch(/fetch\(/);
  });
});
