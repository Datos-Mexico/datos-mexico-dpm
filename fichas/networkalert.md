# Ficha de sistema · Network Alert

**En vivo:** [su red, dato por dato](https://api.datosmexico.org/dpm/red/networkalert) · [su lámina](https://dpm-en-vivo.davidfernando.workers.dev/?lamina=4) · [lo que dice el pulso](https://api.datosmexico.org/dpm/v1/sistemas/networkalert)

## Identidad

- **Nombre del sistema:** Network Alert
- **Operador:** David Fernando Ávila Díaz
- **Dirección pública:** https://networkalert.dev
- **Qué entrega a las personas:** un tablero público y gratuito de los riesgos de Internet que pueden tumbar un sitio o una aplicación: fallas que ya se están atacando, avisos de seguridad de paquetes, el estado de las plataformas de las que dependen los sitios y cortes de Internet por país, con México por estado y por proveedor. Cada alerta enlaza a su fuente. Para quien mantiene sitios y aplicaciones; hay API abierta, RSS y avisos por correo.
- **Fecha de adhesión declarada:** 2026-12-09
- **Fecha de adhesión verificada:** por verificar. La fija el pulso cuando haya recibido un reporte a tiempo en cada uno de siete días completos (`PULSO.md` §8).
- **En producción desde:** 2026-11-13
- **Ficha puesta al día:** 2026-12-09

## Así lo dice el pulso

Lectura del 16 de diciembre de 2026 a las 01:04 UTC (protocolo 0.12.0). Lo vivo está en
`api.datosmexico.org/dpm/v1/sistemas/networkalert` y en su red,
`api.datosmexico.org/dpm/red/networkalert`.

| Dato | Qué es | Clase o cadencia |
|---|---|---|
| `avisos-seguridad` | Avisos de seguridad críticos y altos | **DPM** · cada 32 segundos |
| `fallas-en-ataque` | Fallas que ya se están atacando | sin sigla · cada 32 segundos · al día con su fuente · lo frena su fuente |
| `plataformas-estado` | Estado de las plataformas de Internet | **DPM** · cada 32 segundos |

Un dato más lento que un minuto no lleva sigla y se dice con su cadencia: no es
una falla (`PROTOCOLO.md` §4). Desde la 0.12.0 el sistema cuenta en las cifras
del protocolo desde su primer reporte.

## Datos que el sistema entrega

El sistema no produce las alertas: las compila de fuentes públicas y dice de cuál viene cada una. Hasta el 2026-12-09 leía
todas sus fuentes cada diez minutos. Desde ese día, a las que publican seguido les pregunta dos veces por minuto si algo
cambió, con la etiqueta de la respuesta anterior; casi siempre contestan «sin cambios» y no mandan contenido. Solo cuando
una cambió se vuelve a armar lo que el sitio sirve. Los relojes de las fuentes de abajo se midieron ese día en las
cabeceras de sus respuestas, no se tomaron de su documentación.

| Dato | Fuente | Reloj de la fuente | Reloj del refresco | Última verificación | Modo (servido · custodiado) | Clase |
|---|---|---|---|---|---|---|
| Estado de las plataformas de Internet, `plataformas-estado` (declarado en el pulso el 2026-12-10 a las 04:06 UTC) | la página de estado oficial de cada plataforma (45 páginas con la misma interfaz pública) | por calendario: cada página guarda su respuesta diez segundos (34 de 45 lo declaran así; el resto, menos) | dos lecturas por minuto de todas las páginas. Una pasada cuenta como lectura si contestaron al menos nueve de cada diez páginas; las observaciones son las páginas cuyo estado o cuyos incidentes cambiaron | en cada lectura, contra la propia página. El pulso comprueba por su cuenta las lecturas en `networkalert.dev/api/v1/dpm/comprobacion/plataformas-estado` | custodiado | la fija el pulso con el peor intervalo entre lecturas de la última hora. DPM desde el 2026-12-10 a las 05:29 UTC, con la primera hora completa de lecturas por minuto (peor intervalo de esa hora: 33.3 segundos) |
| Avisos de seguridad críticos y altos, `avisos-seguridad` (declarado el 2026-12-10 a las 04:06 UTC) | GitHub Advisory Database, avisos revisados de los últimos siete días | por calendario: la interfaz de GitHub guarda la respuesta sesenta segundos | dos lecturas por minuto; las observaciones son los avisos que no estaban en la lectura anterior (un aviso editado no cuenta como nuevo) | en cada lectura; comprobación en `…/comprobacion/avisos-seguridad` | custodiado | la fija el pulso con el peor intervalo entre lecturas de la última hora. DPM desde el 2026-12-10 a las 05:29 UTC, con la primera hora completa de lecturas por minuto (peor intervalo de esa hora: 33.3 segundos) |
| Fallas que ya se están atacando, `fallas-en-ataque` (declarado el 2026-12-10 a las 04:06 UTC) | CISA Known Exploited Vulnerabilities, catálogo en JSON | por calendario: la red de distribución de CISA puede guardar el catálogo hasta una hora (cabecera medida: 3,151 segundos); CISA no publica calendario de actualización | dos lecturas por minuto; las observaciones son las entradas nuevas del catálogo | en cada lectura; comprobación en `…/comprobacion/fallas-en-ataque` | custodiado | sin sigla por su fuente, se lea cuanto se lea |
| Cortes de Internet en México por estado y por proveedor | IODA (Georgia Tech): rutas anunciadas cada cinco minutos y sondeo activo cada diez, con retraso | la propia de cada señal: cinco y diez minutos | cada vez que se vuelve a armar el tablero, al menos cada nueve minutos | por declarar | custodiado | sin sigla; todavía no se reporta al pulso |
| Lo demás del tablero (avisos de Node.js, notas de CERT/CC, cortes verificados de Cloudflare Radar, nivel de SANS, páginas de estado con interfaz propia) | la fuente oficial de cada uno | por evento, sin reloj declarado | al menos cada nueve minutos | por declarar | custodiado | sin sigla; no se reporta al pulso |

## Tomas

Dónde se conecta cualquiera a cada dato público (`PROTOCOLO.md` §6 bis). Abiertas, sin llave y sin cuenta. El ritmo de
cada dato lo mide el pulso.

| Dato | Toma |
|---|---|
| `plataformas-estado` | `https://networkalert.dev/api/v1/platforms` |
| `avisos-seguridad` | `https://networkalert.dev/api/v1/alerts?source=github-advisories` |
| `fallas-en-ataque` | `https://networkalert.dev/api/v1/alerts?source=cisa-kev` |

Límite declarado: esas direcciones sirven el tablero ya armado y lo guardan hasta un minuto en la red de distribución, así
que lo que recibe una persona puede tener hasta un par de minutos más que la última lectura de la fuente. La clase
describe cada cuánto se lee la fuente, no la entrega a cada persona, que este sistema todavía no mide.

## Usuarios

- **Cómo cuenta el sistema a sus usuarios distintos por día:** desde el 2026-12-15 cuenta los navegadores distintos que abrieron una página con alertas (la portada, las alertas, México, el archivo o una alerta). De cada visita guarda solo una huella que sirve ese día: SHA-256 de la dirección de internet y el navegador con una sal al azar. La dirección y el navegador no se guardan. Al cerrar el día se cuentan las huellas, y las huellas y la sal se borran: queda el número. No cuenta robots verificados ni declarados, ni a quien usa la API o los canales RSS. Su página de privacidad lo declara así. Hasta el 2026-12-14 no contaba personas: solo usaba la analítica agregada de su proveedor de alojamiento, que da visitas. Código: `worker/personas.ts`.
- **Desde cuándo existe ese conteo:** no existe.
- **Cifras documentadas con fecha:** ninguna.

## Reporte al pulso

- **Cómo reporta el sistema cada refresco:** el mismo programa que lee las fuentes anota cada lectura buena y, al cerrar cada minuto, manda al pulso el resumen de ese minuto por cada dato (`PULSO.md` §4, vía de consulta): cuántas lecturas hubo, la primera, la última, el mayor espacio entre dos seguidas y cuántos datos nuevos trajeron. Declara los tres datos la primera vez de cada día. En producción desde el 2026-12-10: la primera versión salió a las 04:02 UTC y se retiró a los siete minutos, porque armaba todo el tablero desde una red a la que dos fuentes le niegan la lectura y dejó la sección de México marcada como no actualizada unos cuatro minutos; la versión corregida, que solo vuelve a armar lo que lee por minuto, corre desde las 04:17 UTC.
- **Cómo reporta el conteo diario de usuarios:** al cerrar cada día (hora del centro de México) le reporta el número al pulso (`POST /dpm/v1/usuarios`), con su método y sus tres datos. El primer día que reporta es el 2026-12-15. Si el pulso no lo acepta, lo vuelve a intentar cada diez minutos.

## Insignia

- **Insignia viva:** `https://api.datosmexico.org/dpm/v1/insignia/networkalert.svg`
- **Dónde muestra el sistema la insignia del protocolo:** todavía en ningún lado. Pendiente.

## Compromisos del operador

El operador declara que el sistema:

- [x] declara los tres relojes en cada dato que reporta (los de las fuentes, medidos; pendiente mostrarlos en el propio sitio);
- [x] reporta al pulso cada minuto en que leyó sus fuentes;
- [x] acepta que la clase la fija el reloj y no el operador;
- [x] no presume ninguna cadencia mayor a un minuto con sigla ni insignia;
- [x] no enuncia en público cifras del protocolo que el pulso no haya producido.
