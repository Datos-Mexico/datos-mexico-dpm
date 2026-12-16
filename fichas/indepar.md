# Ficha de sistema · INDEPAR

**En vivo:** [su red, dato por dato](https://api.datosmexico.org/dpm/red/indepar) · [su lámina](https://dpm-en-vivo.davidfernando.workers.dev/?lamina=5) · [lo que dice el pulso](https://api.datosmexico.org/dpm/v1/sistemas/indepar)

## Identidad

- **Nombre del sistema:** INDEPAR · Instituto de Estrategia Integral para el Retiro
- **Operador:** David Fernando Ávila Díaz
- **Dirección pública:** https://indeparmx.org · app «INDEPAR Cerca» en pruebas (TestFlight y prueba interna de Android), sin publicar en tiendas
- **Qué entrega a las personas:** estudios «Panorama del SAR» 1997-2025, un conjunto de datos abierto por AFORE, diez calculadoras de retiro y contenidos de salud y propósito, para personas adultas en México que planean su retiro. Además, comunidad y membresía con talleres y eventos.
- **Fecha de adhesión declarada:** 2026-10-31
- **Fecha de adhesión verificada:** por verificar. La fija el pulso tras siete días completos con reporte (`PULSO.md` §8); el sistema reporta cada día desde el 2026-12-10.
- **En producción desde:** junio de 2026
- **Ficha puesta al día:** 2026-12-09

## Así lo dice el pulso

Lectura del 16 de diciembre de 2026 a las 01:04 UTC (protocolo 0.12.0). Lo vivo está en
`api.datosmexico.org/dpm/v1/sistemas/indepar` y en su red,
`api.datosmexico.org/dpm/red/indepar`.

| Dato | Qué es | Clase o cadencia |
|---|---|---|
| `panorama-sar` | Panorama del SAR: dataset INDEPAR-DATA-001 y estudios | sin ventana: aún sin medida |
| `retiro-en-vivo` | Saldo de la cuenta individual de un trabajador tipo, en vivo | **DPS** · cada 500 milisegundos |
| `sar-vigencia` | Vigencia de los datos del SAR: hasta qué mes llega lo publicado y hasta cuál su fuente | sin sigla · cada día · al día con su fuente |

Un dato más lento que un minuto no lleva sigla y se dice con su cadencia: no es
una falla (`PROTOCOLO.md` §4). Desde la 0.12.0 el sistema cuenta en las cifras
del protocolo desde su primer reporte.

## Datos que el sistema entrega

Los estudios, el conjunto de datos y los parámetros de INDEPAR son estáticos: se
generan con el motor del proyecto, se validan contra su insumo y se publican con
el despliegue. Desde el 2026-12-10 hay además un dato que se refresca solo, una
vez al día: la vigencia de esos datos frente a su fuente. Todos quedan fuera de
clase y se registran aquí con su cadencia en palabras.

| Dato | Fuente | Reloj de la fuente | Reloj del refresco | Última verificación | Modo (servido · custodiado) | Clase |
|---|---|---|---|---|---|---|
| 29 estudios «Panorama del SAR» (recursos, cuentas, comisiones, rendimientos) | CONSAR, vía el SDK de Datos México, más archivos propios del operador | mensual | manual, con regeneración por el motor; última regeneración 2026-06-29 | validador del motor contra el insumo de cada estudio, con marcas por cifra de verificado o estimado; cobertura verificada hasta 2025-12 | custodiado | sin sigla |
| Conjunto de datos INDEPAR-DATA-001 (mensual por AFORE: comisión, cuentas, RCV, recursos) | CONSAR | mensual | manual; archivo del 2026-06-22 con última fila 2025-06 | ídem | custodiado | sin sigla |
| Parámetros de las calculadoras (UMA, salario mínimo, comisión promedio, cuota social, pensión garantizada) | INEGI, CONASAMI, CONSAR, Ley del Seguro Social | anual, trimestral o anual según el parámetro | manual, por edición y despliegue; vigencia de supuestos 2026 | bloque «Datos oficiales vigentes usados» en cada calculadora | custodiado | sin sigla |
| Vigencia de los datos del SAR, `sar-vigencia` (declarado en el pulso el 2026-12-10 a las 04:39 UTC) | CONSAR, vía la API de Datos México, que es la fuente del motor de INDEPAR. No se consulta a CONSAR directamente: su portal de datos abiertos rechaza las consultas automáticas | mensual | una consulta al día, a las 10:00 de la Ciudad de México: hasta qué mes llegan los recursos y las comisiones en la fuente, comparado con el último mes del conjunto publicado. Las observaciones son los meses que la fuente trae y la consulta anterior no veía | en cada consulta. El pulso comprueba por su cuenta en `indeparmx.org/api/reloj/comprobacion` | custodiado | sin sigla por su fuente mensual |
| Saldo de la cuenta individual de un trabajador tipo, en vivo, `retiro-en-vivo` (declarado en el pulso el 2026-12-15 a las 06:17 UTC) | el propio sistema: un cálculo cada medio segundo con el motor de su calculadora de pensión (protocolo 0.10.0, §4). El trabajador tipo es el ejemplo con que abre esa calculadora | por evento: cada cálculo; sin latencia de fuente (el cálculo es la fuente) | un Worker aparte, `indepar-retiro-en-vivo`, calcula 120 veces por minuto, lo mire alguien o no, y reporta cada minuto lo que midió: cálculos, primero, último y mayor intervalo | antes de declararse cada día, el servicio comprueba que en cada cambio de año su saldo es número por número el del motor de la calculadora | custodiado (`indeparmx.org/retiro-en-vivo`) | sin ventana en la lectura del pulso del 2026-12-15 a las 06:29 UTC: para la vía de consulta el pulso pide un reporte anterior a su ventana de una hora, y el primero fue a las 06:18 UTC. Los primeros minutos midieron un intervalo máximo de 500 ms. Calcular no es medir: no aporta observaciones |

## Tomas

Dónde se conecta cualquiera a cada dato público (`PROTOCOLO.md` §6 bis).

| Dato | Toma |
|---|---|
| `sar-vigencia` | `https://indeparmx.org/api/reloj`: abierta y sin llave. Dice hasta qué mes llega lo publicado, hasta cuál llega la fuente en recursos y en comisiones, cuántos meses de diferencia hay y, en una línea aparte, lo que no dice: hasta qué mes ha publicado CONSAR |
| `retiro-en-vivo` | `https://retiro-en-vivo.indeparmx.org/v1/toma/retiro-en-vivo`: abierta y sin llave. El cálculo de este instante: saldo, cuánto crece por segundo (aportaciones y rendimiento), las cuotas del año, a dónde llega al retiro, los supuestos y la huella del motor |
| `panorama-sar` | sin toma declarada: el conjunto de datos y los estudios están publicados en el sitio como archivos |

## Usuarios

- **Cómo cuenta el sistema a sus usuarios distintos por día:** en la web, Cloudflare Web Analytics sin cookies, con cifras agregadas; en la app, tablas de usuarios y sesiones con último acceso, que dan altas por día y último uso, pero no un histórico de usuarios distintos por día.
- **Desde cuándo existe ese conteo:** web desde 2026-10-06; app desde sus migraciones iniciales.
- **Cifras documentadas con fecha:** ninguna.

## Reporte al pulso

- **Cómo reporta el sistema cada refresco:** no hay refrescos automáticos. Cada publicación se reporta como ingesta verificada del dato `panorama-sar` desde el ritual de despliegue (en operación desde el 2026-11-01). Al 2026-12-09 el pulso guarda 89 publicaciones, la primera del 2026-11-01 y la última del 2026-12-01; cada una cuenta las filas del conjunto de datos (2,932) y dice cómo se verificó. Un sistema solo pasa a adhesión verificada con reportes por minuto en siete días completos (`PULSO.md` §8); las ingestas no cuentan para eso, así que INDEPAR siguió declarada mientras no tuvo un dato que se refrescara solo.
- **Vigencia de los datos del SAR:** la consulta diaria se reporta al pulso en su mismo minuto, como un refresco del dato `sar-vigencia` (`PULSO.md` §4). En producción desde el 2026-12-10 a las 04:39 UTC, que fue la primera consulta. Con un reporte a tiempo en cada uno de siete días completos, el pulso pasa a INDEPAR a adhesión verificada.
- **Retiro en vivo:** cada minuto, el Worker `indepar-retiro-en-vivo` reporta el minuto que su reloj acaba de cerrar (`PULSO.md` §4, vía de consulta). En producción desde el 2026-12-15 a las 06:18 UTC. La cara pública para la comprobación del pulso es `…/v1/comprobacion/retiro-en-vivo`; en su primera comprobación (06:20 UTC) coincidió. Desde el 2026-12-15 a las 19:52 UTC el servicio se sirve en su dominio propio, `retiro-en-vivo.indeparmx.org`. Ese día tuvo clase DPS de 07:19 a 11:15 UTC y de 20:05 a 20:16 UTC, y la perdió dos veces: primero porque el pulso dejó de poder leer su comprobación en la dirección `*.workers.dev` (404), después porque al pulso le faltó un minuto (hueco de 60.5 s). La recuperó a las 21:17 UTC, y desde las 22:06 UTC su reloj corre con relevo (cada minuto lo cubren dos ejecuciones). Su [historial](https://api.datosmexico.org/dpm/v1/datos/indepar/retiro-en-vivo/historial) y sus [comprobaciones](https://api.datosmexico.org/dpm/v1/datos/indepar/retiro-en-vivo/comprobaciones) lo muestran. Con reportes cada minuto, INDEPAR pasa a adhesión verificada cuando el pulso le cuente siete días completos.
- **Cómo reporta el conteo diario de usuarios:** por implementar. Lugar natural: un cron adicional en los Workers que ya leen la base D1 del sistema.

## Insignia

- **Insignia viva:** `https://api.datosmexico.org/dpm/v1/insignia/indepar.svg`
- **Dónde muestra el sistema la insignia del protocolo:** pie común de indeparmx.org, en todas sus páginas (en producción; comprobado el 2026-12-09; enlaza a datosmexico.org/dpm).

## Compromisos del operador

- [x] declara los tres relojes en cada dato que muestra o sirve (pendiente de implementar donde aún no se muestran);
- [x] reportará al pulso conforme a `PULSO.md`;
- [x] acepta que la clase la fija el reloj y no el operador;
- [x] no presume ninguna cadencia mayor a un minuto con sigla ni insignia;
- [x] no enuncia en público cifras del protocolo que el pulso no haya producido.

Firma del operador: David Fernando Ávila Díaz · 2026-10-31
