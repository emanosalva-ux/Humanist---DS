---
name: Table
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=669-4424
storybook:
last_synced: 2026-12-10
sync: pending-code
---

# Table — Uso

## Propósito

Tabla de datos para listar, buscar, filtrar y ordenar registros. Esta carpeta documenta la página `🔗 Table` de Figma completa: `Table` (la tabla), `Table Toolbar`, `Table Title`, `Table Column` y la tabla informativa de solo lectura (`Table Info Column` y `Table Info Cell`). Las piezas internas `_Table Cell` y `_Table Criteria` se describen dentro de ellas.

## Cuándo usar / Cuándo no usar

**Usar `Table`:**
- Para listados de registros que se consultan, se buscan, se filtran o se ordenan (actividades, citas, pacientes).

**Usar `Table Info Column` + `Table Info Cell`:**
- Para mostrar datos de solo lectura en columnas, sin búsqueda, orden, selección ni paginación.

**No usar:**
- Para maquetar contenido que no son datos tabulares.
- Para pocos datos clave de un solo registro: usar una card de detalle o `Card/Detail`.
- `Table` para datos de solo lectura sin necesidad de filtrar: usar la tabla informativa.

## Casos de uso

- Listados de módulos como Agenda y citas, Personas o Historia clínica, con título, búsqueda, filtros y acciones sobre la tabla.
- Listados con selección de filas (columna `select`) para acciones en lote.
- Detalle de un registro con varias columnas de valores (tabla informativa).

## Do / Don't

| Do | Don't |
|---|---|
| Poner siempre un `Table Title` que diga qué se lista | Dejar la tabla sin título |
| Usar el tipo de columna que corresponde al dato (`badge` para estados, `number` para cifras) | Usar `text` para todo |
| Mostrar `state=empty` cuando no existen registros y `state=no-results` cuando los filtros no devuelven nada | Usar el mismo estado vacío para los dos casos |
| Mantener los filtros activos en `no-results` y ofrecer "Limpiar filtros" | Quitar los chips al quedarse sin resultados |
| Que todas las columnas de la tabla informativa tengan el mismo número de filas | Mezclar columnas con distinto número de filas |
| Usar `divider=off` en la última fila de la tabla informativa | Dejar la línea inferior en la última fila |

## Contenido y microcopy

- **Título** (`Table Title`): nombre del listado en plural, con un chip que muestra el número de registros. El texto lo define el módulo; ver `design/copy/`.
- **Encabezados de columna**: sustantivo corto. Los chips de filtro se construyen con ellos (`Columna: valor`), así que deben entenderse sin contexto.
- **Estados vacíos**: texto del `Empty State`; el de `no-results` incluye "Limpiar filtros". Los copys concretos van en `design/copy/`.

## Comportamiento

- **Estructura de la pantalla:** título, barra de herramientas (búsqueda, filtro, orden, acciones), fila de criterios (chips de orden y filtros), la tabla con sus columnas, `ScrollBar` horizontal y paginación.
- **`state`:**
  - `default`: la tabla con datos.
  - `empty`: no existen registros. Sin filtros; la barra de herramientas sigue visible. Usa `Empty State`.
  - `no-results`: hay registros, pero la búsqueda o los filtros no devuelven nada. Conserva los filtros activos y ofrece "Limpiar filtros". Usa `Empty State`.
  - `none`: sin contenido de datos, solo existe con `skeletonLoading=false`.
- **`skeletonLoading`:** muestra el esqueleto mientras cargan los datos, en `Table`, `Table Toolbar` y `Table Title`.
- **Criterios:** `showCriteria` muestra la fila de orden y filtros. Su comportamiento está en el pattern [Table Criteria](../../patterns/table-criteria/usage.md).
- **Tabla informativa:** solo lectura. Sin hover, selección ni ordenamiento.

## Relación con otros elementos

- `Table Toolbar` usa [Search](../search/usage.md) y [Button](../button/usage.md).
- La fila de criterios usa [Badge Filter](../badge/usage.md), [Divider](../divider/usage.md) y [Button](../button/usage.md).
- Debajo van [ScrollBar](../scrollbar/usage.md) y [Pagination](../pagination/usage.md).
- `Table Title` usa un chip de [Badge](../badge/usage.md).
- Los estados `empty` y `no-results` usan `Empty State` (todavía sin documentar).
- Las columnas `select` usan Checkbox (todavía sin documentar).

## Referencias

- Figma: página `🔗 Table` (node `167:30`); `Table` `669:4424`, `Table Toolbar` `967:10619`, `Table Title` `967:10592`, `Table Column` `169:359`, `Table Info Column` `490:606`, `Table Info Cell` `490:605`.
