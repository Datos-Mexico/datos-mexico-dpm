# Datos-Mexico/datos-mexico-dpm

[![Sitio: datosmexico.org](https://img.shields.io/badge/sitio-datosmexico.org-111111)](https://datosmexico.org)
[![Licencia: CC BY 4.0](https://img.shields.io/badge/licencia-CC%20BY%204.0-lightgrey)](LICENSE)
[![Protocolo: 0.11.0](https://img.shields.io/badge/protocolo-0.11.0-blue)](CHANGELOG.md)
[![Sistemas adheridos: 2 verificados · 4 declarados](https://img.shields.io/badge/sistemas%20adheridos-2%20verificados%20%C2%B7%204%20declarados-lightgrey)](REGISTRO.md)

Sede del **Protocolo DPM · Datos Por México**: el pulso de México, en vivo y
comprobable.

El protocolo une a los sistemas que entregan datos a personas en México. Cada
sistema dice qué datos entrega, qué tan frescos llegan y a cuántas personas. Un
reloj común, el **pulso**, lo mide cada minuto. Cualquiera lo puede comprobar.

![La fuente publica, el sistema trae el dato y lo entrega a las personas; el sistema reporta al pulso cada minuto, el pulso lo comprueba y produce las cifras públicas](docs/dibujos/como-fluye.svg)

**El principio:** todo lo que pasa se cuenta, y cada cifra dice cómo se midió.

**El reloj** tiene tres clases: **DPM**, por minuto; **DPS**, por segundo;
**DPMS**, por milisegundo. Un dato más lento se dice con su cadencia en
palabras. La clase la fija el reloj y se cae sola cuando deja de cumplirse.

![Las tres clases del reloj y el dato sin sigla](docs/dibujos/clases.svg)

→ Página pública del protocolo: **[datosmexico.org/dpm](https://datosmexico.org/dpm)** · Sitio canónico: **[datosmexico.org](https://datosmexico.org)**

## Navegación

- **[Protocolo](PROTOCOLO.md)** — las reglas: el principio, las piezas, los
  tres relojes, las clases, el ritmo, la toma, las cifras y el pulso, la
  adhesión y la comprobación.
- **[Pulso](PULSO.md)** — la especificación técnica: catálogo, resumen por
  minuto, ingestas, usuarios, cálculo de clase y de métricas, lecturas públicas.
- **[Insignia](INSIGNIA.md)** — la insignia viva que sirve el pulso.
- **[Guía de adhesión](GUIA-ADHESION.md)** — de cero a reportar en una tarde, con
  ejemplos en Node y Python en `ejemplos/`.
- **[Registro](REGISTRO.md)** — los sistemas adheridos, su estado y sus datos
  en clase.
- **[Fichas](fichas/)** — una ficha por sistema adherido.
- **[Registro de obras](REGISTRO-DE-OBRAS.md)** — constancia pública, con fecha y
  huella, de quién declara ser titular de la obra de cada sistema adherido.
- **[Plantillas](plantillas/)** — la ficha de adhesión para un sistema nuevo.
- **[¿Tiene México un dato por segundo?](docs/fuentes-por-minuto.md)** — investigación abierta: lo medido y lo pendiente.
- **[Auditorías](auditorias/)** — la 001, a ReparaCDMX, del 1 de noviembre de 2026; la 002, al clima oficial de Datos México, del 10 de noviembre de 2026.
- **Vigilancia** — dos redes. El propio pulso avisa por correo a quien lo opera cuando la
  cara pública de un dato falla tres comprobaciones seguidas (a los treinta minutos de
  empezar la falla). Y `tools/vigilancia.mjs`, desde GitHub Actions y fuera de Cloudflare,
  abre un issue «vigilancia» si el pulso deja de evaluar o si un dato dejó de coincidir;
  está programada cada diez minutos y GitHub la corre cuando tiene lugar: medido, una vez
  cada nueve horas.
- **[Pulso local](pulso-local/)** — el pulso en tu máquina, con Docker: el mismo
  código de producción, un sistema de ejemplo que le reporta y un tablero.
- **[Changelog](CHANGELOG.md)** — todas las versiones del protocolo, con fecha
  y motivo.
- **[Bitácora](BITACORA.md)** — qué se hizo, cuándo, con qué evidencia y qué
  costó trabajo.

## Córrelo en tu máquina

Con Docker y Compose, desde la raíz de este repositorio:

```bash
docker compose up --build
```

Levanta el pulso (el mismo código que corre en `api.datosmexico.org`, fijado
por commit), un sistema de ejemplo que le reporta un dato real cada minuto y un
tablero en <http://localhost:8088>. La clase del dato aparece entre 65 y 66 minutos
después, porque la ventana de observación es de una hora; al detener el sistema
(`docker compose stop sistema`) la clase se cae sola. Si un puerto está
ocupado, qué es idéntico a producción y qué no, y cómo apagarlo:
[`pulso-local/README.md`](pulso-local/README.md).

## Estado

Versión 0.11.0, del 15 de diciembre de 2026 (el protocolo se formalizó el 31 de
octubre). El pulso está en producción en la API del Observatorio
([api.datosmexico.org/dpm/v1/estado](https://api.datosmexico.org/dpm/v1/estado),
documentación en [api.datosmexico.org/docs](https://api.datosmexico.org/docs),
etiqueta `dpm`) desde el 31 de octubre de 2026 y evalúa cada minuto.

Seis sistemas adheridos. Dos con adhesión **verificada** desde el 7 de
noviembre de 2026, Datos México y ReparaCDMX, que reportan cada día; cuatro con
adhesión **declarada**, INDEPAR, BPM Stream, Network Alert y Flujo actuarial en
vivo, que ya reportan y pasan a verificada cuando el pulso les cuente siete días
seguidos con reporte.
Es la lectura del pulso del 15 de diciembre de 2026 a las 04:02 UTC. Las
clases cambian solas minuto a minuto y las cifras del protocolo (caudal y
usuarios DPM diarios) solo las enuncia el pulso: están en `/estado`, no aquí.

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
