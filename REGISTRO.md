# Registro de sistemas adheridos

Registro público de los sistemas adheridos al Protocolo DPM. Una fila por
sistema; una ficha por sistema en `fichas/`, hecha con la plantilla de
`plantillas/ficha-de-sistema.md`.

El estado de adhesión sigue el §8 del `PROTOCOLO.md`: **declarada** (ficha
registrada, sin reportes al pulso) o **verificada** (el pulso recibe reportes y
calcula las clases por reloj). Mientras un sistema está en estado declarado, la
columna «Datos en clase» dice lo que el operador declara y se marca *por
medir*. Solo el pulso la confirma. Cuando un sistema declarado ya reporta, la
columna dice la clase que el pulso le calcula y lo anota: «según el pulso».

Las cadencias mayores a un minuto se anotan en palabras, en la ficha de cada
sistema, y no aparecen en esta tabla.

## Sistemas

| Sistema | Operador | Adhesión | Estado | Datos en clase (DPM · DPS · DPMS) | Modo | Usuarios diarios | Ficha |
|---|---|---|---|---|---|---|---|
| Datos México · datosmexico.org y api.datosmexico.org | Observatorio Datos México | 2026-10-31 | verificada (desde el 2026-11-07, según el pulso) | `clima-entrega` (entrega en vivo del clima a las páginas abiertas, desde el 2026-11-09), DPS, y `ecobici-estaciones` (bicicletas de ECOBICI, desde el 2026-12-07), `asistentes-lecturas` (lecturas de asistentes de inteligencia artificial a nombre de una persona, desde el 2026-12-08) y `vuelos-asur-entrega` (los despegues y aterrizajes que anuncian los nueve aeropuertos de ASUR, entregados a quien mira el mapa de vuelos, desde el 2026-12-09), DPM, en la lectura del pulso del 2026-12-12 a las 17:31 UTC. Fuera de clase: `clima-estaciones`, `clima-capitales`, `sismos-ssn`, `focos-calor`, `aeronaves-dia`, `barcos-veracruz`, `barcos-radar-veracruz` y `vuelos-aicm` (el tablero de vuelos del aeropuerto de la Ciudad de México, desde el 2026-12-08). Sin ventana: `aeronaves-entrega` (declarado y apagado) | custodiado | desde el 2026-12-08: personas distintas que recibieron un dato en clase desde una página del observatorio, con una huella del día que se borra al cerrarlo (método en la ficha); el primer día completo es el 2026-12-09 | [ficha](fichas/datos-mexico.md) |
| ReparaCDMX · reparacdmx.com | David Fernando Ávila Díaz | 2026-10-31 | verificada (desde el 2026-11-07, según el pulso) | `bandeja` (bandeja de mensajes): DPM en la lectura del pulso del 2026-12-12 a las 17:31 UTC, desde las 13:48 UTC de ese día. Entra a DPM y sale sola: en la lectura del 2026-12-11 a las 07:19 UTC estaba fuera de clase. Fuera de clase: `chat-app`, `conversacion`, `ofertas`, `reportes` y `respuesta-cliente`; sin ventana: `despacho`. Desde el 2026-12-14 declara además `base-reparaciones`, su base abierta de reparaciones, con su toma; no reporta refrescos y no tiene clase. Fuentes por evento (regla en 0.3); reporta al pulso desde el 2026-10-31 | custodiado | contable desde 2026-06-09; se reporta a diario desde 2026-11-01 | [ficha](fichas/reparacdmx.md) |
| INDEPAR · indeparmx.org | David Fernando Ávila Díaz | 2026-10-31 | declarada; reporta cada día desde el 2026-12-10 y el pulso la pasa a verificada tras siete días completos con reporte | ninguno: sus datos son mensuales o anuales. `sar-vigencia` (hasta qué mes llega lo publicado y hasta cuál su fuente, consultado una vez al día) queda fuera de clase por su fuente mensual; cada publicación se reporta además como ingesta | custodiado | analítica agregada desde 2026-10-06; sin reporte al pulso | [ficha](fichas/indepar.md) |
| BPM Stream · bpm-stream.com | David Fernando Ávila Díaz | 2026-10-31 | declarada; su canal emite sin parar desde el 2026-12-09 y, desde el 2026-12-11 (protocolo 0.8.0), reporta cada minuto lo que emite; el pulso la pasa a verificada tras siete días completos con reporte | `latidos-en-vivo` (el pulso de quienes comparten al oír un set, por vía de entrega): DPM según el pulso desde el 2026-12-10 01:48 UTC. `emision-en-vivo` (lo que cada canal emite: los golpes del set en su instante y los pulsos guardados que laten con él, «ocho pulsos latiendo en vivo al mismo ritmo» en la lectura de su toma del 2026-12-11; es lo emitido, lo reciba alguien o no, y no aporta observaciones): DPS según el pulso desde el 2026-12-12 07:45 UTC; la tuvo por primera vez el 2026-12-10 a las 01:42 UTC y la perdió unas horas el 2026-12-12 por una falla de su reporte, ya corregida (punto 14 de la bitácora). Los dos conservan la clase de su última hora con entregas y publican su toma. Fuera de clase: la agenda (`agenda-eventos`), que se refresca una vez al día por acción programada y reporta cada corrida buena en su minuto (hasta el 2026-12-08, una ingesta por corrida semanal); DJs y escena manuales | custodiado | no cuenta personas distintas; analítica agregada sin cookies desde 2026-11-06, sin reporte al pulso | [ficha](fichas/bpm-stream.md) |
| Network Alert · networkalert.dev | David Fernando Ávila Díaz | 2026-12-09 | declarada; reporta cada minuto desde el 2026-12-10 y el pulso la pasa a verificada tras siete días completos con reporte | `avisos-seguridad` (avisos críticos y altos de GitHub, dos lecturas por minuto): DPM en la lectura del pulso del 2026-12-12 a las 17:31 UTC, desde las 15:17 UTC de ese día; la tuvo por primera vez el 2026-12-10 a las 21:14 UTC. `plataformas-estado` (el estado de las plataformas que vigila, dos lecturas por minuto): DPM en esa misma lectura, desde las 15:41 UTC; la tuvo por primera vez el 2026-12-10 a las 21:17 UTC. Los dos se declararon el 2026-12-10 a las 04:06 UTC. Fuera de clase por su fuente: `fallas-en-ataque` (el catálogo de CISA puede tardar hasta una hora en verse); los cortes de Internet en México, cada diez minutos, aún no se reportan | custodiado | no cuenta personas distintas; sin reporte al pulso | [ficha](fichas/networkalert.md) |
| Flujo actuarial en vivo · flujo.valuacionactuarial.mx | Valuaciones Actuariales, NIF Advisors y NIF D-3 Consultoría | 2026-12-14 | declarada | candidatos (*por medir*): `pasivo-en-vivo` (un cálculo por segundo, protocolo 0.9.0) y `escenarios-al-cierre` (mil escenarios simulados por segundo). Fuera de clase por su fuente: `curva-bonos-m` (Banxico, cada día hábil) | custodiado | no cuenta personas; cuenta entregas | [ficha](fichas/flujo-actuarial.md) |

## Resumen

| | Cifra |
|---|---|
| Sistemas adheridos | 6 |
| Con adhesión verificada | 2 (Datos México y ReparaCDMX, desde el 2026-11-07) |
| Con adhesión declarada | 4 (INDEPAR, BPM Stream, Network Alert y Flujo actuarial en vivo) |
| Días con reporte puntual, de los últimos siete (con siete, el pulso pasa al sistema a verificada) | en la lectura del 2026-12-12 a las 17:31 UTC: Datos México, 7; ReparaCDMX, 7; INDEPAR, 3; Network Alert, 3; BPM Stream, 2 (su canal emite sin parar desde el 2026-12-09; hasta la 0.8.0 el pulso solo recibía sus minutos con alguien conectado) |
| Datos declarados | 28 en esa misma lectura |
| Datos con clase confirmada por el pulso | 9 en la lectura del 2026-12-12 a las 17:31 UTC (`datos-mexico/clima-entrega` y `bpm-stream/emision-en-vivo`, DPS; `datos-mexico/ecobici-estaciones`, `datos-mexico/asistentes-lecturas`, `datos-mexico/vuelos-asur-entrega`, `bpm-stream/latidos-en-vivo`, `reparacdmx/bandeja`, `networkalert/avisos-seguridad` y `networkalert/plataformas-estado`, DPM); la clase cambia sola, minuto a minuto |
| Cifras públicas (caudal, usuarios DPM diarios) | las enuncia el pulso, en `/estado` |

Este resumen se actualiza a mano; la cifra viva está en [api.datosmexico.org/dpm/v1/estado](https://api.datosmexico.org/dpm/v1/estado).
