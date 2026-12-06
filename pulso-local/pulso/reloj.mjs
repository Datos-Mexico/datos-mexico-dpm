// El reloj del pulso local.
// En producción, Cloudflare dispara el worker al inicio de cada minuto (cron "* * * * *" en el wrangler.jsonc de la API).
// El entorno local no dispara crons por su cuenta: este proceso lo hace, con la hora exacta del minuto, por la ruta de
// eventos programados de wrangler dev. Así el ciclo del pulso corre con el mismo reloj que en producción: comprobación de
// cara pública en los minutos múltiplos de diez, clases cada minuto y estados de adhesión al minuto cinco de cada hora.
const BASE = process.env.PULSO_BASE ?? "http://127.0.0.1:8787";
const CRON = "* * * * *";
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
let fallas = 0;

for (;;) {
  await espera(60_000 - (Date.now() % 60_000));
  const minuto = Math.round(Date.now() / 60_000) * 60_000;
  try {
    const r = await fetch(`${BASE}/cdn-cgi/local/scheduled?cron=${encodeURIComponent(CRON)}&time=${minuto}&format=json`, { signal: AbortSignal.timeout(55_000) });
    const cuerpo = await r.text();
    if (!r.ok || !/"outcome"\s*:\s*"ok"/.test(cuerpo)) throw new Error(`HTTP ${r.status} ${cuerpo.slice(0, 120)}`);
    fallas = 0;
  } catch (e) {
    fallas++;
    // Los primeros segundos el pulso aún está arrancando; después de eso, una falla del reloj es un minuto sin evaluar y se dice.
    if (fallas > 1) console.error(`reloj: el minuto ${new Date(minuto).toISOString()} no se evaluó (${String(e).slice(0, 160)})`);
  }
}
