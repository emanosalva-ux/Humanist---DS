---
name: Badge
type: component
status: draft
storybook:
last_synced: 2026-12-01
sync: pending-code
---

# Badge — Estilo

## Anatomía

**Badge** (`Badge`) y **Filtro** (`Badge Filter`) tienen la misma estructura: auto layout horizontal, contenido centrado, separación `gap-1`, padding `py-1` vertical y `px-2` horizontal.

| Capa | Qué es | Visible |
|---|---|---|
| `icon-left` | Icono de `size-4` (intercambiable con `↳ iconLeft`) | Propiedad `showIconLeft` (por defecto `true`) |
| `label` | Texto (propiedad `label`; "badge" en Badge, "Filtro" en Badge Filter) | Siempre |
| `icon-right` | Icono de `size-4` (intercambiable con `↳ iconRight`; por defecto `x`) | Propiedad `showIconRight` (por defecto `true`) |

Iconos por defecto: Badge `face-slightly-smiling` (de ejemplo) y `x`; Badge Filter `list-filter` y `x`.

## Variantes

**Badge**

| Propiedad | Valores | Por defecto |
|---|---|---|
| `type` | `filled`, `outline` | `filled` |
| `color` | `gray`, `light-blue`, `purple`, `green`, `yellow`, `orange`, `red` | `gray` |
| `size` | `sm`, `md` | `sm` |

- `outline` solo existe en gris, de forma intencionada: es para datos neutros, así que no lleva color.
- `sm` y `md` solo cambian el texto (`text-body-xsm-*` o `text-body-sm-*`); padding e iconos son iguales. Alto resultante: 24 px y 28 px.
- `filled` es una píldora (`rounded-full`); `outline` es un rectángulo redondeado (`rounded-sm`).

**Badge Filter**: sin variantes. Un solo tamaño, equivalente a `Badge` `size=md` con borde.

## Estados

`Badge` no tiene estados de interacción; sus iconos, incluida la `x`, son decorativos.

`Badge Filter` tampoco tiene estados en Paper. La `x` es interactiva y su foco se dibuja con el componente **Focus Ring** (ver `design/foundations/accessibility.md`).

## Tokens

**Badge · `type=filled`**

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Fondo | `bg-accent-<color>` |
| Contenedor | Radio | `rounded-full` |
| `label` | Color | `text-accent-<color>` |

`<color>` es el valor de `color`: por ejemplo, `color=green` usa `bg-accent-green` y `text-accent-green`.

**Badge · `type=outline`**

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Fondo | sin fondo |
| Contenedor | Borde | `border-secondary` · `border-sm` |
| Contenedor | Radio | `rounded-sm` |
| `label` | Color | `text-caption-1` |

**Badge Filter**

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Fondo | `bg-accent-gray` |
| Contenedor | Borde | `border-base` · `border-sm` |
| Contenedor | Radio | `rounded-full` |
| `label` | Estilo / color | `text-body-sm-semibold` · `text-accent-gray` |

**Comunes**

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Separación | `gap-1` |
| Contenedor | Padding | `py-1` vertical · `px-2` horizontal |
| `label` | Estilo | `sm`: `text-body-xsm-semibold` · `md`: `text-body-sm-semibold` |
| Iconos | Tamaño | `size-4` |

## Motion y animaciones

Sin animaciones.

## Responsive

Ancho según el contenido; no cambia con el ancho de pantalla. El texto no hace salto de línea.

## Referencias

- `design/foundations/color.md`, `typography.md`, `shape.md`, `spacing.md`.
