# Registro de sistemas adheridos

Registro público de los sistemas adheridos al Protocolo DPM. Una fila por
sistema; una ficha por sistema en `fichas/`, hecha con la plantilla de
`plantillas/ficha-de-sistema.md`.

El estado de adhesión sigue el §8 del `PROTOCOLO.md`: **declarada** (ficha
registrada, sin reportes al pulso) o **verificada** (el pulso recibe reportes y
calcula las clases por reloj). Mientras un sistema está en estado declarado, la
columna «Datos en clase» dice lo que el operador declara y se marca *por
medir*. Solo el pulso la confirma.

Las cadencias mayores a un minuto se anotan en palabras, en la ficha de cada
sistema, y no aparecen en esta tabla.

## Sistemas

| Sistema | Operador | Adhesión | Estado | Datos en clase (DPM · DPS · DPMS) | Modo | Usuarios diarios | Ficha |
|---|---|---|---|---|---|---|---|
| Datos México · datosmexico.org y api.datosmexico.org | Observatorio Datos México | 2026-10-31 | verificada (desde el 2026-11-07, según el pulso) | `clima-entrega` (entrega en vivo del clima a las páginas abiertas, desde el 2026-11-09), DPS, y `ecobici-estaciones` (bicicletas de ECOBICI, desde el 2026-12-07) y `asistentes-lecturas` (lecturas de asistentes de inteligencia artificial a nombre de una persona, desde el 2026-12-08), DPM, en la lectura del pulso del 2026-12-09 a las 02:59 UTC. Fuera de clase: `clima-estaciones`, `clima-capitales`, `sismos-ssn`, `focos-calor`, `aeronaves-dia`, `barcos-veracruz`, `barcos-radar-veracruz`, `vuelos-aicm` (el tablero de vuelos del aeropuerto de la Ciudad de México, desde el 2026-12-08) y `vuelos-asur-entrega` (los despegues y aterrizajes que anuncian los nueve aeropuertos de ASUR, entregados a quien mira el mapa de vuelos, desde el 2026-12-09). Sin ventana: `aeronaves-entrega` (declarado y apagado) | custodiado | desde el 2026-12-08: personas distintas que recibieron un dato en clase desde una página del observatorio, con una huella del día que se borra al cerrarlo (método en la ficha); el primer día completo es el 2026-12-09 | [ficha](fichas/datos-mexico.md) |
| ReparaCDMX · reparacdmx.com | David Fernando Ávila Díaz | 2026-10-31 | verificada (desde el 2026-11-07, según el pulso) | `bandeja` (bandeja de mensajes), en DPM en la lectura del pulso del 2026-12-03 a las 19:50 UTC. A esa hora, fuera de clase: `chat-app`, `conversacion`, `ofertas`, `reportes` y `respuesta-cliente`; sin ventana: `despacho`. Fuentes por evento (regla en 0.3); reporta al pulso desde el 2026-10-31 | custodiado | contable desde 2026-06-09; se reporta a diario desde 2026-11-01 | [ficha](fichas/reparacdmx.md) |
| INDEPAR · indeparmx.org | David Fernando Ávila Díaz | 2026-10-31 | declarada; reporta cada día desde el 2026-12-10 y el pulso la pasa a verificada tras siete días completos con reporte | ninguno: sus datos son mensuales o anuales. `sar-vigencia` (hasta qué mes llega lo publicado y hasta cuál su fuente, consultado una vez al día) queda fuera de clase por su fuente mensual; cada publicación se reporta además como ingesta | custodiado | analítica agregada desde 2026-10-06; sin reporte al pulso | [ficha](fichas/indepar.md) |
| BPM Stream · bpm-stream.com | David Fernando Ávila Díaz | 2026-10-31 | declarada; reporta cada día desde el 2026-12-09 y el pulso la pasa a verificada tras siete días completos con reporte | `latidos-en-vivo` (el pulso de quienes comparten al oír un set, por vía de entrega): DPM según el pulso desde el 2026-12-10 01:48 UTC. `emision-en-vivo` (lo que suena ahora en cada canal: los golpes del set en su instante, contados por cada pantalla que lo tiene sonando; el set es una grabación y no aporta observaciones): DPS según el pulso desde el 2026-12-10 01:42 UTC. Los dos conservan la clase de su última hora con entregas y publican su toma. Fuera de clase: la agenda (`agenda-eventos`), que se refresca una vez al día por acción programada y reporta cada corrida buena en su minuto (hasta el 2026-12-08, una ingesta por corrida semanal); DJs y escena manuales | custodiado | no cuenta personas distintas; analítica agregada sin cookies desde 2026-11-06, sin reporte al pulso | [ficha](fichas/bpm-stream.md) |
| Network Alert · networkalert.dev | David Fernando Ávila Díaz | 2026-12-09 | declarada; reporta cada minuto desde el 2026-12-10 y el pulso la pasa a verificada tras siete días completos con reporte | por medir: `plataformas-estado` (el estado de 45 plataformas, dos lecturas por minuto) y `avisos-seguridad` (avisos críticos y altos de GitHub, dos lecturas por minuto) están declarados desde el 2026-12-10 04:06 UTC y la clase la dirá el pulso. Fuera de clase por su fuente: `fallas-en-ataque` (el catálogo de CISA puede tardar hasta una hora en verse); los cortes de Internet en México, cada diez minutos, aún no se reportan | custodiado | no cuenta personas distintas; sin reporte al pulso | [ficha](fichas/networkalert.md) |

## Resumen

| | Cifra |
|---|---|
| Sistemas adheridos | 4 |
| Con adhesión verificada | 2 (Datos México y ReparaCDMX, desde el 2026-11-07) |
| Con adhesión declarada | 2 (INDEPAR y BPM Stream) |
| Datos con clase confirmada por el pulso | 4 en la lectura del 2026-12-09 a las 02:59 UTC (`datos-mexico/clima-entrega`, DPS; `datos-mexico/ecobici-estaciones`, `datos-mexico/asistentes-lecturas` y `reparacdmx/bandeja`, DPM); la clase cambia sola, minuto a minuto |
| Cifras públicas (caudal, usuarios DPM diarios) | las enuncia el pulso, en `/estado` |

Este resumen se actualiza a mano; la cifra viva está en [api.datosmexico.org/dpm/v1/estado](https://api.datosmexico.org/dpm/v1/estado).
