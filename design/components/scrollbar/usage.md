---
name: ScrollBar
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=152-49
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# ScrollBar — Uso

## Propósito

Barra de desplazamiento personalizada para contenedores con scroll (tablas, menús, paneles). Sustituye a la del navegador en Desktop para que se vea igual en todas las plataformas. En Mobile se usa la barra nativa del sistema.

## Cuándo usar / Cuándo no usar

**Usar:**
- En Desktop, en cualquier contenedor cuyo contenido supere su tamaño visible.

**No usar:**
- En Mobile: se usa la barra nativa.
- En contenedores cuyo contenido cabe entero (no hay nada que desplazar).
- Como control de rango o de valor: para eso existe un slider.

## Casos de uso

- Tablas con muchas filas (vertical) o muchas columnas (horizontal).
- Menús desplegables y listas largas.
- Paneles laterales con contenido extenso.

## Do / Don't

| Do | Don't |
|---|---|
| Usar `orientation=vertical` u `horizontal` según el eje en el que se desplaza el contenido | Colocar una barra en un contenedor sin desbordamiento |
| Dejar que el largo del `thumb` refleje la proporción de contenido visible | Fijar el largo del `thumb` a mano |
| Usar la barra nativa en Mobile | Cambiar los colores del componente por contexto |

## Contenido y microcopy

No tiene texto.

## Comportamiento

- **Visibilidad:** la barra aparece al pasar el cursor sobre el contenedor con scroll y solo es visible mientras el cursor está encima.
- **`thumb`:** al pasar el cursor o arrastrarlo pasa a `hover`; arrastrarlo desplaza el contenido.
- **Flechas:** un click desplaza el contenido 32 px (`dimension/size-9`) en esa dirección. No tienen hover ni se deshabilitan al llegar al inicio o al final.
- **`track`:** un click mueve el `thumb` hacia el punto del click y el contenido se desplaza en proporción al tamaño del track y del contenido.

## Relación con otros elementos

Se usa dentro de tablas, menús y paneles. No tiene dependencias de otros componentes.

## Referencias

- Figma: página `🔗 ScrollBar` (node `152:20`), component set `152:49`.
