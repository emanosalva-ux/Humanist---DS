---
name: ScrollBar
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=152-49
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# ScrollBar — Código (handoff)

## API / props

Implementación recomendada: estilos CSS sobre el scroll nativo (`::-webkit-scrollbar*` y `scrollbar-color` / `scrollbar-width` como alternativa). Si se hace como componente propio, esta es la API:

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `orientation` | string | `vertical`, `horizontal` | `vertical` | Eje de desplazamiento |
| `state` | string | `default`, `hover` | `default` | Solo para Storybook/documentación; en ejecución lo determina la interacción |

## Correspondencia Figma ↔ código

| Propiedad en Figma | Prop en código |
|---|---|
| Componente `ScrollBar` | `ScrollBar` |
| `orientation` | `orientation` |
| `state` | `state` (pseudo-clase `:hover` / arrastre) |
| Capas `arrow-start` / `arrow-end` | Partes `arrow-start` / `arrow-end` |
| `thumb` `minHeight` (vertical) / `minWidth` (horizontal) → `dimension/size 8` | Largo mínimo del `thumb` |

Los nombres coinciden 1:1 entre Figma y código.

## Eventos

Solo si es componente propio: `onScroll` del contenedor; la barra no emite eventos propios.

## Composición

Partes internas: flechas (`arrow-start`, `arrow-end`), `track`, `thumb`. No acepta hijos. Se coloca dentro o junto al contenedor con scroll al que controla.

## Tokens por parte

| Parte | Token |
|---|---|
| Grosor total / flechas | `dimension/size 5` |
| Separación | `space/level-1` |
| `thumb` grosor | `dimension/size 4` |
| `thumb` radio | `border/radius/full` |
| `thumb` largo mínimo | `dimension/size 8` |
| `thumb` default | `color/background/action/secondary-small` |
| `thumb` hover / arrastre, flechas | `color/background/action/secondary-small-event` |
| Paso de flecha | `dimension/size 9` |

## Comportamiento técnico

- Visible solo con el cursor sobre el contenedor con scroll.
- Largo del `thumb` = tamaño visible / tamaño total × largo del track, con mínimo `dimension/size 8`.
- Click en flecha: desplaza `dimension/size 9` en esa dirección.
- Click en track: el `thumb` se mueve hacia el punto del click y el contenido se desplaza en proporción.
- Mobile: no se aplica; barra nativa.

## Casos límite

- Contenido sin desbordamiento: no se muestra la barra.
- Contenido muy largo: el `thumb` no baja de `dimension/size 8`.
- Al llegar al inicio o al final, las flechas no cambian de aspecto ni se deshabilitan.
- Desbordamiento en ambos ejes: se muestran las dos barras. Pendiente definir la esquina donde se cruzan.

## Referencias

- Figma: component set `152:49` (página `152:20`).
- Código y Storybook: pendientes.
