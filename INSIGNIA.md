# La insignia

**Protocolo DPM 0.12.0 · 15 de diciembre de 2026**

## Qué es

La insignia es la marca visible de adhesión al Protocolo DPM. Un sistema
adherido la muestra en un lugar permanente (pie de página, pantalla de
información, sección «acerca de») con enlace a la red del sistema en el pulso,
a la página del protocolo en datosmexico.org o a este repositorio.

## A dónde lleva

Lo recomendado es que lleve a **la red del sistema**, que sirve el pulso:

```
https://api.datosmexico.org/dpm/red/{sistema}
```

Es una página, no parte del contrato del pulso: muestra cómo nacen los datos
que el sistema declaró, sus tres relojes, su clase y cada observación que el
pulso le contó en su último minuto completo. Todo lo que dibuja sale de
`/dpm/v1/sistemas/{sistema}`, de `/dpm/v1/serie` y de las tomas públicas de
cada dato. Desde ahí se sigue a la página del protocolo y a este repositorio.
Quien toca la insignia ve primero al sistema; después, la regla.

## La insignia es viva

La insignia no es una imagen estática. La sirve el pulso:

```
https://api.datosmexico.org/dpm/v1/insignia/{sistema}.svg
```

y muestra lo que el pulso sabe del sistema en ese momento:

| Lo que el pulso sabe | Texto de la insignia |
|---|---|
| Con datos en clase | `Protocolo DPM · DPM` (o `DPS`, o `DPMS`: la clase más fina vigente en el sistema) |
| Sin datos en clase, adhesión verificada | `Protocolo DPM · adhesión verificada` |
| Sin datos en clase, adhesión declarada | `Protocolo DPM · adhesión declarada` |

Desde la 0.12.0 la clase se muestra en cuanto el pulso la confirma, con
adhesión declarada o verificada: lo que funciona cuenta desde el primer día.
Antes solo aparecía con adhesión verificada.

La clase que aparece es la que el pulso calculó en su última evaluación. Si se
cae, la insignia cambia en el siguiente minuto. Un sistema no puede mostrar una
clase que no tiene, porque no controla la imagen.

## Cómo se incluye

HTML:

```html
<a href="https://api.datosmexico.org/dpm/red/reparacdmx">
  <img src="https://api.datosmexico.org/dpm/v1/insignia/reparacdmx.svg"
       alt="Sistema adherido al Protocolo DPM de Datos México" height="20">
</a>
```

Markdown:

```markdown
[![Protocolo DPM](https://api.datosmexico.org/dpm/v1/insignia/reparacdmx.svg)](https://api.datosmexico.org/dpm/red/reparacdmx)
```

## Lo que la insignia no dice

No muestra caudal ni personas: esas cifras viven en `/dpm/v1/estado` con su
ventana, y la insignia no tiene espacio para una ventana. La cadencia de un dato
más lento que un minuto se dice en la red del sistema, no aquí. No se adapta, recorta ni recolorea: se usa tal
como la sirve el pulso.
