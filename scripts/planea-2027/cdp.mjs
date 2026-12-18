// Cliente mínimo del protocolo DevTools de Chrome: imprime HTML locales a PDF y toma capturas.
// Sin dependencias: usa el WebSocket global de Node 22+ y el Chrome instalado en la máquina.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';

const CANDIDATOS = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

export function rutaChrome() {
  const ruta = CANDIDATOS.find((c) => existsSync(c));
  if (!ruta) throw new Error('No encontré Chrome. Defina CHROME_PATH con la ruta del ejecutable.');
  return ruta;
}

export async function abrirChrome() {
  const perfil = mkdtempSync(join(tmpdir(), 'planea-2027-chrome-'));
  const proc = spawn(rutaChrome(), [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--allow-file-access-from-files',
    '--remote-debugging-port=0',
    `--user-data-dir=${perfil}`,
    'about:blank',
  ], { stdio: 'ignore' });
  const archivoPuerto = join(perfil, 'DevToolsActivePort');
  for (let i = 0; i < 100 && !existsSync(archivoPuerto); i++) await sleep(100);
  if (!existsSync(archivoPuerto)) throw new Error('Chrome no abrió el puerto de depuración.');
  const [puerto] = readFileSync(archivoPuerto, 'utf8').split('\n');
  const version = await (await fetch(`http://127.0.0.1:${puerto}/json/version`)).json();
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((ok, mal) => { ws.onopen = ok; ws.onerror = mal; });
  let id = 0;
  const pendientes = new Map();
  const oyentes = new Set();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pendientes.has(msg.id)) {
      const { ok, mal } = pendientes.get(msg.id);
      pendientes.delete(msg.id);
      msg.error ? mal(new Error(msg.error.message)) : ok(msg.result);
    } else for (const f of oyentes) f(msg);
  };
  const enviar = (method, params = {}, sessionId) => new Promise((ok, mal) => {
    const n = ++id;
    pendientes.set(n, { ok, mal });
    ws.send(JSON.stringify({ id: n, method, params, sessionId }));
  });

  async function pagina(url, { ancho = 1240, alto = 1754, escala = 1 } = {}) {
    const { targetId } = await enviar('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await enviar('Target.attachToTarget', { targetId, flatten: true });
    const s = (m, p) => enviar(m, p, sessionId);
    await s('Page.enable');
    await s('Emulation.setDeviceMetricsOverride', { width: ancho, height: alto, deviceScaleFactor: escala, mobile: false });
    const cargada = new Promise((ok) => {
      const f = (msg) => { if (msg.sessionId === sessionId && msg.method === 'Page.loadEventFired') { oyentes.delete(f); ok(); } };
      oyentes.add(f);
    });
    await s('Page.navigate', { url });
    await cargada;
    await s('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });
    return {
      async pdf(opciones = {}) {
        const r = await s('Page.printToPDF', {
          printBackground: true,
          preferCSSPageSize: true,
          displayHeaderFooter: false,
          generateTaggedPDF: true,
          generateDocumentOutline: true,
          ...opciones,
        });
        return Buffer.from(r.data, 'base64');
      },
      async captura(clip) {
        const r = await s('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, ...(clip ? { clip: { ...clip, scale: 1 } } : {}) });
        return Buffer.from(r.data, 'base64');
      },
      async evaluar(expresion) {
        const r = await s('Runtime.evaluate', { expression: expresion, returnByValue: true, awaitPromise: true });
        return r.result.value;
      },
      cerrar: () => enviar('Target.closeTarget', { targetId }),
    };
  }

  async function cerrar() {
    try { await enviar('Browser.close'); } catch { /* ya cerrado */ }
    ws.close();
    proc.kill();
    await sleep(300);
    rmSync(perfil, { recursive: true, force: true });
  }
  return { pagina, cerrar };
}
