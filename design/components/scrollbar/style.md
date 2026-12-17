---
name: ScrollBar
type: component
status: draft
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# ScrollBar — Estilo

## Anatomía

Auto layout en el eje de la orientación. Grosor `size-3`, separación entre partes `gap-1`.

| Capa (Paper) | Descripción | Medida |
|---|---|---|
| `arrow-start` (arriba o izquierda) / `arrow-end` (abajo o derecha) | Flecha con un `triangle` dentro | `size-3` × `size-3` |
| `track` | Ocupa el espacio entre las flechas. Sin relleno | Llena el largo disponible |
| `thumb` | Indicador de posición | Grosor `size-2` · radio `rounded-full` · largo proporcional al contenido visible, mínimo `size-6` |

## Variantes

| Propiedad | Valores | Por defecto |
|---|---|---|
| `orientation` | `vertical` · `horizontal` | `vertical` |
| `state` | `default` · `hover` | `default` |

## Estados

| Estado | `thumb` | Flechas |
|---|---|---|
| `default` | `bg-action-secondary-small` | `bg-action-secondary-small-event` |
| `hover` (también mientras se arrastra) | `bg-action-secondary-small-event` | Sin cambio |

No hay estado `disabled`: si no hay desbordamiento, la barra no se muestra.

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Grosor | `size-3` |
| Contenedor | Separación | `gap-1` |
| `arrow-start` / `arrow-end` | Ancho y alto | `size-3` |
| `triangle` | Relleno | `bg-action-secondary-small-event` |
| `thumb` | Grosor | `size-2` |
| `thumb` | Radio | `rounded-full` |
| `thumb` | Largo mínimo (`minHeight` en vertical, `minWidth` en horizontal; ambos vinculados en Paper) | `size-6` |
| `thumb` | Relleno `default` | `bg-action-secondary-small` |
| `thumb` | Relleno `hover` | `bg-action-secondary-small-event` |
| Flechas (comportamiento) | Paso de desplazamiento | `size-8` |

## Motion y animaciones

Sin definir. Pendiente decidir si la aparición/desaparición de la barra y el cambio de color del `thumb` llevan transición (tokens de `design/foundations/motion.md`).

## Responsive

- Desktop: este componente.
- Mobile: barra nativa del sistema.
