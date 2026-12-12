// Vigilancia externa del pulso del Protocolo DPM. Corre desde GitHub Actions, fuera de Cloudflare, y abre (o cierra) un
// issue en este repositorio. Está programada cada diez minutos, pero GitHub corre los flujos programados cuando tiene lugar:
// medido en diciembre de 2026, una vez cada nueve horas (mediana de 40 corridas). Es la red de fuera; el aviso en minutos
// lo da el propio pulso por correo (datos-mexico-api, src/dpm/avisos.ts).
// Qué vigila:
//   1. que el pulso responda y que haya evaluado clases hace menos de doce minutos (evalúa cada minuto con cinco de gracia);
//   2. que la cara pública de cada dato coincida con lo que su sistema reporta: un dato con tres comprobaciones seguidas
//      sin coincidir es una falla (así salió de clase la emisión de BPM Stream el 12-dic-2026, siete horas sin que nadie
//      lo viera).
// Qué NO vigila: que un dato esté o no en clase; eso lo decide su reloj y lo dice el pulso.
//   node tools/vigilancia.mjs            → imprime el diagnóstico y sale con 1 si hay falla
//   GITHUB_TOKEN + GITHUB_REPOSITORY     → además abre/cierra el issue «vigilancia»
const ESTADO = process.env.DPM_ESTADO_URL ?? "https://api.datosmexico.org/dpm/v1/estado";
const MAX_EDAD_MIN = Number(process.env.DPM_MAX_EDAD_MIN ?? 12);
const ETIQUETA = "vigilancia";
const FALLAS_SEGUIDAS = 3; // las mismas que le quitan la clase a un dato (PULSO.md §7 bis)

async function diagnosticar() {
  const ahora = new Date(); const fallas = []; let e = null;
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 15_000);
    const r = await fetch(ESTADO, { signal: ctl.signal, headers: { accept: "application/json", "user-agent": "vigilancia-dpm (github actions)" } }).finally(() => clearTimeout(t));
    if (!r.ok) fallas.push(`el pulso respondió ${r.status}`);
    else e = await r.json();
  } catch (err) { fallas.push(`el pulso no respondió: ${String(err).slice(0, 120)}`); }
  if (e) {
    if (!e.instante_evaluado) fallas.push("el pulso nunca ha evaluado clases");
    else {
      const edadMin = (ahora.getTime() - Date.parse(e.instante_evaluado)) / 60_000;
      if (!(edadMin <= MAX_EDAD_MIN)) fallas.push(`última evaluación de clases hace ${Math.round(edadMin)} min (máximo ${MAX_EDAD_MIN})`);
    }
    if (!e.calculado_en || Math.abs(ahora.getTime() - Date.parse(e.calculado_en)) > 10 * 60_000) fallas.push(`calculado_en incoherente: ${e.calculado_en}`);
  }
  // La cara pública de cada dato: solo se miran a fondo los que no coincidieron en su última comprobación.
  const sinCoincidir = [];
  for (const sis of e?.sistemas ?? []) for (const d of sis.datos ?? []) {
    const ultima = d.comprobacion?.ultima;
    if (!ultima || ultima.resultado === "coincide") continue;
    try {
      const r = await fetch(`${ESTADO.replace(/\/estado$/, "")}/datos/${sis.sistema}/${d.dato}/comprobaciones?limit=100`, { signal: AbortSignal.timeout(15_000), headers: { accept: "application/json", "user-agent": "vigilancia-dpm (github actions)" } });
      const lista = r.ok ? ((await r.json()).comprobaciones ?? []) : [];
      const racha = []; for (const c of lista) { if (c.resultado === "coincide") break; racha.push(c); }
      if (racha.length >= FALLAS_SEGUIDAS) {
        sinCoincidir.push(`${sis.sistema}/${d.dato}`);
        fallas.push(`${sis.sistema}/${d.dato}: su cara pública lleva ${racha.length}${racha.length === lista.length ? " o más" : ""} comprobaciones sin coincidir, desde ${racha.at(-1).instante.slice(0, 16)}Z (clase: ${d.clase}). ${String(ultima.detalle ?? "").slice(0, 200)}`);
      }
    } catch (err) { fallas.push(`${sis.sistema}/${d.dato}: no coincide y no se pudieron leer sus comprobaciones (${String(err).slice(0, 80)})`); }
  }
  const sistemas = (e?.sistemas ?? []).map((s) => `${s.sistema}: ${s.estado}, último reporte ${s.ultimo_reporte ?? "nunca"}, ${s.dias_reportados_7}/7 días`);
  return { ok: fallas.length === 0, fallas, sinCoincidir, delPulso: fallas.length - sinCoincidir.length, sistemas, version: e?.protocolo?.version ?? null, instante_evaluado: e?.instante_evaluado ?? null, ahora: ahora.toISOString() };
}

async function gh(ruta, init = {}) {
  const repo = process.env.GITHUB_REPOSITORY; const token = process.env.GITHUB_TOKEN;
  const r = await fetch(`https://api.github.com/repos/${repo}${ruta}`, { ...init, headers: { authorization: `Bearer ${token}`, accept: "application/vnd.github+json", "content-type": "application/json", "user-agent": "vigilancia-dpm", ...(init.headers ?? {}) } });
  if (!r.ok && r.status !== 404) throw new Error(`GitHub ${r.status} en ${ruta}`);
  return r.status === 204 ? null : r.json();
}

const d = await diagnosticar();
console.log(JSON.stringify(d, null, 1));
if (process.env.GITHUB_TOKEN && process.env.GITHUB_REPOSITORY) {
  const abiertos = await gh(`/issues?state=open&labels=${ETIQUETA}&per_page=5`);
  const issue = Array.isArray(abiertos) ? abiertos[0] : null;
  // La huella dice QUÉ falla, sin horas: mientras sea la misma no se repite el comentario en cada corrida.
  const huella = `<!-- huella: ${d.delPulso > 0 ? "pulso" : ""}|${[...d.sinCoincidir].sort().join(",")} -->`;
  const cuerpo = `**${d.ahora}**\n\n${d.ok ? "El pulso responde y evalúa, y la cara pública de cada dato coincide." : d.fallas.map((f) => `- ${f}`).join("\n")}\n\nÚltima evaluación de clases: ${d.instante_evaluado ?? "nunca"} · protocolo ${d.version ?? "?"}\n\nSistemas:\n${d.sistemas.map((s) => `- ${s}`).join("\n")}\n\nVigilancia externa desde GitHub Actions (tools/vigilancia.mjs). El estado vivo: ${ESTADO}\n\n${huella}`;
  const titulo = d.delPulso > 0 ? `Vigilancia: el pulso no está evaluando (${d.ahora.slice(0, 16)}Z)` : `Vigilancia: ${d.sinCoincidir.length === 1 ? `${d.sinCoincidir[0]} dejó de coincidir` : `${d.sinCoincidir.length} datos dejaron de coincidir`} (${d.ahora.slice(0, 16)}Z)`;
  if (!d.ok && !issue) {
    await gh("/issues", { method: "POST", body: JSON.stringify({ title: titulo, body: cuerpo, labels: [ETIQUETA] }) });
    console.log("issue abierto");
  } else if (!d.ok && issue) {
    const comentarios = await gh(`/issues/${issue.number}/comments?per_page=100`);
    const ultimo = Array.isArray(comentarios) && comentarios.length ? comentarios.at(-1).body : issue.body;
    if (String(ultimo ?? "").includes(huella)) console.log(`issue #${issue.number}: sigue igual, sin comentario nuevo`);
    else { await gh(`/issues/${issue.number}/comments`, { method: "POST", body: JSON.stringify({ body: `Cambió lo que falla.\n\n${cuerpo}` }) }); console.log(`issue #${issue.number} actualizado`); }
  } else if (d.ok && issue) {
    await gh(`/issues/${issue.number}/comments`, { method: "POST", body: JSON.stringify({ body: `Recuperado.\n\n${cuerpo}` }) });
    await gh(`/issues/${issue.number}`, { method: "PATCH", body: JSON.stringify({ state: "closed" }) });
    console.log(`issue #${issue.number} cerrado`);
  }
}
process.exit(d.ok ? 0 : 1);
