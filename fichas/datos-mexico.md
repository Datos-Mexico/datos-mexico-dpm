# Ficha de sistema · Datos México

**En vivo:** [su red, dato por dato](https://api.datosmexico.org/dpm/red/datos-mexico) · [su lámina](https://dpm-en-vivo.davidfernando.workers.dev/?lamina=3) · [lo que dice el pulso](https://api.datosmexico.org/dpm/v1/sistemas/datos-mexico)

## Identidad

- **Nombre del sistema:** Datos México
- **Operador:** Observatorio Datos México
- **Dirección pública:** https://datosmexico.org · https://api.datosmexico.org
- **Qué entrega a las personas:** observatorio académico de datos públicos mexicanos: series, cubos, tabulados y microdatos del INEGI, CONSAR y otras fuentes oficiales, por sitio y por API pública, con verificación al peso contra la fuente.
- **Fecha de adhesión declarada:** 2026-10-31
- **Fecha de adhesión verificada:** 2026-11-07 (la fijó el pulso)

## Así lo dice el pulso

Lectura del 16 de diciembre de 2026 a las 01:04 UTC (protocolo 0.12.0). Lo vivo está en
`api.datosmexico.org/dpm/v1/sistemas/datos-mexico` y en su red,
`api.datosmexico.org/dpm/red/datos-mexico`.

| Dato | Qué es | Clase o cadencia |
|---|---|---|
| `aeronaves-dia` | Aeronaves sobre México, día por día (archivo diario de adsb.lol) | sin sigla · cada 10 minutos |
| `aeronaves-entrega` | Aeronaves en vivo sobre el centro de México, entregadas a quien las mira (apagado) | sin ventana: aún sin medida |
| `asistentes-lecturas` | Lecturas del observatorio hechas por asistentes de inteligencia artificial a nombre de una persona | sin sigla · cada 91 segundos |
| `barcos-radar-veracruz` | Barcos en el mar frente a Veracruz, vistos por el radar del satélite Sentinel-1 | sin sigla · cada 30 minutos |
| `barcos-veracruz` | Buques atracados y las horas de cada escala en el puerto de Veracruz | sin sigla · cada 5 minutos |
| `clima-capitales` | Pronóstico de modelo para las 32 capitales (no es medición) | sin sigla · cada 5 minutos · al día con su fuente |
| `clima-entrega` | Entrega en vivo del clima de las 32 capitales (no es la antigüedad de la medición) | **DPS** · llega en 368 milisegundos · sostenida con su última hora con gente |
| `clima-estaciones` | Medición oficial del clima en las 32 capitales (SMN, cada hora) | sin sigla · cada 15 minutos · al día con su fuente |
| `dof-diario` | Diario Oficial de la Federación: índice del día y ejemplar completo firmado | sin sigla · cada 5 minutos |
| `dof-indicadores` | Indicadores que publica el Diario Oficial de la Federación: tipo de cambio, UDI, TIIE, CPP y CCP | sin sigla · cada 15 minutos · al día con su fuente |
| `ecobici-estaciones` | Bicicletas y anclajes disponibles en cada cicloestación de ECOBICI (Ciudad de México) | sin sigla · cada 82 segundos |
| `focos-calor` | Focos de calor detectados por satélite en México (NASA FIRMS) | sin sigla · cada 5 minutos |
| `leyes-federales` | Leyes federales vigentes: texto vigente de cada una e historia de sus reformas | sin sigla · cada 10 minutos |
| `sismos-ssn` | Sismos recientes del Servicio Sismológico Nacional | sin sigla · cada 60 segundos · le falta declarar el reloj de su fuente |
| `vuelos-aicm` | Salidas y llegadas del Aeropuerto Internacional de la Ciudad de México, según su tablero público | sin sigla · cada 58 minutos |
| `vuelos-asur-entrega` | Despegues y aterrizajes en los nueve aeropuertos de ASUR, entregados a quien los mira | **DPM** · llega en 7.2 segundos · sostenida con su última hora con gente |

Un dato más lento que un minuto no lleva sigla y se dice con su cadencia: no es
una falla (`PROTOCOLO.md` §4). Desde la 0.12.0 el sistema cuenta en las cifras
del protocolo desde su primer reporte.

## Datos que el sistema entrega

| Dato | Fuente | Reloj de la fuente | Reloj del refresco | Última verificación | Modo (servido · custodiado) | Clase |
|---|---|---|---|---|---|---|
| Medición oficial del clima en las 32 capitales (`clima-estaciones`, desde el 2026-11-09) | Servicio Meteorológico Nacional (CONAGUA): la observación sinóptica horaria del observatorio de cada capital, publicada en WIS2 de la OMM y leída de sus cachés globales | cada hora (medido el 2026-11-09: el SMN publica un lote de unas 66 estaciones once minutos después de la hora; algunas llegan tarde) | desde el minuto 8 de cada hora, una consulta por minuto hasta que aparece el lote; luego las 32 de una vez, repasos a los minutos 20, 30 y 45 y en las dos horas siguientes, y relleno de las últimas 23 horas al minuto 50 | en cada lectura: integridad del BUFR (estación y hora pedidas, huella SHA-256, mensaje original guardado), completitud de 32, rangos por los récords mensuales del propio observatorio, salto contra la lectura anterior, lectura repetida y cotejo con el aeropuerto (METAR) | custodiado (`api.datosmexico.org/api/v1/clima/medicion`) | sin sigla por la cota de la fuente, siempre: la medición es horaria |
| Entrega en vivo del clima (`clima-entrega`, desde el 2026-11-09) | Datos México: el evento es la llegada de cada lectura (medición oficial, aeropuerto o pronóstico) al observatorio; latencia de la fuente 0 por definición | por evento | vía de entrega: las páginas abiertas reciben la lectura empujada por WebSocket y el navegador confirma; la latencia se mide con el reloj del servidor, de la lectura guardada a la confirmación, y solo cuentan las páginas visibles | cada entrega confirmada; las páginas ocultas se cuentan aparte y no entran | custodiado (`api.datosmexico.org/api/v1/clima/entrega`) | la fija el pulso con la peor latencia de la ventana; sin entregas, sin ventana |
| Pronóstico de modelo para las 32 capitales (`clima-capitales`; hasta el 2026-11-09 se llamó «clima actual») | Open-Meteo, agregador de modelos numéricos: no es medición | cada 15 minutos (medido: la fuente declara `interval = 900` en cada respuesta) | cada 5 minutos, un pedido para los 32 puntos de los observatorios | en cada refresco: 32 de 32 respuestas, coordenadas que coinciden, intervalo reciente; además guarda el valor de la hora siguiente, contra el que se calcula el error del modelo | custodiado (`api.datosmexico.org/api/v1/clima/actual`); el pronóstico de 16 días de la portada sigue servido desde Open-Meteo | sin sigla por la cota de la fuente |
| Sismos recientes del SSN (`sismos-ssn`) | Servicio Sismológico Nacional, UNAM (canal RSS) | por evento; latencia de publicación en medición desde el 2026-10-31 (sonda por minuto) | cada minuto, lectura del canal | cada lectura correcta; sismos con origen, lugar y profundidad tal como los publica el SSN | custodiado (`api.datosmexico.org/api/v1/sismos/recientes`) | sin sigla hasta declarar la latencia medida |
| Focos de calor detectados por satélite en México (`focos-calor`, desde el 2026-12-06) | NASA FIRMS (Fire Information for Resource Management System): detecciones de VIIRS en NOAA-20 y NOAA-21 y de MODIS en Aqua | por evento: cada paso de satélite; latencia declarada de 4 horas (medida la primera noche: de 95 a 224 minutos) | cada 5 minutos | cada lectura correcta; cada foco con su entidad y municipio | custodiado (`api.datosmexico.org/api/v1/focos/ahora`) | sin sigla por su fuente |
| Bicicletas y anclajes disponibles en cada cicloestación de ECOBICI (`ecobici-estaciones`, desde el 2026-12-07) | ECOBICI, sistema de bicicletas públicas de la Ciudad de México: su fuente pública en tiempo real (GBFS) | cada 30 segundos (lo declara la fuente en cada respuesta) | cada 20 segundos, tres lecturas por minuto | cada lectura correcta; solo se guardan los cambios por estación | custodiado (`api.datosmexico.org/api/v1/ecobici/ahora`) | DPM en la lectura del pulso del 2026-12-08 a las 18:51 UTC; la fija el pulso |
| Aeronaves sobre México, día por día (`aeronaves-dia`, desde el 2026-12-07) | adsb.lol, red de receptores ADS-B de voluntarios: su archivo diario, procesado por el observatorio | por evento: un archivo por día; latencia declarada de 8 horas | cada 10 minutos, consulta de lo ya publicado | cada día que entra, con su resumen comprobado | custodiado (`api.datosmexico.org/api/v1/aeronaves/dias`) | sin sigla por su fuente |
| Aeronaves en vuelo a 250 millas náuticas de la Ciudad de México (`aeronaves-centro`) | adsb.lol, red de receptores ADS-B de voluntarios | cada segundo, según la fuente | cada 90 segundos; **inactiva**: falta la llave de adsb.lol y no se consulta | sin lecturas | custodiado | sin reportes: no está en el pulso |
| Buques atracados y las horas de cada escala en el puerto de Veracruz (`barcos-veracruz`, desde el 2026-12-07) | Administración del Sistema Portuario Nacional Veracruz (ASIPONA Veracruz): los reportes públicos de su Módulo de Información Portuaria (MEDI-PORT) | por evento: cada movimiento de un buque; latencia sin declarar, en medición | cada 5 minutos | cada lectura correcta de los tres reportes | custodiado (`api.datosmexico.org/api/v1/barcos/veracruz/ahora`) | sin sigla: sin latencia declarada |
| Barcos en el mar frente a Veracruz, vistos por el radar del satélite Sentinel-1 (`barcos-radar-veracruz`, desde el 2026-12-08) | Copernicus Sentinel-1 (Unión Europea, operado por la Agencia Espacial Europea): sus imágenes de radar, procesadas por el observatorio | por evento: una pasada cada tres días; latencia sin declarar (la primera tardó 15.2 horas) | cada 30 minutos, consulta de lo ya procesado | cada pasada que entra, con su resumen y su imagen comprobados | custodiado (`api.datosmexico.org/api/v1/barcos/veracruz/radar`) | sin sigla por su fuente |
| Salidas y llegadas del Aeropuerto Internacional de la Ciudad de México, según su tablero público (`vuelos-aicm`, desde el 2026-12-08) | Aeropuerto Internacional de la Ciudad de México (AICM): el tablero de vuelos de su sitio | por evento: cada cambio de un vuelo en el tablero; latencia sin declarar (el aeropuerto no dice en cuánto tiempo actualiza el tablero, y el tablero no trae la hora de cada cambio) | cada 5 minutos, el tablero completo: de cinco a siete páginas, de dos en dos como mucho | cada lectura correcta del tablero completo: si una página falla, la lectura no cuenta; solo se guardan los cambios por vuelo, con la lectura que los vio y la anterior | custodiado (`api.datosmexico.org/api/v1/vuelos/aicm`) | sin sigla: sin latencia declarada (así la fijó el pulso el 2026-12-08 a las 18:51 UTC, con su primera hora de lecturas) |
| Despegues y aterrizajes en los nueve aeropuertos de ASUR, entregados a quien los mira (`vuelos-asur-entrega`, desde el 2026-12-09) | Tableros públicos de vuelos de ASUR (Cancún, Cozumel, Mérida, Oaxaca, Veracruz, Villahermosa, Huatulco, Tapachula y Minatitlán): el evento es la hora que el tablero le pone a cada despegue y a cada aterrizaje | por evento; latencia declarada de 45 segundos (cada cuánto se lee un aeropuerto con vuelos, más lo que tarda una lectura); la que vale es la medida, de la hora del tablero al momento en que se vio el cambio | vía de entrega: los tableros se leen solo mientras alguna página del observatorio está abierta y a la vista, cada 30 segundos los aeropuertos con un vuelo por salir o por llegar; el aviso se empuja por WebSocket y el navegador confirma; la latencia va de la hora del tablero (o del momento en que se vio el cambio, si el tablero se adelantó) a la confirmación, con el reloj del servidor | cada aviso confirmado por una página que lo tiene en pantalla | custodiado (`api.datosmexico.org/api/v1/vuelos/entrega`) | sin sigla desde su primera hora (lectura del pulso del 2026-12-09 a las 02:59 UTC): los tableros dan por despegado o aterrizado un vuelo minutos después de la hora que ellos mismos le ponen; en esa hora, hasta 37 minutos. La fija el pulso, hora por hora |
| Aeronaves en vivo, entregadas a quien las mira (`aeronaves-entrega`, declarado el 2026-12-09) | adsb.lol, red de receptores de voluntarios (ODbL 1.0) | por evento | vía de entrega; apagado: la fuente pide una llave que el observatorio no tiene y decidió no pedir, así que no se lee ni se entrega nada | ninguna | custodiado (`api.datosmexico.org/api/v1/aeronaves/entrega`) | sin ventana: nunca ha tenido una entrega |
| Lecturas del observatorio hechas por asistentes de inteligencia artificial a nombre de una persona (`asistentes-lecturas`, desde el 2026-12-08) | Datos México: las visitas que llegan a datosmexico.org y a api.datosmexico.org; cuál es de un asistente lo dice Cloudflare, que verifica de dónde viene cada robot (categoría «AI Assistant») | por evento: cada lectura, que se anota en el momento en que ocurre; latencia declarada de 45 segundos (lo que espera a entrar en la cuenta) | dos veces por minuto, una sola sentencia que marca lo no contado | cada cuenta correcta; solo se publica lo que la cuenta ya incluyó | custodiado (`api.datosmexico.org/api/v1/uso/asistentes`) | DPM en la lectura del pulso del 2026-12-08 a las 18:51 UTC; la fija el pulso |
| Diario Oficial de la Federación: índice del día y ejemplar completo firmado (`dof-diario`, declarado el 2026-12-15 a las 02:50 UTC) | Diario Oficial de la Federación, Secretaría de Gobernación: el servicio SIDOF (el índice de cada edición) y el ejemplar completo en PDF con firma electrónica | por evento: el evento es la firma de cada ejemplar; el DOF no declara a qué hora publica | cada 5 minutos se lee el índice del día; los ejemplares los baja aparte un custodio, por partes | cada lectura correcta del índice; cada ejemplar se guarda sin cambiarle un byte, con su huella SHA-256 y su firma verificada | custodiado (`api.datosmexico.org/api/v1/dof/hoy`) | sin sigla en la lectura del pulso del 2026-12-15 a las 04:02 UTC; la fija el pulso |
| Series, cubos y tabulados del INEGI, CONSAR, ANUIES y demás fuentes custodiadas | fuente oficial de cada conjunto | mensual, trimestral o anual según el conjunto | manual, sin refresco automático | registrada por conjunto en la bitácora de la API | custodiado | sin sigla |

## Cómo se presentan el clima y su entrega

La medición y la entrega son dos datos distintos, con dos relojes distintos, y se presentan juntos y en ese orden, nunca
mezclados: «Medición oficial de hace 4 minutos, fuente cada hora · Entregada por Datos México en 0.3 segundos». La primera
cifra es la antigüedad de una medición ajena que se toma cada hora; la segunda, lo que tardó la salida del observatorio. El
observatorio no dirá «clima por segundo» ni ninguna frase que atribuya a la medición la clase de la entrega: si lo hiciera, el
protocolo entero perdería credibilidad. Si la entrega alcanza la clase por segundo, se dice de la entrega.

Por qué la medición es horaria: CONAGUA tiene una red de estaciones automáticas que publicaba cada 10 minutos, pero su portal
no entrega datos de ninguna de sus 730 estaciones (verificado el 2026-11-09). Una sonda diaria lo vigila
(`api.datosmexico.org/api/v1/clima/sonda-emas`); si vuelve, la medición migra a 10 minutos y la ficha se actualiza.

## Tomas

Dónde se conecta cualquiera a cada dato público (`PROTOCOLO.md` §6 bis). Todas son abiertas, sin llave y sin cuenta, y
responden con el dato como está en ese instante. La lista viva, con la clase y el ritmo de cada dato, está en
`api.datosmexico.org/dpm/v1/tomas`; lo de abajo es lo que el pulso tenía declarado el 2026-12-10 a las
02:13 UTC. El ritmo de cada dato no se escribe aquí: lo mide el pulso.

| Dato | Toma |
|---|---|
| `aeronaves-dia` | `https://api.datosmexico.org/api/v1/aeronaves/dias` |
| `asistentes-lecturas` | `https://api.datosmexico.org/api/v1/uso/asistentes` |
| `barcos-radar-veracruz` | `https://api.datosmexico.org/api/v1/barcos/veracruz/radar` |
| `barcos-veracruz` | `https://api.datosmexico.org/api/v1/barcos/veracruz/ahora` |
| `clima-capitales` | `https://api.datosmexico.org/api/v1/clima/actual` |
| `clima-estaciones` | `https://api.datosmexico.org/api/v1/clima/medicion` |
| `ecobici-estaciones` | `https://api.datosmexico.org/api/v1/ecobici/ahora` |
| `focos-calor` | `https://api.datosmexico.org/api/v1/focos/ahora` |
| `sismos-ssn` | `https://api.datosmexico.org/api/v1/sismos/recientes` |
| `vuelos-aicm` | `https://api.datosmexico.org/api/v1/vuelos/aicm` |
| `clima-entrega`, `vuelos-asur-entrega`, `aeronaves-entrega` | sin toma: la conexión en vivo por la que salen solo atiende hoy a las páginas del observatorio. Abrirla a terceros está pendiente |

## Personas

- **Desde el protocolo 0.12.0 (15-dic-2026):** le reporta al pulso a todas las personas del día, tenga clase o no el dato que recibieron. Hasta la 0.11.0 solo a quien recibió un dato que tuvo clase ese día; por eso el 14-dic-2026 el pulso le contó una persona.
- **Cómo cuenta el sistema a las personas distintas de cada día:** cuenta a quien recibió un dato que puede estar en clase, desde una página del observatorio abierta en un navegador, y que no es un robot verificado: `ecobici-estaciones` con una respuesta correcta y, desde el 14 de diciembre de 2026 (21:52, hora del centro de México; el primer día completo es el 15), las tres entregas en vivo (`clima-entrega`, `vuelos-asur-entrega` y `aeronaves-entrega`) al aceptar la conexión, que es cuando la página recibe lo último que hay. Para saber que dos pedidos son de la misma persona sin saber quién es, de cada pedido guarda solo una huella que sirve ese día: SHA-256 de la dirección de internet y el navegador con una sal al azar de 32 bytes, y junto a ella, qué datos recibió. La dirección y el navegador no se guardan. Al cerrar el día se cuentan las huellas, y las huellas y la sal se borran: queda el número, y cuántas personas hubo con cada combinación de datos. Al pulso le reporta a quienes recibieron algún dato que tuvo clase ese día (lo lee del historial de clases que el pulso publica); si ninguno la tuvo, reporta a todos los que recibieron algo y el pulso no los suma. **En el navegador no se guarda nada**: no hay identificador en el navegador, que era la decisión pendiente. Es un conteo corto: deja fuera a quien consulta la API con un programa propio; cuenta la conexión aceptada, no que la pestaña estuviera a la vista; una persona con dos navegadores, o que cambia de red, cuenta dos veces. Método aceptado por el CEO el 8 de diciembre de 2026; las entregas en vivo se cuentan por su decisión del 14 de diciembre («contar a todos»). Código: `src/uso/personas.ts` en la API
- **Desde cuándo existe ese conteo:** 2026-12-08. Ese día quedó a medias y no se reporta; el primer día completo es el 2026-12-09

## Reporte al pulso

- **Cómo reporta el sistema cada refresco:** la propia API del observatorio reporta por HTTP con su llave, como cualquier sistema adherido: un resumen por refresco del pronóstico (cada 5 minutos), por lectura de sismos (cada minuto), por cada minuto en que consultó la medición oficial y, para la entrega en vivo, por cada minuto con entregas confirmadas (entregas y peor latencia), con el catálogo redeclarado cada hora. Direcciones de comprobación: `/api/v1/clima/comprobacion`, `/api/v1/clima/comprobacion/estaciones`, `/api/v1/clima/comprobacion/entrega` y `/api/v1/sismos/comprobacion`. Los avisos de vuelos se reportan igual que la entrega del clima, por cada minuto con avisos o con entregas confirmadas, y su comprobación está en `/api/v1/vuelos/comprobacion/entrega`. Las fuentes en vivo que entraron desde el 6 de diciembre de 2026 (focos, ECOBICI, aeronaves, barcos, lecturas de asistentes y vuelos) reportan igual, un resumen por minuto con refrescos, y cada una tiene su comprobación en `/api/v1/fuentes/{dato}/comprobacion`; su catálogo, con escalón, condiciones de uso y relojes, está en `api.datosmexico.org/api/v1/fuentes`
- **Cómo reporta el conteo diario de usuarios:** la propia API, una vez cerrado el día, por `POST /dpm/v1/usuarios` con su llave y con el método escrito en cada reporte; si el pulso no lo acepta, guarda el número y reintenta hasta siete días. Los días contados se pueden leer también en `api.datosmexico.org/api/v1/uso/personas`

## Insignia

- **Dónde muestra el sistema la insignia del protocolo:** página pública del protocolo datosmexico.org/dpm (EN PRODUCCIÓN desde el 31-oct-2026, muestra la insignia de cada sistema adherido) y pie de datosmexico.org (PR #175 del sitio, pendiente de merge). Insignia viva: `https://api.datosmexico.org/dpm/v1/insignia/datos-mexico.svg`

## Compromisos del operador

- [x] declara los tres relojes en cada dato que muestra o sirve (pendiente de implementar donde aún no se muestran);
- [x] reportará al pulso conforme a `PULSO.md`;
- [x] acepta que la clase la fija el reloj y no el operador;
- [x] no presume ninguna cadencia mayor a un minuto con sigla ni insignia;
- [x] no enuncia en público cifras del protocolo que el pulso no haya producido.

Firma del operador: Observatorio Datos México · 2026-10-31
