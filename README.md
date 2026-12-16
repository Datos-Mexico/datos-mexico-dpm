# Datos-Mexico/datos-mexico-dpm

[![Sitio: datosmexico.org](https://img.shields.io/badge/sitio-datosmexico.org-111111)](https://datosmexico.org)
[![Licencia: CC BY 4.0](https://img.shields.io/badge/licencia-CC%20BY%204.0-lightgrey)](LICENSE)
[![Protocolo: 0.12.0](https://img.shields.io/badge/protocolo-0.12.0-blue)](CHANGELOG.md)
[![Sistemas unidos: 6](https://img.shields.io/badge/sistemas%20unidos-6-lightgrey)](REGISTRO.md)

Sede del **Protocolo DPM · Datos Por México**: el pulso de México, en vivo y
comprobable.

El protocolo une a los sistemas que entregan datos a personas en México. Cada
sistema dice qué datos entrega, qué tan frescos llegan y a cuántas personas. Un
reloj común, el **pulso**, lo mide cada minuto. Cualquiera lo puede comprobar.

![La fuente publica, el sistema trae el dato y lo entrega a las personas; el sistema reporta al pulso cada minuto, el pulso lo comprueba y produce las cifras públicas](docs/dibujos/como-fluye.svg)

**El principio:** todo lo que pasa se cuenta, y cada cifra dice cómo se midió.

**El reloj** tiene tres clases. Un dato más lento se dice con su cadencia en
palabras, y no es una falla. La clase la fija el reloj y se cae sola cuando deja
de cumplirse.

![Las tres clases del reloj y el dato sin sigla](docs/dibujos/clases.svg)

**[Portada](https://datosmexico.org/dpm)** · **[Sistemas](https://datosmexico.org/dpm#sistemas)** · **[En vivo](https://dpm-en-vivo.davidfernando.workers.dev)** · **[Reglas](https://datosmexico.org/dpm/reglas)** · **[Compruébalo](https://datosmexico.org/dpm#compruebalo)**

Las cifras, para programas: [api.datosmexico.org/dpm/v1/estado](https://api.datosmexico.org/dpm/v1/estado)

## Qué hay aquí

| Para | Lee |
|---|---|
| Entender las reglas | **[Protocolo](PROTOCOLO.md)**: el principio, las piezas, el reloj, las cifras, la adhesión y la comprobación |
| Ver quién está | **[Registro](REGISTRO.md)** y una **[ficha](fichas/)** por sistema |
| Sumar un sistema | **[Guía de adhesión](GUIA-ADHESION.md)**: de cero a reportar en una tarde, con ejemplos en Node y Python (`ejemplos/`) |
| Construir contra el pulso | **[Pulso](PULSO.md)**, la especificación técnica, y la **[insignia](INSIGNIA.md)** |
| Comprobarlo | **[Auditorías](auditorias/)**, la **[bitácora](BITACORA.md)** y el **[pulso local](pulso-local/)** |
| Seguir los cambios | **[Changelog](CHANGELOG.md)**: cada versión, con fecha y motivo |

También: el **[registro de obras](REGISTRO-DE-OBRAS.md)** (quién declara ser
titular de cada sistema), la investigación
**[¿Tiene México un dato por segundo?](docs/fuentes-por-minuto.md)** y la
**plantilla** de ficha en [`plantillas/`](plantillas/).

**Vigilancia, dos redes.** El pulso avisa por correo a quien lo opera cuando la
cara pública de un dato falla tres comprobaciones seguidas. Y
`tools/vigilancia.mjs`, desde GitHub Actions y fuera de Cloudflare, abre un
issue si el pulso deja de evaluar.

## Córrelo en tu máquina

```bash
docker compose up --build
```

Levanta el pulso (el código de producción, fijado por commit), un sistema de
ejemplo que le reporta un dato real cada minuto y un tablero en
<http://localhost:8088>. La clase aparece a los 65 minutos, porque la ventana es
de una hora; al detener el sistema (`docker compose stop sistema`) se cae sola.
Detalles en [`pulso-local/README.md`](pulso-local/README.md).

## Estado

Versión **0.12.0**, del 15 de diciembre de 2026. El protocolo se formalizó el
31 de octubre de 2026 y el pulso evalúa cada minuto desde ese día.

Seis sistemas: Datos México, ReparaCDMX, INDEPAR, BPM Stream, Network Alert y
Flujo actuarial en vivo. En la lectura del 15 de diciembre a las 23:24 UTC:
37 datos declarados, 15 con clase por reloj. Las cifras cambian solas minuto a
minuto: están en `/estado`, no aquí.

## Relación con el Observatorio

El Observatorio Datos México custodia el texto del protocolo y opera el pulso.
Es además un sistema adherido: se somete al pulso con los mismos relojes y la
misma comprobación que los demás, como lo dicen su
[`MANIFESTO.md`](https://github.com/Datos-Mexico/observatorio/blob/main/MANIFESTO.md)
y su
[`MODELO.md`](https://github.com/Datos-Mexico/observatorio/blob/main/MODELO.md).

## Licencia y citación

Contenido bajo [CC BY 4.0](LICENSE). El código de este repositorio (`ejemplos/`,
`tools/`, `pulso-local/` y `compose.yaml`) se publica además bajo licencia MIT
([`LICENSE-CODIGO`](LICENSE-CODIGO)), la misma del cliente de Python del
Observatorio. Formato de cita en [`CITATION.cff`](CITATION.cff); indica siempre
la versión del protocolo.
