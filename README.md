# Datos-Mexico/datos-mexico-dpm

[![Sitio: datosmexico.org](https://img.shields.io/badge/sitio-datosmexico.org-111111)](https://datosmexico.org)
[![Licencia: CC BY 4.0](https://img.shields.io/badge/licencia-CC%20BY%204.0-lightgrey)](LICENSE)
[![Protocolo: 0.10.0](https://img.shields.io/badge/protocolo-0.10.0-blue)](CHANGELOG.md)
[![Sistemas adheridos: 2 verificados · 4 declarados](https://img.shields.io/badge/sistemas%20adheridos-2%20verificados%20%C2%B7%204%20declarados-lightgrey)](REGISTRO.md)

Sede del **Protocolo DPM · Datos Por Minuto** del Observatorio Datos México:
el régimen bajo el cual un sistema declara, mide y presume la frescura de los
datos que entrega a las personas.

Tres clases, y solo tres, se presumen: **DPM** (refresco cada minuto o menos),
**DPS** (cada segundo o menos) y **DPMS** (cada milisegundo o menos). Todo lo
demás se registra con su cadencia escrita en palabras y no lleva sigla. La
clase no la asigna nadie: la fija el reloj, y se cae sola cuando el reloj deja
de cumplirse.

→ Página pública del protocolo: **[datosmexico.org/dpm](https://datosmexico.org/dpm)** · Sitio canónico: **[datosmexico.org](https://datosmexico.org)**

## Navegación

- **[Protocolo](PROTOCOLO.md)** — la especificación: nombre y siglas, los tres
  relojes, clases, degradación automática, dato servido y custodiado, métricas
  públicas y pulso, adhesión.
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

Versión 0.10.0, del 15 de diciembre de 2026 (el protocolo se formalizó el 31 de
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

Este protocolo es operativo. Se rige por el
[`MANIFESTO.md`](https://github.com/Datos-Mexico/observatorio/blob/main/MANIFESTO.md)
y el
[`MODELO.md`](https://github.com/Datos-Mexico/observatorio/blob/main/MODELO.md)
del repositorio institucional. Donde parezcan divergir, mandan ellos.

## Licencia y citación

Contenido bajo [CC BY 4.0](LICENSE). El código de este repositorio (`ejemplos/`,
`tools/`, `pulso-local/` y `compose.yaml`) se publica además bajo licencia MIT
([`LICENSE-CODIGO`](LICENSE-CODIGO)), la misma del cliente de Python del
Observatorio. Formato de cita en [`CITATION.cff`](CITATION.cff); indica siempre
la versión del protocolo.
