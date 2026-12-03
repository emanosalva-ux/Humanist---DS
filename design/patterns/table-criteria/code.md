---
name: Table Criteria
type: pattern
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=212-430
storybook:
last_synced: 2026-12-02
sync: pending-docs
---

# Table Criteria — Código (handoff)

## API / props

En código no es un componente público: `Table` lo renderiza a partir del orden y los filtros que recibe. Se exporta como `TableCriteria` solo para uso interno de `Table`.

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `sort` | `{ field: string; label: string }` | — | `{ field: "createdAt", label: "Fecha: más reciente" }` | Orden aplicado. Siempre hay uno |
| `filters` | `Array<{ id: string; label: string }>` | — | `[]` | Filtros aplicados, en el orden en que se añadieron |
| `onRemoveFilter` | `(id: string) => void` | — | — | Quita un filtro |
| `onClearFilters` | `() => void` | — | — | "Limpiar todo" |

En `TableToolbar`: `filterable` y `sortable` (boolean, por defecto `true`) muestran los botones de filtro y orden.

## Correspondencia Figma ↔ código

| Propiedad en Figma | Prop en código |
|---|---|
| `Table` · `showCriteria` | Se muestra si la tabla es ordenable o filtrable |
| `_Table Criteria` · `showSort` | Siempre visible (hay un orden por defecto) |
| `showDivider`, `showClear` | Calculados: visibles si `filters.length > 0` |
| `showFilters` + `↳ filters` | `filters` |
| `showScroll` | Calculado: desbordamiento horizontal |
| `Table Toolbar` · `showFilter` | `filterable` |
| `Table Toolbar` · `showSort` | `sortable` |
| `Badge Filter` · `label#273:0` | `label` de `sort` o de cada filtro |

## Eventos

| Evento | Cuándo | Datos |
|---|---|---|
| `onRemoveFilter` | `x` de un chip de filtro | `id` del filtro |
| `onClearFilters` | "Limpiar todo" | — |

## Composición

- `TableCriteria` > `BadgeFilter` (orden, icono `arrow-down-up`) + divisor + lista de `BadgeFilter` (icono `list-filter`) + `Button` tertiary sm.
- Cada filtro referencia una columna visible: `filters[].id` debe corresponder a una columna de `columns`.

## Tokens por parte

| Parte | Tokens |
|---|---|
| Contenedor | gap `space/level-2`; padding 16 px arriba, 4 px abajo |
| Fila | gap `space/level-2`, `overflow-x: auto`, sin salto de línea |
| Divisor | `color/border/base`, `border/width/sm`, 20 px de alto |

## Comportamiento técnico

- El `label` se construye como `${columna}: ${valor}` con los textos de la cabecera de la columna.
- Orden por defecto `createdAt` descendente ("Fecha: más reciente"). En listados de citas futuras, filtro desde hoy con orden ascendente ("Fecha: Desde hoy").
- Al ocultar una columna, se quita su filtro y deja de ofrecerse en el menú.

## Casos límite

- Filtro sin columna visible: no se renderiza su chip (error en desarrollo).
- Filtros sin resultados: `Table` pasa a `state="no-results"` y mantiene los chips.
- Muchos chips: desplazamiento horizontal, sin truncar los labels.

## Referencias

- Figma: `_Table Criteria` `212:430`, `Table Toolbar` `212:405`, `Table` `669:4424`.
- Código y Storybook: pendientes.
