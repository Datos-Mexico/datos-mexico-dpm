# Changelog del Protocolo DPM

Todas las versiones del protocolo, con fecha y motivo. Versionado semántico;
hasta la 1.0, cualquier cambio en definiciones, umbrales o reglas de
degradación incrementa la versión menor.

## 0.12.0 · 2026-12-15

Todo lo que pasa se cuenta: las reglas que aún recortaban lo que sí pasaba se
corrigen en el pulso. Motivo (decisión del responsable del observatorio): la
0.11.0 fijó el principio; quedaban cuatro reglas que no lo cumplían. Ningún
umbral cambia, y un dato que no se declare a demanda se evalúa igual que antes.

- **Personas** (`PROTOCOLO.md` §7): la cifra pasa de «usuarios DPM diarios» a
  **personas atendidas**: quien recibió al menos un dato de un sistema, tenga
  clase o no. Antes solo contaba quien recibió un dato en clase.
- **Todos los sistemas cuentan desde su primer reporte** (§7 y §8), en las
  personas y en el caudal. Cada cifra dice cuánto viene de sistemas verificados.
  «Verificada» queda como sello de siete días seguidos reportando. Antes un
  sistema declarado aportaba cero: cuatro de seis sistemas estaban así.
- **Latido** (§7): cifra nueva. Datos por segundo de todos los sistemas en la
  última hora, lo medido aparte de lo emitido, calculado o simulado.
- **Lo que todo dato dice** (§4): su cadencia en palabras («cada 5 minutos»), si
  está al día con su fuente y por qué no tiene clase. Antes, todo dato más lento
  que un minuto decía solo «fuera de clase».
- **Consulta a demanda** (§6): un dato que se refresca solo mientras está en uso
  (una pantalla abierta, la ubicación de alguien en camino) saca su clase de las
  rachas de consultas y la conserva cuando nadie lo usa, como la entrega desde
  la 0.6.0. Antes perdía la clase por el hueco.
- **Insignia** (`INSIGNIA.md`): muestra la clase desde que el pulso la confirma,
  con adhesión declarada o verificada.
- `PULSO.md`: `a_demanda` en el catálogo (§3); `datos` opcional en el reporte de
  personas (§6); la racha y lo que se dice de todo dato (§7); personas, latido y
  caudal de todos los sistemas (§8); campos nuevos en las lecturas (§9).
- En el pulso: `datos-mexico-api#95`, `#96` y `#97`, en producción el 15 de
  diciembre de 2026 a las 22:59 UTC.

Con la primera lectura en producción se afinó una cosa: «al día» se dice solo de
un dato por consulta con fuente por calendario. Una fuente por evento no tiene
periodo con el cual medirse.

## 0.11.0 · 2026-12-15

DPM es también Datos Por México: el protocolo une a los sistemas y el reloj es
una de sus piezas. Motivo (decisión del responsable del observatorio): las
reglas se habían escrito para decir poco, y cuatro veces hubo que corregirlas
porque dejaban fuera algo que sí pasaba (0.5.0, 0.6.0, 0.8.0 y 0.10.0). Esta
versión corrige la raíz, el principio. No cambia ninguna clase, ningún umbral ni
ningún cálculo del pulso.

- `PROTOCOLO.md` §0: el principio, «todo lo que pasa se cuenta, y cada cifra
  dice cómo se midió», y las piezas del protocolo. El observatorio custodia el
  texto y es un sistema adherido más; el protocolo ya no se declara subordinado
  a otros documentos.
- §1: DPM se lee de dos maneras: Datos Por México, el protocolo; Datos Por
  Minuto, la primera clase de su reloj. Las tres siglas siguen reservadas a las
  clases.
- §4 y §9: un dato más lento que un minuto se dice con su cadencia, sin sigla,
  y no es una falla. El protocolo cubre todos los datos de un sistema, no solo
  los rápidos.
- §7: toda cifra sale del pulso, y lo que el pulso produce se puede decir en
  público con su método. Antes solo se permitían dos cifras de conjunto.
- §8 bis: la comprobación es la misma; se dice como lo que es: cualquiera puede
  revisarlo.
- §10: una regla se cambia cuando deja fuera algo que de verdad pasa.
- Todo el texto: 28 % menos palabras (de 3,646 a 2,634), tablas en lugar de
  párrafos y cinco dibujos en `docs/dibujos/`. No se quitó ninguna regla. La
  emisión y el cálculo quedan en un solo apartado de §4.
- `PULSO.md` §0 y §7: el pulso «publica las cifras del protocolo» y la clase es
  «exacta, sin tolerancia». El contrato no cambia.

Lo que sigue, con el mismo principio: contar a todas las personas que atiende
cada sistema, decir qué tan al día está cada dato con su fuente y que la vía de
consulta no dependa de que alguien esté mirando.

## 0.10.0 · 2026-12-15

Un cálculo que el sistema hace por su cuenta no depende de que alguien lo mire
para tener clase. Motivo (decisión del responsable del observatorio): con la
0.9.0 la clase de un cálculo salía de las entregas a personas; un pasivo que se
calcula cada segundo quedaba «sin ventana» hasta que alguien tuviera la página
abierta una hora. Eso no es sostenible ni dice la verdad del sistema: el cálculo
ocurre, lo vea alguien o no. La medida de la frescura no cambia.

- `PROTOCOLO.md` §4, «El cálculo como fuente»: un cálculo que el sistema hace a
  un ritmo propio va por la vía de consulta; cada cálculo es un refresco y la
  clase sale del peor intervalo entre dos seguidos. Uno que solo se calcula al
  entregarse sigue por la vía de entrega.
- `PULSO.md` §4: cómo se reporta cada uno. El pulso no cambia: ya clasifica la
  vía de consulta así.
- Las entregas a personas se pueden informar en las dos vías; no suman al
  caudal ni deciden la clase de un cálculo por consulta.

## 0.9.0 · 2026-12-14

Un cálculo puede ser por segundo si cualquiera lo puede rehacer. Motivo
(decisión del responsable del observatorio): un pasivo laboral, una pensión
proyectada o cualquier cuenta que depende del tiempo cambia en cada instante
aunque sus insumos se publiquen por día. Con la cota de la fuente (§4) ese
cálculo quedaba acotado por su insumo más lento, como si el tiempo no corriera.
La medida de la frescura no cambia.

- `PROTOCOLO.md` §4, «El cálculo como fuente»: un sistema que calcula un valor a
  partir del instante y de datos publicados es la fuente de su cálculo. Cuatro
  reglas: se puede rehacer (dirección pública con la fórmula y los insumos),
  cada insumo es su propio dato con su propia clase y su fecha en cada valor,
  calcular no es medir (ritmo sí, caudal nunca) y simular no es medir (se
  rotula, publica su semilla y se reproduce).
- `PROTOCOLO.md` §4 bis: el ritmo de un cálculo cuenta los valores que calcula.
- `PROTOCOLO.md` §9: el protocolo no certifica un cálculo; que esté en clase no
  lo vuelve el que firmaría un especialista.
- `PULSO.md` §4: un cálculo se reporta como una emisión al aire, con
  `observaciones` = 0.
- No cambia ninguna clase, ningún umbral ni el cálculo del caudal: el pulso ya
  recibe estos minutos desde la 0.8.0.

## Sin cambio de versión · 2026-12-14

La insignia lleva a la red del sistema. No cambia ninguna definición, umbral ni
regla de degradación: por eso no cambia la versión.

- `INSIGNIA.md`, «A dónde lleva»: lo recomendado es que la insignia lleve a la
  red del sistema que sirve el pulso (`/dpm/red/{sistema}`): sus datos, uno por
  uno, hasta el pulso. La página del protocolo y este repositorio siguen siendo
  destinos válidos. `GUIA-ADHESION.md` §6 trae el enlace nuevo en su ejemplo.

## 0.8.0 · 2026-12-11

Una emisión está al aire aunque nadie la reciba. Motivo (decisión del
responsable del observatorio): la 0.7.0 decía «una emisión existe cuando
alguien la recibe» y solo dejaba contar sus eventos en los minutos con alguien
conectado. Un canal que suena sin parar quedaba, ante el pulso, como un sistema
que casi no reporta: en siete días se le contaba un día. Eso es falso frente a
lo que pasa. La medida de la frescura no cambia.

- `PROTOCOLO.md` §4, «La emisión como fuente»: una emisión existe mientras
  está al aire y el sistema reporta cada minuto lo que emitió. **Emitir no es
  medir**: lo emitido suma al ritmo y nunca al caudal, incluido lo ya medido
  que la emisión vuelve a sacar en sincronía (el pulso guardado de quienes
  oyeron antes un set). La clase sigue saliendo de entregas reales a personas.
- `PROTOCOLO.md` §4 bis y `PULSO.md` §8: el ritmo de una emisión al aire se
  mide sobre la hora vigente y cuenta lo que emite; una emisión que nadie ha
  recibido todavía tiene ritmo aunque no tenga clase.
- `PULSO.md` §4 y §11: el pulso recibe el minuto de una emisión sin entregas
  (`refrescos` = 0, `entregas` = 0, `eventos` > 0). Un minuto que no trae nada
  sigue sin aceptarse.
- No cambia ninguna clase ni ningún umbral, y el caudal se calcula igual: lo
  emitido lleva cero observaciones.

## 0.7.0 · 2026-12-09

Dos números por dato y una dirección donde conectarse. Motivo (decisión del
responsable del observatorio): la clase dice qué tan fresco llega un dato, pero
no cuánto trae ni dónde se recibe; quien lee el registro debe poder ver las dos
cosas y comprobarlas conectándose. La medida de la frescura no cambia.

- `PROTOCOLO.md` §4 bis y `PULSO.md` §8: el **ritmo**, cuántos datos por
  segundo trae un dato mientras fluye. Lo mide el pulso con los mismos
  resúmenes puntuales y sobre la misma hora de la clase; cuenta eventos u
  observaciones nuevas, una sola vez. No tiene siglas ni clases.
- `PROTOCOLO.md` §6 bis y `PULSO.md` §3: la **toma**, la dirección pública
  donde cualquiera se conecta a un dato y lo recibe (`toma_url` en el
  catálogo, https o wss). Un dato que no es público no la tiene y lo dice. No
  interviene en la clase.
- `PULSO.md` §9: `GET /dpm/v1/tomas`, la lista de todas las tomas con su clase
  y su ritmo; `toma` y `ritmo` en la ficha de cada dato y en `/estado`.
- `PROTOCOLO.md` §4: **la emisión como fuente**. Un sistema que transmite sin
  parar un contenido ya hecho es fuente de su emisión; sus eventos se cuentan
  cuando al menos una persona la recibe, y lo emitido no aporta observaciones
  al caudal cada vez que suena.
- No cambia ninguna clase ni ningún umbral; no hay nada que recalcular. Los
  datos ya declarados quedan sin toma hasta que su sistema la declare.

## 0.6.0 · 2026-11-11

Un dato por entrega estable se ve estable aunque nadie lo esté usando. Motivo
(decisión del responsable del observatorio): con la 0.5.0, un día sin visitas
devolvía el dato a «sin ventana» y el protocolo sugería un sistema intermitente
cuando nada había cambiado.

- `PROTOCOLO.md` §6 y `PULSO.md` §7.4: la hora más reciente con entregas se usa
  sin límite de antigüedad (antes, 24 horas). La clase cae en cuanto una entrega
  llega tarde, y la sostiene que el sistema siga vivo: tres comprobaciones de
  cara pública seguidas fallidas la sacan de clase (§8 bis, sin cambios). Solo
  un dato que nunca ha entregado nada queda sin ventana.
- No cambia ninguna clase calculada con entregas en la hora vigente ni el
  historial ya publicado: el protocolo nunca corrige hacia atrás.

## 0.5.0 · 2026-11-10

La clase de un dato por entrega ya no depende de que alguien esté mirando en
este momento. Motivo: con poco público, el dato `datos-mexico/clima-entrega`
pasó 16 horas del 10 de noviembre «sin ventana» aunque entregaba en menos de un
segundo (auditoría 002); el nombre del protocolo no debe sugerir que un sistema
dejó de estar vivo solo porque nadie lo veía.

- `PROTOCOLO.md` §6 y `PULSO.md` §7.4: un dato por entrega sin entregas en la
  hora vigente conserva la clase de su hora más reciente con entregas de las
  últimas 24 horas; la ficha publica esa hora (`ventana`, `vigente: false`).
  Sin entregas en 24 horas, sin ventana. La clase sigue saliendo solo de
  entregas reales a personas, con la misma ventana de 60 minutos y los mismos
  umbrales; no cambia ninguna clase calculada con entregas en la hora vigente.
- Ficha del dato y historial de clases: campo nuevo `ventana` (desde, hasta,
  vigente) y `ventana_hasta` en cada cambio de clase.

## 0.4.1 · 2026-11-01

Dos precisiones surgidas de la primera auditoría (ReparaCDMX,
`auditorias/2026-11-01-reparacdmx.md`); ninguna cambia una clase ya publicada.

- `PULSO.md` §4: los eventos de una fuente por evento se atribuyen al minuto
  en que el sistema los recibió, no al del origen. Agrupar por el origen dejaba
  fuera a los eventos que llegan tarde, justo los de latencia alta.
- `PULSO.md` §7.5: una redeclaración no puede bajar la latencia de la fuente
  por debajo de la peor observada en los últimos siete días. Un catálogo que se
  redeclara a diario deshacía la elevación que hizo el pulso.

## 0.4.0 · 2026-10-31

Comprobación: qué pasa si un sistema miente. Motivo: el pulso juzgaba solo
con lo que cada sistema reportaba.

- `PROTOCOLO.md` §8 bis: todo dato que aspire a clase declara una dirección
  pública de comprobación que dice cuándo fue su último refresco y cuántos
  hubo en la última hora; el pulso la consulta por su cuenta cada diez minutos
  y publica si coincide con lo reportado. Tres fallas seguidas sacan al dato de
  clase; sin dirección no hay clase. El observatorio puede además auditar a
  cualquier sistema adherido y publicar el resultado; negarse cuesta la
  adhesión verificada. Se dice con claridad lo que la comprobación no prueba.
- `PULSO.md` §3 (`url_comprobacion`), §7 bis (cálculo), §9 (lectura del
  historial de comprobaciones), §10 (tabla).
- Transición: los datos ya declarados sin dirección de comprobación quedan
  fuera de clase desde que el pulso implemente la 0.4; cada operador la
  agrega cuando pueda.

## 0.3.0 · 2026-10-31

Fuentes por evento y vía de entrega. Motivo: el primer sistema que reporta
(ReparaCDMX) tiene fuentes que no publican por calendario sino cuando algo
ocurre, y lleva sus datos a las personas sin que lo pidan; con la 0.2 quedaba
fuera de clase por construcción aunque refrescara cada 20 segundos.

- `PROTOCOLO.md` §4: dos clases de fuente. La fuente por calendario conserva
  su periodo como cota. La fuente por evento tiene como reloj la latencia de
  entrega del evento al sistema: la cota es la peor latencia observada en la
  ventana, o la declarada si no hubo eventos, corregida al alza por el pulso
  cuando la realidad la supera.
- `PROTOCOLO.md` §6: dos vías para llegar a las personas. En la vía de
  consulta la clase se mide por el periodo entre consultas, como hasta ahora.
  En la vía de entrega se mide por la peor latencia de extremo a extremo, del
  evento a la persona, con los mismos umbrales; sin entregas en la ventana el
  dato queda sin ventana, no fuera de clase. Quien recibe un dato por entrega
  cuenta como usuario DPM diario.
- `PULSO.md` §3: catálogo con `fuente_tipo`, `latencia_fuente_ms` y `via`.
  §4: resumen por minuto con `eventos`, `latencia_fuente_max_ms`, `entregas`
  y `latencia_entrega_max_ms`; `refrescos` puede ser 0 cuando hubo entregas.
  §7: cálculo de la clase por vía y cota por tipo de fuente. §11: rechazos
  nuevos.
- Compatibilidad: un catálogo sin `fuente_tipo` ni `via` se entiende como
  fuente por calendario y vía de consulta; nada de lo declarado bajo 0.2
  cambia de significado.

## 0.2.1 · 2026-10-31

Aclaraciones de `PULSO.md` surgidas al implementar el pulso en
`api.datosmexico.org` (ninguna cambia una regla; todas hacen explícito lo que
la implementación hace):

- §7: el minuto evaluado es `T = minuto en curso − 5 minutos`, por la gracia de
  puntualidad; la clase publicada lleva cinco minutos de retraso y nunca se
  reescribe hacia atrás. Si dos cálculos caen en el mismo `T`, el historial
  conserva el veredicto final de ese `T`.
- §8: el estado de adhesión se evalúa una vez por hora, sobre días civiles
  completos de America/Mexico_City; entre los dos extremos no cambia.
- §2: formato de la llave (`dpm_<sistema>_<48 hex>`), emitida por un
  administrador, mostrada una sola vez; el pulso guarda solo su hash. El
  identificador de sistema tiene de 2 a 63 caracteres.
- §6 y §11: los reportes de usuarios son solo de días completos; una ingesta
  sobre un dato servido se rechaza con `422`.

## 0.2.0 · 2026-10-31

El pulso y la insignia.

- `PULSO.md`: especificación técnica del pulso bajo `api.datosmexico.org/dpm/v1/`.
  Catálogo de datos con cota de la fuente declarada; resumen por minuto como
  unidad de reporte (refrescos, primero, último, peor intervalo,
  observaciones); reportes de ingestas con verificación y de usuarios por día;
  cálculo de clase al cierre de cada minuto sobre ventana de 60 minutos con
  requisito de cobertura, solo con resúmenes puntuales (recibidos dentro de 5
  minutos) y sin reescritura hacia atrás; cálculo de los dos caudales con sus
  ventanas (24 horas y 30 días) y de usuarios DPM diarios del último día
  completo; lecturas públicas; modelo de datos; rechazos.
- `INSIGNIA.md`: la insignia es viva y la sirve el pulso; muestra estado de
  adhesión y, en su caso, la clase más fina vigente; nunca una cadencia mayor a
  un minuto.
- `PROTOCOLO.md` §7 y §8 remiten a los nuevos documentos; la adhesión
  verificada se define por siete días de reportes puntuales y se pierde tras
  siete días de silencio.
- Registro: las cuatro fichas se completan a partir de los repositorios de
  cada sistema, con nombres públicos corregidos (ReparaCDMX, BPM Stream).
  Resultado honesto: solo ReparaCDMX tiene datos que se refrescan en cadencia
  de minutos; INDEPAR y BPM Stream quedan enteramente fuera de clase.

Pendiente para 0.3.0: regla de cota de la fuente para fuentes por evento
(mensajes, citas, lecturas de sensores), donde el reloj de la fuente no es un
periodo sino una latencia de entrega.

## 0.1.0 · 2026-10-31

Primera formalización pública del protocolo.

- Nombre y reserva de siglas: DPM, DPS y DPMS solo para las tres clases; sin
  siglas para cadencias mayores a un minuto.
- Definiciones: observación como unidad de cuenta, dato, fuente, sistema,
  operador, refresco, verificación.
- Los tres relojes: fuente, refresco, verificación.
- Clases por periodo observado entre refrescos: DPM ≤ 60 s, DPS ≤ 1 s,
  DPMS ≤ 1 ms; cota de la fuente.
- Regla de degradación automática: ventana de 60 minutos, peor intervalo,
  sin tolerancia.
- Modos servido y custodiado.
- Dos métricas públicas, caudal (ingesta y refresco por separado) y usuarios
  DPM diarios, producidas únicamente por el pulso.
- Adhesión en dos estados, declarada y verificada; cinco condiciones.
- Registro inicial con cuatro sistemas en adhesión declarada: Datos México,
  Repara, INDEPAR y bpm stream. Cero verificados, cero cifras públicas.
