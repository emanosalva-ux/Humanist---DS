---
name: ScrollBar
type: component
status: draft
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

## Correspondencia Paper ↔ código

| Propiedad en Paper | Prop en código |
|---|---|
| Componente `ScrollBar` | `ScrollBar` |
| `orientation` | `orientation` |
| `state` | `state` (pseudo-clase `:hover` / arrastre) |
| Capas `arrow-start` / `arrow-end` | Partes `arrow-start` / `arrow-end` |
| `thumb` `minHeight` (vertical) / `minWidth` (horizontal) → `min-h-6` / `min-w-6` | Largo mínimo del `thumb` |

Los nombres coinciden 1:1 entre Paper y código.

## Eventos

Solo si es componente propio: `onScroll` del contenedor; la barra no emite eventos propios.

## Composición

Partes internas: flechas (`arrow-start`, `arrow-end`), `track`, `thumb`. No acepta hijos. Se coloca dentro o junto al contenedor con scroll al que controla.

## Tokens por parte

| Parte | Token |
|---|---|
| Grosor total / flechas | `size-3` |
| Separación | `gap-1` |
| `thumb` grosor | `size-2` |
| `thumb` radio | `rounded-full` |
| `thumb` largo mínimo | `size-6` |
| `thumb` default | `bg-action-secondary-small` |
| `thumb` hover / arrastre, flechas | `bg-action-secondary-small-event` |
| Paso de flecha | `size-8` |

## Comportamiento técnico

- Visible solo con el cursor sobre el contenedor con scroll.
- Largo del `thumb` = tamaño visible / tamaño total × largo del track, con mínimo `size-6`.
- Click en flecha: desplaza `size-8` en esa dirección.
- Click en track: el `thumb` se mueve hacia el punto del click y el contenido se desplaza en proporción.
- Mobile: no se aplica; barra nativa.

## Casos límite

- Contenido sin desbordamiento: no se muestra la barra.
- Contenido muy largo: el `thumb` no baja de `size-6`.
- Al llegar al inicio o al final, las flechas no cambian de aspecto ni se deshabilitan.
- Desbordamiento en ambos ejes: se muestran las dos barras. Pendiente definir la esquina donde se cruzan.

## Referencias

- Código y Storybook: pendientes.
