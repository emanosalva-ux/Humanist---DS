---
name: ScrollBar
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=152-49
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# ScrollBar — Estilo

## Anatomía

Auto layout en el eje de la orientación. Grosor `dimension/size 5`, separación entre partes `space/level-1`.

| Capa (Figma) | Descripción | Medida |
|---|---|---|
| `arrow-start` (arriba o izquierda) / `arrow-end` (abajo o derecha) | Flecha con un `triangle` dentro | `dimension/size 5` × `dimension/size 5` |
| `track` | Ocupa el espacio entre las flechas. Sin relleno | Llena el largo disponible |
| `thumb` | Indicador de posición | Grosor `dimension/size 4` · radio `border/radius/full` · largo proporcional al contenido visible, mínimo `dimension/size 8` |

## Variantes

| Propiedad | Valores | Por defecto |
|---|---|---|
| `orientation` | `vertical` · `horizontal` | `vertical` |
| `state` | `default` · `hover` | `default` |

## Estados

| Estado | `thumb` | Flechas |
|---|---|---|
| `default` | `color/background/action/secondary-small` | `color/background/action/secondary-small-event` |
| `hover` (también mientras se arrastra) | `color/background/action/secondary-small-event` | Sin cambio |

No hay estado `disabled`: si no hay desbordamiento, la barra no se muestra.

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Grosor | `dimension/size 5` |
| Contenedor | Separación | `space/level-1` |
| `arrow-start` / `arrow-end` | Ancho y alto | `dimension/size 5` |
| `triangle` | Relleno | `color/background/action/secondary-small-event` |
| `thumb` | Grosor | `dimension/size 4` |
| `thumb` | Radio | `border/radius/full` |
| `thumb` | Largo mínimo (`minHeight` en vertical, `minWidth` en horizontal; ambos vinculados en Figma) | `dimension/size 8` |
| `thumb` | Relleno `default` | `color/background/action/secondary-small` |
| `thumb` | Relleno `hover` | `color/background/action/secondary-small-event` |
| Flechas (comportamiento) | Paso de desplazamiento | `dimension/size 9` |

## Motion y animaciones

Sin definir. Pendiente decidir si la aparición/desaparición de la barra y el cambio de color del `thumb` llevan transición (tokens de `design/foundations/motion.md`).

## Responsive

- Desktop: este componente.
- Mobile: barra nativa del sistema.

## Referencias

- Figma: component set `152:49`.
