// Pulso local: el mismo worker de la API de producción con un solo cambio, el disparador programado.
// En producción, cada minuto corren además las fuentes en vivo del Observatorio (clima, sismos, focos, bicicletas, vuelos,
// barcos), que piden datos a terceros; aquí corre únicamente el ciclo del pulso (PULSO.md §7, §7 bis y §8), con la misma
// función y el mismo reloj.
import api from "./api/src/index";
import type { Env } from "./api/src/index";
import { cicloPulso } from "./api/src/dpm/evaluacion";

// Lo que la API exporta con nombre son sus objetos durables (la entrega en vivo del clima, de las aeronaves y de los vuelos):
// el worker los necesita exportados para arrancar, sean los que sean en el commit fijado.
export * from "./api/src/index";

export default {
  fetch: api.fetch,
  scheduled(ev: ScheduledController, env: Env, ctx: ExecutionContext) {
    const ahora = new Date(ev.scheduledTime);
    ctx.waitUntil(cicloPulso(env, ahora).then((r) => console.log("pulso DPM", JSON.stringify(r))).catch((e) => console.error("pulso DPM", e)));
  },
};
