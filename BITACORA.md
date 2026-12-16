# Bitácora del Protocolo DPM

Qué se hizo, cuándo, quién, con qué evidencia. Una línea por entrada; sin
enlace o archivo que la respalde, la línea no entra. El detalle de cada cambio
de regla está en [`CHANGELOG.md`](CHANGELOG.md); la bitácora de la
implementación del pulso está en
[`datos-mexico-api/docs/BITACORA.md`](https://github.com/Datos-Mexico/datos-mexico-api/blob/main/docs/BITACORA.md).
Las horas son UTC.

`dpm#N` es un pull request de este repositorio; `api#N`, uno de
[datos-mexico-api](https://github.com/Datos-Mexico/datos-mexico-api).

## Entradas

| Fecha | Quién | Qué se hizo | Evidencia |
|---|---|---|---|
| 2026-10-31 | DabtcAvila | Protocolo 0.1.0: primera formalización pública. Nombre y siglas, los tres relojes, clases por periodo observado, degradación automática, registro inicial de cuatro sistemas en adhesión declarada. | [dpm#1](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/1) |
| 2026-10-31 | DabtcAvila | Protocolo 0.2.0: especificación del pulso y de la insignia; fichas completas. El pulso se implementa en la API (rutas `/dpm/v1`, base propia, cron por minuto). | [dpm#2](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/2), [api#1](https://github.com/Datos-Mexico/datos-mexico-api/pull/1) |
| 2026-10-31 | DabtcAvila | Protocolo 0.2.1: aclaraciones de `PULSO.md` que salieron al implementarlo (minuto evaluado `T = ahora − 5 min`, llave antes de validar). El pulso entra a producción. | [dpm#3](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/3), [dpm#4](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/4), [api#2](https://github.com/Datos-Mexico/datos-mexico-api/pull/2), [api#3](https://github.com/Datos-Mexico/datos-mexico-api/pull/3) |
| 2026-10-31 | DabtcAvila | Protocolo 0.3.0: fuentes por evento y vía de entrega. El primer sistema que reportó quedaba fuera de clase por construcción. | [dpm#5](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/5), [api#4](https://github.com/Datos-Mexico/datos-mexico-api/pull/4) |
| 2026-10-31 | DabtcAvila | El Observatorio cumple su propio protocolo: clima de las 32 capitales custodiado y reportado al pulso. Página `/dpm` e insignias en producción. | [api#5](https://github.com/Datos-Mexico/datos-mexico-api/pull/5), [dpm#6](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/6) |
| 2026-10-31 | DabtcAvila | Protocolo 0.4.0: comprobación de cara pública. Hasta aquí el pulso juzgaba solo con lo que cada sistema decía de sí mismo. | [dpm#7](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/7), [api#6](https://github.com/Datos-Mexico/datos-mexico-api/pull/6) |
| 2026-10-31 | DabtcAvila | Se abre la investigación «¿Tiene México un dato público que llegue en segundos?». | [dpm#8](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/8), [`docs/fuentes-por-minuto.md`](docs/fuentes-por-minuto.md) |
| 2026-11-01 | DabtcAvila | Vigilancia externa del pulso (cada diez minutos, desde GitHub Actions) y guía de adhesión con ejemplos en Node y Python. | [dpm#10](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/10), [`tools/vigilancia.mjs`](tools/vigilancia.mjs), [`GUIA-ADHESION.md`](GUIA-ADHESION.md) |
| 2026-11-01 | DabtcAvila | Auditoría 001, a ReparaCDMX: diez minutos al azar del reporte contra las tablas del sistema. De ella salen dos precisiones, la 0.4.1. | [dpm#12](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/12), [`auditorias/2026-11-01-reparacdmx.md`](auditorias/2026-11-01-reparacdmx.md), [dpm#11](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/11), [api#9](https://github.com/Datos-Mexico/datos-mexico-api/pull/9) |
| 2026-11-07 | el pulso | Datos México y ReparaCDMX pasan a adhesión verificada: siete días civiles completos con reportes puntuales. Nadie lo escribió; lo fijó el reloj a las 06:05 UTC. | `historial_estados` en [/dpm/v1/sistemas/datos-mexico](https://api.datosmexico.org/dpm/v1/sistemas/datos-mexico) y [/dpm/v1/sistemas/reparacdmx](https://api.datosmexico.org/dpm/v1/sistemas/reparacdmx) |
| 2026-11-09 | DabtcAvila | Los sismos del SSN, medidos: 275 sismos del 1 al 9 de noviembre; el canal público los publica entre 12 minutos y 10 horas después de ocurrir. No es una fuente por minuto. | [dpm#14](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/14), [`docs/fuentes-por-minuto.md`](docs/fuentes-por-minuto.md) |
| 2026-11-10 | DabtcAvila | Clima oficial del SMN y entrega en vivo en la ficha de Datos México. Auditoría 002: halla que `clima-entrega` pasó 16 horas «sin ventana» aunque entregaba en menos de un segundo. De ahí sale la 0.5.0. | [dpm#15](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/15), [dpm#16](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/16), [`auditorias/2026-11-10-datos-mexico-clima.md`](auditorias/2026-11-10-datos-mexico-clima.md), [dpm#17](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/17), [api#18](https://github.com/Datos-Mexico/datos-mexico-api/pull/18) |
| 2026-11-11 | DabtcAvila | Protocolo 0.6.0: un dato por entrega estable se ve estable aunque nadie lo esté usando. | [dpm#18](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/18), [api#20](https://github.com/Datos-Mexico/datos-mexico-api/pull/20) |
| 2026-11-12 | DabtcAvila | Calidad del aire (SINAICA) y pronóstico por municipio del SMN, medidos: horaria la primera, una emisión al día el segundo. | [dpm#19](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/19) |
| 2026-12-03 | DabtcAvila | Pulso local: el worker de producción de la API, fijado por commit y sin modificar, corre en Docker con un sistema de ejemplo que le reporta la carga del equipo, su alta con un administrador local y un tablero. El único cambio de código es el disparador programado. | [`compose.yaml`](compose.yaml), [`pulso-local/`](pulso-local/) |
| 2026-12-03 | DabtcAvila | Corrida de verificación del pulso local. El dato se declara a las 19:45:54; el pulso acepta 66 de 66 resúmenes por minuto; a las 20:51:00 evalúa `T` = 20:46 y le da **DPM** con `W` = 5,295 ms, 65 minutos después de nacer. | [`pulso-local/verificacion/2026-12-03.md`](pulso-local/verificacion/2026-12-03.md) |
| 2026-12-03 | DabtcAvila | La clase se cae sola: el sistema se detiene a las 20:51:31 y a las 20:57:00 el pulso evalúa `T` = 20:52 y lo deja **fuera de clase**, con `W` = 63,630 ms. Nadie editó el historial. | [`pulso-local/verificacion/2026-12-03.md`](pulso-local/verificacion/2026-12-03.md) |
| 2026-12-03 | DabtcAvila | La clase regresa sola: con el sistema de vuelta desde las 20:57:47, a las 22:03:00 el pulso evalúa `T` = 21:58 y le devuelve **DPM** (`W` = 5,035 ms), en la primera ventana de 60 minutos que ya no contiene el hueco. | [`pulso-local/verificacion/2026-12-03.md`](pulso-local/verificacion/2026-12-03.md) |
| 2026-12-03 | DabtcAvila | La corrida destapa un defecto del sistema de ejemplo: su cara pública salía de un registro en memoria que se perdía al reiniciar, y tras el rearranque cuatro comprobaciones seguidas no coincidieron (27, 147, 267 y 386 refrescos vistos contra 626 reportados). Se corrige guardando el registro en disco; en una segunda corrida, tras reiniciar el sistema a las 22:13:24, la comprobación de las 22:20 coincide (175 contra 158). | [`pulso-local/sistema/sistema.mjs`](pulso-local/sistema/sistema.mjs), [`pulso-local/verificacion/2026-12-03.md`](pulso-local/verificacion/2026-12-03.md) |
| 2026-12-03 | DabtcAvila | Tres comprobaciones más: apagar y levantar conservando los volúmenes mantiene el historial y emite una llave nueva; con la red del contenedor deshabilitada el pulso arranca y responde; una copia clonada desde cero levanta y su primer resumen es aceptado al minuto. | [`pulso-local/verificacion/2026-12-03.md`](pulso-local/verificacion/2026-12-03.md) |
| 2026-12-03 | DabtcAvila | README y registro al día con la lectura del pulso de producción de las 19:50; licencia MIT para el código, la del cliente de Python. | [`README.md`](README.md), [`REGISTRO.md`](REGISTRO.md), [`LICENSE-CODIGO`](LICENSE-CODIGO) |
| 2026-12-03 | DabtcAvila | El pulso local, levantado desde cero en máquinas limpias de GitHub, Linux x86-64 y Linux ARM64. En las dos aparece **DPM** a la hora (`W` = 5,006 y 5,007 ms) y, al detener el sistema, la clase se cae sola cinco minutos después (`W` = 64,962 y 64,709 ms). Queda como comprobación automática de cada pull request que toque el pulso local. | [`pulso-local/verificacion/2026-12-03.md`](pulso-local/verificacion/2026-12-03.md), [`.github/workflows/pulso-local.yml`](.github/workflows/pulso-local.yml) |
| 2026-12-09 | DabtcAvila | Protocolo 0.7.0: cada dato publica, además de su clase, su ritmo (cuántos datos por segundo trae mientras fluye, medido por el pulso) y su toma (dónde se conecta cualquiera a recibirlo). Una emisión continua de contenido ya hecho es fuente de su emisión y no vuelve a contar el contenido. Las clases no cambian. | [dpm#26](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/26), [api#57](https://github.com/Datos-Mexico/datos-mexico-api/pull/57) |
| 2026-12-10 | DabtcAvila | El pulso 0.7.0 entra a producción a las 01:21 UTC. Cada dato publica su ritmo y, una hora después, el pulso lista doce tomas: diez del Observatorio (cada fuente se volvió a declarar sola en su minuto de la hora) y dos de BPM Stream, que ese día declaró su emisión (`emision-en-vivo`). | [api#57](https://github.com/Datos-Mexico/datos-mexico-api/pull/57), [/dpm/v1/tomas](https://api.datosmexico.org/dpm/v1/tomas), [dpm#27](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/27) |
| 2026-12-10 | el pulso | BPM Stream tiene por primera vez datos en clase: la emisión de sus sets, **DPS** desde las 01:42 UTC (peor desfase de la hora, 228 ms), y los latidos de quien escucha, **DPM** desde las 01:48 UTC (peor latencia, 5.2 s). Los fijó el reloj con una persona oyendo un set y compartiendo su pulso. | `clase_desde` en [/dpm/v1/sistemas/bpm-stream](https://api.datosmexico.org/dpm/v1/sistemas/bpm-stream) |
| 2026-12-10 | DabtcAvila | Se adhiere Network Alert, quinto sistema del registro y el primero de seguridad de Internet. Pasa de leer sus fuentes cada diez minutos a preguntar dos veces por minuto a las que publican seguido, con la etiqueta de la respuesta anterior; los relojes de sus fuentes se midieron en sus cabeceras (diez segundos las páginas de estado, sesenta los avisos de GitHub, hasta una hora el catálogo de CISA). | [`fichas/networkalert.md`](fichas/networkalert.md), [networkalert#1](https://github.com/DabtcAvila/networkalert/pull/1), [networkalert#2](https://github.com/DabtcAvila/networkalert/pull/2) |
| 2026-12-10 | DabtcAvila | Ficha de INDEPAR al día: su reporte de cada publicación y su insignia están en operación desde el 2026-11-01 (la ficha los daba por pendientes); el pulso guarda 89 publicaciones. | [`fichas/indepar.md`](fichas/indepar.md) |
| 2026-12-10 | DabtcAvila | INDEPAR deja de ser un sistema que solo reporta cuando publica: un reloj del retiro consulta cada día su fuente (CONSAR, vía la API de Datos México), dice hasta qué mes llega lo publicado y hasta cuál la fuente, y reporta esa consulta. Primera lectura: publicado a junio de 2025; la fuente, recursos a diciembre de 2025 y comisiones a junio. El portal oficial de datos abiertos rechazó las consultas automáticas y no se rodeó. | [`fichas/indepar.md`](fichas/indepar.md), [/dpm/v1/sistemas/indepar](https://api.datosmexico.org/dpm/v1/sistemas/indepar), `indeparmx.org/api/reloj` |
| 2026-12-10 | DabtcAvila | El pulso ya no solo juzga: enseña lo que le llegó. Ruta pública `GET /dpm/v1/serie`: los resúmenes de los últimos 15 minutos, el día por horas y los cambios de clase del día; y, de los datos por vía de entrega, cuántas entregas hubo en cada hora y cuánto tardó la más lenta. No fija ninguna clase: `/estado` sigue siendo la única fuente de las cifras del protocolo. El día por horas se cuenta con el índice de la tabla y se guarda en caché (20 s la respuesta, una hora las horas cerradas). | [api#59](https://github.com/Datos-Mexico/datos-mexico-api/pull/59), [api#61](https://github.com/Datos-Mexico/datos-mexico-api/pull/61), [dpm#32](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/32), [dpm#33](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/33), [`PULSO.md`](PULSO.md) §9 |
| 2026-12-10 | DabtcAvila | Los datos del Observatorio declarados en el protocolo, sobre el mapa del país: «México, capa por capa». Ocho vistas del mismo mapa: todo junto, los sismos a su profundidad (y lo que tarda el SSN en publicarlos), los focos de calor por estado, lo que mide el SMN contra el pronóstico, los vuelos del AICM y las aeronaves del último día en custodia, los barcos de Veracruz a escala, las cicloestaciones de ECOBICI y de qué leen los asistentes de inteligencia artificial. Unida a las 20:20 UTC y comprobada en producción: las ocho vistas leen sus datos. Lee solo tomas públicas y el pulso, y solo mientras está a la vista. | <https://datosmexico.org/capas>, [sitio#211](https://github.com/Datos-Mexico/datos-mexico-site/pull/211) |
| 2026-12-10 | DabtcAvila | «México, capa por capa» entra a la portada del Observatorio, después de las cinco capas en vivo, y a la página del protocolo, bajo la lista de sistemas adheridos. En la portada es una tarjeta que pasa sola por cuatro vistas: no se descarga hasta que la sección está cerca, lee nueve veces al abrir (unos 320 KB), luego una vuelta cada diez minutos, y nada cuando sale de la pantalla. | [sitio#212](https://github.com/Datos-Mexico/datos-mexico-site/pull/212), <https://datosmexico.org>, <https://datosmexico.org/dpm> |
| 2026-12-10 | DabtcAvila | Cada sistema adherido, en su lámina y con sus propios datos públicos. BPM Stream: el latido, el set entero por bandas y el pulso de quien lo oyó sobre la música (solo rutas de consulta: nunca se abre el enchufe en vivo, para no contar como oyente). Network Alert: el globo, los países con señales de corte, lo urgente, las plataformas, México y sus fuentes. INDEPAR: las afores mes por mes desde 1997 (dinero y cuentas, comisión, ahorro voluntario y traspasos). ReparaCDMX: la ciudad, qué falla, cuánto cuesta, si se repara, cómo crece y su día. Cada lámina lee solo mientras se ve, y dice qué de lo que muestra no está declarado en el protocolo. | <https://dpm-en-vivo.davidfernando.workers.dev> (vista previa) |
| 2026-12-10 | DabtcAvila | «Todo conectado»: un solo modelo en tres dimensiones con lo que publican los cinco sistemas. El pulso al centro, un tronco por sistema, una rama por dato y, en cada dato, un punto por registro real leído de su toma pública: 13,686 al publicarlo (sismos, focos, estaciones, vuelos, aeronaves, buques, compases del set, lecturas de pulso, avisos, meses de cada afore, reparaciones). Tocar un punto dice qué registro es. Cada luz es una observación que llegó al pulso; la vista «24 horas» repite, hora por hora, lo que la serie contó en el día (129,178 al publicarlo) y «Relojes» pone las mismas neuronas sobre la regla del tiempo. Queda en una página con las siete láminas, cómo se lee y las rutas públicas para comprobarlo. | <https://dpm-en-vivo.davidfernando.workers.dev> (vista previa) |
| 2026-12-11 | DabtcAvila | Protocolo 0.8.0: una emisión está al aire aunque nadie la reciba. La 0.7.0 decía lo contrario y el canal de BPM Stream, que suena sin parar desde el 9 de diciembre, tenía ante el pulso un solo día con reporte de siete. Ahora el sistema reporta cada minuto lo que emite (los golpes del set y los pulsos guardados que laten con él) y eso se cuenta como emitido: suma al ritmo y nunca al caudal. La clase sigue saliendo de entregas reales a personas. El registro y la ficha dicen el canal por sus pulsos: «ocho pulsos latiendo en vivo al mismo ritmo». | [`CHANGELOG.md`](CHANGELOG.md), [api#63](https://github.com/Datos-Mexico/datos-mexico-api/pull/63), [`fichas/bpm-stream.md`](fichas/bpm-stream.md), <https://latidos.bpm-stream.com/v1/toma/emision> |
| 2026-12-12 | el pulso | La emisión de BPM Stream sale de clase a las 00:25 UTC. La comprobación de cara pública marcó «no coincide» 46 veces seguidas, de las 00:10 a las 07:40 UTC: el canal seguía emitiendo a la vista de todos y al pulso no le llegaba su reporte. | <https://api.datosmexico.org/dpm/v1/datos/bpm-stream/emision-en-vivo/comprobaciones>, <https://api.datosmexico.org/dpm/v1/datos/bpm-stream/emision-en-vivo/historial> |
| 2026-12-12 | DabtcAvila | Causa y arreglo de esa salida. El texto con que la emisión se declara (su `fuente`) medía 218 caracteres y el pulso acepta 200: al cambiar el día, a las 00:00 UTC, el pulso rechazó la declaración y el receptor de BPM Stream dejó, por ese rechazo, cada minuto que el canal sí había emitido. Reproducido antes de corregir, con un pulso de prueba que aplica el mismo tope. Corregido en el receptor a las 07:41 UTC: el texto cabe (191) y una prueba vigila el tope; una declaración rechazada ya no detiene los minutos; los 457 minutos que se habían dejado entraron como tardíos (cuentan para el historial y el ritmo, nunca para la clase), y la serie del pulso tiene 60 de 60 minutos en cada hora del hueco. El pulso devolvió el dato a **DPS** a las 07:45 UTC y la comprobación de las 07:50 coincidió: siete horas y veinte minutos fuera de clase. Pendiente: nadie recibió aviso. La vigilancia solo revisa que el pulso evalúe, no que un dato deje de coincidir, y aunque está programada cada diez minutos GitHub la corre cada nueve horas (mediana de sus 40 corridas más recientes). | <https://api.datosmexico.org/dpm/v1/serie>, cambio `bpm-stream#30` (repositorio privado), [`tools/vigilancia.mjs`](tools/vigilancia.mjs) |
| 2026-12-12 | DabtcAvila | Dos redes para que una falla así no pase siete horas sin que nadie la vea. El pulso avisa por correo a quien lo opera cuando la cara pública de un dato falla tres comprobaciones seguidas: un correo por racha, a los treinta minutos de empezar la falla, y nada cuando un dato pierde la clase por su reloj. Y la vigilancia de este repositorio revisa además que cada dato coincida; repetido contra el estado del pulso guardado durante la falla, la señala («46 comprobaciones sin coincidir, desde las 00:10 UTC»). Se dice con verdad cada cuánto corre: programada cada diez minutos, GitHub la corre una vez cada nueve horas. Pendiente: desplegar el aviso del pulso y ver llegar su correo de prueba. | [api#64](https://github.com/Datos-Mexico/datos-mexico-api/pull/64), [`tools/vigilancia.mjs`](tools/vigilancia.mjs), [`.github/workflows/vigilancia-pulso.yml`](.github/workflows/vigilancia-pulso.yml) |
| 2026-12-12 | DabtcAvila | El pulso local corre el pulso 0.8.0, el mismo de producción: la imagen fijaba la API del 11 de noviembre (0.6.0). Corrida completa en dos máquinas limpias (x86-64 y ARM64): el pulso dice 0.8.0, recibe el primer resumen al minuto, seis de seis comprobaciones de cara pública coinciden, la clase DPM aparece sola a la hora y se cae sola al detener el sistema. Sin probar: Podman, Windows, Mac con Intel. | [`pulso-local/verificacion/2026-12-12.md`](pulso-local/verificacion/2026-12-12.md), [`pulso-local/pulso/Dockerfile`](pulso-local/pulso/Dockerfile) |
| 2026-12-15 | DabtcAvila | La regla le quitó la clase dos veces en un día a un dato de la casa, `indepar/retiro-en-vivo` (DPS desde las 07:19). A las 11:15, por la comprobación: el reloj del sistema no falló, pero el pulso recibía 404 al leer su cara pública en una dirección `*.workers.dev`; se pasó a dominio propio (`retiro-en-vivo.indeparmx.org`, 19:52), la comprobación volvió a coincidir a las 20:10 y la clase regresó a las 20:05. A las 20:16, por un minuto: una ejecución del reloj arrancó 64 s tarde y repuso de golpe un minuto ya pasado; el pulso rechazó ese resumen (sus instantes caían fuera del minuto) y le quedó un hueco de 60.5 s. La clase regresó sola a las 21:17, al salir ese minuto de la ventana; desde las 22:06 el reloj del sistema corre con relevo: cada minuto lo cubren dos ejecuciones y un instante que ya pasó no se repone. Evidencia: [historial](https://api.datosmexico.org/dpm/v1/datos/indepar/retiro-en-vivo/historial) y [comprobaciones](https://api.datosmexico.org/dpm/v1/datos/indepar/retiro-en-vivo/comprobaciones) del dato. |
| 2026-12-15 | DabtcAvila | Protocolo 0.11.0: DPM es también Datos Por México. El principio pasa a ser «todo lo que pasa se cuenta, y cada cifra dice cómo se midió»; el reloj queda como una de las piezas. El texto baja de 3,646 a 2,634 palabras, con tablas y cinco dibujos, sin quitar ninguna regla. No cambia ninguna clase, ningún umbral ni ningún cálculo del pulso. | [dpm#51](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/51), [`PROTOCOLO.md`](PROTOCOLO.md), [`docs/dibujos/`](docs/dibujos/) |
| 2026-12-15 | DabtcAvila | Protocolo 0.12.0: todo lo que pasa se cuenta. Personas atendidas y caudal de todos los sistemas desde su primer reporte; cada dato dice su cadencia en palabras, si está al día con su fuente y por qué no tiene clase; consulta a demanda; latido; la insignia muestra la clase desde que el pulso la confirma. | [dpm#52](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/52), [api#95](https://github.com/Datos-Mexico/datos-mexico-api/pull/95), [api#96](https://github.com/Datos-Mexico/datos-mexico-api/pull/96), [api#97](https://github.com/Datos-Mexico/datos-mexico-api/pull/97) |
| 2026-12-15 | el pulso | El pulso 0.12.0 entra a producción a las 22:59 UTC. En su primera lectura las insignias de INDEPAR, BPM Stream, Network Alert y Flujo actuarial pasan de «adhesión declarada» a su clase (DPS, DPM, DPM y DPS), y el caudal de ingesta deja de decir cero: 65,472 observaciones de INDEPAR en 30 días. La cifra de personas no se mueve todavía: 24, el 14 de diciembre. | [/dpm/v1/estado](https://api.datosmexico.org/dpm/v1/estado), [`REGISTRO.md`](REGISTRO.md) |
| 2026-12-15 | DabtcAvila | ReparaCDMX declara a demanda sus cinco pantallas y un dato nuevo, `ubicacion-en-camino`. A las 23:17 UTC la conversación, las ofertas y los reportes pasan a DPM; el chat de la app deja de decir «fuera de clase» tras 45 días. Los viajes de ese día, reportados tarde y aceptados: diez minutos con un punto cada 15 segundos. | [/dpm/v1/sistemas/reparacdmx](https://api.datosmexico.org/dpm/v1/sistemas/reparacdmx), [`fichas/reparacdmx.md`](fichas/reparacdmx.md) |
| 2026-12-16 | DabtcAvila | El pulso local corre el pulso 0.12.0, el de producción: la imagen fijaba la API del 11 de diciembre (0.8.0). Arranque desde cero en dos máquinas limpias (x86-64 y ARM64). Corrida completa en x86-64: el pulso dice 0.12.0, da **DPM** a las 00:39:01 UTC (`T` = 00:34, `W` = 5,006 ms), 65 minutos después de nacer, y con el sistema detenido a las 00:39:01 la clase se cae sola a las 00:44 (`T` = 00:39, `W` = 64,655 ms). En ARM64 la corrida completa se interrumpió a la hora porque la máquina de GitHub perdió comunicación; se volvió a lanzar. | [dpm#53](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/53), [corrida 49674668953](https://github.com/Datos-Mexico/datos-mexico-dpm/actions/runs/49674668953) |
| 2026-12-16 | DabtcAvila | Una misma barra en todos los lugares del protocolo: «Protocolo DPM» y sus cinco partes (Portada, Sistemas, En vivo, Reglas, Compruébalo), con la actual marcada, en la portada y las reglas del sitio, en la página de cada uno de los seis sistemas y en las vistas en vivo; el README lleva los mismos cinco enlaces. Sustituye a las cuatro cajas de la portada. Recorrido con clics: desde cada lugar a las cinco partes, en escritorio y a 390 px, 40 de 40 llegan. Las vistas en vivo dicen la cadencia de cada dato («cada 5 minutos · al día») donde decían «fuera de clase». Ninguna dirección cambió. | [dpm#56](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/56), [api#114](https://github.com/Datos-Mexico/datos-mexico-api/pull/114), [sitio#237](https://github.com/Datos-Mexico/datos-mexico-site/pull/237), [sitio#238](https://github.com/Datos-Mexico/datos-mexico-site/pull/238), [sitio#241](https://github.com/Datos-Mexico/datos-mexico-site/pull/241), [las vistas en vivo](https://dpm-en-vivo.davidfernando.workers.dev) |
| 2026-12-16 | DabtcAvila | Ida y vuelta entre las dos páginas de cada sistema: su red lleva arriba «Ver su lámina en vivo» y la lámina regresa con «Ver su red, dato por dato». Cada ficha enlaza, bajo su título, a su red, a su lámina y a lo que dice el pulso; la red de cada sistema enlaza de regreso a su ficha. Comprobado con clics en los seis sistemas. | [dpm#58](https://github.com/Datos-Mexico/datos-mexico-dpm/pull/58), [api#118](https://github.com/Datos-Mexico/datos-mexico-api/pull/118), [las vistas en vivo](https://dpm-en-vivo.davidfernando.workers.dev) |

## Lo que costó trabajo

Cada punto remite a la entrada o al documento donde quedó registrado.

1. **El primer sistema real no cabía en el protocolo.** La 0.2 medía periodos
   de publicación; ReparaCDMX recibe mensajes cuando ocurren y los lleva a la
   persona sin que los pida. Quedaba fuera de clase aunque refrescara cada 20
   segundos. Hubo que distinguir fuentes por calendario y por evento, y vías
   de consulta y de entrega (0.3.0, el mismo día que el pulso entró a
   producción).
2. **Un sistema podía mentir.** El pulso juzgaba con lo que cada sistema
   reportaba de sí mismo. La 0.4.0 obliga a publicar una dirección que el
   pulso consulta por su cuenta y compara; tres fallas seguidas sacan de clase.
3. **Lo que solo se ve auditando.** La auditoría 001 encontró que agrupar los
   eventos por su minuto de origen dejaba fuera justo a los que llegan tarde, y
   que un catálogo que se redeclara a diario deshacía la corrección del pulso
   (0.4.1).
4. **La clase dependía de que alguien estuviera mirando.** Con poco público, un
   dato que entregaba en menos de un segundo pasó 16 horas «sin ventana»
   (auditoría 002). Dos versiones para arreglarlo sin regalar clase: 0.5.0 y
   0.6.0.
5. **México no tiene, entre lo revisado, una fuente pública por minuto.** La
   red de 10 minutos de CONAGUA no publica; los sismos del SSN llegan con horas
   de retraso; lo oficial vivo es horario. El protocolo lo registra tal cual y
   deja esos datos fuera de clase
   ([`docs/fuentes-por-minuto.md`](docs/fuentes-por-minuto.md)).
6. **Correr el pulso sin tocarlo.** El pulso exige que la dirección de
   comprobación sea https y la consulta él mismo; en producción lo dispara el
   cron de Cloudflare y en el mismo disparo corren el clima y los sismos. Para
   llevarlo a una máquina cualquiera sin relajar ninguna regla hizo falta una
   autoridad de certificados que existe solo en ese equipo, un reloj propio que
   dispara cada minuto con la hora exacta y una entrada que deja correr solo el
   ciclo del pulso ([`pulso-local/README.md`](pulso-local/README.md)).
7. **La primera comprobación de un dato recién nacido no coincide.** Se vio en
   la corrida del 3 de diciembre: a los cuatro minutos de vida el pulso vio 50
   refrescos en la cara pública contra 38 reportados, con un margen de 10. El
   minuto que el sistema aún no reporta pesa más que el 20 % de tolerancia
   mientras hay poca historia; diez minutos después ya coincide, y siguió
   coincidiendo. No cambia ninguna regla, porque hacen falta tres fallas
   seguidas para salir de clase y una hora de historia para entrar; queda
   anotado para quien adhiera un sistema y vea ese primer renglón.
8. **Una cara pública con amnesia.** El sistema de ejemplo llevaba su registro
   de refrescos en memoria. Al reiniciarlo, su cara pública olvidó la hora
   anterior y el pulso, que sí la recordaba, dijo cuatro veces seguidas que no
   coincidía. Con tres basta para perder la clase. El pulso tenía razón: el
   defecto era del ejemplo y solo apareció al dejarlo correr más de dos horas y
   reiniciarlo a media corrida. Ahora el registro vive en disco
   ([`pulso-local/verificacion/2026-12-03.md`](pulso-local/verificacion/2026-12-03.md)).
9. **Dibujar lo que hay, no lo que luciría.** La vista del cielo pedía aeronaves
   en vivo. La entrega existe, pero su fuente da llave por solicitud y el
   Observatorio no la tiene ni la va a pedir. La vista usa el archivo diario de
   la misma red (el minuto con más tráfico del último día en custodia) y dice
   que no es en vivo. La misma regla en lo demás: los barcos van a escala entre
   sí y se dice que su lugar en la fila no es su muelle; un foco de calor no se
   llama incendio; las lecturas de asistentes no se llaman personas (entrada
   del 2026-12-10, «México, capa por capa»).
10. **Poner 677 cicloestaciones en su alcaldía.** El contorno nacional de la
    Ciudad de México está dibujado con décimas de píxel (unos 300 metros): al
    pasar de ese mapa al de las alcaldías, solo 591 estaciones caían dentro de
    la suya. Cada estación dice su alcaldía, así que se usaron como puntos de
    control para ajustar la escala y el corrimiento: 676 de 677 (misma
    entrada).
11. **Que una página viva no gaste.** Ocho vistas son muchas lecturas. El
    lienzo lee solo con la pestaña a la vista y deja de dibujar y de leer
    cuando sale de la pantalla; la tarjeta de la portada no se descarga hasta
    que la sección está cerca y después lee una vez cada diez minutos. La serie
    del pulso, que al principio recorría la tabla entera (155,224 filas por
    lectura), quedó en 17,861 con su índice y con las horas cerradas en caché
    (entradas del 2026-12-10).
12. **Que «todos los datos» fueran todos.** La primera versión del modelo
    dibujaba un punto por dato declarado: 28 puntos. Decía la verdad y no
    mostraba nada. Lo que el protocolo une no son 28 nombres, sino lo que cada
    uno trae. Se rehízo para leer las tomas públicas y dibujar cada registro,
    sin inventar ninguno: un dato sin toma pública muestra solo lo que el pulso
    le contó en el día, y los datos abiertos que un sistema publica sin
    haberlos declarado cuelgan aparte, marcados. Leer 23 rutas al abrir cuesta:
    se hace una vez, luego cada diez minutos, y solo con el lienzo a la vista
    (entradas del 2026-12-10).
13. **Una regla que apagaba a quien nunca se apaga.** La 0.7.0 decía «una emisión
    existe cuando alguien la recibe». Sonaba prudente y era falsa: un canal que
    transmite sin parar quedaba, en el registro, como un sistema que reportó un
    día de siete. El error no estaba en el canal sino en la regla. Se separó lo
    que se había mezclado: lo que un canal **emite** (se cuenta siempre, es su
    ritmo) y lo que el mundo le deja **medir** de nuevo (entra una vez, es el
    caudal). Con las dos cifras aparte se puede decir todo lo que el canal hace
    sin inflar nada (entrada del 2026-12-11).
14. **El protocolo sacó de clase a uno de sus propios sistemas, y tenía razón.** Un
    texto dieciocho caracteres más largo que el tope del pulso bastó: al cambiar el
    día el pulso rechazó la declaración de la emisión de BPM Stream y el receptor,
    que trataba ese rechazo como si fuera de los minutos, dejó de reportar lo que
    el canal seguía emitiendo. La comprobación de cara pública lo notó a los diez
    minutos y a los veinticinco el dato ya estaba fuera de clase, sin que nadie
    interviniera: la regla hizo su trabajo contra un sistema de la casa. Lo que
    falló fue lo demás. El tope de un contrato se prueba de los dos lados, y aquí
    solo lo probaba quien lo imponía; un catálogo rechazado no debe callar los
    datos; y una comprobación que nadie escucha todavía no es una vigilancia: el
    dato pasó más de siete horas fuera de clase antes de que alguien lo viera
    (entradas del 2026-12-12).
