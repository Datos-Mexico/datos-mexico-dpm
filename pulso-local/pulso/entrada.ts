// Pulso local: el mismo worker de la API de producción con un solo cambio, el disparador programado.
// En producción, cada minuto corre además la custodia del clima, la sonda de sismos y las mallas de pronóstico, que piden
// datos a terceros; aquí corre únicamente el ciclo del pulso (PULSO.md §7, §7 bis y §8), con la misma función y el mismo reloj.
import api, { ClimaEnVivo } from "./api/src/index";
import type { Env } from "./api/src/index";
import { cicloPulso } from "./api/src/dpm/evaluacion";

export { ClimaEnVivo };

export default {
  fetch: api.fetch,
  scheduled(ev: ScheduledController, env: Env, ctx: ExecutionContext) {
    const ahora = new Date(ev.scheduledTime);
    ctx.waitUntil(cicloPulso(env, ahora).then((r) => console.log("pulso DPM", JSON.stringify(r))).catch((e) => console.error("pulso DPM", e)));
  },
};
