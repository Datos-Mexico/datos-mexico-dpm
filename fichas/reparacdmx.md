# Ficha de sistema · ReparaCDMX

## Identidad

- **Nombre del sistema:** ReparaCDMX
- **Operador:** David Fernando Ávila Díaz
- **Dirección pública:** https://reparacdmx.com · consola de operación en consola.reparacdmx.com · canal principal por WhatsApp · apps móviles «ReparaCDMX» (clientes) y «ReparaCDMX Técnicos» en pruebas cerradas, sin publicar en tiendas
- **Qué entrega a las personas:** servicio de reparación de electrodomésticos a domicilio en la Ciudad de México. Los clientes cotizan y agendan por WhatsApp con un asistente; los técnicos y operadores usan la app y la consola para agenda, despacho, órdenes y cobro.
- **Fecha de adhesión declarada:** 2026-10-31
- **Fecha de adhesión verificada:** por verificar
- **En producción con clientes reales desde:** 2026-08-10

## Datos que el sistema entrega

Los datos de ReparaCDMX nacen por evento (un mensaje, una cita, una oferta),
no por calendario. Desde el protocolo 0.3 se declaran como **fuente por
evento**: su cota es la latencia de entrega del evento al sistema, que el
sistema mide y reporta por minuto. Los datos que llegan a las personas por
WebSocket o en el chat se declaran además por **vía de entrega**. ReparaCDMX
reporta al pulso desde el 31 de octubre de 2026 (vía de consulta); el reporte
de latencias está por implementar y hasta entonces la columna «Clase» dice
*por medir*.

| Dato | Fuente | Reloj de la fuente | Reloj del refresco | Última verificación | Modo (servido · custodiado) | Clase |
|---|---|---|---|---|---|---|
| Bandeja de mensajes de clientes (consola) | clientes, vía Meta Cloud API | por evento; entrega en segundos | **refresco de servidor cada 30 segundos** (desde el 1-nov-2026, decisión del operador: el propio sistema consulta la bandeja aunque nadie tenga la consola abierta) más WebSocket en vivo y consulta de respaldo cada 20 segundos cuando hay consola | firma HMAC e idempotencia en cada entrada | custodiado | por medir |
| Conversación abierta (consola) | clientes, vía Meta Cloud API | por evento | WebSocket; consulta de respaldo cada 15 segundos | ídem | custodiado | por medir |
| Despacho y ofertas a técnicos | el sistema y los técnicos | por evento | cada 20 segundos (despacho y compuerta de ofertas); cada 30 segundos (ofertas en la app) | ídem | custodiado | por medir |
| Reportes de servicio | técnicos | por evento | cada 60 segundos | ídem | custodiado | por medir |
| Chat de la app móvil | clientes y operadores | por evento | WebSocket con latido cada 25 segundos; consulta cada 8 segundos en la pantalla de chat y cada 20 segundos en la bandeja | ídem | custodiado | por medir |
| Citas y agenda | el asistente, los operadores y Google Calendar | por evento | cada 120 segundos; revisión del servidor cada 20 minutos | ídem | custodiado | fuera de clase |
| Ubicación de técnicos | GPS del dispositivo | continuo | latido cada 15 minutos; revisión cada 60 segundos; presencia cada 5 minutos | sin verificación externa | custodiado | fuera de clase |
| Finanzas (Meta Ads, cobros, tipo de cambio, consumo de proveedores) | Meta Ads, buzón de cobros, proveedores | diaria u horaria según la fuente | cada hora; dos veces al día; una vez al día | conciliación en el propio módulo | custodiado | fuera de clase |
| Base de Reparaciones CDMX (datos abiertos; `base-reparaciones`) | los reportes de servicio que los técnicos cierran en cada visita terminada; se publican sin datos personales, con licencia CC BY 4.0 | por evento (cada visita que se cierra) | no reporta refrescos: la publica el sitio, que la lee de la base del sistema y la guarda una hora en el borde | al declararla, el sitio comprueba que la toma responde y trae registros | custodiado | sin clase (no reporta refrescos) |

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

## Usuarios

- **Cómo cuenta el sistema a sus usuarios distintos por día:** contactos distintos con actividad en el día en la tabla de eventos de analítica y en la de mensajes; técnicos y operadores distintos por presencia en la app y en la consola. Conteos sin identificar a nadie.
- **Desde cuándo existe ese conteo:** eventos de analítica desde 2026-06-09; presencia de operadores desde 2026-09-18; presencia de técnicos desde 2026-09-22.
- **Cifras documentadas en el repositorio del sistema, con su fecha:** 52 clientes escribieron el 2026-10-24; 17 técnicos activos al 2026-10-21. Estas cifras son del operador, no del pulso, y no se enuncian como cifras del protocolo.

## Reporte al pulso

- **Cómo reporta el sistema cada refresco:** en producción desde el 31-oct-2026: la consola y la app suman cada consulta a una cubeta por minuto; el cron del webhook la manda al pulso cada minuto, junto con los eventos (mensajes entrantes y su latencia) y las respuestas al cliente por vía de entrega. Dirección pública de comprobación: `reparacdmx.com/dpm/comprobacion/<dato>` (primera ronda, 23:50 UTC: coincide).
- **Cómo reporta el conteo diario de usuarios:** a diario desde el 1-nov-2026 (agentes, técnicos, usuarios de la app y clientes que recibieron respuesta, por huella SHA-256).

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
