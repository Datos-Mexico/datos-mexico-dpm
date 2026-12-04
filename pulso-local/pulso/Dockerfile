# El pulso del Protocolo DPM en tu máquina.
#
# No es una reimplementación: es el worker de la API del Observatorio (github.com/Datos-Mexico/datos-mexico-api), el mismo
# que corre en api.datosmexico.org, fijado por commit y ejecutado con el entorno local de Cloudflare (wrangler dev, workerd).
# Lo único propio de este directorio es entrada.ts (el disparador programado), el reloj que lo dispara cada minuto y el
# arranque que crea la base local.
FROM node:22-bookworm-slim

# El commit de la API con el que se construye el pulso. Cambiarlo es cambiar de versión del pulso: se hace a propósito.
ARG API_COMMIT=b4a180d1fa6fdcd0a4808548ccd2bdab677ba8dc
ARG API_REPO=https://github.com/Datos-Mexico/datos-mexico-api

RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates curl \
 && rm -rf /var/lib/apt/lists/* \
 && mkdir -p /pulso/api /estado /del-pulso \
 && chown -R node:node /pulso /estado /del-pulso

USER node
WORKDIR /pulso
ENV CI=true WRANGLER_SEND_METRICS=false API_COMMIT=${API_COMMIT}

RUN curl -fsSL "${API_REPO}/archive/${API_COMMIT}.tar.gz" | tar -xz --strip-components=1 -C api \
 && cd api && npm ci --no-audit --no-fund

COPY --chown=node:node entrada.ts genera-config.mjs admin-local.mjs reloj.mjs arranque.sh ./
RUN node genera-config.mjs api/wrangler.jsonc > wrangler.jsonc \
 && ln -s api/node_modules node_modules \
 && chmod +x arranque.sh

EXPOSE 8787
HEALTHCHECK --interval=5s --timeout=5s --start-period=30s --retries=30 \
  CMD node -e "fetch('http://127.0.0.1:8787/dpm/v1/estado').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["./arranque.sh"]
