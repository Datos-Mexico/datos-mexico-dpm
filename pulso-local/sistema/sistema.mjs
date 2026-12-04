// Sistema de ejemplo del pulso local del Protocolo DPM.
//
// Entrega a las personas un dato real que no necesita internet: la carga de la máquina donde corre, tal como la publica el
// kernel. Hace lo que la guía de adhesión pide a cualquier sistema (GUIA-ADHESION.md): declara su dato, lo refresca, lleva
// su registro de refrescos, reporta al pulso un resumen por cada minuto cerrado y publica su dirección de comprobación.
// Usa los ejemplos del protocolo tal como están en ejemplos/: aquí no hay otra implementación del acumulador.
import fs from "node:fs";
import http from "node:http";
import https from "node:https";
import os from "node:os";
import { AcumuladorDpm } from "./ejemplos/reportar.mjs";
import { comprobacion } from "./ejemplos/comprobacion.mjs";

const SISTEMA = process.env.DPM_SISTEMA ?? "sistema-ejemplo";
const DATO = "carga";
const PULSO = process.env.DPM_PULSO ?? "http://pulso:8787/dpm/v1";               // por dónde este sistema alcanza al pulso
const PULSO_PUBLICO = process.env.DPM_PULSO_PUBLICO ?? "http://localhost:8787";  // por dónde lo alcanza el navegador de la persona
const COMPROBACION_URL = process.env.DPM_COMPROBACION_URL ?? `https://sistema:8443/dpm/comprobacion/${DATO}`;
const LLAVE_ARCHIVO = process.env.DPM_LLAVE_ARCHIVO ?? "/del-sistema/llave";
const REGISTRO_ARCHIVO = process.env.DPM_REGISTRO_ARCHIVO ?? "/registro/refrescos.txt";
const CERT = process.env.DPM_CERT ?? "/del-sistema/sistema.crt", CERT_LLAVE = process.env.DPM_CERT_LLAVE ?? "/del-sistema/sistema.key";
const PUERTO = Number(process.env.PUERTO ?? 8080), PUERTO_HTTPS = Number(process.env.PUERTO_HTTPS ?? 8443);

// Reloj del refresco: cada cuánto este sistema vuelve a leer la fuente.
const REFRESCO_MS = 5_000;
// Reloj de la fuente: el kernel de Linux recalcula la carga cada LOAD_FREQ = 5·HZ + 1 tics (include/linux/sched/loadavg.h),
// es decir, entre 5.001 y 5.010 segundos según el HZ con que se compiló. Se declara la cota más lenta.
const RELOJ_FUENTE_MS = 5_010;

const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const bitacora = (...a) => console.log(new Date().toISOString(), ...a);

/** La lectura de la fuente: las tres cargas promedio (1, 5 y 15 minutos). En Linux, de /proc/loadavg; en otro sistema, de os.loadavg(). */
function leerFuente() {
  try {
    const [uno, cinco, quince] = fs.readFileSync("/proc/loadavg", "utf8").trim().split(/\s+/).map(Number);
    return { uno, cinco, quince, origen: "/proc/loadavg" };
  } catch {
    const [uno, cinco, quince] = os.loadavg().map((x) => Math.round(x * 100) / 100);
    return { uno, cinco, quince, origen: "os.loadavg()" };
  }
}

// ---- el registro de refrescos del sistema: de aquí salen el reporte y la cara pública ----
// Vive también en disco. Si el proceso se reinicia, la cara pública no puede olvidar lo que el sistema ya reportó: el pulso
// compararía una hora de reportes contra unos minutos de memoria y diría, con razón, que no coincide (BITACORA.md, 2026-12-03).
const RETENCION_MS = 2 * 60 * 60_000;
const registro = cargarRegistro();   // [{ instante: ms }], como lo espera ejemplos/comprobacion.mjs
let enDisco = true, agregadas = 0;

function cargarRegistro() {
  try {
    const corte = Date.now() - RETENCION_MS;
    const previos = fs.readFileSync(REGISTRO_ARCHIVO, "utf8").split("\n").map(Number).filter((t) => Number.isFinite(t) && t >= corte).map((instante) => ({ instante }));
    if (previos.length) bitacora(`registro de refrescos recuperado del disco: ${previos.length} de las últimas dos horas`);
    return previos;
  } catch { return []; }   // primer arranque: todavía no hay registro
}

/** Anota un refresco en el registro, en memoria y en disco. Cada 1,500 líneas el archivo se reescribe solo con lo retenido. */
function anotar(instante) {
  registro.push({ instante });
  while (registro.length && registro[0].instante < instante - RETENCION_MS) registro.shift();
  if (!enDisco) return;
  try {
    if (++agregadas >= 1500) {
      fs.writeFileSync(`${REGISTRO_ARCHIVO}.nuevo`, registro.map((r) => r.instante).join("\n") + "\n");
      fs.renameSync(`${REGISTRO_ARCHIVO}.nuevo`, REGISTRO_ARCHIVO); agregadas = 0;
    } else fs.appendFileSync(REGISTRO_ARCHIVO, `${instante}\n`);
  } catch (e) {
    enDisco = false;
    bitacora("el registro de refrescos no se pudo guardar en disco y sigue solo en memoria; tras un reinicio la cara pública no coincidirá:", String(e).slice(0, 120));
  }
}
let lectura = null;            // la última lectura entregada a las personas
let anterior = "";
let ultimoEnvio = null;        // { instante, estado } del último reporte al pulso

async function leerLlave() {
  for (;;) {
    try { const l = fs.readFileSync(LLAVE_ARCHIVO, "utf8").trim(); if (l) return l; } catch { /* todavía no la emiten */ }
    bitacora("esperando la llave de reporte en", LLAVE_ARCHIVO);
    await espera(2_000);
  }
}

/** §3 del pulso: antes de reportar, el dato se declara en el catálogo con sus relojes. */
async function declarar(llave) {
  const cuerpo = {
    nombre: "Carga de la máquina donde corre este pulso local",
    fuente: "kernel de Linux (/proc/loadavg)",
    fuente_tipo: "calendario",
    reloj_fuente_ms: RELOJ_FUENTE_MS,
    via: "consulta",
    url_comprobacion: COMPROBACION_URL,
    modo: "servido",              // se entrega tal como la fuente lo dio: no se almacena ni se coteja, así que no cuenta en el caudal
    ultima_verificacion: null,
  };
  for (;;) {
    try {
      const r = await fetch(`${PULSO}/datos/${SISTEMA}/${DATO}`, { method: "PUT", headers: { "content-type": "application/json", authorization: `Bearer ${llave}` }, body: JSON.stringify(cuerpo) });
      if (r.ok) { bitacora("dato declarado en el catálogo:", `${SISTEMA}/${DATO}`); return; }
      bitacora("el pulso no aceptó la declaración:", r.status, (await r.text()).slice(0, 200));
    } catch (e) { bitacora("el pulso aún no responde:", String(e).slice(0, 120)); }
    await espera(3_000);
  }
}

function refrescar(acumulador) {
  const ahora = Date.now();
  const l = leerFuente();
  const firma = `${l.uno}|${l.cinco}|${l.quince}`;
  const nuevas = firma === anterior ? 0 : 1;   // un refresco que no trajo nada reporta 0 y sigue siendo refresco (PULSO.md §4)
  anterior = firma;
  lectura = { ...l, leido: new Date(ahora).toISOString() };
  anotar(ahora);
  acumulador.refresco(DATO, { observaciones: nuevas, ahora });
}

async function reportar(acumulador) {
  try {
    const estado = await acumulador.enviarCerrados();
    if (estado !== null) { ultimoEnvio = { instante: new Date().toISOString(), estado }; bitacora("resumen del minuto enviado al pulso → HTTP", estado); }
  } catch (e) { bitacora("no se pudo enviar el resumen (se reintenta al siguiente minuto):", String(e).slice(0, 120)); }
}

// ---- lo que el sistema publica ----
const json = (res, estado, cuerpo) => { res.writeHead(estado, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "access-control-allow-origin": "*" }); res.end(JSON.stringify(cuerpo)); };

/** La cara pública de comprobación (PROTOCOLO.md §8 bis): lo mismo que se reporta, leído del registro propio. Va por https. */
async function atenderComprobacion(req, res) {
  if (req.method === "GET" && new URL(req.url, "https://x").pathname === `/dpm/comprobacion/${DATO}`) {
    const r = comprobacion(registro);
    res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(await r.text());
  } else json(res, 404, { detail: "no existe" });
}

/** Lo que ve la persona: el dato con sus tres relojes, declarados donde el dato se sirve (PROTOCOLO.md §3). */
function atenderPersonas(req, res) {
  const ruta = new URL(req.url, "http://x").pathname;
  if (req.method !== "GET") return json(res, 405, { detail: "solo lectura" });
  if (ruta === `/${DATO}.json`) {
    return json(res, 200, {
      sistema: SISTEMA, dato: DATO, lectura,
      relojes: { fuente_ms: RELOJ_FUENTE_MS, refresco_ms: REFRESCO_MS, ultima_verificacion: null },
      modo: "servido", ultimo_reporte_al_pulso: ultimoEnvio,
      pulso: { ficha: `${PULSO_PUBLICO}/dpm/v1/datos/${SISTEMA}/${DATO}`, estado: `${PULSO_PUBLICO}/dpm/v1/estado` },
    });
  }
  if (ruta === "/") return json(res, 200, { sistema: SISTEMA, dato: `/${DATO}.json`, comprobacion: COMPROBACION_URL, pulso: `${PULSO_PUBLICO}/dpm/v1/sistemas/${SISTEMA}` });
  return json(res, 404, { detail: "no existe" });
}

// ---- arranque ----
const llave = await leerLlave();
const acumulador = new AcumuladorDpm({ sistema: SISTEMA, llave, pulso: PULSO });
http.createServer(atenderPersonas).listen(PUERTO, () => bitacora(`dato en http://0.0.0.0:${PUERTO}/${DATO}.json`));
https.createServer({ cert: fs.readFileSync(CERT), key: fs.readFileSync(CERT_LLAVE) }, atenderComprobacion).listen(PUERTO_HTTPS, () => bitacora(`comprobación en https://0.0.0.0:${PUERTO_HTTPS}/dpm/comprobacion/${DATO}`));
await declarar(llave);

refrescar(acumulador);
setInterval(() => refrescar(acumulador), REFRESCO_MS);
// Una vez por minuto, dos segundos después de que cierra, se manda el resumen del minuto que acaba de cerrar.
(async function cadaMinuto() {
  for (;;) {
    const ahora = Date.now();
    await espera(60_000 - (ahora % 60_000) + 2_000);
    await reportar(acumulador);
  }
})();

for (const s of ["SIGTERM", "SIGINT"]) process.on(s, () => { bitacora("sistema detenido: deja de refrescar y de reportar"); process.exit(0); });
