// El tablero del pulso local: una sola página que lee, desde el navegador, la ficha pública del dato en el pulso y lo que
// entrega el sistema de ejemplo. Vive aparte del sistema a propósito: si detienes el sistema para ver caer la clase, el
// tablero sigue abierto y lo muestra.
import fs from "node:fs";
import http from "node:http";

const PUERTO = Number(process.env.PUERTO ?? 8088);
const valores = {
  __PULSO__: process.env.DPM_PULSO_PUBLICO ?? "http://localhost:8787",
  __SISTEMA_URL__: process.env.DPM_SISTEMA_PUBLICO ?? "http://localhost:8080",
  __SISTEMA__: process.env.DPM_SISTEMA ?? "sistema-ejemplo",
  __DATO__: "carga",
};
const pagina = () => Object.entries(valores).reduce((html, [k, v]) => html.replaceAll(k, v), fs.readFileSync(new URL("./tablero.html", import.meta.url), "utf8"));

http.createServer((req, res) => {
  const ruta = new URL(req.url, "http://x").pathname;
  if (req.method === "GET" && (ruta === "/" || ruta === "/index.html")) { res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }); return res.end(pagina()); }
  res.writeHead(404, { "content-type": "text/plain; charset=utf-8" }); res.end("no existe\n");
}).listen(PUERTO, () => console.log(`tablero en http://0.0.0.0:${PUERTO}`));

for (const s of ["SIGTERM", "SIGINT"]) process.on(s, () => process.exit(0));
