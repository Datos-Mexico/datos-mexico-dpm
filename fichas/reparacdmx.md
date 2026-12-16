# Ficha de sistema · ReparaCDMX

**En vivo:** [su red, dato por dato](https://api.datosmexico.org/dpm/red/reparacdmx) · [su lámina](https://dpm-en-vivo.davidfernando.workers.dev/?lamina=6) · [lo que dice el pulso](https://api.datosmexico.org/dpm/v1/sistemas/reparacdmx)

## Identidad

- **Nombre del sistema:** ReparaCDMX
- **Operador:** David Fernando Ávila Díaz
- **Dirección pública:** https://reparacdmx.com · consola de operación en consola.reparacdmx.com · canal principal por WhatsApp · apps móviles «ReparaCDMX» (clientes) y «ReparaCDMX Técnicos» en pruebas cerradas, sin publicar en tiendas
- **Qué entrega a las personas:** servicio de reparación de electrodomésticos a domicilio en la Ciudad de México. Los clientes cotizan y agendan por WhatsApp con un asistente; los técnicos y operadores usan la app y la consola para agenda, despacho, órdenes y cobro.
- **Fecha de adhesión declarada:** 2026-10-31
- **Fecha de adhesión verificada:** 2026-11-07 (la fijó el pulso)
- **En producción con clientes reales desde:** 2026-08-10

## Datos que el sistema entrega

Los datos de ReparaCDMX nacen por evento (un mensaje, una cita, una oferta, un
punto de GPS), no por calendario: su cota es la latencia con que el evento
llega al sistema. Reporta al pulso desde el 31 de octubre de 2026. La columna
«Clase» es la lectura del pulso del 15 de diciembre de 2026 a las 23:24 UTC; la
viva está en `api.datosmexico.org/dpm/v1/sistemas/reparacdmx`.

| Dato | Fuente | Cómo se refresca | Clase según el pulso |
|---|---|---|---|
| `bandeja` · mensajes de clientes (consola) | clientes, vía Meta Cloud API | El propio sistema la consulta cada 30 segundos, haya o no alguien con la consola abierta | **DPM** · cada 33 segundos |
| `conversacion` · conversación abierta (consola) | clientes, vía Meta Cloud API | A demanda: cada 15 segundos mientras alguien la tiene abierta | **DPM** · cada 8.2 segundos, mientras está en uso |
| `ofertas` · ofertas de visitas al técnico | el sistema y los técnicos | A demanda: cada 20 a 30 segundos mientras alguien las mira | **DPM** |
| `reportes` · visitas del técnico para reportar | técnicos | A demanda: cada 60 segundos | **DPM** · cada 44 segundos, mientras está en uso |
| `despacho` · despacho de visitas (consola) | el sistema y los técnicos | A demanda: cada 20 segundos | sin ventana: aún sin una racha medida |
| `chat-app` · chat de la app móvil | clientes, técnicos y oficina | A demanda: cada 8 a 20 segundos con la pantalla abierta | sin ventana: aún sin una racha medida |
| `respuesta-cliente` · respuesta al cliente en WhatsApp | clientes, vía Meta Cloud API | Vía de entrega: cada respuesta, medida desde el último mensaje del cliente | sin sigla · llega en horas cuando responde una persona (ver la nota de abajo) |
| `ubicacion-en-camino` · ubicación del técnico rumbo a una visita | GPS del teléfono del técnico | A demanda: cada 10 a 15 segundos mientras va en camino con la ficha de la cita abierta | sin ventana: declarado el 15-dic-2026; tendrá clase con el primer viaje medido a tiempo |
| `base-reparaciones` · Base de Reparaciones CDMX (datos abiertos) | los reportes que los técnicos cierran en cada visita | No reporta refrescos: la publica el sitio | sin ventana |

Lo que el sistema también entrega y aún no declara en el pulso: citas y agenda
(cada 2 minutos), y finanzas (por hora o por día).

**Pantallas a demanda (15 de diciembre de 2026, protocolo 0.12.0).** La
conversación, el despacho, las ofertas, los reportes y el chat de la app se
refrescan solo mientras alguien los tiene abiertos. Hasta la 0.11.0 quedaban
«fuera de clase» cuando nadie los miraba: el chat de la app llevaba 45 días así.
Desde la 0.12.0 se declaran a demanda y conservan la clase de su hora más
reciente con una racha medida.

**Ubicación del técnico en camino (15 de diciembre de 2026).** Cada punto que
el teléfono del técnico manda rumbo a una visita es un refresco. El sistema lo
reporta por minuto cerrado, sin coordenadas ni quién es el técnico: cuántos
puntos llegaron, el primero, el último y el peor intervalo entre dos seguidos
del mismo viaje. Los viajes de ese día, reportados ya tarde, traían un punto
cada 15 segundos. Dos límites, a la vista: la latencia del GPS al sistema se
declara con un techo de 5 segundos y todavía no se mide (la app no manda la
hora del teléfono), y con la app en segundo plano llega un punto por minuto
como mucho. Los dos se resuelven en la app, no en el protocolo.

**Base de Reparaciones, declarada con su toma (14 de diciembre de 2026).** La base abierta de reparaciones que el sitio publica desde antes (`https://reparacdmx.com/api/datos/reparaciones`, también en CSV) quedó registrada como dato de ReparaCDMX con esa dirección como su toma (protocolo 0.7, §6 bis). No es un flujo de la operación como los demás: es lo que resulta de las visitas ya cerradas. La declara el sitio (`reparacdmx-landing`, `scripts/dpm-declarar.mjs`), no el sistema que atiende a los clientes. No reporta refrescos y por eso no tiene clase; lo que gana es quedar a la vista: en la red de ReparaCDMX (`https://api.datosmexico.org/dpm/red/reparacdmx`) cada reparación es un punto que dice su aparato, su marca, su falla, su causa y su precio.

## Nota sobre la respuesta al cliente (1 de noviembre de 2026)

La latencia del dato `respuesta-cliente` se mide de extremo a extremo, del mensaje del cliente a la salida de la respuesta,
y así lo decidió el operador. El propio sistema, al revisar sus tiempos tras la auditoría 001, encontró que cada respuesta
del asistente esperaba **120 segundos por diseño** (una ventana para que una persona pudiera frenarla desde la consola): el
asistente tarda unos 8 segundos y el resto era espera deliberada. Desde el 1 de noviembre el sistema corre una prueba
controlada: una cuarta parte de los clientes recibe la respuesta a los 30 segundos y el resto sigue a 120, durante al menos
dos semanas, para medir el efecto en citas. Mientras dure, el dato mostrará latencias cercanas a 140 segundos y quedará
**fuera de clase**: es una decisión de negocio en medición, no una falla, y el pulso la mostrará tal cual. Medido con el
instante de recepción (desde la auditoría): Meta → recepción, mediana 5 s, p90 9 s, máximo 47 s; recepción → procesado,
mediana 8 s, máximo 10 s.

## Personas

- **Cómo cuenta el sistema a las personas distintas que atiende cada día:** contactos distintos con actividad en el día en la tabla de eventos de analítica y en la de mensajes; técnicos y operadores distintos por presencia en la app y en la consola. Conteos sin identificar a nadie.
- **Desde cuándo existe ese conteo:** eventos de analítica desde 2026-06-09; presencia de operadores desde 2026-09-18; presencia de técnicos desde 2026-09-22.
- **Cifras documentadas en el repositorio del sistema, con su fecha:** 52 clientes escribieron el 2026-10-24; 17 técnicos activos al 2026-10-21. Estas cifras son anteriores al reporte diario; las del protocolo salen del pulso: 23 personas el 2026-12-14.

## Reporte al pulso

- **Cómo reporta el sistema cada refresco:** en producción desde el 31-oct-2026: la consola y la app suman cada consulta a una cubeta por minuto; el cron del webhook la manda al pulso cada minuto, junto con los eventos (mensajes entrantes y su latencia) y las respuestas al cliente por vía de entrega. Dirección pública de comprobación: `reparacdmx.com/dpm/comprobacion/<dato>` (primera ronda, 23:50 UTC: coincide).
- **Cómo reporta el conteo diario de personas:** a diario desde el 1-nov-2026 (agentes, técnicos, usuarios de la app y clientes que recibieron respuesta, por huella SHA-256).

## Insignia

- **Insignia viva:** `https://api.datosmexico.org/dpm/v1/insignia/reparacdmx.svg`
- **Dónde muestra el sistema la insignia del protocolo:** pie de reparacdmx.com (EN PRODUCCIÓN desde el 31-oct-2026, enlaza a datosmexico.org/dpm). Pendiente: pantalla «Cuenta» de la app de clientes y «Perfil» de la app de técnicos.

## Compromisos del operador

- [x] declara los tres relojes en cada dato que muestra o sirve (pendiente de implementar donde aún no se muestran);
- [x] reportará al pulso conforme a `PULSO.md`;
- [x] acepta que la clase la fija el reloj y no el operador;
- [x] no presume ninguna cadencia mayor a un minuto con sigla ni insignia;
- [x] no enuncia en público cifras del protocolo que el pulso no haya producido.

Firma del operador: David Fernando Ávila Díaz · 2026-10-31

## Auditorías

- [001 · 1 de noviembre de 2026](../auditorias/2026-11-01-reparacdmx.md): 10 de 10 minutos iguales entre pulso y sistema; 37 de 37 respuestas al cliente recalculadas desde mensajes; dos hallazgos corregidos el mismo día (eventos por minuto de recepción; latencia de la fuente medida de verdad).
