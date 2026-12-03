# Lo que no es el pulso: el sistema de ejemplo, su alta, su tablero y los certificados locales. Una sola imagen, sin
# dependencias fuera de Node y openssl. El sistema usa los ejemplos del protocolo (ejemplos/) tal como están en el repositorio.
FROM node:22-bookworm-slim

RUN apt-get update \
 && apt-get install -y --no-install-recommends openssl \
 && rm -rf /var/lib/apt/lists/* \
 && mkdir -p /sistema /autoridad /del-sistema /registro \
 && chown -R node:node /sistema /autoridad /del-sistema /registro

USER node
WORKDIR /sistema
COPY --chown=node:node pulso-local/sistema/sistema.mjs pulso-local/sistema/alta.mjs pulso-local/sistema/tablero.mjs pulso-local/sistema/tablero.html pulso-local/sistema/certificados.sh ./
COPY --chown=node:node ejemplos/reportar.mjs ejemplos/comprobacion.mjs ./ejemplos/

CMD ["node", "sistema.mjs"]
