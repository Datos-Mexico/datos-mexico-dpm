# Protocolo DPM · Datos Por México

**El pulso de México, en vivo y comprobable.**

Versión 0.12.0 · formalizado el 31 de octubre de 2026 · lo custodia el Observatorio Datos México

## 0. Qué es

El protocolo que une a los sistemas que entregan datos a personas en México.
Cada sistema dice qué datos entrega, qué tan frescos llegan y a cuántas
personas. Un reloj común, el **pulso**, lo mide cada minuto. Cualquiera lo
puede comprobar.

![La fuente publica, el sistema trae el dato y lo entrega a las personas; el sistema reporta al pulso cada minuto, el pulso lo comprueba y produce las cifras públicas](docs/dibujos/como-fluye.svg)

**El principio.** Todo lo que pasa se cuenta, y cada cifra dice cómo se midió.

- **Lo que funciona, cuenta**, lo mire alguien o no.
- **Nada se infla.** Repetir, emitir, calcular o simular no es medir de nuevo.
- **Si una regla deja fuera algo que de verdad pasa, se cambia la regla**, con
  fecha y motivo (§10).

**Las piezas.**

| Pieza | Qué responde | Dónde |
|---|---|---|
| Reloj | ¿Qué tan fresco llega el dato? | §3 a §5 |
| Ritmo | ¿Cuánto trae? | §4 bis |
| Toma | ¿Dónde lo recibo? | §6 bis |
| Personas | ¿A cuántos atiende? | §7 |
| Pulso | ¿Quién lo mide? | §7 |
| Registro | ¿Quién está y con qué datos? | §8 |
| Comprobación | ¿Cómo sé que es cierto? | §8 bis |

El Observatorio Datos México custodia este texto y opera el pulso. Es además
un sistema adherido, con los mismos relojes y la misma comprobación que los
demás.

---

## 1. Nombre y siglas

**DPM** se lee de dos maneras, y las dos son ciertas:

- **Datos Por México** es el protocolo.
- **Datos Por Minuto** es la primera clase de su reloj (§4).

Las siglas **DPM**, **DPS** y **DPMS** nombran las tres clases del reloj y nada
más. Un dato más lento no lleva sigla: se dice con su cadencia en palabras,
«cada cinco minutos», «cada día», «cada mes».

---

## 2. Definiciones

| Término | Qué es |
|---|---|
| **Observación** | Un valor, con su fecha de referencia y su fuente. Es la unidad de cuenta: una serie mensual de diez años son 120; una lectura de temperatura, una. |
| **Dato** | Las observaciones que un sistema entrega bajo un mismo nombre. Se clasifican datos, no observaciones sueltas. |
| **Fuente** | Quien produce la observación. El protocolo no la sustituye ni la corrige. |
| **Sistema** | Un producto, sitio, API o herramienta que entrega datos a personas y se adhiere (§8). |
| **Operador** | Quien responde por un sistema y por lo que reporta al pulso. |
| **Refresco** | Volver por un dato a su fuente. Cuenta aunque no traiga nada nuevo: se mide que el sistema fue a preguntar. |
| **Verificación** | Cotejar lo obtenido contra la fuente, por conteo, por suma o por identidad: «al peso». |
| **Ritmo** | Cuántos datos por segundo trae un dato mientras fluye (§4 bis). |
| **Toma** | La dirección pública donde cualquiera recibe un dato (§6 bis). |
| **Pulso** | El reloj común: recibe los reportes, calcula las clases y produce las cifras (§7). |

---

## 3. Los tres relojes

Cada dato declara tres relojes, ahí donde se muestra o se sirve: en la API, al
pie del gráfico, en la ficha.

![Los tres relojes de cada dato: fuente, refresco y verificación](docs/dibujos/relojes.svg)

1. **Fuente.** Cada cuánto publica la fuente observaciones nuevas.
2. **Refresco.** Cada cuánto vuelve el sistema por el dato.
3. **Verificación.** Cuándo lo cotejó contra la fuente por última vez.

Declararlos es obligatorio, tenga el dato clase o no. La clase es consecuencia.

---

## 4. Clases

La clase sale del **periodo observado entre dos refrescos seguidos**. Lo mide
el pulso; no vale lo que el operador diga tener configurado.

![Las tres clases del reloj y el dato sin sigla](docs/dibujos/clases.svg)

| Clase | Nombre | Periodo observado entre refrescos |
|---|---|---|
| **DPM** | Datos Por Minuto | 60 segundos o menos |
| **DPS** | Datos Por Segundo | 1 segundo o menos |
| **DPMS** | Datos Por Milisegundo | 1 milisegundo o menos |

Con más de 60 segundos el dato está **fuera de clase**: no lleva sigla y se
dice con su cadencia real. No es una falla, es su cadencia.

**Lo que todo dato dice**, tenga clase o no. Lo calcula el pulso.

| Qué | Cómo se dice |
|---|---|
| **Su cadencia** | En palabras: «cada 5 minutos», «cada día», «llega en 7 segundos». |
| **Si está al día** | El sistema vuelve por el dato al menos tan seguido como su fuente lo publica. Se dice de un dato por consulta con fuente por calendario. |
| **Por qué no tiene clase** | Su cadencia pasa de un minuto; su fuente es más lenta que un minuto; le falta el reloj de su fuente; le falta su comprobación, o su comprobación no coincide (§8 bis). Las dos primeras no son fallas. |

**Cota de la fuente.** Un dato no puede ser más fresco que su fuente. Leer cada
segundo lo que la fuente publica cada quince minutos no lo hace DPS.

**Dos tipos de fuente.** El catálogo declara cuál es cada una.

| Tipo | Cuándo publica | Su reloj, que es su cota |
|---|---|---|
| **Por calendario** | Con un periodo: cada quince minutos, cada mes, cada año. | Ese periodo. |
| **Por evento** | Cuando algo ocurre: un mensaje, una cita, una transacción, la lectura de un sensor. | La **latencia de entrega**: de que la observación ocurre a que el sistema la tiene. Vale la peor de la ventana; sin eventos en ella, la declarada, que el pulso corrige al alza si la realidad la supera (`PULSO.md` §7). |

Manda el peor de los dos relojes: recibir los eventos en segundos y mirarlos
cada hora es estar fuera de clase.

### Emisión y cálculo: el sistema como fuente

Dos casos en que el sistema es su propia fuente. Los dos están al aire mientras
corren, los vea alguien o no, y reportan cada minuto.

| | **Emisión** | **Cálculo** |
|---|---|---|
| **Qué es** | Transmitir sin parar un contenido ya hecho: un canal de música, una señal de video. | Calcular un valor con el instante y datos ya publicados: un pasivo que avanza, una proyección que se rehace cada segundo. |
| **Sus eventos** | Lo que sale, en su instante: este compás, esta canción, este cuadro. | Los valores que calcula, cada uno en el instante al que se refiere. |
| **Su frescura** | De que sale a que la persona lo tiene. | Del instante al que se refiere a que la persona lo tiene. |
| **Al aire** | Mientras transmite: su reloj corre y su toma responde. | Mientras su sistema lo calcula. |
| **Su clase** | De entregas reales a personas. Sin nadie conectado conserva la de su última hora con entregas (§6). Si nadie la ha recibido todavía tiene ritmo, no clase. | Si se calcula por su cuenta, a ritmo propio (vía de consulta): del peor intervalo entre dos cálculos seguidos, lo mire alguien o no. Si solo se calcula al entregarlo (vía de entrega): de las entregas reales a personas. |

- **Emitir no es medir. Calcular tampoco.** Suman al ritmo (§4 bis) y nunca al
  caudal (§7). Una grabación que suena otra vez se midió una vez, al cargarse.
  Igual lo ya medido que una emisión vuelve a sacar en sincronía, como el pulso
  de quienes oyeron antes un set. Lo medido entra una sola vez, cuando ocurre.
- **Un cálculo se puede rehacer.** Una dirección pública, sin llave, da el
  valor de cualquier instante: el mismo número, con su fórmula y sus insumos.
  Un valor que nadie puede rehacer no es un cálculo para este protocolo.
- **Cada insumo es su propio dato**, con sus tres relojes y su clase. La cota
  de la fuente se aplica al insumo, no al tiempo: el instante no se publica,
  transcurre. El cálculo no vuelve más fresco al insumo: cada valor dice la
  fecha de cada uno. Una curva diaria sigue siendo diaria.
- **Simular se dice.** Lo que sale de escenarios al azar se rotula «simulado»,
  publica su semilla y se reproduce igual desde esa misma dirección.
- **Las entregas a personas se pueden informar siempre**; nunca suman al
  caudal.

---

## 4 bis. Ritmo

La clase dice qué tan fresco llega un dato. El **ritmo**, cuánto trae: datos
por segundo mientras fluye. Dos datos con la misma clase pueden traer uno por
minuto o mil por segundo.

- **Lo mide el pulso**, sobre la misma hora que la clase. Nadie lo declara. Una
  emisión al aire se mide sobre la hora vigente, aunque su clase venga de otra.
- **Cuenta lo que entra:** los eventos, si la fuente es por evento; las
  observaciones nuevas, si es por calendario. Se divide entre los segundos de
  los minutos que reportaron: es el ritmo mientras fluye, no el promedio del
  día.
- **Cada dato medido cuenta una vez.** Repetirlo o volver a entregarlo no suma.
  La emisión y el cálculo cuentan lo que emiten o calculan, y se dice así.
- **No tiene siglas ni clases.** Se dice con número y unidad: «0.2 datos por
  segundo».
- **Sin ventana no hay ritmo**, salvo una emisión al aire.

---

## 5. La etiqueta se cae sola

La clase la asigna el reloj, no una persona.

![La ventana de 60 minutos: un solo hueco de 61 segundos deja esa hora sin la clase por minuto](docs/dibujos/ventana.svg)

- **Ventana:** 60 minutos.
- **Manda el peor intervalo.** Uno solo de 61 segundos saca al dato de DPM
  durante esa ventana.
- **Se pierde y se recupera sola**, al instante.
- **Un dato sin clase no se oculta:** se muestra con sus tres relojes.

La medida es exacta, sin tolerancia. Si la operación demuestra que hace falta
una, se agrega con evidencia en el `CHANGELOG.md`.

---

## 6. Dato servido y dato custodiado

**Dos modos de entregar**, los dos legítimos y declarados.

| Modo | Qué hace el sistema | Cuenta para |
|---|---|---|
| **Servido** | Lo pasa directo de la fuente, sin guardarlo ni verificarlo: la persona ve lo que la fuente respondió en ese momento. | Los datos en clase y las personas atendidas, marcado como servido. |
| **Custodiado** | Lo guarda, lo verifica contra la fuente y lo entrega desde su copia. Responde por él. | Lo mismo y, además, el caudal (§7). |

**Dos vías para llegar a las personas.**

| Vía | Cómo llega | Su reloj del refresco |
|---|---|---|
| **Consulta** | Alguien lo pide una y otra vez: una pantalla que se refresca, una API. | El periodo entre consultas seguidas. |
| **Entrega** | El sistema lo lleva cuando algo ocurre, sin que nadie lo pida: una respuesta en un chat, un aviso. | La **peor latencia de entrega** de la ventana, de extremo a extremo: del evento en la fuente a que la persona lo tiene. |

A la entrega se le aplican los mismos umbrales: DPM si ninguna entrega de la
ventana tardó más de 60 segundos; DPS, si ninguna tardó más de uno.

**Consulta a demanda.** Un dato que se refresca solo mientras está en uso: una
pantalla que alguien tiene abierta, la ubicación de alguien que va en camino.
El catálogo lo declara.

- Su clase sale de las **rachas** de consultas: el peor intervalo entre dos
  consultas seguidas.
- Una racha termina cuando pasa un minuto entero sin consultas. Ese hueco no es
  un dato viejo: es que nadie lo estaba usando.
- Una consulta suelta, sin otra en su minuto ni en el vecino, no mide nada.

**Sin nadie en la ventana**, un dato por entrega o por consulta a demanda
conserva la clase de su hora más reciente con entregas o con una racha medida,
sea cuando haya sido, y la ficha dice de qué hora es. Sin nadie a quien
entregar, nada envejece.

- Cae con la primera entrega tardía o con una racha lenta, o si su
  comprobación falla tres veces seguidas (§8 bis).
- Si nunca ha tenido entregas ni rachas queda **sin ventana**, no fuera de
  clase.
- Quien recibe una entrega cuenta como persona atendida (§7), igual que quien
  consulta.

---

## 6 bis. La toma

Cada dato público declara su **toma**: la dirección abierta, sin llave, donde
cualquiera se conecta y lo recibe. Si el dato está en clase DPM, así debe
recibirlo quien se conecte.

- **`https`**, que se consulta, **o `wss`**, por la que el sistema empuja el
  dato. Va en el catálogo; el pulso la publica junto a la clase y el ritmo.
- **Un dato privado no tiene toma** (mensajes de clientes, operación interna),
  y su ficha lo dice. Sigue teniendo clase y comprobación.
- **No cambia la clase.** La toma es para usar el dato; la comprobación
  (§8 bis), para saber que lo dicho es cierto.
- **El pulso publica todas las tomas** (`PULSO.md` §9): todo lo vivo, junto.

---

## 7. Las cifras y el pulso

El **pulso** es el reloj común. Cada sistema le reporta sus refrescos y sus
personas; el pulso calcula las clases y produce las cifras.

**Toda cifra del protocolo sale del pulso.** Lo que el pulso produce se puede
decir en público, con su método. Lo que no produjo, no se dice.

| Cifra | Qué cuenta |
|---|---|
| **Personas atendidas** | Personas distintas que, en un día, recibieron al menos un dato de un sistema adherido. |
| **Latido** | Datos por segundo de todos los sistemas en la última hora. Lo medido va aparte de lo emitido, calculado o simulado (§4). |
| **Clase, ritmo y cadencia** | De cada dato (§4 y §4 bis). |
| **Caudal de refresco** | Observaciones custodiadas y verificadas que entran solas, por el reloj del refresco, por minuto. |
| **Caudal de ingesta** | Las que entran cuando un operador carga un universo completo. Es irregular por naturaleza y nunca se suma al de refresco. |

**Cuentan todos los sistemas adheridos, desde su primer reporte.** Cada cifra
dice además cuánto viene de sistemas con adhesión verificada (§8).

**Las personas las cuenta cada sistema**, con el método que declara y sin
identificar a nadie. La cifra pública suma por sistema y lo dice: quien usa dos
sistemas cuenta dos veces. El protocolo no cruza identidades entre sistemas.

**Qué reporta un sistema al pulso.**

| Cuándo | Qué |
|---|---|
| Cada refresco | Dato, instante, observaciones nuevas, modo y, si la fuente es por evento o la vía es de entrega, la peor latencia del minuto. |
| Cada minuto de una emisión o un cálculo al aire (§4) | Lo que emitió o calculó, haya o no entregas. |
| Cada día | Personas distintas que recibieron al menos un dato del sistema, y el método con que se contaron. |

Las rutas, el formato y el cálculo exacto de cada cifra están en `PULSO.md`.

---

## 8. Adhesión

Un sistema está adherido cuando cumple cinco condiciones:

1. Declara los tres relojes de cada dato que muestra o sirve (§3) y, si el dato
   es público, su toma (§6 bis).
2. Reporta al pulso sus refrescos y sus personas de cada día (§7).
3. Acepta que la clase la fija el reloj y no el operador (§5).
4. Tiene ficha en `REGISTRO.md`, con la plantilla de `plantillas/`.
5. Muestra la insignia, servida por el pulso, con enlace a su red, a este
   repositorio o a datosmexico.org/dpm (`INSIGNIA.md`).

![Los dos estados de adhesión: declarada y verificada](docs/dibujos/estados.svg)

| Estado | Qué significa | Cifras públicas |
|---|---|---|
| **Declarada** | Tiene ficha y su operador se compromete con las cinco condiciones. El pulso aún no le cuenta siete días seguidos con reporte. | Aporta desde su primer reporte, y se dice que su adhesión es declarada. |
| **Verificada** | El pulso recibió al menos un reporte puntual suyo en cada uno de los últimos siete días. Es el sello de su constancia. | Aporta, y cada cifra dice cuánto viene de sistemas verificados. |

Un sistema verificado que pasa siete días sin reportar vuelve a declarada. En
los dos estados las clases salen del reloj y la insignia muestra la más fina
que el pulso confirma (`INSIGNIA.md`).

---

## 8 bis. Comprobación: cualquiera puede revisarlo

Para que nadie tenga que creerle a un sistema, el pulso coteja por su cuenta lo
que cada uno reporta, y el resultado es público.

**Comprobación de cara pública.** Todo dato en clase, o que aspire a ella,
declara una dirección abierta, sin llave, que dice cuándo fue su último
refresco y cuántos hubo en la última hora. El pulso la consulta desde el
observatorio cada diez minutos, guarda lo que vio y lo compara con lo
reportado.

| Resultado | Cuándo |
|---|---|
| **Coincide** | El último refresco publicado y el reportado distan menos de cinco minutos, y los de la última hora no difieren en más de un veinte por ciento. |
| **No coincide** | Falla cualquiera de las dos. |
| **Sin respuesta** | La dirección no contesta o contesta mal. |
| **Sin comprobación** | El dato no declaró dirección. |

- **Tres seguidas** en «no coincide» o «sin respuesta» sacan al dato de clase
  hasta que vuelva a coincidir.
- **Sin comprobación no hay clase.** El dato puede reportar y mostrar sus
  relojes.
- El resultado y su historial son públicos en la ficha del dato.

**Auditoría.** El observatorio puede auditar a cualquier sistema adherido: pide
acceso de solo lectura a sus registros, coteja una muestra de minutos
reportados y publica el resultado en su ficha, con fecha y método. Quien la
niegue vuelve a adhesión declarada.

**Qué prueba.** Que la cara pública del sistema cuenta lo mismo que su
reporte, visto por un tercero que no lo controla. Es consistencia. No prueba
que el dato sea correcto ni que la persona lo haya recibido: eso lo gobiernan
la verificación (§3) y las reglas del observatorio.

---

## 9. Alcance

- **Cubre todos los datos de un sistema, rápidos y lentos.** Los que se mueven
  en un minuto o menos llevan clase; los demás, su cadencia en palabras. Casi
  todo lo que publica una fuente oficial va por mes, por trimestre o por año.
- **La clase dice cada cuánto se refresca un dato, no si es correcto.** Eso lo
  gobiernan la verificación y las reglas del Observatorio.
- **Un cálculo en clase es fresco y se puede rehacer.** Lo que vale el número
  lo gobiernan su método y quien lo firma.
- **El registro no ordena a los sistemas** por clase ni por caudal.

---

## 10. Versionado

Versionado semántico. Hasta la 1.0, todo cambio en definiciones, umbrales o
reglas de degradación sube la versión menor y queda en `CHANGELOG.md` con fecha
y motivo.

**Cuándo se cambia una regla:** cuando deja fuera algo que de verdad pasa (§0).
Se corrige la regla; no se recorta lo que pasa.

La versión 1.0 se declarará cuando el pulso lleve al menos un año recibiendo
reportes de más de un sistema verificado.
