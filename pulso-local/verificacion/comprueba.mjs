// Comprobación del pulso local. Sin dependencias (Node 18 o posterior).
//
//   node pulso-local/verificacion/comprueba.mjs                      arranque: el pulso responde, acepta el primer resumen
//                                                                    y lee por https la cara pública del sistema
//   node pulso-local/verificacion/comprueba.mjs --clase DPM --plazo 68
//                                                                    espera a que el pulso le dé esa clase al dato
//
// No acelera nada: espera lo que el protocolo tarda. Sale con 0 si lo comprobado ocurrió y con 1 si no, diciendo qué vio.
const PULSO = process.env.DPM_PULSO_PUBLICO ?? `http://localhost:${process.env.PULSO_PUERTO ?? 8787}`;
const SISTEMA = process.env.DPM_SISTEMA ?? "sistema-ejemplo";
const DATO = "carga";
const args = process.argv.slice(2);
const opcion = (nombre) => { const i = args.indexOf(nombre); return i >= 0 ? args[i + 1] : undefined; };

const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const ahora = () => new Date().toISOString().slice(11, 19) + " UTC";
const dice = (...a) => console.log(ahora(), "·", ...a);
const leer = async (ruta) => { const r = await fetch(`${PULSO}/dpm/v1/${ruta}`, { cache: "no-store", signal: AbortSignal.timeout(10_000) }); if (!r.ok) throw new Error(`HTTP ${r.status} en ${ruta}`); return r.json(); };

/** Repite `prueba` hasta que devuelva algo o venza el plazo. Si vence, falla diciendo lo último que se vio. */
async function hasta(que, minutos, prueba) {
  const limite = Date.now() + minutos * 60_000; let visto = "nada";
  for (;;) {
    try { const r = await prueba(); if (r.listo) return r.valor; visto = r.visto; } catch (e) { visto = String(e.message ?? e).slice(0, 120); }
    if (Date.now() > limite) { console.error(`${ahora()} · NO OCURRIÓ en ${minutos} min: ${que}. Lo último que se vio: ${visto}`); process.exit(1); }
    await espera(5_000);
  }
}

async function arranque() {
  const estado = await hasta("el pulso responde", 5, async () => ({ listo: true, valor: await leer("estado") }));
  dice(`el pulso responde en ${PULSO}: protocolo ${estado.protocolo.version}`);

  const sistema = await hasta(`el sistema ${SISTEMA} queda registrado y su dato declarado`, 3, async () => {
    const s = await leer(`sistemas/${SISTEMA}`); const d = s.datos.find((x) => x.dato === DATO);
    return d ? { listo: true, valor: s } : { visto: `sistema registrado, sin el dato ${DATO}` };
  });
  const dato = sistema.datos.find((x) => x.dato === DATO);
  dice(`sistema registrado con adhesión ${sistema.estado}; dato declarado a las ${dato.declarado_en.slice(11, 19)}, clase «${dato.clase}», cota de la fuente ${dato.relojes.fuente_ms} ms`);
  if (sistema.estado !== "declarada") { console.error("un sistema recién registrado debe estar en adhesión declarada"); process.exit(1); }
  if (dato.clase !== "sin-ventana") { console.error(`un dato recién declarado debe estar «sin ventana», y está «${dato.clase}»`); process.exit(1); }
  if (!/^https:\/\//.test(dato.comprobacion.url ?? "")) { console.error("la dirección de comprobación del dato debe ser https"); process.exit(1); }

  const reporte = await hasta("el pulso recibe el primer resumen por minuto", 3, async () => {
    const s = await leer(`sistemas/${SISTEMA}`); return s.ultimo_reporte ? { listo: true, valor: s.ultimo_reporte } : { visto: "ultimo_reporte vacío" };
  });
  dice(`primer resumen por minuto recibido por el pulso a las ${reporte.slice(11, 19)}`);

  // El pulso consulta la cara pública en los minutos múltiplos de diez: hasta once minutos de espera.
  const c = await hasta("el pulso consulta por https la cara pública del sistema", 12, async () => {
    const lista = (await leer(`datos/${SISTEMA}/${DATO}/comprobaciones`)).comprobaciones ?? [];
    return lista.length ? { listo: true, valor: lista[0] } : { visto: "ninguna comprobación todavía" };
  });
  if (c.refrescos_hora_vistos === null || c.resultado === "sin-respuesta") {
    console.error(`${ahora()} · el pulso no pudo leer la cara pública del sistema: ${c.resultado} · ${c.detalle}`); process.exit(1);
  }
  dice(`comprobación de las ${c.instante.slice(11, 16)}: el pulso leyó la cara pública por https (${c.refrescos_hora_vistos} refrescos vistos, ${c.refrescos_hora_reportados} reportados) → ${c.resultado}`);
  if (c.resultado === "no-coincide") dice("«no coincide» es lo esperado en los primeros minutos de vida de un dato (pulso-local/README.md, «Qué verás, y cuándo»)");
  dice("arranque comprobado");
}

async function clase(esperada, minutos) {
  const d = await hasta(`el pulso fija la clase «${esperada}»`, minutos, async () => {
    const x = await leer(`datos/${SISTEMA}/${DATO}`); return x.clase === esperada ? { listo: true, valor: x } : { visto: `clase «${x.clase}», evaluado ${x.instante_evaluado}` };
  });
  dice(`clase «${d.clase}» desde ${d.clase_desde}, W = ${d.relojes.refresco_peor_intervalo_ms} ms, evaluado ${d.instante_evaluado} a las ${d.evaluado_en.slice(11, 19)}`);
  const historial = (await leer(`datos/${SISTEMA}/${DATO}/historial`)).clases;
  for (const k of historial) dice(`  historial: ${k.desde} · ${k.clase} · W = ${k.w_ms} ms`);
  const w = d.relojes.refresco_peor_intervalo_ms;
  if (esperada === "DPM" && !(w !== null && w <= 60_000)) { console.error("clase DPM con un peor intervalo mayor a 60 segundos"); process.exit(1); }
  if (esperada === "fuera-de-clase" && !(w !== null && w > 60_000)) { console.error("fuera de clase sin un peor intervalo mayor a 60 segundos"); process.exit(1); }
}

if (opcion("--clase")) await clase(opcion("--clase"), Number(opcion("--plazo") ?? 70));
else await arranque();
