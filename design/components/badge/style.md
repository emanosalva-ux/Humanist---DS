---
name: Badge
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=57-131
storybook:
last_synced: 2026-12-01
sync: pending-code
---

# Badge — Estilo

## Anatomía

**Badge** (`Badge`) y **Filtro** (`Badge Filter`) tienen la misma estructura: auto layout horizontal, contenido centrado, separación `space/level-1`, padding `space/level-1` vertical y `space/level-2` horizontal.

| Capa | Qué es | Visible |
|---|---|---|
| `icon-left` | Icono de `dimension/size-6` (intercambiable con `↳ iconLeft`) | Propiedad `showIconLeft` (por defecto `true`) |
| `label` | Texto (propiedad `label`; "badge" en Badge, "Filtro" en Badge Filter) | Siempre |
| `icon-right` | Icono de `dimension/size-6` (intercambiable con `↳ iconRight`; por defecto `x`) | Propiedad `showIconRight` (por defecto `true`) |

Iconos por defecto: Badge `face-slightly-smiling` (de ejemplo) y `x`; Badge Filter `list-filter` y `x`.

## Variantes

**Badge**

| Propiedad | Valores | Por defecto |
|---|---|---|
| `type` | `filled`, `outline` | `filled` |
| `color` | `gray`, `light-blue`, `purple`, `green`, `yellow`, `orange`, `red` | `gray` |
| `size` | `sm`, `md` | `sm` |

- `outline` solo existe en gris, de forma intencionada: es para datos neutros, así que no lleva color.
- `sm` y `md` solo cambian el texto (`body/xsm` o `body/sm`); padding e iconos son iguales. Alto resultante: 24 px y 28 px.
- `filled` es una píldora (`border/radius/full`); `outline` es un rectángulo redondeado (`border/radius/sm`).

**Badge Filter**: sin variantes. Un solo tamaño, equivalente a `Badge` `size=md` con borde.

## Estados

`Badge` no tiene estados de interacción; sus iconos, incluida la `x`, son decorativos.

`Badge Filter` tampoco tiene estados en Figma. La `x` es interactiva y su foco se dibuja con el componente **Focus Ring** (ver `design/foundations/accessibility.md`).

## Tokens

**Badge · `type=filled`**

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Fondo | `color/background/accent/<color>` |
| Contenedor | Radio | `border/radius/full` |
| `label` | Color | `color/foreground/accent/<color>` |

`<color>` es el valor de `color`: por ejemplo, `color=green` usa `color/background/accent/green` y `color/foreground/accent/green`.

**Badge · `type=outline`**

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Fondo | sin fondo |
| Contenedor | Borde | `color/border/secondary` · `border/width/sm` |
| Contenedor | Radio | `border/radius/sm` |
| `label` | Color | `color/foreground/caption-1` |

**Badge Filter**

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Fondo | `color/background/accent/gray` |
| Contenedor | Borde | `color/border/base` · `border/width/sm` |
| Contenedor | Radio | `border/radius/full` |
| `label` | Estilo / color | `body/sm/semibold` · `color/foreground/accent/gray` |

**Comunes**

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Separación | `space/level-1` |
| Contenedor | Padding | `space/level-1` vertical · `space/level-2` horizontal |
| `label` | Estilo | `sm`: `body/xsm/semibold` · `md`: `body/sm/semibold` |
| Iconos | Tamaño | `dimension/size-6` |

## Motion y animaciones

Sin animaciones.

## Responsive

Ancho según el contenido; no cambia con el ancho de pantalla. El texto no hace salto de línea.

## Referencias

- Figma: badge `57:131`, filtro `273:5025`.
- `design/foundations/color.md`, `typography.md`, `shape.md`, `spacing.md`.
