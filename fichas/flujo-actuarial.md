# Ficha de sistema · Flujo actuarial en vivo

**En vivo:** [su red, dato por dato](https://api.datosmexico.org/dpm/red/flujo-actuarial) · [su lámina](https://dpm-en-vivo.davidfernando.workers.dev/?lamina=7) · [lo que dice el pulso](https://api.datosmexico.org/dpm/v1/sistemas/flujo-actuarial)

## Identidad

- **Nombre del sistema:** Flujo actuarial en vivo
- **Operador:** Valuaciones Actuariales, NIF Advisors y NIF D-3 Consultoría
- **Dirección pública:** https://flujo.valuacionactuarial.mx
- **Qué entrega a las personas:** el pasivo laboral (prima de antigüedad e indemnización legal de la Ley Federal del Trabajo) de una plantilla real, anónima y agrupada, calculado para cada segundo; la tasa de descuento que da la curva de Bonos M de Banxico de cada día hábil; y escenarios simulados de ese pasivo al 31 de diciembre. Es un experimento: el cálculo es real y se puede rehacer, pero no es una valuación firmada por una actuaria.
- **Fecha de adhesión declarada:** 2026-12-14
- **Fecha de adhesión verificada:** por verificar. La fija el pulso cuando haya recibido un reporte a tiempo en cada uno de siete días completos (`PULSO.md` §8).
- **Ficha puesta al día:** 2026-12-15 (plantilla real)

## Cómo nace cada dato

1. Cada día hábil, Banxico publica el vector de precios de los Bonos M (cuadro CF300 de su sistema de información económica). De los precios, el cupón y el plazo de cada tramo sale el rendimiento de cada uno: esa es la curva.
2. Con cada curva nueva, la plantilla se valúa en ese instante: crédito unitario proyectado, tablas EMSSA 2015 de la CNSF para mortalidad, EISS-97 para invalidez, la tasa que da la curva a la duración de los pagos del plan (tendencia logarítmica, sin redondear) y la convención de cálculo del motor de valuaciones. Lo que cambia contra la valuación anterior es la remedición del día.
3. Entre una curva y la siguiente, el pasivo avanza con el tiempo: `pasivo(t) = pasivo de la valuación + (costo del servicio + interés − pagos esperados) × τ`, con τ en años desde la valuación. Cada persona de la plantilla cumple un segundo más de edad y de antigüedad cada segundo.
4. Cada segundo se simulan mil escenarios de la tasa hasta el 31 de diciembre, sumando por cada día hábil que falta un cambio diario elegido al azar entre los observados en la propia curva. La semilla es el segundo: cualquiera reproduce los mismos mil escenarios.

## Así lo dice el pulso

Lectura del 16 de diciembre de 2026 a las 01:04 UTC (protocolo 0.12.0). Lo vivo está en
`api.datosmexico.org/dpm/v1/sistemas/flujo-actuarial` y en su red,
`api.datosmexico.org/dpm/red/flujo-actuarial`.

| Dato | Qué es | Clase o cadencia |
|---|---|---|
| `curva-bonos-m` | Curva de Bonos M (rendimiento por tramo) | sin ventana: aún sin medida |
| `escenarios-al-cierre` | Escenarios simulados del pasivo al 31 de diciembre (mil por segundo) | **DPS** · cada 500 milisegundos |
| `pasivo-en-vivo` | Pasivo laboral en vivo de una plantilla anónima (prima de antigüedad e indemnización legal) | **DPS** · cada 500 milisegundos |

Un dato más lento que un minuto no lleva sigla y se dice con su cadencia: no es
una falla (`PROTOCOLO.md` §4). Desde la 0.12.0 el sistema cuenta en las cifras
del protocolo desde su primer reporte.

## Datos que el sistema entrega

| Dato | Fuente | Reloj de la fuente | Reloj del refresco | Última verificación | Modo (servido · custodiado) | Clase |
|---|---|---|---|---|---|---|
| Curva de Bonos M, `curva-bonos-m` | Banxico, vector de precios CF300 | por calendario: cada día hábil | una vez al día, cuando Banxico la publica; cada curva nueva se reporta al pulso como ingesta | en cada curva: el rendimiento de cada tramo se recalcula desde su precio, su cupón y su plazo | custodiado | sin sigla por su fuente: es diaria |
| Pasivo laboral en vivo, `pasivo-en-vivo` | el propio sistema: un cálculo (`PROTOCOLO.md` §4, «El cálculo como fuente») | por evento: cada cálculo es un valor nuevo | vía de consulta: un cálculo cada medio segundo, lo vea alguien o no (desde el 2026-12-15) | cada valor se rehace en `/v1/calculo?instante=…` con la fórmula y los insumos | custodiado | la fija el pulso con el peor intervalo entre dos cálculos de la última hora |
| Escenarios al cierre, `escenarios-al-cierre` | el propio sistema: una simulación | por evento: mil escenarios por segundo | vía de consulta: se rehacen cada medio segundo, lo vea alguien o no; cada segundo entran a la campana del día (`/v1/campana`) | cada segundo se reproduce en `/v1/escenarios?segundo=…` con su semilla | custodiado | la fija el pulso con el peor intervalo entre dos cálculos; simulado: nunca cuenta como observación |

La plantilla es un insumo más, y es real desde el 2026-12-15: 8,713 personas de 63 empresas, tomadas de sus valuaciones más recientes (de 2024 a 2026), juntas en una sola plantilla y agrupadas por sexo, generación, año de ingreso y nivel de sueldo en 331 grupos de 5 o más personas. De cada grupo solo salen sus promedios (fecha de nacimiento, fecha de ingreso, sueldo) y cuántas personas y cuántas mujeres tiene; nunca el nombre de una empresa ni de una persona, ni una fecha exacta. La agrupación se hace fuera del sistema y lo único que entra son los grupos. Cada grupo envejece con el reloj desde sus fechas promedio; el sueldo es el de su última valuación. Se publica en `/v1/plantilla`, grupo por grupo.

## Tomas

| Dato | Toma |
|---|---|
| `curva-bonos-m` | `https://flujo.valuacionactuarial.mx/v1/toma/curva-bonos-m` |
| `pasivo-en-vivo` | `https://flujo.valuacionactuarial.mx/v1/toma/pasivo-en-vivo` (el valor de este segundo); un valor por segundo en `https://flujo.valuacionactuarial.mx/v1/en-vivo` |
| `escenarios-al-cierre` | `https://flujo.valuacionactuarial.mx/v1/toma/escenarios-al-cierre`; la campana del día en `https://flujo.valuacionactuarial.mx/v1/campana` |

Lecturas para rehacer y entender el cálculo: `/v1/flujos` (cómo nace la obligación: pago esperado, valor presente y parte devengada por año y causa), `/v1/diario` (el pasivo con la curva de cada día hábil), `/v1/curvas` (todas las curvas usadas) y `/v1/plantilla` (la plantilla anónima).

## Usuarios

- **Cómo cuenta el sistema a sus usuarios distintos por día:** no los cuenta. Cuenta entregas (cada valor que llega a una conexión), no personas.
- **Desde cuándo existe ese conteo:** no existe.
- **Cifras documentadas con fecha:** ninguna.

## Reporte al pulso

- **Cómo reporta:** cada minuto, el reloj del servicio deja corriendo el cálculo del minuto siguiente completo (el pasivo y los escenarios cada medio segundo) y manda el resumen de los minutos cerrados hace dos a cuatro minutos (`PULSO.md` §4, vía de consulta): los cálculos del minuto con su primero, su último y el mayor intervalo entre dos seguidos, medido con el reloj; los eventos (un valor por cálculo; mil escenarios por segundo); cero observaciones; y, aparte, las entregas a personas. Cada curva nueva va como ingesta, con su verificación.
- **Comprobación de cara pública:** `https://flujo.valuacionactuarial.mx/v1/comprobacion/pasivo-en-vivo` y `…/escenarios-al-cierre`: el último cálculo reportado y los cálculos de la última hora.

## Insignia

- **Insignia viva:** `https://api.datosmexico.org/dpm/v1/insignia/flujo-actuarial.svg`
- **Dónde la muestra:** en el pie de valuacionactuarial.mx, nifadvisors.com y nifd3consultoria.com, en versión mínima, y en la página del sistema.

## Compromisos del operador

El operador declara que el sistema:

- [x] declara los tres relojes en cada dato que reporta;
- [x] reporta al pulso cada minuto que calcula;
- [x] acepta que la clase la fija el reloj y no el operador;
- [x] no presume ninguna cadencia mayor a un minuto con sigla ni insignia;
- [x] no enuncia en público cifras del protocolo que el pulso no haya producido.
