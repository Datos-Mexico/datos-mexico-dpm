# Ficha de sistema · BPM Stream

## Identidad

- **Nombre del sistema:** BPM Stream
- **Operador:** David Fernando Ávila Díaz
- **Dirección pública:** https://bpm-stream.com
- **Qué entrega a las personas:** agenda, mapa, directorio de DJs y artistas y fichas de la escena de música electrónica de todo el mundo, con sede y público en México, para quien va a fiestas y conciertos y sigue a DJs. Sin cuentas de usuario por ahora.
- **Fecha de adhesión declarada:** 2026-10-31
- **Fecha de adhesión verificada:** por verificar. La fija el pulso cuando haya recibido un reporte a tiempo en cada uno de siete días completos (`PULSO.md` §8); el sistema reporta cada día desde el 2026-12-09.
- **En producción desde:** 2026-10-19
- **Ficha puesta al día:** 2026-12-09

## Datos que el sistema entrega

BPM Stream es un sitio estático. Los datos se capturan, se verifican y se
guardan en el repositorio, y el sitio se vuelve a publicar; el navegador baja
los índices una sola vez al cargar y no vuelve a consultar nada. Todos los
datos quedan fuera de clase y se registran aquí con su cadencia en palabras.
El único declarado en el catálogo del pulso es la agenda (`agenda-eventos`).

| Dato | Fuente | Reloj de la fuente | Reloj del refresco | Última verificación | Modo (servido · custodiado) | Clase |
|---|---|---|---|---|---|---|
| Agenda de eventos, `agenda-eventos` (2,472 fechas próximas el 2026-12-08; 1,199 confirmadas) | la fuente oficial de cada fecha: su boletera, el sitio propio del lugar o del organizador, o su Instagram oficial (consultado por la vía que la plataforma ofrece a los programas). Las fechas anteriores a diciembre de 2026 se detectaron en una agenda pública que ese mes dejó de ser fuente | por evento: cada organizador anuncia cuando quiere; sin latencia declarada | diario, por acción programada: cada madrugada se buscan en el Instagram oficial las fechas que siguen sin confirmar y, los jueves a las 21:17 UTC, se vuelve a revisar cada fecha próxima en su boletera y se suman fechas nuevas | en cada corrida, contra la fuente oficial de la fecha; la que no se confirma se publica con el aviso «sin confirmar» | custodiado | fuera de clase |
| Directorio de DJs (919) | una agenda pública de música electrónica; biografías propias; fotos en almacenamiento propio | por declarar | manual, por importación | cotejo de nombres con la copia pública de MusicBrainz (2026-12-08) | custodiado | fuera de clase |
| Fichas de artistas (1,264) | la copia pública de MusicBrainz para identificar a cada artista; sus fechas y lugares salen de la propia agenda | por declarar | semanal, dentro de la corrida de los jueves | en cada corrida, contra la copia pública de MusicBrainz | custodiado | fuera de clase |
| Escena (770 fichas de clubes, recintos, festivales, promotoras y fiestas) | una agenda pública de música electrónica; biografías propias | por declarar | manual, por importación | por declarar | custodiado | fuera de clase |
| Capa México (88 fichas firmadas de lugares y fiestas) | investigación propia, con fuentes y fecha de consulta por ficha | por declarar | manual | fecha de consulta registrada por ficha | custodiado | fuera de clase |

## Usuarios

- **Cómo cuenta el sistema a sus usuarios distintos por día:** no los cuenta. Desde el 2026-11-06 el sitio usa la analítica agregada de su proveedor de alojamiento, sin cookies y sin identificar a nadie: da totales de páginas vistas, no personas distintas. Su aviso de cookies lo declara así.
- **Desde cuándo existe ese conteo:** no existe.
- **Cifras documentadas con fecha:** ninguna.

## Reporte al pulso

- **Cómo reporta el sistema cada refresco:** cada corrida buena que va a sus fuentes le avisa al pulso en el mismo minuto, con un resumen de un refresco del dato `agenda-eventos` (`PULSO.md` §4). Las observaciones del refresco son las fechas próximas que esa corrida confirmó en su fuente oficial; si no confirmó ninguna reporta cero. Reportan la corrida de los jueves y la pasada de cada madrugada (esta, solo si llegó a consultar alguna cuenta). En producción desde el 2026-12-09.
- **Antes:** del 2026-10-31 al 2026-12-08 cada corrida semanal se reportó como ingesta verificada. El pulso guarda seis, de corridas del 2026-10-20 al 2026-12-08; cada una contó todas las fechas próximas, confirmadas o no, y dice cuántas confirmó. Mientras la adhesión siga declarada no cuentan en el caudal; si pasa a verificada, el pulso cuenta las que tengan menos de 30 días (`PULSO.md` §8).
- **Cómo reporta el conteo diario de usuarios:** no reporta. El protocolo solo cuenta a quien recibe un dato en clase (§7) y el sistema no tiene ninguno.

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
