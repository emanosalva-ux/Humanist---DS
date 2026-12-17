---
name: Button
type: component
status: draft
storybook:
last_synced: 2026-12-02
sync: pending-code
---

# Button — Estilo

## Anatomía

**Button**: auto layout horizontal que se ajusta al contenido (hug) en ancho y alto, contenido centrado, radio `rounded-sm`.

| Capa | Qué es | Visible |
|---|---|---|
| `icon-left` | Icono de `size-5` (intercambiable con `↳ iconLeft`) | Propiedad `showIconLeft` (por defecto `true`) |
| `label` | Texto (propiedad `label`, por defecto "Button") | Siempre |
| `icon-right` | Icono de `size-5` (intercambiable con `↳ iconRight`) | Propiedad `showIconRight` (por defecto `true`) |

**Icon Button**: cuadrado con una sola capa `icon` (`size-5`, propiedad `icon`).

**Split Button**: dos piezas pegadas, sin separación:

| Capa | Qué es |
|---|---|
| `button` | `Button` `primary` `md`, sin iconos, con radio solo en las esquinas izquierdas |
| `menu` | `Icon Button` `primary` `md` con icono de flecha, radio solo en las esquinas derechas y un borde que hace de separador |

## Variantes

**Button** e **Icon Button**

| Propiedad | Valores | Por defecto |
|---|---|---|
| `type` | `primary`, `secondary`, `tertiary`, `quaternary`, `destructive` | `primary` |
| `size` | `sm`, `md`, `lg` | `sm` |
| `state` | `default`, `hover`, `disabled` | `default` |

- El alto no es un valor fijo: sale del padding vertical más el contenido (icono de `size-5`). Resultado: `sm` 28 px · `md` 36 px · `lg` 44 px. Lo que cambia entre tamaños es el padding; el texto y los iconos son iguales.

**Split Button**

| Propiedad | Valores | Por defecto |
|---|---|---|
| `state` | `default`, `hover`, `disabled` | `default` |

Solo existe en `primary` y `md`, de forma intencionada. Está montado con instancias de `Button` e `Icon Button`, así que se pueden añadir otros tipos o tamaños sin rehacerlo.

## Estados

| Tipo | `default` | `hover` | Contenido |
|---|---|---|---|
| `primary` | Fondo `bg-action-base-solid` | Fondo `bg-action-base-solid-event` | `text-action-on-base` |
| `secondary` | Sin fondo, borde `border-base` | Fondo `bg-action-secondary-event`, mismo borde | `text-action-base` |
| `tertiary` | Sin fondo ni borde | Fondo `bg-action-secondary-event` | `text-action-base` |
| `quaternary` | Sin fondo ni borde | Fondo `bg-action-secondary-event` | `text-action-primary` |
| `destructive` | Fondo `bg-action-destructive` | Fondo `bg-action-destructive-event` | `text-action-destructive` |

- `disabled`: el aspecto de `default` con todo el botón a `opacity-disabled`.
- No hay estados `pressed`, `focus` ni de carga. El foco no es un estado del componente: se dibuja con el componente **Focus Ring** (variante `radius=12`: radio del botón + 4 px; ver [Focus Ring](../focus-ring/usage.md) y `design/foundations/accessibility.md`).

## Tokens

| Parte | Propiedad | `sm` | `md` | `lg` |
|---|---|---|---|---|
| Button | Padding horizontal | `px-2` | `px-3` | `px-5` |
| Button | Padding vertical | `py-1` | `py-2` | `py-3` |
| Button | Separación | `gap-1` | `gap-2` | `gap-2` |
| Icon Button | Padding | `p-1` | `p-2` | `p-3` |

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Radio | `rounded-sm` |
| `secondary` | Borde | `border-sm` · `border-base` |
| `label` | Estilo | `text-body-sm-semibold` (todos los tamaños) |
| Iconos | Tamaño | `size-5` |
| Colores por tipo y estado | — | Tabla de Estados |
| `disabled` | Opacidad | `opacity-disabled` |

## Motion y animaciones

Sin animaciones definidas: el cambio a `hover` es inmediato.

## Responsive

- El ancho se ajusta al contenido. En pantallas estrechas un botón puede ocupar todo el ancho de su contenedor (por ejemplo, en el pie de un modal).
- El texto no hace salto de línea.

## Referencias

- `design/foundations/color.md`, `typography.md`, `shape.md`, `spacing.md`.
