// Alta del sistema de ejemplo en el pulso local.
//
// En producción, la llave de reporte la emite un administrador del Observatorio (PULSO.md §2). Aquí el pulso es tuyo: este
// paso entra con el administrador local que se creó al arrancar, registra el sistema con adhesión declarada y deja su llave
// donde el sistema la lee. La llave se muestra una sola vez y el pulso guarda únicamente su hash; por eso, si el sistema ya
// existe (un arranque posterior), se emite una llave nueva, que invalida la anterior.
import fs from "node:fs";

const API = process.env.DPM_API ?? "http://pulso:8787";
const SISTEMA = process.env.DPM_SISTEMA ?? "sistema-ejemplo";
const ADMIN = process.env.DPM_ADMIN ?? "observatorio-local";
const CLAVE_ARCHIVO = process.env.DPM_ADMIN_CLAVE_ARCHIVO ?? "/del-pulso/clave-admin";
const LLAVE_ARCHIVO = process.env.DPM_LLAVE_ARCHIVO ?? "/del-sistema/llave";
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const fechaMx = () => new Date(Date.now() - 6 * 60 * 60_000).toISOString().slice(0, 10); // America/Mexico_City es UTC−6 todo el año

for (;;) {
  try { if ((await fetch(`${API}/dpm/v1/estado`)).ok) break; } catch { /* el pulso sigue arrancando */ }
  console.log("esperando al pulso en", API); await espera(2_000);
}

const entrada = await fetch(`${API}/api/v1/auth/token`, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ username: ADMIN, password: fs.readFileSync(CLAVE_ARCHIVO, "utf8").trim() }) });
if (!entrada.ok) { console.error("el administrador local no pudo entrar:", entrada.status, await entrada.text()); process.exit(1); }
const admin = { "content-type": "application/json", authorization: `Bearer ${(await entrada.json()).access_token}` };

let r = await fetch(`${API}/dpm/v1/sistemas`, { method: "POST", headers: admin, body: JSON.stringify({ sistema: SISTEMA, nombre: "Sistema de ejemplo del pulso local", operador: "quien levantó este pulso local", url: null, adhesion_declarada: fechaMx() }) });
const yaExistia = r.status === 409;
if (yaExistia) r = await fetch(`${API}/dpm/v1/sistemas/${SISTEMA}/llave`, { method: "POST", headers: admin });
if (r.status !== 201) { console.error("no se pudo emitir la llave:", r.status, await r.text()); process.exit(1); }
fs.writeFileSync(LLAVE_ARCHIVO, (await r.json()).llave + "\n", { mode: 0o600 });
console.log(yaExistia
  ? `el sistema ${SISTEMA} ya estaba registrado: se emitió una llave nueva, que invalida la anterior, y quedó en ${LLAVE_ARCHIVO}`
  : `sistema ${SISTEMA} registrado con adhesión declarada; su llave de reporte quedó en ${LLAVE_ARCHIVO}`);
