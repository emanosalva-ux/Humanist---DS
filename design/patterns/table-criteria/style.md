---
name: Table Criteria
type: pattern
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=212-430
storybook:
last_synced: 2026-12-02
sync: pending-docs
---

# Table Criteria — Estilo

## Anatomía

`_Table Criteria` (node `212:430`): auto layout vertical, gap `space/level-2` (8 px), padding superior 16 px e inferior 4 px (vinculados a variables), sin padding lateral. Alto ajustado al contenido; ancho fijo, el de la tabla.

Dentro, una fila horizontal con gap `space/level-2`, en este orden:

| # | Capa | Qué es | Visible |
|---|---|---|---|
| 1 | `sort chip` | `Badge Filter` con icono izquierdo `arrow-down-up` y `x` a la derecha | `showSort` (por defecto `true`) |
| 2 | `divider` | Divisor `orientation=vertical`, `size=sm`, `surface=default` (1 × 20 px) | `showDivider` (por defecto `true`) |
| 3 | `↳ filters` | Slot con los `filter chip` (`Badge Filter` con `list-filter` y `x`), gap `space/level-2` | `showFilters` (por defecto `true`) |
| 4 | `clear` | `Button` `type=tertiary`, `size=sm`, sin iconos, label "Limpiar todo" | `showClear` (por defecto `true`) |
| 5 | `ScrollBar` | `ScrollBar` `orientation=horizontal`, para cuando los chips no caben | `showScroll` (por defecto `false`) |

En `Table Toolbar` (node `212:405`), dentro del grupo `tools` (gap `space/level-1`):

| Capa | Qué es | Visible |
|---|---|---|
| `filter` | `Button` `tertiary` `md`, icono `list-filter` | `showFilter` (por defecto `true`) |
| `sort` | `Button` `tertiary` `md`, icono `arrow-down-up` | `showSort` (por defecto `true`) |

Los iconos repiten la relación: `arrow-down-up` en el botón y el chip de orden, `list-filter` en el botón y los chips de filtro.

## Variantes

No tiene variantes: se configura con las propiedades booleanas de la anatomía. `Table` muestra u oculta toda la fila con `showCriteria`.

## Estados

- **Solo orden** (sin filtros): `showDivider`, `showFilters` y `showClear` en `false`.
- **Con filtros**: todo visible.
- **Desbordado**: los chips no caben en el ancho; `showScroll=true`.

Los estados de interacción de cada pieza son los de `Badge Filter` y `Button`.

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Gap | `space/level-2` |
| Contenedor | Padding superior / inferior | 16 px / 4 px (vinculados en Figma) |
| Fila de chips | Gap | `space/level-2` |
| Divisor | Color / grosor | `color/border/base` · `border/width/sm` |
| Chips | — | Ver [Badge Filter](../../components/badge/style.md#tokens) |
| "Limpiar todo" | — | Ver [Button](../../components/button/style.md) `tertiary` `sm` |

## Motion y animaciones

Sin animaciones en Figma. Los chips aparecen y desaparecen sin transición.

## Responsive

La fila no hace salto de línea: si los chips no caben, se desplaza en horizontal con `ScrollBar`.

## Referencias

- Figma: `_Table Criteria` `212:430`, `Table Toolbar` `212:405`, `Table` `669:4424`, `Badge Filter` `273:5025`.
- Pendiente de decidir: el `sort chip` lleva la `x` visible, pero siempre hay un orden. Opciones: ocultarla, o que quitar el orden vuelva al orden por defecto.
