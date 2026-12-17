---
name: Button
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=45-313
storybook:
last_synced: 2026-12-02
sync: pending-code
---

# Button — Estilo

## Anatomía

**Button**: auto layout horizontal que se ajusta al contenido (hug) en ancho y alto, contenido centrado, radio `border/radius/sm`.

| Capa | Qué es | Visible |
|---|---|---|
| `icon-left` | Icono de `dimension/size-7` (intercambiable con `↳ iconLeft`) | Propiedad `showIconLeft` (por defecto `true`) |
| `label` | Texto (propiedad `label`, por defecto "Button") | Siempre |
| `icon-right` | Icono de `dimension/size-7` (intercambiable con `↳ iconRight`) | Propiedad `showIconRight` (por defecto `true`) |

**Icon Button**: cuadrado con una sola capa `icon` (`dimension/size-7`, propiedad `icon`).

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

- El alto no es un valor fijo: sale del padding vertical más el contenido (icono de `dimension/size-7`). Resultado: `sm` 28 px · `md` 36 px · `lg` 44 px. Lo que cambia entre tamaños es el padding; el texto y los iconos son iguales.

**Split Button**

| Propiedad | Valores | Por defecto |
|---|---|---|
| `state` | `default`, `hover`, `disabled` | `default` |

Solo existe en `primary` y `md`, de forma intencionada. Está montado con instancias de `Button` e `Icon Button`, así que se pueden añadir otros tipos o tamaños sin rehacerlo.

## Estados

| Tipo | `default` | `hover` | Contenido |
|---|---|---|---|
| `primary` | Fondo `color/background/action/base-solid` | Fondo `color/background/action/base-solid-event` | `color/foreground/action/on-base` |
| `secondary` | Sin fondo, borde `color/border/base` | Fondo `color/background/action/secondary-event`, mismo borde | `color/foreground/action/base` |
| `tertiary` | Sin fondo ni borde | Fondo `color/background/action/secondary-event` | `color/foreground/action/base` |
| `quaternary` | Sin fondo ni borde | Fondo `color/background/action/secondary-event` | `color/foreground/action/primary` |
| `destructive` | Fondo `color/background/action/destructive` | Fondo `color/background/action/destructive-event` | `color/foreground/action/destructive` |

- `disabled`: el aspecto de `default` con todo el botón a `opacity/disabled`.
- No hay estados `pressed`, `focus` ni de carga. El foco no es un estado del componente: se dibuja con el componente **Focus Ring** (variante `radius=12`: radio del botón + 4 px; ver [Focus Ring](../focus-ring/usage.md) y `design/foundations/accessibility.md`).

## Tokens

| Parte | Propiedad | `sm` | `md` | `lg` |
|---|---|---|---|---|
| Button | Padding horizontal | `space/level-2` | `space/level-3` | `space/level-5` |
| Button | Padding vertical | `space/level-1` | `space/level-2` | `space/level-3` |
| Button | Separación | `space/level-1` | `space/level-2` | `space/level-2` |
| Icon Button | Padding | `space/level-1` | `space/level-2` | `space/level-3` |

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Radio | `border/radius/sm` |
| `secondary` | Borde | `border/width/sm` · `color/border/base` |
| `label` | Estilo | `body/sm/semibold` (todos los tamaños) |
| Iconos | Tamaño | `dimension/size-7` |
| Colores por tipo y estado | — | Tabla de Estados |
| `disabled` | Opacidad | `opacity/disabled` |

## Motion y animaciones

Sin animaciones definidas: el cambio a `hover` es inmediato.

## Responsive

- El ancho se ajusta al contenido. En pantallas estrechas un botón puede ocupar todo el ancho de su contenedor (por ejemplo, en el pie de un modal).
- El texto no hace salto de línea.

## Referencias

- Figma: Button `45:313`, Icon Button `45:458`, Split Button `45:506`.
- `design/foundations/color.md`, `typography.md`, `shape.md`, `spacing.md`.
