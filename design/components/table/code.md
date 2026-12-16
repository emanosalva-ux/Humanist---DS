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

Las props de las variantes y booleanas salen de Figma. Las de datos (`columns`, `rows`, `sort`, `filters`, eventos) son **propuestas**, pendientes de validar con el desarrollador.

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

| `type` | Dato | Máximo por tabla |
|---|---|---|
| `select` | Selección de la fila ([Checkbox](../checkbox/code.md)) | 1, primera columna |
| `primary` | Nombre o descripción corta del registro | 1 |
| `badge` | Estado del registro | 1 |
| `text` | Resto de datos de texto | Sin límite |
| `number` | Números, con o sin formato (`$100`, `100.220.1`) | Sin límite |
| `progress` | Progresos y porcentajes | Sin límite |
| `actions` | Acciones del registro; cada columna usa solo `Icon Button` o solo `Button` | Sin límite |

Validación en desarrollo: más de una columna `select`, `primary` o `badge` es un error de configuración.

| Prop de la columna | Tipo | Por defecto | Tipos | Descripción |
|---|---|---|---|---|
| `copyable` | boolean | `false` | `primary`, `text`, `number` | `showCopy` en Figma. Muestra el botón `copy` al pasar el cursor o al recibir foco la celda; al pulsarlo copia el contenido de la celda al portapapeles |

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
| `_Table Cell` · `showCopy` | `columns[].copyable` |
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

## Selección y exportación

| Prop | Tipo | Por defecto | Descripción |
|---|---|---|---|
| `selectable` | boolean | `false` | Añade la columna `select`. Obligatoria si la tabla es exportable |
| `selection` | `Array<id>` | `[]` | Ids de los registros seleccionados |
| `onSelectionChange` | `(ids: Array<id>) => void` | — | Cambio de selección |
| `onExport` | `(scope: "selected" \| "all", ids: Array<id>) => void` | — | Clic en el botón de exportar |

Reglas (props propuestas; el comportamiento viene de producto):

- Una sola columna `select` por tabla, siempre la primera.
- Estado inicial: `selection = []`; todos los checkboxes, también el de la cabecera, empiezan desmarcados.
- Checkbox de la cabecera: `checked=false` si `selection.length === 0`; `indeterminate` si hay al menos uno y no todos; `checked=true` si están todos.
- Botón de exportar, en el grupo `actions` de `Table Toolbar` (botón terciario): visible solo si `selection.length > 0`.
  - Label con una parte seleccionada: "Exportar seleccionados ({n})".
  - Label con todos seleccionados: "Exportar todo".
- Al cambiar la página, de filtros o de búsqueda, hay que definir si la selección se conserva o se limpia (ver «Por confirmar en Figma»).

## Columna de acciones

| Prop de la columna | Tipo | Por defecto | Regla |
|---|---|---|---|
| `showDetail`, `showEdit`, `showOptions` | boolean | `true` | Grupo de tres acciones |
| `showButton` | boolean | `false` | Si es `true`, los tres anteriores son `false` (exclusivos). La regla es por columna: otra columna de acciones de la misma tabla puede usar el otro modo |
| `showDivider` | boolean | `true` | Divisor de la celda |
| `onEdit`, `onDetail` | `(row) => void` | — | Botones `pencil` y `eye` |
| `menuItems` | `(row) => Array<MenuItem>` | — | Items del [Contextual Menu](../contextual-menu/code.md) del `ellipsis`. No incluyen "Editar", salvo excepciones |

Estas props de datos son propuestas, como el resto.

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

- Solo una `Table` por pantalla; dos o más en la misma vista no es un uso válido.
- `columns.length` entre 3 y 12, contando todas las columnas (`select` y `actions` incluidas); fuera de ese rango es un error de configuración. Con 3 columnas el contenido usa 832 (`dimension/size-111`); con 4 o más, `fluid` (ver [Uso](usage.md#columnas-ancho-y-pantalla-de-detalle)).
- Si las columnas no caben, la tabla se desplaza en horizontal con `ScrollBar`; no se reducen ni se ocultan columnas para evitarlo.
- Sin registros y con búsqueda activa: `no-results`, no `empty`.
- `skeletonLoading=true` tiene prioridad sobre `state`: mientras carga se muestra el esqueleto y `state` (`empty`, `no-results`) se resuelve cuando llega la respuesta. Por eso Figma solo tiene el esqueleto de `default`.
- Celdas sin valor: tipo `empty`.
- Tabla informativa con columnas de distinta longitud: no válido; error en desarrollo.

## Por confirmar en Figma

1. La página se llama `🔗 Table` (`167:30`).
2. Las raíces de `Table Toolbar` y `Table Title` tienen medidas fijas (880 × 132 y 798 × 116); confirmar si deben ser ajustadas al contenido.
3. Los nombres de `Table Column` varían entre instancias (`Table/Column`, `UDL/Table Column`, `Table Column`); unificar.
4. Valores Dark por componente y celdas internas de cada tipo de `Table Column`: no revisados.
5. Selección y exportación: confirmar (a) qué significa "todos": los de la página visible o todos los registros que cumplen los filtros, incluidas otras páginas; (b) si la selección se conserva al paginar o filtrar; (c) si sin selección se muestra algún botón de exportar (en HIS EP-02 el toolbar tiene "Exportar" siempre visible); (d) dónde vive el botón de exportar y si el `Button` terciario del toolbar es el mismo.
6. El `gap` entre el bloque de la tabla y la paginación (16 px) no tiene token en la capa.
7. El grosor del borde de `search` (1 px) no tiene variable enlazada.
8. `header-number` tiene el icono `arrow-up-down`, pero no está enlazado a `showSort` como en `header`: no se puede ocultar.
9. Copiar celda: falta definir la confirmación al copiar (por ejemplo, un `Toast` o un tooltip "Copiado").

## Referencias

- Figma: página `167:30`; `Table` `669:4424`.
- Código y Storybook: pendientes.
