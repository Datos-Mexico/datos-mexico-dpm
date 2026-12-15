# Registro de sistemas adheridos

Los sistemas que une el Protocolo DPM · Datos Por México. Una fila por sistema;
su ficha, en `fichas/`.

Lo de abajo es la **lectura del pulso del 15 de diciembre de 2026 a las 23:24 UTC** (protocolo
0.12.0). Se actualiza a mano. Lo vivo está en
[api.datosmexico.org/dpm/v1/estado](https://api.datosmexico.org/dpm/v1/estado)
y, sistema por sistema, en su red: `api.datosmexico.org/dpm/red/<sistema>`.

## En una mirada

| | |
|---|---|
| Sistemas unidos | **6** · 2 con adhesión verificada, 4 declarada |
| Datos declarados | **37** · 15 con clase por reloj · 25 con toma pública |
| Personas atendidas | **24** el 2026-12-14, sumadas por sistema |
| Latido | **1,012** datos por segundo en la última hora: 2.5 medidos y 1,010 emitidos, calculados o simulados |
| Caudal de refresco | **92.99** observaciones por minuto, últimas 24 horas |
| Caudal de ingesta | **1.52** observaciones por minuto, últimos 30 días |

Desde la 0.12.0 cuentan todos los sistemas desde su primer reporte. De las
personas, 24 vienen de sistemas verificados; del caudal de refresco,
133,667 de 133,904 observaciones.

## Sistemas

| Sistema | Operador | Adhesión | Estado | Con clase | Con su cadencia | Personas: cómo las cuenta | Ficha |
|---|---|---|---|---|---|---|---|
| Datos México · datosmexico.org y api.datosmexico.org | Observatorio Datos México | 2026-10-31 | verificada desde el 2026-11-07 | `asistentes-lecturas` **DPM**, `clima-entrega` **DPS**, `ecobici-estaciones` **DPM**, `vuelos-asur-entrega` **DPM** | `aeronaves-dia` cada 10 minutos; `barcos-radar-veracruz` cada 30 minutos; `barcos-veracruz` cada 5 minutos; `clima-capitales` cada 5 minutos · al día; `clima-estaciones` cada 15 minutos · al día; `dof-diario` cada 5 minutos; `dof-indicadores` cada 15 minutos · al día; `focos-calor` cada 5 minutos; `leyes-federales` cada 10 minutos; `sismos-ssn` cada 2 minutos; `vuelos-aicm` cada 5 minutos · sin ventana: `aeronaves-entrega` | Navegadores distintos del día, con una huella que se borra al cerrarlo. Desde la 0.12.0, todas las personas, no solo quien recibió un dato en clase | [ficha](fichas/datos-mexico.md) |
| ReparaCDMX · reparacdmx.com | David Fernando Ávila Díaz | 2026-10-31 | verificada desde el 2026-11-07 | `bandeja` **DPM**, `conversacion` **DPM**, `ofertas` **DPM**, `reportes` **DPM** | `respuesta-cliente` llega en 5 horas · sin ventana: `base-reparaciones`, `chat-app`, `despacho`, `ubicacion-en-camino` | Agentes, técnicos, usuarios de la app y clientes que recibieron respuesta; huella del identificador. A diario desde el 2026-11-01 | [ficha](fichas/reparacdmx.md) |
| INDEPAR · indeparmx.org | David Fernando Ávila Díaz | 2026-10-31 | declarada · 6 de 7 días con reporte | `retiro-en-vivo` **DPS** | `sar-vigencia` cada día · al día · sin ventana: `panorama-sar` | Analítica agregada desde el 2026-10-06; aún no reporta personas al pulso | [ficha](fichas/indepar.md) |
| BPM Stream · bpm-stream.com | David Fernando Ávila Díaz | 2026-10-31 | declarada · 5 de 7 días con reporte | `emision-en-vivo` **DPM**, `latidos-en-vivo` **DPM** | `agenda-eventos` cada 13 horas | Reproductores distintos (página o app) que escucharon con sonido; identificador al azar que se renueva a diario. Desde el 2026-12-15 | [ficha](fichas/bpm-stream.md) |
| Network Alert · networkalert.dev | David Fernando Ávila Díaz | 2026-12-09 | declarada · 6 de 7 días con reporte | `avisos-seguridad` **DPM**, `plataformas-estado` **DPM** | `fallas-en-ataque` cada 36 segundos · al día | Navegadores distintos que abrieron una página con alertas; huella del día. Desde el 2026-12-15 | [ficha](fichas/networkalert.md) |
| Flujo actuarial en vivo · flujo.valuacionactuarial.mx | Valuaciones Actuariales, NIF Advisors y NIF D-3 Consultoría | 2026-12-14 | declarada · 1 de 7 días con reporte | `escenarios-al-cierre` **DPS**, `pasivo-en-vivo` **DPS** | — · sin ventana: `curva-bonos-m` | No cuenta personas; cuenta entregas | [ficha](fichas/flujo-actuarial.md) |

**Cómo leerlo.** «Con clase»: datos que llegan por minuto (DPM), por segundo
(DPS) o por milisegundo (DPMS), según el reloj del pulso. «Con su cadencia»: los
más lentos, que no llevan sigla y se dicen en palabras; «al día» es que el
sistema vuelve por el dato al menos tan seguido como su fuente lo publica. «Sin
ventana»: declarado, aún sin medida.

Las lecturas anteriores están en el historial de este archivo y en
[`BITACORA.md`](BITACORA.md).
