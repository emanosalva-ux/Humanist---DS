---
name: Table
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=669-4424
storybook:
last_synced: 2026-12-10
sync: pending-code
---

# Table — Estilo

## Anatomía

### Table (`669:4424`)

Ancho fijo, alto ajustado al contenido; el contenido interno llena el ancho. Raíz vertical, gap `space/level-6` (24 px):

| # | Capa | Qué es |
|---|---|---|
| 1 | `Table Title` | Título y contador de registros |
| 2 | Bloque `Table` (vertical, gap `space/level-4`, 16 px) | Contiene 2a, 2b y 2c |
| 2a | `toolbar` | `Table Toolbar` (36 px de alto). Visible siempre |
| 2b | `criteria` | `_Table Criteria`. Visible con `showCriteria` |
| 2c | Bloque de la tabla (vertical, gap `space/level-3`, 12 px) | La tabla, `ScrollBar` y `pagination` |

Bloque de la tabla:

| Capa | Descripción | Medida y tokens |
|---|---|---|
| `table` | Marco de la tabla | Padding `space/level-1` (4 px) en los 4 lados · radio `border/radius/md` · relleno `color/background/surface-2` |
| `body background` | Fondo del cuerpo | Relleno `color/background/page` · radio `border/radius/sm` |
| `columns` | Slot con las `Table Column` | — |
| `ScrollBar` | `orientation=horizontal`, `state=default`. Visible con `showScrollbar` | Llena el ancho |
| `pagination` | `Pagination`. Visible con `showPagination` | Llena el ancho. Gap de 16 px sin token en la capa |

### Table Toolbar (`967:10619`)

Fila horizontal, gap 8 px, sin padding. Tres grupos:

| Grupo | Contenido | Visible |
|---|---|---|
| `left` | `Search` de 320 px de ancho | `showSearch` |
| `tools` | Botones `tertiary` `md` de 36 × 36 px, icono `list-filter` (filtro) y `arrow-down-up` (orden) | `showFilter`, `showSort` |
| `actions` | `Button` `tertiary` `md` (por ejemplo, icono `download`) y `Button` `primary` `md` (por ejemplo, icono `plus`) | `showActions`; dentro, `showTertiary` y `showPrimary` |

### Table Title (`967:10592`)

Fila horizontal, gap `space/level-3` (12 px):

| Capa | Descripción | Tokens |
|---|---|---|
| `title` | Título del listado | Manrope Bold 20 · `color/foreground/heading` · estilo de texto |
| `records` | Chip con icono `files` y el número de registros: `Badge` `filled` `gray` `md` | Relleno `color/background/accent/gray` · radio `border/radius/full` · padding `space/level-1` y `space/level-2` · texto Manrope SemiBold 14 `color/foreground/accent/gray` |

### Table Column (`169:359`)

Columna vertical sin padding ni gap; ajustada al contenido. Se compone de encabezado y celdas `_Table Cell` (`169:215`). `showRow4`, `showRow5` y `showRow6` muestran u ocultan filas de ejemplo (por defecto, 4 y 5 visibles; 6 oculta).

### _Table Cell (`169:215`)

Fila horizontal, padding horizontal 16 px, gap `space/level-1` (4 px) por defecto o `space/level-2` (8 px) en `primary`, `text`, `actions`, `number` y `progress`. `empty` lleva padding 12 / 16. Texto `color/foreground/secondary`.

Contenido de cada `type`:

| `type` | Contenido | Propiedades que usa |
|---|---|---|
| `header` | Texto del encabezado e icono `arrow-up-down` para ordenar | `value`, `showSort` |
| `header-number` | Encabezado de una columna `number`, con icono `arrow-up-down` | `value` |
| `select-header` | [Checkbox](../checkbox/style.md) de la cabecera | — |
| `select` | [Checkbox](../checkbox/style.md) de la fila | `showDivider` |
| `primary` | Nombre o descripción corta del registro e icono `copy` | `value`, `showCopy`, `showDivider` |
| `text` | Texto e icono `copy` | `value`, `showCopy`, `showDivider` |
| `number` | Número, con o sin formato, e icono `copy` | `value`, `showCopy`, `showDivider` |
| `badge` | [Badge](../badge/style.md) `filled` `md` | `showDivider` |
| `progress` | Progreso o porcentaje ("50%") | `showDivider` |
| `actions` | `Icon Button` `tertiary` `sm` (`eye`, `pencil`, `ellipsis`) o `Button` `secondary` `sm` | `showDetail`, `showEdit`, `showOptions`, `showButton`, `showDivider` |
| `empty` | Celda sin valor | — |

El icono `copy` (`showCopy`) solo se ve al pasar el cursor por la celda. Ver [Uso](usage.md#comportamiento).

### Table Info Cell (`490:605`)

Fila horizontal sin gap, padding horizontal 8 px:

| `type` | Padding vertical | Texto |
|---|---|---|
| `header` | 12 px | Copy/sm/semibold · `color/foreground/caption-1` |
| `body` | 16 px | Copy/md/regular |
| `badge` | 0 | Contiene un badge |

### Table Info Column (`490:606`)

Columna vertical, ancho fijo 232 px, alto ajustado. Un `header` (`Table Info Cell` `type=header`, 44 px de alto) y el slot `rows` con las celdas de la columna.

## Variantes

### Table

| Propiedad | Tipo | Valores | Por defecto |
|---|---|---|---|
| `state` | Variante | `default` · `empty` · `no-results` · `none` | `default` |
| `skeletonLoading` | Variante | `false` · `true` | `false` |
| `showCriteria` | Booleana | `true` / `false` | `true` |
| `showScrollbar` | Booleana | `true` / `false` | `true` |
| `showPagination` | Booleana | `true` / `false` | `true` |
| `columns` | Slot | `Table Column` | — |

4 variantes en Figma. `skeletonLoading=true` existe solo con `state=default`: el esqueleto es el mismo para cualquier tipo de celda y tiene prioridad sobre `state` mientras cargan los datos. `none` existe solo con `skeletonLoading=false`.

### Table Toolbar

| Propiedad | Tipo | Valores | Por defecto |
|---|---|---|---|
| `skeletonLoading` | Variante | `false` · `true` | `false` |
| `showSearch`, `showFilter`, `showSort`, `showActions` | Booleana | `true` / `false` | `true` |
| `showTertiary`, `showPrimary` (dentro de `showActions`) | Booleana | `true` / `false` | `true` |

### Table Title

| Propiedad | Tipo | Valores | Por defecto |
|---|---|---|---|
| `title` | Texto | — | "Actividades Clínicas" |
| `skeletonLoading` | Variante | `false` · `true` | `false` |

### Table Column

| Propiedad | Valores | Por defecto |
|---|---|---|
| `type` | `select` · `primary` · `text` · `badge` · `actions` · `number` · `progress` · `skeleton-loading` | `select` |

### _Table Cell

| Propiedad | Tipo | Valores | Por defecto |
|---|---|---|---|
| `type` | Variante | `header` · `primary` · `text` · `badge` · `actions` · `empty` · `select-header` · `select` · `header-number` · `number` · `progress` | `header` |
| `skeletonLoading` | Variante | `false` · `true` | `false` |
| `value` | Texto | — | "Valor" |
| `showSort`, `showCopy`, `showButton` | Booleana | — | `false` |
| `showDivider`, `showOptions`, `showEdit`, `showDetail` | Booleana | — | `true` |

13 variantes. Solo `header` y `text` tienen versión `skeletonLoading=true`: el esqueleto es el mismo para todos los tipos de celda (intencional).

### Table Info Cell

| Propiedad | Valores | Por defecto |
|---|---|---|
| `type` | `header` · `body` · `badge` | `header` |
| `divider` | `true` · `false` | `true` |
| `text` | Texto | "Valor" |

### Table Info Column

Sin variantes. Una propiedad: el slot `rows`.

## Estados

- **De la tabla:** `default`, `empty`, `no-results`, `none` y `skeletonLoading`. Ver [Uso](usage.md#comportamiento).
- **De interacción:** los de las piezas que contiene (`Button`, `Search`, `Badge Filter`, `Pagination`, `ScrollBar`).
- **La tabla informativa** no tiene estados de interacción.

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| Table | Gap raíz | `space/level-6` |
| Table | Gap del bloque | `space/level-4` |
| Table | Gap tabla / ScrollBar / paginación | `space/level-3` |
| `table` | Padding | `space/level-1` |
| `table` | Radio | `border/radius/md` |
| `table` | Relleno | `color/background/surface-2` |
| `body background` | Relleno | `color/background/page` |
| `body background` | Radio | `border/radius/sm` |
| Toolbar `search` | Relleno | `color/background/surface-1` |
| Toolbar `search` | Borde | `color/border/caption` (grosor 1 px sin variable) |
| Toolbar `search` | Radio | `border/radius/sm` |
| Toolbar `search` | Texto | `color/foreground/placeholder` |
| Toolbar `tools` | Padding del botón | `space/level-2` |
| Botón primario | Relleno / texto | `color/background/action/base-solid` · `color/foreground/action/on-base` |
| Botón terciario | Texto | `color/foreground/action/base` |
| Title | Texto | `color/foreground/heading` |
| Title | Gap | `space/level-3` |
| Chip `records` | Relleno / texto / radio | `color/background/accent/gray` · `color/foreground/accent/gray` · `border/radius/full` |
| `_Table Cell` | Texto | `color/foreground/secondary` |
| `_Table Cell` | Gap | `space/level-1` / `space/level-2` |
| Celdas de `Table Column` | Relleno / borde | `color/background/page` · `color/border/base` |
| Celdas de `Table Column` | Radio | `border/radius/xsm` |
| Celdas de `Table Column` | Borde de acento (en algún estado) | `color/border/accent/primary` |
| Table Info Cell | Borde inferior (`divider=true`) | `color/border/base` |
| Table Info Cell `header` | Texto | `color/foreground/caption-1` |

## Motion y animaciones

Sin definir. `skeletonLoading` muestra el esqueleto sin transición definida.

## Responsive

Ancho fijo en Figma (928 px en la muestra). Si las columnas no caben, se desplaza en horizontal con `ScrollBar` (`showScrollbar`). El comportamiento por breakpoint, sobre todo en móvil, está pendiente.

## Referencias

- Figma: página `🔗 Table` `167:30`; `Table` `669:4424`, `Table Toolbar` `967:10619`, `Table Title` `967:10592`, `Table Column` `169:359`, `_Table Cell` `169:215`, `Table Info Cell` `490:605`, `Table Info Column` `490:606`, `_Table Criteria` `212:430`.
- Pendientes de revisar en Figma: ver «Por confirmar en Figma» en [Código](code.md#por-confirmar-en-figma).
