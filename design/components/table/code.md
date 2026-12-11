---
name: Table
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=669-4424
storybook:
last_synced: 2026-12-10
sync: pending-code
---

# Table — Código (handoff)

## API / props

Las props de las variantes y booleanas salen de Figma. Las de datos (`columns`, `rows`, `sort`, `filters`, eventos) son **propuestas** a validar con desarrollo.

### Table

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `state` | string | `default`, `empty`, `no-results`, `none` | `default` | Estado de los datos. Se calcula: sin registros → `empty`; con filtros o búsqueda sin resultados → `no-results` |
| `skeletonLoading` | boolean | — | `false` | Muestra el esqueleto mientras cargan los datos |
| `title` | string | — | — | Título del listado (`Table Title`) |
| `totalRecords` | number | — | — | Número del chip de registros |
| `columns` | `Array<Column>` | — | — | Columnas. Cada una con `id`, `header`, `type` |
| `rows` | `Array<object>` | — | `[]` | Registros |
| `sort` | `{ field, label }` | — | Ver [Table Criteria](../../patterns/table-criteria/code.md) | Orden aplicado |
| `filters` | `Array<{ id, label }>` | — | `[]` | Filtros aplicados |
| `showCriteria` | boolean | — | `true` | Muestra la fila de orden y filtros |
| `showScrollbar` | boolean | — | `true` | Muestra `ScrollBar` horizontal; en ejecución se calcula por desbordamiento |
| `showPagination` | boolean | — | `true` | Muestra la paginación |

### Column (`type`)

`select`, `primary`, `text`, `badge`, `actions`, `number`, `progress`, `skeleton-loading`. Las celdas (`_Table Cell`) usan además `header`, `empty`, `select-header` y `header-number`, que genera `Table`.

### TableToolbar

| Prop | Tipo | Por defecto | Descripción |
|---|---|---|---|
| `showSearch`, `showFilter`, `showSort`, `showActions` | boolean | `true` | Partes visibles. `showFilter` y `showSort` corresponden a `filterable` y `sortable` de [Table Criteria](../../patterns/table-criteria/code.md) |
| `showTertiary`, `showPrimary` | boolean | `true` | Acciones dentro de `actions` |
| `skeletonLoading` | boolean | `false` | Esqueleto |

### TableTitle

| Prop | Tipo | Por defecto |
|---|---|---|
| `title` | string | — |
| `count` | number | — |
| `skeletonLoading` | boolean | `false` |

### TableInfo (tabla informativa)

| Componente | Prop | Tipo | Valores | Por defecto |
|---|---|---|---|---|
| `TableInfoCell` | `type` | string | `header`, `body`, `badge` | `header` |
| `TableInfoCell` | `divider` | boolean | — | `true` |
| `TableInfoCell` | `text` | string | — | — |
| `TableInfoColumn` | `rows` | slot (`TableInfoCell`) | — | — |

## Correspondencia Figma ↔ código

| Propiedad en Figma | Prop en código |
|---|---|
| `Table` · `state`, `skeletonLoading`, `showCriteria`, `showScrollbar`, `showPagination` | Mismo nombre |
| `Table` · slot `columns` | `columns` |
| `Table Toolbar` · `showSearch`, `showFilter`, `showSort`, `showActions`, `showTertiary`, `showPrimary`, `skeletonLoading` | Mismo nombre |
| `Table Title` · `title`, `skeletonLoading` | `title`, `skeletonLoading` |
| `Table Column` · `type` | `columns[].type` |
| `_Table Cell` · `type`, `value`, `showSort` y demás | Interna: la genera `Table` |
| `Table Info Cell` · `type`, `divider`, `text` | Mismo nombre |
| `Table Info Column` · slot `rows` | `rows` |

## Eventos

| Evento | Cuándo | Datos |
|---|---|---|
| `onSearch` | Texto en `Search` | Texto |
| `onSortChange` | Cambio de orden | `{ field, direction }` |
| `onFilterChange` | Cambio de filtros | `filters` |
| `onRemoveFilter` / `onClearFilters` | `x` de un chip / "Limpiar todo" | Ver [Table Criteria](../../patterns/table-criteria/code.md#eventos) |
| `onPageChange` | Paginación | Página y tamaño |
| `onSelectionChange` | Columna `select` | Ids seleccionados |

## Composición

- `Table` > `TableTitle` + `TableToolbar` + `TableCriteria` (uso interno) + cuerpo (`Column`[] con celdas) + `ScrollBar` + `Pagination`.
- `TableToolbar` > `Search` + `Button` (filtro, orden) + `Button` (acciones).
- `state=empty` y `no-results` sustituyen el cuerpo por `Empty State`; la toolbar y los criterios se mantienen.
- `TableInfoColumn` > `TableInfoCell` (cabecera) + filas.

## Tokens por parte

Ver [Estilo](style.md#tokens).

## Comportamiento técnico

- `state` se calcula, no se pasa a mano, salvo en Storybook.
- `no-results` conserva los filtros activos; "Limpiar filtros" llama a `onClearFilters`.
- Al ocultar una columna se quita su filtro (ver Table Criteria).
- En la tabla informativa, todas las columnas tienen el mismo número de filas y la última fila va con `divider=false`.
- `showScrollbar` se activa solo si hay desbordamiento horizontal.

## Casos límite

- Sin registros y con búsqueda activa: `no-results`, no `empty`.
- `skeletonLoading` con `state=empty` o `no-results`: no existe en Figma; mostrar el esqueleto y resolver el estado cuando llegue la respuesta.
- Celdas sin valor: tipo `empty`.
- Tabla informativa con columnas de distinta longitud: no válido; error en desarrollo.

## Por confirmar en Figma

1. La página se llama `🔗 Table` (`167:30`).
2. Las raíces de `Table Toolbar` y `Table Title` tienen medidas fijas (880 × 132 y 798 × 116); confirmar si deben ser ajustadas al contenido.
3. Los nombres de `Table Column` varían entre instancias (`Table/Column`, `UDL/Table Column`, `Table Column`); unificar.
4. `_Table Cell`: solo `header` y `text` tienen `skeletonLoading=true` (faltan 9 combinaciones); confirmar si es intencional.
5. `Table`: faltan variantes con `skeletonLoading=true` en `default`, `empty` y `no-results`.
6. Valores Dark por componente y celdas internas de cada tipo de `Table Column`: no revisados.
7. El `gap` entre el bloque de la tabla y la paginación (16 px) no tiene token en la capa.
8. El grosor del borde de `search` (1 px) no tiene variable enlazada.

## Referencias

- Figma: página `167:30`; `Table` `669:4424`.
- Código y Storybook: pendientes.
