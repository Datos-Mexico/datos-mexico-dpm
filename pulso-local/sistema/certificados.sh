#!/bin/sh
# Autoridad y certificado locales para la cara pública del sistema de ejemplo.
#
# El protocolo exige que la dirección de comprobación de un dato sea https (PULSO.md §3 y §7 bis), y el pulso local corre el
# código de producción sin relajar esa regla. Por eso el sistema de ejemplo sirve su cara pública por https con un
# certificado firmado por una autoridad que existe solo en este equipo; el pulso confía en ella porque recibe su certificado
# (nunca su llave). La llave de la autoridad se borra al terminar de firmar: nadie puede emitir más certificados con ella.
set -eu
AUTORIDAD=/autoridad
SISTEMA=/del-sistema

if [ -s "$AUTORIDAD/ca.crt" ] && [ -s "$SISTEMA/sistema.crt" ] && [ -s "$SISTEMA/sistema.key" ] \
   && openssl verify -CAfile "$AUTORIDAD/ca.crt" "$SISTEMA/sistema.crt" >/dev/null 2>&1 \
   && openssl x509 -in "$SISTEMA/sistema.crt" -noout -checkend 2592000 >/dev/null 2>&1; then
  echo "la autoridad local y el certificado del sistema ya existen y siguen vigentes"
  exit 0
fi

T=$(mktemp -d)
openssl req -x509 -newkey rsa:2048 -nodes -days 365 -keyout "$T/ca.key" -out "$AUTORIDAD/ca.crt" \
  -subj "/O=Pulso local del Protocolo DPM/CN=Autoridad de este equipo" 2>/dev/null
openssl req -newkey rsa:2048 -nodes -keyout "$SISTEMA/sistema.key" -out "$T/sistema.csr" -subj "/CN=sistema" 2>/dev/null
printf 'subjectAltName=DNS:sistema\nbasicConstraints=CA:FALSE\nkeyUsage=digitalSignature,keyEncipherment\nextendedKeyUsage=serverAuth\n' > "$T/ext"
openssl x509 -req -in "$T/sistema.csr" -CA "$AUTORIDAD/ca.crt" -CAkey "$T/ca.key" -CAcreateserial -days 365 \
  -extfile "$T/ext" -out "$SISTEMA/sistema.crt" 2>/dev/null
chmod 600 "$SISTEMA/sistema.key"
rm -rf "$T"
echo "autoridad local creada; certificado del sistema emitido para https://sistema (vigencia: 365 días)"
