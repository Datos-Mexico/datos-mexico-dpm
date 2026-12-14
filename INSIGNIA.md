# La insignia

**Protocolo DPM 0.6.0 · 31 de octubre de 2026**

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

| Estado del sistema | Texto de la insignia |
|---|---|
| Adhesión declarada | `Protocolo DPM · adhesión declarada` |
| Adhesión verificada, sin datos en clase | `Protocolo DPM · adhesión verificada` |
| Adhesión verificada, con datos en clase | `Protocolo DPM · DPM` (o `DPS`, o `DPMS`: la clase más fina vigente en el sistema) |

La clase que aparece en la insignia es la que el pulso calculó en su última
evaluación. Si la clase se cae, la insignia cambia en el siguiente minuto. Un
sistema no puede mostrar una clase que no tiene, porque no controla la imagen.

Hasta que el pulso exista, la insignia se muestra en su versión de adhesión
declarada, como imagen estática servida desde este repositorio.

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

No muestra caudal ni usuarios: esas cifras viven en `/dpm/v1/estado` con su
ventana, y la insignia no tiene espacio para una ventana. No muestra ninguna
cadencia mayor a un minuto. No se adapta, recorta ni recolorea: se usa tal
como la sirve el pulso.
