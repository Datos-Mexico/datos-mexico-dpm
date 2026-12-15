# El pulso · especificación técnica

**Protocolo DPM 0.12.0 · 15 de diciembre de 2026**

## 0. Qué es el pulso

El pulso es el único productor de cifras del Protocolo DPM. Es un servicio
HTTPS que recibe los reportes de los sistemas adheridos, los almacena, calcula
la clase de cada dato por reloj y publica las cifras del protocolo. Nada
de lo que el pulso no haya producido se enuncia en público (`PROTOCOLO.md` §7).

El pulso vive dentro de la API del Observatorio, bajo la ruta
`https://api.datosmexico.org/dpm/v1/`. La lectura es pública y sin llave. La
escritura exige la llave de reporte de cada sistema.

Esta especificación define el contrato. La implementación puede cambiar de
infraestructura sin cambiar el contrato; si el contrato cambia, cambia la
versión del protocolo.

---

## 1. Principios del pulso

1. **El sistema reporta, el pulso juzga.** El sistema entrega hechos (cuándo
   refrescó, cuántas observaciones trajo, cuántas personas atendió). La clase,
   el caudal y las personas atendidas los calcula el pulso, nunca el sistema.
2. **El reloj lo pone el sistema; el pulso lo audita.** Cada reporte lleva el
   instante en que ocurrió el hecho, no el instante en que el pulso lo recibió.
   El pulso guarda ambos.
3. **La clase no se reescribe hacia atrás.** Lo que llega tarde cuenta para la
   historia y para el caudal, pero no cambia una clase ya publicada.
4. **Cifras con ventana.** Toda cifra pública dice sobre qué ventana de tiempo
   se calculó. El pulso nunca publica un número sin su ventana.
5. **Sin personas.** El pulso recibe conteos, nunca identificadores de usuarios.

---

## 2. Identidad y llaves

Cada sistema adherido tiene un **identificador** (`sistema`, slug en minúsculas
con guiones, de 2 a 63 caracteres, el mismo de su ficha en `fichas/`) y una
**llave de reporte** con la forma `dpm_<sistema>_<48 caracteres hexadecimales>`.
La llave la emite un administrador del Observatorio, se muestra una sola vez y
el pulso conserva únicamente su hash. Autoriza a reportar únicamente sobre su
propio sistema. Se envía en la cabecera `Authorization: Bearer <llave>`.

Cada dato tiene un identificador (`dato`, slug) único dentro de su sistema.

---

## 3. Catálogo de datos

Antes de reportar refrescos de un dato, el sistema lo declara en el catálogo.
El catálogo es la versión legible por máquina de la tabla «Datos que el
sistema entrega» de la ficha.

`PUT /dpm/v1/datos/{sistema}/{dato}`

```json
{
  "nombre": "Clima actual de las 32 capitales estatales",
  "fuente": "Open-Meteo",
  "fuente_tipo": "calendario",
  "reloj_fuente_ms": 900000,
  "via": "consulta",
  "modo": "servido",
  "ultima_verificacion": "2026-10-31T18:00:00Z"
}
```

Para una fuente por evento entregada a la persona en cuanto ocurre:

```json
{
  "nombre": "Respuesta al cliente en WhatsApp",
  "fuente": "clientes, vía Meta Cloud API",
  "fuente_tipo": "evento",
  "latencia_fuente_ms": 5000,
  "via": "entrega",
  "modo": "custodiado",
  "ultima_verificacion": "2026-10-31T18:00:00Z"
}
```

| Campo | Tipo | Regla |
|---|---|---|
| `nombre` | texto | Como aparece ante las personas. |
| `fuente` | texto | Quien produce la observación originalmente. |
| `fuente_tipo` | `calendario` · `evento` | `PROTOCOLO.md` §4. Por omisión, `calendario`. |
| `reloj_fuente_ms` | entero o `null` | Solo para fuentes por calendario: periodo con el que la fuente publica observaciones nuevas, en milisegundos. Es la **cota de la fuente** (`PROTOCOLO.md` §4). Si es `null`, el dato no puede recibir clase. |
| `latencia_fuente_ms` | entero o `null` | Solo para fuentes por evento: latencia de entrega declarada entre el evento en la fuente y el sistema. Es la cota cuando la ventana no tiene eventos; el pulso la corrige al alza cuando observa una mayor (§7). Si es `null`, el dato no puede recibir clase. |
| `via` | `consulta` · `entrega` | `PROTOCOLO.md` §6. Por omisión, `consulta`. |
| `a_demanda` | booleano | `PROTOCOLO.md` §6 (0.12.0). Solo en la vía de consulta: el dato se refresca solo mientras alguien lo consulta, como una pantalla abierta. Su clase sale de las rachas de consultas (§7). Por omisión, `false`. Con `via: entrega`, `422`. |
| `url_comprobacion` | URL https o `null` | `PROTOCOLO.md` §8 bis. Dirección pública, sin llave, que responde `{ "ultimo_refresco": <instante ISO UTC>, "refrescos_ultima_hora": <entero> }` para este dato. Sin ella el dato no puede estar en clase. |
| `toma_url` | URL https o wss, o `null` | `PROTOCOLO.md` §6 bis (0.7.0). La toma: dirección pública, sin llave, donde cualquiera se conecta y recibe el dato. No interviene en la clase. `null` u omitida: el dato no publica toma. |
| `modo` | `servido` · `custodiado` | `PROTOCOLO.md` §6. |
| `ultima_verificacion` | instante ISO 8601 UTC o `null` | Reloj de la verificación. Obligatorio distinto de `null` para datos custodiados que quieran contar en el caudal. |

El catálogo se puede actualizar en cualquier momento. Cada cambio queda en el
historial del dato.

---

## 4. Reporte de refrescos: el resumen por minuto

El pulso no recibe refrescos uno por uno. Recibe, por cada dato y por cada
minuto, un **resumen por minuto**. Un dato DPS produciría 86,400 refrescos al
día y un dato DPMS, millones; el resumen por minuto los representa sin perder
lo único que la clase necesita: el peor intervalo.

`POST /dpm/v1/resumenes`

```json
{
  "sistema": "datos-mexico",
  "resumenes": [
    {
      "dato": "clima-capitales",
      "minuto": "2026-10-31T18:04:00Z",
      "refrescos": 4,
      "primero": "2026-10-31T18:04:02.130Z",
      "ultimo": "2026-10-31T18:04:47.902Z",
      "intervalo_max_ms": 15260,
      "observaciones": 128
    }
  ]
}
```

| Campo | Tipo | Regla |
|---|---|---|
| `minuto` | instante ISO 8601 UTC truncado al minuto | Clave del resumen junto con `sistema` y `dato`. |
| `refrescos` | entero ≥ 0 | Número de consultas ocurridas dentro del minuto (≥ 1 en la vía de consulta). Un minuto sin refrescos ni entregas **no se reporta**: la ausencia es el dato. La excepción (0.8.0) es una emisión al aire (`PROTOCOLO.md` §4): reporta cada minuto lo que emitió, con `refrescos` = 0, `entregas` = 0 y `eventos` > 0; `primero` y `ultimo` son el primer y el último evento que salió. Un cálculo (0.9.0, `PROTOCOLO.md` §4) lleva `observaciones` = 0 siempre; sus eventos son los valores calculados en el minuto y su `latencia_fuente_max_ms`, la mayor demora entre el instante al que se refiere un valor y el momento en que quedó calculado. Desde la 0.10.0, un cálculo que el sistema hace por su cuenta se reporta por la vía de consulta: `refrescos` = sus cálculos del minuto, con su primero, su último y el mayor intervalo entre dos seguidos; uno que solo se calcula al entregarse se reporta como una emisión. |
| `primero` · `ultimo` | instantes con milisegundos | Instante del primer y del último refresco del minuto. Si `refrescos` es 1, son iguales. |
| `intervalo_max_ms` | entero ≥ 0 | Mayor intervalo entre refrescos consecutivos **dentro** del minuto. Si `refrescos` es 1, vale 0. |
| `observaciones` | entero ≥ 0 | Observaciones nuevas que entraron en el minuto. Un refresco que no trajo nada reporta 0 y sigue siendo refresco. |
| `eventos` | entero ≥ 0, opcional | Fuentes por evento: eventos de la fuente **recibidos por el sistema** en el minuto (se atribuyen al minuto de recepción, no al del origen; así un evento que llega tarde se reporta cuando llega y con su latencia completa). |
| `latencia_fuente_max_ms` | entero ≥ 0, obligatorio si `eventos` > 0 | Fuentes por evento: la mayor latencia entre el instante de un evento en la fuente y su recepción en el sistema, de los eventos del minuto. |
| `entregas` | entero ≥ 0, opcional | Vía de entrega: entregas hechas a personas en el minuto. |
| `latencia_entrega_max_ms` | entero ≥ 0, obligatorio si `entregas` > 0 | Vía de entrega: la mayor latencia de extremo a extremo, del evento en la fuente a la persona, de las entregas del minuto. |

Un dato por vía de entrega reporta el resumen del minuto **aunque no haya
tenido consultas**: `refrescos` puede ser 0 cuando hubo entregas, y entonces
`primero` y `ultimo` son el instante de la primera y la última entrega. Un
minuto sin consultas ni entregas no se reporta.

Reglas de recepción:

- Un envío puede traer hasta **1,000 resúmenes** de un mismo sistema.
- El pulso guarda, por cada resumen, el instante en que lo recibió
  (`recibido`).
- Un resumen es **puntual** si `recibido` ocurre dentro de los **5 minutos**
  posteriores al fin de su `minuto`. Solo los resúmenes puntuales participan en
  el cálculo de clase. Los demás se guardan como tardíos y cuentan para el
  historial y el caudal.
- Se aceptan resúmenes hasta **24 horas** después de su `minuto`. Después, el
  pulso los rechaza con `422`.
- Un resumen con `minuto` en el futuro se rechaza con `422`.
- Reenviar un resumen con la misma clave lo reemplaza, pero el reemplazo no es
  puntual si el original ya no lo era. Un sistema no puede corregir su pasado
  para ganar clase.
- Un sistema que quiere clase debe reportar **cada minuto**. Reportar por lotes
  cada hora es válido para el historial y el caudal, y deja al dato fuera de
  clase por construcción. Esa es la intención.

---

## 5. Reporte de ingestas

Las cargas de universos completos no pasan por el resumen por minuto. Se
reportan como **ingestas**, porque alimentan el caudal de ingesta, que el
protocolo exige mostrar separado del caudal de refresco.

`POST /dpm/v1/ingestas`

```json
{
  "sistema": "datos-mexico",
  "dato": "bie-series",
  "inicio": "2026-09-14T02:00:00Z",
  "fin": "2026-09-14T09:41:00Z",
  "observaciones": 41250000,
  "verificacion": {
    "metodo": "conteo de series contra el índice de la fuente",
    "resultado": "88678/88678"
  }
}
```

Una ingesta sin `verificacion` se acepta y se guarda, pero **no cuenta en el
caudal**: el caudal es de observaciones verificadas. El dato debe ser
custodiado.

---

## 6. Reporte de personas

`POST /dpm/v1/usuarios`

```json
{
  "sistema": "repara",
  "fecha": "2026-10-30",
  "usuarios_distintos": 412,
  "metodo": "sesiones autenticadas",
  "datos": ["reportes-abiertos", "estado-de-atencion"]
}
```

| Campo | Regla |
|---|---|
| `fecha` | Día civil en la zona `America/Mexico_City`, formato `AAAA-MM-DD`. Solo días completos: no se acepta el día en curso ni fechas futuras. |
| `usuarios_distintos` | Personas distintas que ese día recibieron al menos un dato del sistema, en clase o no (0.12.0). Es un conteo, no una lista. |
| `metodo` | Texto corto con el mecanismo de conteo. Se publica tal cual. |
| `datos` | Opcional desde la 0.12.0: los datos del catálogo que esas personas recibieron, si el sistema los distingue. Uno que no esté declarado, `404`. |

Un reporte por sistema y día. Un segundo reporte para la misma fecha la
reemplaza si llega dentro de los 7 días siguientes; después, se rechaza.

---

## 7. Cálculo de la clase

El pulso evalúa la clase de cada dato **una vez por minuto** y solo sobre
resúmenes puntuales. El minuto evaluado es `T = minuto en curso − 5 minutos`:
al cerrar el plazo de puntualidad de `T − 1` ya llegó todo lo que puede contar
para la ventana que termina en `T`, y lo que llegue después es tardío y no
reescribe la clase (§1.3). La clase publicada lleva, por tanto, cinco minutos
de retraso respecto del reloj, y ese retraso es el precio de no corregirla
nunca hacia atrás.

1. **Ventana.** Los 60 minutos que terminan en `T`.
2. **Cobertura.** Si el dato no tiene ningún resumen puntual anterior al inicio
   de la ventana, su clase es **sin ventana**: aún no es clasificable. Esto
   evita que un dato recién estrenado reciba clase con cinco minutos de
   historia.
3. **Peor intervalo `W`.** El mayor de:
   - cada `intervalo_max_ms` de los resúmenes en la ventana;
   - cada hueco entre resúmenes consecutivos, `primero` del siguiente menos
     `ultimo` del anterior, incluido el hueco con el último resumen anterior a
     la ventana;
   - el hueco final, `T` menos el `ultimo` más reciente.
   Un minuto ausente dentro de la ventana produce, por construcción, un hueco
   mayor a 60 segundos.
4. **Clase por reloj.** `W ≤ 1 ms` da DPMS; `W ≤ 1,000 ms` da DPS;
   `W ≤ 60,000 ms` da DPM; mayor, fuera de clase.
   - En la **vía de entrega**, `W` no es el peor hueco entre consultas sino la
     mayor `latencia_entrega_max_ms` de los resúmenes de la ventana. Si la
     ventana no tiene entregas, se mide la hora más reciente que sí las tuvo:
     los 60 minutos que terminan con el último minuto con entregas, sin límite
     de antigüedad; la ficha publica esa hora (`ventana`, con `vigente: false`).
     La clase así sostenida sigue sujeta a la comprobación de cara pública
     (§7 bis): tres fallas seguidas la sacan de clase. Si el dato nunca tuvo
     entregas, la clase es **sin ventana**. Los pasos 2 y 3 no aplican a esta
     vía; el paso 5 usa los resúmenes de la hora medida.
   - En la **consulta a demanda** (0.12.0, `a_demanda: true`), `W` es el peor
     intervalo de una racha de consultas: cada `intervalo_max_ms` de un resumen
     con dos refrescos o más, y cada hueco entre dos resúmenes de minutos
     vecinos (`primero` del siguiente menos `ultimo` del anterior). Un hueco que
     cruza un minuto sin resumen no cuenta: ahí terminó la racha, porque nadie
     lo estaba consultando. Tampoco cuenta el hueco final hasta `T`. Un resumen
     con un solo refresco y sin vecino no mide nada. Si la ventana no tiene
     ningún intervalo medido, se mide la hora más reciente que sí lo tuvo, sin
     límite de antigüedad, y la ficha la publica (`ventana`, con
     `vigente: false`); sujeta, igual, a la comprobación de cara pública. Si
     nunca lo tuvo, **sin ventana**. Los pasos 2 y 3 no aplican.
5. **Cota de la fuente.** Se calcula la clase que correspondería al reloj de
   la fuente con los mismos umbrales y la clase del dato es la **menos fina**
   de las dos.
   - Fuente por calendario: el reloj es `reloj_fuente_ms`. Si es `null`, el
     dato queda fuera de clase.
   - Fuente por evento: el reloj es la mayor `latencia_fuente_max_ms` de los
     resúmenes de la ventana; si la ventana no tiene eventos, es
     `latencia_fuente_ms` del catálogo. Si el catálogo no la declara, el dato
     queda fuera de clase. Cuando la latencia observada supera a la declarada,
     el pulso eleva la declarada al valor observado y lo anota en el historial
     del catálogo. Una redeclaración del operador **no puede bajarla** por
     debajo de la peor latencia observada en los últimos siete días: el pulso
     la corrige al recibirla y lo anota.
6. **Historial.** Si la clase resultante difiere de la vigente, el pulso
   escribe un cambio en el historial del dato con el instante `T`. El historial
   es público y no se edita. Si por una evaluación a demanda dos cálculos caen
   en el mismo `T`, el historial conserva el veredicto final de ese `T`.

7. **Lo que se dice de todo dato** (0.12.0), tenga clase o no:
   - `cadencia`: `W`, dicha en palabras («cada 5 minutos», «llega en 7
     segundos»). En un dato por consulta que no volvió en toda la ventana es el
     mayor entre lo que lleva sin volver y lo que tardó la vez anterior: uno
     que vuelve una vez al día dice «cada día». Hasta dos minutos se dice en
     segundos, para que «cada 61 segundos» no suene a «cada minuto».
   - `al_dia`: en un dato por consulta con fuente por calendario, si su
     cadencia es menor o igual al periodo de su fuente. En lo demás, `null`.
   - `motivo`, cuando queda fuera de clase: `refresco` (su cadencia pasa de un
     minuto), `fuente` (la cota de su fuente pasa de un minuto), `sin-cota` (no
     declaró el reloj de su fuente), `sin-comprobacion` (no declaró su
     dirección) o `comprobacion` (tres seguidas sin coincidir). Se guarda el
     primero que aplica, en el orden de los pasos 4, 5 y §7 bis.

La clase es exacta, sin tolerancia, tal como la fija `PROTOCOLO.md` §5.

---

## 7 bis. Comprobación de cara pública

Cada diez minutos, para cada dato con `url_comprobacion`, el pulso hace un
`GET` a esa dirección desde el observatorio, con un plazo de diez segundos, y
guarda el resultado con el instante de la consulta:

1. Lee `ultimo_refresco` y `refrescos_ultima_hora` de la respuesta.
2. Toma el último `ultimo` reportado por el sistema para ese dato y la suma
   de `refrescos` de los resúmenes de los últimos sesenta minutos.
3. **Coincide** si `|ultimo_refresco − ultimo reportado| ≤ 300 s` y
   `|refrescos_ultima_hora − refrescos reportados| ≤ 20 %` del mayor de los
   dos (con un margen absoluto de dos refrescos para horas con pocos).
4. **No coincide** si falla cualquiera de las dos condiciones. **Sin
   respuesta** si la dirección no responde en plazo, no es JSON o le faltan
   los campos.
5. El resultado entra al historial del dato. Si las últimas tres
   comprobaciones son «no coincide» o «sin respuesta», la evaluación de clase
   (§7) fija **fuera de clase** con nota, hasta que una comprobación vuelva a
   coincidir.
6. Un dato sin `url_comprobacion` queda **fuera de clase** por construcción
   desde la versión 0.4, aunque sus relojes estén en regla; la ficha lo dice.

La dirección de comprobación de un dato por vía de entrega responde con el
instante de la última entrega y las entregas de la última hora.

---

## 8. Cálculo de las métricas públicas

Desde la 0.12.0 cuentan **todos los sistemas adheridos, desde su primer
reporte**. Cada cifra publica además cuánto viene de sistemas con adhesión
verificada (`de_sistemas_verificados`).

**Personas atendidas.** Para el último día completo `D`
(America/Mexico_City), la suma de `usuarios_distintos` de todos los sistemas que
reportaron ese día. Se publica por sistema, con su método y su estado de
adhesión, y con la leyenda «sumadas por sistema». Si ningún sistema ha
reportado `D`, `null`. Nunca es la del día en curso. `usuarios_dpm_diarios`, el
nombre que tuvo hasta la 0.11.0, se conserva en `/estado` y dice lo mismo.

**Latido.** Datos por segundo de todos los sistemas en la hora que termina en
`T`: de cada resumen puntual, sus `eventos`, si son más de cero, o sus
`observaciones` (la regla del ritmo); la suma, entre 3,600. Se publica en tres
números: el total, lo medido y lo emitido o calculado, que es lo que llega con
`observaciones` = 0 y `eventos` > 0 (`PROTOCOLO.md` §4). Lo emitido o calculado
no entra a ningún caudal.

**Caudal de refresco.** Suma de `observaciones` de los resúmenes de datos
custodiados con `ultima_verificacion` no nula, en las últimas 24 horas,
dividida entre 1,440. Se publica como «observaciones por minuto, últimas 24
horas».

**Caudal de ingesta.** Suma de `observaciones` de las ingestas con
verificación cuyo `fin` cae en los últimos 30 días, dividida entre los minutos
de esos 30 días. Se publica como «observaciones por minuto, últimos 30 días».
Los dos caudales se muestran siempre en renglones separados y nunca se suman.

**Ritmo de un dato** (`PROTOCOLO.md` §4 bis, 0.7.0). Se calcula al leer la
ficha, sobre la misma hora de la clase vigente (`ventana`: la hora que termina
en `T` o, en un dato por entrega sin entregas en ella, su hora más reciente con
entregas). De cada resumen puntual de esa hora se toma `eventos`, si es mayor
que cero, o `observaciones`; la suma se divide entre sesenta veces el número de
resúmenes. Se publica como `{ por_segundo, datos, minutos }`, con cuatro
decimales. Un dato sin ventana, o sin resúmenes puntuales en su hora, publica
`null`. Los resúmenes tardíos no cuentan, igual que para la clase. Desde la
0.8.0, un dato por entrega con resúmenes puntuales en la hora que termina en
`T` (una emisión al aire, la reciba alguien o no) publica el ritmo de esa hora,
aunque su clase venga de su hora más reciente con entregas o sea sin ventana:
lo que emite ahora es lo que trae ahora. Lo emitido lleva `observaciones` = 0 y
no entra a ningún caudal.

**Estado de adhesión.** Un sistema pasa a **verificada** cuando el pulso ha
recibido al menos un resumen puntual suyo en cada uno de los últimos 7 días
civiles completos (America/Mexico_City). Vuelve a **declarada** cuando pasan 7
días civiles completos sin ninguno. Entre ambos extremos el estado no cambia.
El pulso evalúa el estado una vez por hora. El cambio de estado queda en el
historial del sistema.

---

## 9. Lectura pública

Todas las lecturas son públicas, en JSON, con caché de 60 segundos (la serie, de 20).

| Ruta | Devuelve |
|---|---|
| `GET /dpm/v1/estado` | Nombre, lema y versión del protocolo; sistemas con su estado; datos con clase vigente y desde cuándo; las personas atendidas el último día completo (`personas`); el latido de la última hora; los dos caudales con su ventana; instante de cálculo. |
| `GET /dpm/v1/sistemas/{sistema}` | Ficha legible por máquina, estado de adhesión e historial de estados. |
| `GET /dpm/v1/datos/{sistema}/{dato}` | Catálogo vigente, clase vigente, `W` de la última evaluación, los tres relojes, la hora sobre la que se calculó la clase (`ventana`: desde, hasta y si es la vigente), la `toma` y el `ritmo` de esa hora, y lo que se dice de todo dato: `cadencia`, `al_dia`, `motivo` y `a_demanda` (§7.7). |
| `GET /dpm/v1/tomas` | Un renglón por cada dato que declaró su toma: sistema, dato, dirección de la toma, vía, clase vigente con su `ventana` y `ritmo`; y cuántos datos del catálogo no publican toma (`sin_toma`). |
| `GET /dpm/v1/serie` | Lo que cada sistema reportó, sin juicio: los resúmenes de los últimos 15 minutos (minuto, refrescos, `datos`, primer y último instante, y si llegó puntual), el total de cada hora de las últimas 24 (minutos con reporte, refrescos, `datos` y el último refresco de esa hora) y los cambios de clase de ese día, con la clase vigente al empezarlo. `datos` cuenta cada minuto con la regla del ritmo (§8): los eventos de la fuente, si se reportaron, o las observaciones nuevas. Un dato que no reportó nada en la ventana no aparece. Las horas ya cerradas se vuelven a contar una vez por hora. De los datos por vía de entrega trae además lo que ya reportan (§4): en cada minuto, `eventos`, `entregas` y sus latencias; en cada hora, `eventos`, `entregas`, la latencia de la entrega más lenta (`latencia_entrega_max_ms`), los minutos con entregas y, de esos, en cuántos la más lenta tardó un minuto o menos (`minutos_con_entregas_a_tiempo`). |
| `GET /dpm/v1/datos/{sistema}/{dato}/historial` | Cambios de clase, con instante. |
| `GET /dpm/v1/datos/{sistema}/{dato}/comprobaciones` | Historial de comprobaciones de cara pública: instante, resultado y lo que se leyó. |
| `GET /dpm/v1/usuarios?desde=&hasta=` | Personas atendidas por fecha y por sistema, con el estado de adhesión de cada uno. |
| `GET /dpm/v1/insignia/{sistema}.svg` | La insignia viva del sistema (`INSIGNIA.md`). |

De la respuesta de `/estado` salen las cifras que
aparecen en datosmexico.org, en los sistemas adheridos y en cualquier pieza
pública del protocolo.

`/serie` no juzga ni resume: entrega lo reportado tal como llegó, para poder
dibujar lo que de verdad pasó y cuándo (qué trajo cada dato en su último
minuto, cómo fue su día, a qué hora cambió de clase). Sus cuentas no
sustituyen a las de `/estado`: la clase, el ritmo y los caudales siguen
saliendo de ahí.

---

## 10. Modelo de datos

El pulso se implementa sobre Cloudflare Workers con D1 y un disparador cron por
minuto. Tablas:

| Tabla | Clave | Contenido |
|---|---|---|
| `sistemas` | `sistema` | nombre, operador, estado, fecha de adhesión declarada, hash de la llave. |
| `datos` | `sistema, dato` | catálogo vigente (§3), con la toma. |
| `datos_historial` | `sistema, dato, desde` | versiones del catálogo. |
| `resumenes` | `sistema, dato, minuto` | resumen por minuto más `recibido` y `puntual`. |
| `ingestas` | `sistema, dato, inicio` | ingestas (§5). |
| `usuarios_dia` | `sistema, fecha` | reporte de personas (§6). |
| `clases` | `sistema, dato, desde` | historial de clases (§7). |
| `comprobaciones` | `sistema, dato, instante` | comprobaciones de cara pública (§7 bis). |
| `estados` | `sistema, desde` | historial de estados de adhesión (§8). |

Volumen: un dato en clase genera 1,440 filas de `resumenes` al día. Diez datos
en clase en todos los sistemas adheridos suman unas 432,000 filas al mes. Los
resúmenes de más de 90 días se compactan a una fila por hora en una tabla
`resumenes_hora` con los mismos campos; el historial de clases nunca se
compacta.

---

## 11. Lo que el pulso rechaza

| Situación | Respuesta |
|---|---|
| Llave ausente o de otro sistema | `401` |
| Dato no declarado en el catálogo | `404` |
| Resumen con `minuto` futuro, o de más de 24 horas | `422` |
| `primero` o `ultimo` fuera de su `minuto`, o `ultimo` anterior a `primero` | `422` |
| `eventos` > 0 sin `latencia_fuente_max_ms`, o `entregas` > 0 sin `latencia_entrega_max_ms` | `422` |
| `refrescos` = 0 sin `entregas` ni `eventos`, o `refrescos` = 0 en un dato por vía de consulta | `422` |
| Más de 1,000 resúmenes en un envío | `413` |
| Reporte de personas del día en curso, de una fecha futura o de más de 7 días | `422` |
| Ingesta sobre un dato servido | `422` |

Un rechazo no se reintenta modificando el hecho. Si el hecho está mal
registrado en el sistema, el sistema corrige su registro hacia adelante.
