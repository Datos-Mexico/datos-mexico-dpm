# El pulso local

El pulso del Protocolo DPM, en tu máquina, con un sistema de ejemplo que le
reporta. Sirve para tres cosas: ver el protocolo funcionar de punta a punta sin
pedirle nada al Observatorio, probar la adhesión de un sistema antes de pedir
una llave de producción, y comprobar por cuenta propia que la clase la fija el
reloj y se cae sola.

**No produce cifras públicas.** Las cifras del protocolo salen únicamente de
[api.datosmexico.org/dpm/v1/estado](https://api.datosmexico.org/dpm/v1/estado)
(`PROTOCOLO.md` §7). Lo que este pulso calcule vive y muere en tu equipo.

## Córrelo

Hace falta Docker con Compose. Desde la raíz del repositorio:

```bash
docker compose up --build
```

La primera vez tarda unos minutos: descarga la API del Observatorio en el
commit fijado e instala sus dependencias. Después abre:

| Qué | Dónde |
|---|---|
| El tablero | <http://localhost:8088> |
| El pulso (estado) | <http://localhost:8787/dpm/v1/estado> |
| El pulso (documentación interactiva) | <http://localhost:8787/docs>, etiqueta `dpm` |
| El dato que entrega el sistema | <http://localhost:8080/carga.json> |

Si alguno de esos puertos ya está ocupado en tu equipo:

```bash
PULSO_PUERTO=18787 SISTEMA_PUERTO=18080 TABLERO_PUERTO=18088 docker compose up --build
```

Una vez construido no necesita internet: la fuente del sistema de ejemplo es el
kernel de la máquina donde corre. Sin red, el registro del pulso muestra al
arrancar dos líneas de error sobre `workers.cloudflare.com` (el entorno local
intenta leer de ahí los datos de ubicación de la petición); no afectan al pulso.

## Qué verás, y cuándo

| Cuándo | Qué dice el tablero | Por qué |
|---|---|---|
| Al arrancar | Sistema con adhesión **declarada**; clase **sin ventana** | El pulso no clasifica un dato sin un reporte puntual anterior al inicio de la ventana de 60 minutos (`PULSO.md` §7.2). |
| Cada minuto | «Último reporte recibido» avanza | El sistema manda el resumen del minuto que acaba de cerrar (`PULSO.md` §4). |
| En los minutos 00, 10, 20… | Una fila nueva en «Comprobación de cara pública» | El pulso consulta por su cuenta la dirección https del sistema y la compara con lo reportado (`PULSO.md` §7 bis). La primera, si cae en los primeros minutos de vida del dato, dice «no coincide»: con tan poca historia, el minuto que aún no se ha reportado pesa más que el 20 % de tolerancia. Las siguientes coinciden. |
| Entre 65 y 66 minutos después | Clase **DPM** | Ya hay una hora de historia, ningún hueco entre refrescos pasó de 60 segundos y la cota de la fuente (5.01 s) lo permite. Son 60 minutos de ventana más los cinco de retraso con que el pulso publica (`PULSO.md` §7). |

Nada de esto se puede apurar, y es a propósito: aquí rigen la misma ventana, el
mismo plazo de puntualidad y los mismos umbrales que en producción. Para una
demostración, levántalo con una hora de anticipación.

## La demostración: la clase se cae sola

Con el dato ya en DPM:

```bash
docker compose stop sistema     # el sistema deja de refrescar y de reportar
```

Unos cinco minutos después el tablero dice **fuera de clase**, con el peor
intervalo `W` ya por encima de 60 segundos, y el historial de clases gana una
fila que nadie escribió a mano. En las tres corridas medidas tardó entre 4
minutos 59 segundos y 5 minutos 29 segundos; puede acercarse a seis. El retraso
es el de siempre: el pulso evalúa el minuto `T = ahora − 5 minutos`.

```bash
docker compose start sistema    # vuelve a refrescar y a reportar, con la misma llave
```

La clase no regresa en el acto. Regresa sola cuando la ventana de 60 minutos
vuelve a estar limpia: una hora después del último hueco (`PROTOCOLO.md` §5).

## Qué es idéntico a producción y qué no

Idéntico, porque es el mismo código:

- **El worker.** La imagen `pulso` descarga la API del Observatorio
  ([Datos-Mexico/datos-mexico-api](https://github.com/Datos-Mexico/datos-mexico-api))
  en el commit que fija `pulso/Dockerfile` y la ejecuta con el entorno local de
  Cloudflare (`wrangler dev`, que corre `workerd`, el mismo motor de Workers).
  Las rutas `/dpm/v1`, sus validaciones, el cálculo de la clase, la comprobación
  de cara pública y el estado de adhesión son los de `api/src/dpm/`, sin
  modificar.
- **El esquema.** La base se crea con `api/src/dpm/schema.sql` y las migraciones
  `schema_0_5.sql` y `schema_0_7.sql` de ese mismo commit.
- **Las reglas.** Ventana de 60 minutos, plazo de puntualidad de 5 minutos,
  comprobación cada 10 minutos, dirección de comprobación obligatoriamente
  https, llave de reporte por sistema guardada solo como hash.
- **La entrada del administrador.** El alta del sistema usa las rutas reales:
  `POST /api/v1/auth/token` y `POST /dpm/v1/sistemas`.

Distinto, y se dice:

| En producción | En el pulso local |
|---|---|
| Cloudflare dispara el worker al inicio de cada minuto (cron `* * * * *`). | Lo dispara `pulso/reloj.mjs`, con la hora exacta del minuto. |
| En cada disparo corren además la custodia del clima, la sonda de sismos y las mallas de pronóstico, que piden datos a terceros. | Corre solo el ciclo del pulso: la misma función (`cicloPulso`) con el mismo reloj. Es el único cambio de código, y está en `pulso/entrada.ts`. |
| D1 de Cloudflare y la red de borde. | SQLite local de `wrangler` en el volumen `estado`; un solo proceso en tu equipo. |
| Las demás rutas de la API sirven INEGI, CONSAR, ANUIES… | Existen, pero sus bases están vacías: responden error. Aquí solo el pulso tiene datos. |
| Un administrador del Observatorio emite las llaves. | Un administrador local, creado al arrancar, con una contraseña que solo existe en el volumen `del-pulso`. |
| Certificados públicos. | Una autoridad que existe solo en tu equipo firma el certificado del sistema de ejemplo; el pulso confía en ella porque recibe su certificado, nunca su llave, que se borra al terminar de firmar. |
| Sistemas verificados y cifras públicas. | Un sistema de ejemplo, siempre en adhesión declarada durante los primeros siete días; ninguna cifra sale de aquí. |

## Las piezas

```
compose.yaml                 qué se levanta y en qué orden
pulso-local/
  pulso/
    Dockerfile               la API del Observatorio, fijada por commit, sobre Node y wrangler
    entrada.ts               el worker de producción con un solo cambio: el disparador programado
    reloj.mjs                dispara el evento programado al inicio de cada minuto
    genera-config.mjs        deriva la configuración local del wrangler.jsonc de la API
    admin-local.mjs          crea al administrador local (hash bcrypt, como en producción)
    arranque.sh              secretos, base local, administrador, reloj y worker
  sistema/
    Dockerfile               Node y openssl; sin dependencias
    certificados.sh          la autoridad local y el certificado del sistema (una vez)
    alta.mjs                 registra el sistema y recibe su llave (una vez por arranque)
    sistema.mjs              el sistema de ejemplo: refresca, reporta y se deja comprobar
    tablero.mjs, tablero.html la página que lee el pulso desde el navegador
  verificacion/
    comprueba.mjs            comprueba el arranque y espera una clase, sin acelerar nada
    2026-12-03.md            la corrida de verificación, con los registros del pulso
    2026-12-12.md            la corrida de verificación con el pulso 0.8.0
```

El sistema de ejemplo no trae su propia implementación del reporte: usa
`ejemplos/reportar.mjs` y `ejemplos/comprobacion.mjs` tal como están en este
repositorio. Si esos ejemplos tuvieran un error, aquí se vería.

### El dato del sistema de ejemplo

| | |
|---|---|
| Dato | `sistema-ejemplo/carga`: la carga promedio de la máquina (1, 5 y 15 minutos) |
| Fuente | El kernel de Linux, leído de `/proc/loadavg`. Es un dato real y no necesita internet. |
| Reloj de la fuente | 5.01 s. El kernel recalcula la carga cada `LOAD_FREQ = 5·HZ + 1` tics (`include/linux/sched/loadavg.h`), entre 5.001 y 5.010 s según cómo se compiló; se declara la cota más lenta. |
| Reloj del refresco | 5 s: cada cuánto el sistema vuelve a leer la fuente. El pulso mide el peor intervalo real. |
| Reloj de la verificación | No aplica: el dato es **servido**, se entrega tal como la fuente lo dio. Por eso no cuenta en el caudal. |
| Vía | Consulta. |
| Clase posible | DPM. La cota de la fuente (5.01 s) impide DPS aunque el sistema refrescara más seguido (`PROTOCOLO.md` §4). |

## Volúmenes y secretos

| Volumen | Qué guarda | Quién lo lee |
|---|---|---|
| `estado` | La base local del pulso: reportes, clases, comprobaciones. Persiste entre arranques. | pulso |
| `del-pulso` | El `SECRET_KEY` local y la contraseña del administrador local. | pulso; alta (solo lectura) |
| `del-sistema` | La llave de reporte del sistema y el certificado de su cara pública. | sistema (solo lectura); alta la escribe |
| `autoridad` | El certificado público de la autoridad local. | pulso (solo lectura) |
| `registro` | El registro de refrescos del sistema de ejemplo, del que sale su cara pública. Está en disco para que un reinicio no la haga olvidar lo que ya reportó. | sistema |

Todo se genera en tu equipo al primer arranque. Nada de eso está en el
repositorio ni sale de los volúmenes. Los puertos se publican solo en
`127.0.0.1`.

## Apagar y borrar

```bash
docker compose down        # apaga; conserva la historia del pulso
docker compose down -v     # apaga y borra los volúmenes: la próxima vez empieza de cero
```

## Cambiar la versión del pulso

El commit de la API está en `pulso/Dockerfile` (`API_COMMIT`). Cambiarlo es
cambiar de versión del pulso: se hace a propósito, se anota en la bitácora y se
vuelve a correr la verificación de abajo. Si el esquema de la base cambió entre
commits, hay que empezar de cero (`docker compose down -v`).

## Verificación

Con el pulso local arriba, una comprobación que no acelera nada y dice lo que ve:

```bash
node pulso-local/verificacion/comprueba.mjs                        # arranque: unos 12 minutos
node pulso-local/verificacion/comprueba.mjs --clase DPM --plazo 68 # espera la hora del protocolo
```

La primera confirma que el pulso responde, que acepta el primer resumen del
sistema y que lee por https su cara pública. Cada pull request que toca el
pulso local la corre desde cero en dos máquinas limpias, Linux x86-64 y ARM64
(`.github/workflows/pulso-local.yml`); con la etiqueta `corrida-completa`
espera además la hora de historia, comprueba que aparece DPM, detiene el
sistema y comprueba que la clase se cae sola.

Lo que se comprobó al construir este pulso local, con sus instantes, está en
[`verificacion/2026-12-12.md`](verificacion/2026-12-12.md) (pulso 0.8.0; la primera, con el pulso 0.6.0, en [`verificacion/2026-12-03.md`](verificacion/2026-12-03.md)) y en
[`BITACORA.md`](../BITACORA.md): tres corridas, la última en máquinas limpias
de las dos arquitecturas. Desde el 15 de diciembre de 2026 corre el pulso
0.12.0, el de producción; su corrida en máquinas limpias está en la bitácora. No se ha probado con Podman, ni en Windows, ni en una
Mac con procesador Intel.
