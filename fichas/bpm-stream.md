# Ficha de sistema · BPM Stream

**En vivo:** [su red, dato por dato](https://api.datosmexico.org/dpm/red/bpm-stream) · [su lámina](https://dpm-en-vivo.davidfernando.workers.dev/?lamina=2) · [lo que dice el pulso](https://api.datosmexico.org/dpm/v1/sistemas/bpm-stream)

## Identidad

- **Nombre del sistema:** BPM Stream
- **Operador:** David Fernando Ávila Díaz
- **Dirección pública:** https://bpm-stream.com
- **Qué entrega a las personas:** agenda, mapa, directorio de DJs y artistas y fichas de la escena de música electrónica de todo el mundo, con sede y público en México, para quien va a fiestas y conciertos y sigue a DJs. Desde el 2026-12-09, además, «En vivo»: sets que suben sus usuarios y se oyen en la página, con el pulso de quienes los escuchan compartiéndolo desde su reloj, sin nombre. Escuchar y compartir el pulso no pide cuenta; subir un set, sí.
- **Fecha de adhesión declarada:** 2026-10-31
- **Fecha de adhesión verificada:** por verificar. La fija el pulso cuando haya recibido un reporte a tiempo en cada uno de siete días completos (`PULSO.md` §8); el sistema reporta cada día desde el 2026-12-09.
- **En producción desde:** 2026-10-19
- **Ficha puesta al día:** 2026-12-09

## Así lo dice el pulso

Lectura del 16 de diciembre de 2026 a las 01:04 UTC (protocolo 0.12.0). Lo vivo está en
`api.datosmexico.org/dpm/v1/sistemas/bpm-stream` y en su red,
`api.datosmexico.org/dpm/red/bpm-stream`.

| Dato | Qué es | Clase o cadencia |
|---|---|---|
| `agenda-eventos` | Agenda de eventos de música electrónica | sin sigla · cada 15 horas |
| `emision-en-vivo` | Emisión en vivo de los sets y los pulsos que laten con ellos | **DPM** · llega en 8.1 segundos · sostenida con su última hora con gente |
| `latidos-en-vivo` | Latidos en vivo | **DPM** · llega en 25 segundos · sostenida con su última hora con gente |

Un dato más lento que un minuto no lleva sigla y se dice con su cadencia: no es
una falla (`PROTOCOLO.md` §4). Desde la 0.12.0 el sistema cuenta en las cifras
del protocolo desde su primer reporte.

## Datos que el sistema entrega

La agenda, el mapa y las fichas son un sitio estático. Esos datos se capturan,
se verifican y se guardan en el repositorio, y el sitio se vuelve a publicar;
el navegador baja los índices una sola vez al cargar y no vuelve a consultar
nada. Quedan sin sigla y se registran aquí con su cadencia en palabras.

El sitio tiene además dos datos en vivo que no salen del sitio estático sino
de un receptor propio (`latidos.bpm-stream.com`): los latidos
(`latidos-en-vivo`, desde el 2026-12-09) y la emisión de los sets
(`emision-en-vivo`, desde el 2026-12-10 UTC). Un canal se dice por los pulsos
que lleva guardados, que laten con el set en cada vuelta y solo crecen: «ocho
pulsos latiendo en vivo al mismo ritmo», en la lectura de su toma del
2026-12-11. Que nadie esté conectado en un instante no lo apaga.
Declarados en el catálogo del pulso: la agenda (`agenda-eventos`), los latidos
y la emisión.

| Dato | Fuente | Reloj de la fuente | Reloj del refresco | Última verificación | Modo (servido · custodiado) | Clase |
|---|---|---|---|---|---|---|
| Latidos en vivo, `latidos-en-vivo` (declarado en el pulso el 2026-12-09) | el pulso de quienes comparten en una sesión o en el canal de un set, medido por su reloj; llega sin nombre y se entrega como la media del grupo | por evento: cada lectura del reloj (el reloj con que se ha medido hasta hoy entrega cerca de una cada cinco segundos). Latencia declarada de 30 segundos: una lectura que llega con más de 30 segundos no entra al dato en vivo, se guarda aparte y no se cuenta; la que vale es la medida, del instante que el reloj le pone a la lectura al momento en que el receptor la recibe | vía de entrega: el pulso del grupo se empuja por WebSocket a cada pantalla que tiene abierta la sesión y vuelve como respuesta a cada reloj que manda. La latencia va del instante de la lectura más vieja que lleva el aviso al momento del envío, con el reloj del receptor. Límite declarado: cuenta el envío a cada pantalla conectada, sin confirmación del navegador y sin distinguir si la página está a la vista | cada lectura se valida al recibirla (pulso posible, instante creíble, sin repetir); no hay otra fuente contra la cual cotejarla: el reloj es la fuente. El pulso comprueba por su cuenta las entregas en `latidos.bpm-stream.com/v1/comprobacion` | custodiado | la fija el pulso con la peor latencia de la última hora con entregas. DPM desde el 2026-12-10 a las 01:48 UTC, con la primera sesión reportada a tiempo (peor latencia de esa hora: 5.2 segundos) |
| Emisión en vivo de los sets, `emision-en-vivo` (declarado en el pulso el 2026-12-10 a las 01:22 UTC) | el reloj común de cada canal: un set ya grabado suena sin parar y el receptor dice qué instante del set sale ahora. El evento es cada golpe del set en el instante en que sale y, desde la 0.8.0, cada lectura de pulso guardada que vuelve a sonar en el segundo del set en que latía. Es lo emitido, no medición nueva. El set no es un dato nuevo: es una grabación, se midió una vez al subirlo (su rejilla de compases) y no aporta observaciones al caudal (`PROTOCOLO.md` §4, «La emisión como fuente») | por evento: cada golpe del set, cuatro por compás, según la rejilla medida. Latencia declarada 0: el sistema es la fuente de su emisión y fija el instante en que sale cada golpe | vía de entrega: cada pantalla que tiene el set sonando cuenta, segundo a segundo, los golpes que de verdad sonaron (su reproductor avanzó lo mismo que el reloj de la pared) y qué tan lejos va del reloj del canal, sumado el viaje de ida y vuelta de su última señal al receptor; al cerrar cada minuto lo dice por su conexión. Los eventos del minuto son los golpes de la pantalla que más oyó; las entregas, la suma de todas; la latencia, el peor desfase dicho. Límites declarados: lo mide y lo dice la propia página, y el receptor solo acota las cifras (hasta 300 golpes por minuto y diez minutos de desfase); se mide la posición del reproductor, no el sonido que sale de la bocina, así que no incluye el retraso de audio de cada aparato; sin nadie con el set sonando no hay emisión que contar y no se reporta nada | la rejilla de compases se mide una vez, al subir el set. El pulso comprueba por su cuenta las entregas en `latidos.bpm-stream.com/v1/comprobacion/emision` | custodiado | la fija el pulso con el peor desfase de la última hora con entregas. DPS desde el 2026-12-10 a las 01:42 UTC, con la primera pantalla que tuvo un set sonando (peor desfase de esa hora: 228 milisegundos) |
| Agenda de eventos, `agenda-eventos` (2,472 fechas próximas el 2026-12-08; 1,199 confirmadas) | la fuente oficial de cada fecha: su boletera, el sitio propio del lugar o del organizador, o su Instagram oficial (consultado por la vía que la plataforma ofrece a los programas). Las fechas anteriores a diciembre de 2026 se detectaron en una agenda pública que ese mes dejó de ser fuente | por evento: cada organizador anuncia cuando quiere; sin latencia declarada | diario, por acción programada: cada madrugada se buscan en el Instagram oficial las fechas que siguen sin confirmar y, los jueves a las 21:17 UTC, se vuelve a revisar cada fecha próxima en su boletera y se suman fechas nuevas | en cada corrida, contra la fuente oficial de la fecha; la que no se confirma se publica con el aviso «sin confirmar» | custodiado | sin sigla |
| Directorio de DJs (919) | una agenda pública de música electrónica; biografías propias; fotos en almacenamiento propio | por declarar | manual, por importación | cotejo de nombres con la copia pública de MusicBrainz (2026-12-08) | custodiado | sin sigla |
| Fichas de artistas (1,264) | la copia pública de MusicBrainz para identificar a cada artista; sus fechas y lugares salen de la propia agenda | por declarar | semanal, dentro de la corrida de los jueves | en cada corrida, contra la copia pública de MusicBrainz | custodiado | sin sigla |
| Escena (770 fichas de clubes, recintos, festivales, promotoras y fiestas) | una agenda pública de música electrónica; biografías propias | por declarar | manual, por importación | por declarar | custodiado | sin sigla |
| Capa México (88 fichas firmadas de lugares y fiestas) | investigación propia, con fuentes y fecha de consulta por ficha | por declarar | manual | fecha de consulta registrada por ficha | custodiado | sin sigla |

## Tomas

Dónde se conecta cualquiera a cada dato público (`PROTOCOLO.md` §6 bis). Las dos
son abiertas, sin llave y sin cuenta. El ritmo de cada dato lo mide el pulso.

| Dato | Toma |
|---|---|
| `latidos-en-vivo` | `https://latidos.bpm-stream.com/v1/toma/latidos`: la lista de canales abiertos y, de cada uno, la conexión WebSocket por la que llega el pulso del grupo cada vez que alguien manda una lectura (la media, el mínimo y el máximo del grupo, sin nombre ni identificador de nadie) |
| `emision-en-vivo` | `https://latidos.bpm-stream.com/v1/toma/emision`: el reloj de cada canal (cuándo empezó, cuánto dura la vuelta y la hora del receptor) y dónde está la rejilla de compases del set; con eso se sabe qué golpe sale en cada instante. No entrega el archivo del set |
| `agenda-eventos` | sin toma: la agenda es un sitio estático que se vuelve a publicar; no hay una dirección que entregue cada fecha confirmada cuando se confirma |

## Usuarios

- **Cómo cuenta el sistema a sus usuarios distintos por día:** desde el 2026-12-15 cuenta los reproductores distintos (la página o la app) que escucharon un set con sonido ese día. Cada reproductor manda un identificador al azar que guarda solo ese día y cambia al siguiente; no lleva nombre, cuenta ni dirección de red. El receptor guarda de él solo una huella recortada (SHA-256), cuenta las distintas al cerrar el día y las borra después de reportar. Su aviso de privacidad y su aviso de cookies lo declaran así. En los latidos, cada sesión sigue numerando a quien comparte sin saber quién es. Hasta el 2026-12-14 no contaba personas distintas.
- **Desde cuándo existe ese conteo:** no existe.
- **Cifras documentadas con fecha:** ninguna.

## Reporte al pulso

- **Cómo reporta el sistema cada refresco:** cada corrida buena que va a sus fuentes le avisa al pulso en el mismo minuto, con un resumen de un refresco del dato `agenda-eventos` (`PULSO.md` §4). Las observaciones del refresco son las fechas próximas que esa corrida confirmó en su fuente oficial; si no confirmó ninguna reporta cero. Reportan la corrida de los jueves y la pasada de cada madrugada (esta, solo si llegó a consultar alguna cuenta). En producción desde el 2026-12-09.
- **Latidos en vivo:** el receptor reporta cada minuto que tuvo entregas ocho segundos después de cerrarlo, por vía de entrega (`PULSO.md` §4), y declara el dato la primera vez de cada día. En producción desde el 2026-12-09 a las 21:52 UTC; los minutos de ese día anteriores a esa hora se mandaron juntos y el pulso los guardó como tardíos, que no cuentan para la clase.
- **Emisión en vivo:** el mismo receptor reporta cada minuto lo que cada canal emitió, lo reciba alguien o no (protocolo 0.8.0, `PROTOCOLO.md` §4; en producción desde el 2026-12-11): los golpes del set según su rejilla y las lecturas de pulso guardadas que suenan en ese tramo, como eventos, con cero observaciones; si alguna pantalla tuvo el set sonando, además sus entregas. Lo emitido suma al ritmo del dato y nunca al caudal. Hasta la 0.7.0 solo reportaba los minutos en que al menos una pantalla tuvo un set sonando, y por eso el pulso sabía de pocos minutos de un canal que no se detiene desde el 2026-12-09. El receptor lo declara desde el 2026-12-10 a las 01:22 UTC y reportó sus primeros minutos ese mismo día, con una persona oyendo un set. Los dos datos del receptor se declaran en el catálogo aunque no haya nada que reportar, para que su toma esté a la vista.
- **Antes:** del 2026-10-31 al 2026-12-08 cada corrida semanal se reportó como ingesta verificada. El pulso guarda seis, de corridas del 2026-10-20 al 2026-12-08; cada una contó todas las fechas próximas, confirmadas o no, y dice cuántas confirmó. Mientras la adhesión siga declarada no cuentan en el caudal; si pasa a verificada, el pulso cuenta las que tengan menos de 30 días (`PULSO.md` §8).
- **Cómo reporta el conteo diario de usuarios:** diez minutos después de cerrar cada día (hora del centro de México) el receptor le reporta el número al pulso (`POST /dpm/v1/usuarios`), con su método y el dato `emision-en-vivo`. El primer día que reporta es el 2026-12-15.

## Insignia

- **Insignia viva:** `https://api.datosmexico.org/dpm/v1/insignia/bpm-stream.svg`
- **Dónde muestra el sistema la insignia del protocolo:** franja inferior del pie de bpm-stream.com (EN PRODUCCIÓN desde el 31-oct-2026, enlaza a datosmexico.org/dpm).

## Compromisos del operador

- [x] declara los tres relojes en cada dato que muestra o sirve (pendiente de implementar donde aún no se muestran);
- [x] reportará al pulso conforme a `PULSO.md`;
- [x] acepta que la clase la fija el reloj y no el operador;
- [x] no presume ninguna cadencia mayor a un minuto con sigla ni insignia;
- [x] no enuncia en público cifras del protocolo que el pulso no haya producido.

Firma del operador: David Fernando Ávila Díaz · 2026-10-31
