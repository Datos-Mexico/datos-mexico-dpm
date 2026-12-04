#!/bin/sh
# Arranque del pulso local: secretos de este equipo, base local con el esquema de producción, administrador local,
# reloj por minuto y el worker.
set -eu

ESTADO=/estado          # volumen: la base local del pulso (persiste entre arranques)
PROPIO=/del-pulso       # volumen: secretos que solo conoce este pulso
AUTORIDAD=/autoridad    # volumen: el certificado de la autoridad local (solo lectura)

# 1. Secretos de este equipo. Se generan la primera vez y nunca salen del volumen.
[ -s "$PROPIO/secret-key" ]  || node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('hex'))" > "$PROPIO/secret-key"
[ -s "$PROPIO/clave-admin" ] || node -e "process.stdout.write(require('node:crypto').randomBytes(24).toString('base64url'))" > "$PROPIO/clave-admin"
chmod 600 "$PROPIO/secret-key" "$PROPIO/clave-admin"
printf 'SECRET_KEY=%s\n' "$(cat "$PROPIO/secret-key")" > .dev.vars

# 2. La base del pulso, con el esquema de la API en el commit fijado (api/src/dpm). schema.sql es idempotente; la migración
#    0.5 agrega columnas y solo puede aplicarse una vez, así que queda anotada en el volumen.
d1() { npx wrangler d1 execute "$1" --local --persist-to "$ESTADO" "$2" "$3" >/dev/null; }
d1 datosmexico-api-dpm --file api/src/dpm/schema.sql
if [ ! -f "$ESTADO/migracion-0.5-aplicada" ]; then
  d1 datosmexico-api-dpm --file api/src/dpm/schema_0_5.sql
  echo "$API_COMMIT" > "$ESTADO/migracion-0.5-aplicada"
fi

# 3. El administrador local (el papel del Observatorio: registrar sistemas y emitir llaves).
node admin-local.mjs "$PROPIO/clave-admin" > /tmp/admin-local.sql
d1 datosmexico-api-plataforma --file /tmp/admin-local.sql
rm -f /tmp/admin-local.sql

# 4. La autoridad local: con ella el pulso puede leer por https la cara pública del sistema de ejemplo, como exige el protocolo.
if [ -s "$AUTORIDAD/ca.crt" ]; then export NODE_EXTRA_CA_CERTS="$AUTORIDAD/ca.crt"; fi

echo "pulso local · Protocolo DPM · API en el commit $API_COMMIT"

# 5. El reloj por minuto, y el worker.
node reloj.mjs &
exec npx wrangler dev --local --ip 0.0.0.0 --port 8787 --persist-to "$ESTADO" --show-interactive-dev-session=false
