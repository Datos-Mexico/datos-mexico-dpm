// Deriva la configuración local del pulso a partir del wrangler.jsonc de la API en el commit fijado, para que los bindings
// del pulso local sean siempre los del código que corre. Se queda con lo que el worker necesita para arrancar (bases D1,
// bucket R2, límites, Durable Object y el cron por minuto) y deja fuera lo que es de producción (dominio, rutas, identificadores).
import fs from "node:fs";

/** Quita comentarios y comas finales de un JSONC sin tocar el contenido de las cadenas. */
function sinComentarios(texto) {
  let salida = "", i = 0, enCadena = false;
  while (i < texto.length) {
    const c = texto[i], d = texto[i + 1];
    if (enCadena) { salida += c; if (c === "\\") { salida += d ?? ""; i += 2; continue; } if (c === '"') enCadena = false; i++; continue; }
    if (c === '"') { enCadena = true; salida += c; i++; continue; }
    if (c === "/" && d === "/") { while (i < texto.length && texto[i] !== "\n") i++; continue; }
    if (c === "/" && d === "*") { i += 2; while (i < texto.length && !(texto[i] === "*" && texto[i + 1] === "/")) i++; i += 2; continue; }
    salida += c; i++;
  }
  return salida.replace(/,(\s*[}\]])/g, "$1");
}

const origen = JSON.parse(sinComentarios(fs.readFileSync(process.argv[2], "utf8")));
const local = {
  name: "pulso-dpm-local",
  main: "entrada.ts",
  compatibility_date: origen.compatibility_date,
  compatibility_flags: origen.compatibility_flags,
  triggers: origen.triggers,
  ratelimits: origen.ratelimits,
  durable_objects: origen.durable_objects,
  migrations: origen.migrations,
  r2_buckets: (origen.r2_buckets ?? []).map((b) => ({ binding: b.binding, bucket_name: "pulso-local" })),
  // Las mismas bases que en producción, vacías salvo la del pulso y la del administrador local: los identificadores son de relleno.
  d1_databases: (origen.d1_databases ?? []).map((d, i) => ({ binding: d.binding, database_name: d.database_name, database_id: `00000000-0000-0000-0000-${String(i).padStart(12, "0")}` })),
};
if (!local.d1_databases.some((d) => d.binding === "DB_DPM")) { console.error("el wrangler.jsonc de la API no declara DB_DPM: este commit no trae el pulso"); process.exit(1); }
process.stdout.write(JSON.stringify(local, null, 2) + "\n");
