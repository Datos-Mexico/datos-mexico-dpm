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
| Datos México · datosmexico.org y api.datosmexico.org | Observatorio Datos México | 2026-10-31 | verificada (desde el 2026-11-07, según el pulso) | `clima-entrega` (entrega en vivo del clima a las páginas abiertas, desde el 2026-11-09): su clase la fija el pulso con la peor latencia medida; DPM en la lectura del 2026-12-03 a las 19:50 UTC. Fuera de clase por su fuente: `clima-estaciones` (medición oficial del SMN, cada hora), `clima-capitales` (pronóstico de modelo, 15 min) y `sismos-ssn` (canal del SSN, horas) | custodiado | sin conteo aún | [ficha](fichas/datos-mexico.md) |
| ReparaCDMX · reparacdmx.com | David Fernando Ávila Díaz | 2026-10-31 | verificada (desde el 2026-11-07, según el pulso) | `bandeja` (bandeja de mensajes), en DPM en la lectura del pulso del 2026-12-03 a las 19:50 UTC. A esa hora, fuera de clase: `chat-app`, `conversacion`, `ofertas`, `reportes` y `respuesta-cliente`; sin ventana: `despacho`. Fuentes por evento (regla en 0.3); reporta al pulso desde el 2026-10-31 | custodiado | contable desde 2026-06-09; se reporta a diario desde 2026-11-01 | [ficha](fichas/reparacdmx.md) |
| INDEPAR · indeparmx.org | David Fernando Ávila Díaz | 2026-10-31 | declarada | ninguno: todos los datos son mensuales o anuales y se regeneran a mano; cada publicación se reporta como ingesta (PR #328) | custodiado | analítica agregada desde 2026-10-06; sin reporte al pulso | [ficha](fichas/indepar.md) |
| BPM Stream · bpm-stream.com | David Fernando Ávila Díaz | 2026-10-31 | declarada | ninguno: agenda semanal por acción programada (cada corrida buena se reporta como ingesta desde el 31-oct); DJs y escena manuales | custodiado | sin mecanismo; el sitio declara no rastrear | [ficha](fichas/bpm-stream.md) |

## Resumen

| | Cifra |
|---|---|
| Sistemas adheridos | 4 |
| Con adhesión verificada | 2 (Datos México y ReparaCDMX, desde el 2026-11-07) |
| Con adhesión declarada | 2 (INDEPAR y BPM Stream) |
| Datos con clase confirmada por el pulso | 2 en la lectura del 2026-12-03 a las 19:50 UTC (`datos-mexico/clima-entrega` y `reparacdmx/bandeja`, ambos DPM); la clase cambia sola, minuto a minuto |
| Cifras públicas (caudal, usuarios DPM diarios) | las enuncia el pulso, en `/estado` |

Este resumen se actualiza a mano; la cifra viva está en [api.datosmexico.org/dpm/v1/estado](https://api.datosmexico.org/dpm/v1/estado).
