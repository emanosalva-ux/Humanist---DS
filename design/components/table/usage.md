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
- Solo una `Table` por pantalla.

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
| Usar una sola `Table` por pantalla | Poner dos o más `Table` en la misma pantalla |
| Mostrar entre 3 y 12 columnas, elegidas por importancia, y llevar el resto a la pantalla de detalle | Meter en la tabla todos los datos del registro solo porque caben 12 |
| Dejar que la tabla se desplace en horizontal cuando no cabe | Quitar o estrechar columnas para evitar el scroll horizontal |
| Usar el tipo de columna que corresponde al dato (`badge` para estados, `number` para cifras) | Usar `text` para todo |
| Poner una sola columna `select`, una sola `primary` y una sola `badge` por tabla | Repetir esos tipos en la misma tabla |
| En cada columna de acciones, usar solo `Icon Button` o solo `Button` | Mezclar `Icon Button` y `Button` en la misma columna |
| Mostrar `state=empty` cuando no existen registros y `state=no-results` cuando los filtros no devuelven nada | Usar el mismo estado vacío para los dos casos |
| Incluir la columna `select` en toda tabla exportable | Ofrecer exportar en una tabla sin checkbox de selección |
| Mantener los filtros activos en `no-results` y ofrecer "Limpiar filtros" | Quitar los chips al quedarse sin resultados |
| Que todas las columnas de la tabla informativa tengan el mismo número de filas | Mezclar columnas con distinto número de filas |
| Usar `divider=off` en la última fila de la tabla informativa | Dejar la línea inferior en la última fila |

## Contenido y microcopy

- **Título** (`Table Title`): nombre del listado en plural, con un chip que muestra el número de registros. El texto lo define el módulo; ver `design/copy/`.
- **Encabezados de columna**: sustantivo corto. Los chips de filtro se construyen con ellos (`Columna: valor`), así que deben entenderse sin contexto.
- **Estados vacíos**: texto de [Empty State](../empty-state/usage.md); el de `no-results` incluye "Limpiar filtros". Los copys concretos van en `design/copy/`.

## Comportamiento

- **Estructura de la pantalla:** título, barra de herramientas (búsqueda, filtro, orden, acciones), fila de criterios (chips de orden y filtros), la tabla con sus columnas, `ScrollBar` horizontal y paginación.
- **`state`:**
  - `default`: la tabla con datos.
  - `empty`: no existen registros. Sin filtros; la barra de herramientas sigue visible. Usa `Empty State`.
  - `no-results`: hay registros, pero la búsqueda o los filtros no devuelven nada. Conserva los filtros activos y ofrece "Limpiar filtros". Usa `Empty State`.
  - `none`: sin contenido de datos, solo existe con `skeletonLoading=false`.
- **`skeletonLoading`:** muestra el esqueleto mientras cargan los datos, en `Table`, `Table Toolbar` y `Table Title`.
- **Criterios:** `showCriteria` muestra la fila de orden y filtros. Su comportamiento está en el pattern [Table Criteria](../../patterns/table-criteria/usage.md).
- **Tipos de columna** (`Table Column` `type`): cada columna usa el tipo que corresponde a su dato.

  | Tipo | Para qué | Por tabla |
  |---|---|---|
  | `select` | [Checkbox](../checkbox/usage.md) para seleccionar filas. Ver «Selección y exportación» | Una, la primera |
  | `primary` | Nombre o descripción corta que identifica el registro | Una |
  | `text` | Cualquier otro dato de texto que no tenga un tipo propio | Varias |
  | `badge` | Estado del registro, con un [Badge](../badge/usage.md) | Una |
  | `number` | Números, también con formato: importes ($100), números con separadores (100.220.1) y otros valores numéricos formateados | Varias |
  | `progress` | Progresos y porcentajes | Varias |
  | `actions` | Acciones sobre el registro. Ver «Columna de acciones» | Varias |
  | `skeleton-loading` | Esqueleto de la columna mientras cargan los datos | — |

  Las celdas tienen además tipos que genera la tabla: `header` (encabezado de columna), `header-number` (encabezado de una columna `number`), `select-header` (checkbox de la cabecera) y `empty` (celda sin valor).
- **Columnas y ancho de la tabla:** ver «Columnas, ancho y pantalla de detalle», más abajo.
- **Copiar el contenido de una celda** (`showCopy`): en las celdas `primary`, `text` y `number`, al pasar el cursor por la celda aparece el icono `copy`; al hacer clic, se copia el contenido de la celda.
- **Selección y exportación:** toda tabla cuyos registros se puedan exportar lleva la columna `select` (checkbox) como primera columna. Solo hay una columna `select` por tabla.
  - Por defecto no hay nada seleccionado: todos los checkboxes, también el de la cabecera, empiezan desmarcados.
  - Sin selección: el checkbox de la cabecera está vacío.
  - Con al menos un registro seleccionado: el checkbox de la cabecera pasa a **parcial** y aparece el botón **"Exportar seleccionados ({n})"**, donde `{n}` es el número de registros seleccionados.
  - Con todos los registros seleccionados: el checkbox de la cabecera pasa a **marcado** y el botón dice **"Exportar todo"**.
  - Al quitar la selección, el botón desaparece.
- **Columna de acciones** (`_Table Cell` `type=actions`): contiene, en orden, `Icon Button` `eye` (detalle, `showDetail`), `Icon Button` `pencil` (editar, `showEdit`), `Icon Button` `ellipsis` (opciones, `showOptions`) y un `Button` `secondary` `sm` (`showButton`), más un divisor (`showDivider`). La acción y el label del botón dependen de la situación; no hay uno fijo.
  - Muestra **el botón o las otras tres** (detalle, editar y opciones), nunca ambos: si `showButton=true`, `showDetail`, `showEdit` y `showOptions` van en `false`.
  - La regla es por columna, no por tabla: una tabla puede tener una columna de acciones con solo `Icon Button` y otra con solo `Button`.
  - **Editar** es siempre el botón `pencil` de la columna, no una opción del menú (salvo excepciones que se irán definiendo).
  - El `ellipsis` abre un [Contextual Menu](../contextual-menu/usage.md#en-tablas); el set más repetido es Activar / Desactivar, Exportar, separador e Ir al registro de seguridad.
- **Tabla informativa:** solo lectura. Sin hover, selección ni ordenamiento.

### Columnas, ancho y pantalla de detalle

Reglas para decidir qué columnas muestra una `Table` y en qué ancho de contenido va. Las aplica quien diseña la pantalla (el usuario o `ux-architect`); `figma-designer` las respeta al maquetar.

**Número de columnas**

- Mínimo **3** columnas y máximo **12**. Se cuentan todas las columnas de la tabla, `select` y `actions` incluidas; no se cuentan las celdas de cada columna (filas).
- El máximo no obliga a mostrar todos los datos: aunque el registro tenga 12 datos o más, la tabla muestra solo los más importantes para la tarea.
- Los datos que no caben o no aportan al recorrer el listado van a una **pantalla de detalle** del registro.

**Cómo elegir las columnas**, en este orden de prioridad:

1. `select`, si los registros se pueden exportar o tienen acciones en lote.
2. `primary`: el nombre o la descripción corta que identifica el registro.
3. `badge`, si el registro tiene estado.
4. Los datos que la persona necesita para reconocer, comparar, ordenar o filtrar registros sin abrirlos (fechas, responsables, cantidades).
5. `actions`, al final.

No van en la tabla, sino en el detalle: textos largos (observaciones, descripciones), datos que solo importan al consultar un registro concreto, datos que casi siempre están vacíos y datos repetidos en todas las filas.

**Cuándo hay pantalla de detalle derivada de la tabla**

- Cuando el registro tiene más datos de los que muestra la tabla: los que quedaron fuera se ven en el detalle.
- Se abre desde la columna de acciones con el `Icon Button` `eye` (`showDetail`).
- La decide el usuario o `ux-architect` en la especificación de la pantalla. Si un agente detecta que sobran columnas, propone cuáles quedan en la tabla y cuáles pasan al detalle, y pide aprobación; no elimina datos por su cuenta.

**Ancho de contenido** (ver [Anchos máximos de contenido](../../foundations/spacing.md#anchos-máximos-de-contenido)):

| Columnas visibles | Ancho de contenido |
|---|---|
| 3 | 832 (`dimension/size-111`). Pantallas tipo menú con listados que pueden seguir creciendo |
| 4 o más | `fluid`, sin ancho máximo |

Estos anchos los aplica la plantilla UI Shell; su documentación (`design/templates/ui-shell/`) está pendiente. Mientras tanto, la fuente es `design/foundations/spacing.md`.

**Desbordamiento horizontal**

- Que la tabla se corte por la derecha es correcto: se recorre con el scroll horizontal (`ScrollBar`, `showScrollbar`).
- No se quitan columnas ni se estrechan para evitar el scroll. Lo que decide qué columnas hay es su importancia, no el ancho de la pantalla.

## Relación con otros elementos

- `Table Toolbar` usa [Search](../search/usage.md) y [Button](../button/usage.md).
- La fila de criterios usa [Badge Filter](../badge/usage.md), [Divider](../divider/usage.md) y [Button](../button/usage.md).
- Debajo van [ScrollBar](../scrollbar/usage.md) y [Pagination](../pagination/usage.md).
- La columna de acciones abre [Contextual Menu](../contextual-menu/usage.md).
- `Table Title` usa un chip de [Badge](../badge/usage.md).
- Los estados `empty` y `no-results` usan [Empty State](../empty-state/usage.md).
- Las columnas `select` usan [Checkbox](../checkbox/usage.md) sin texto.

## Referencias

- Figma: página `🔗 Table` (node `167:30`); `Table` `669:4424`, `Table Toolbar` `967:10619`, `Table Title` `967:10592`, `Table Column` `169:359`, `Table Info Column` `490:606`, `Table Info Cell` `490:605`.
