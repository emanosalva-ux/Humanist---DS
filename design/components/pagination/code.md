---
name: Pagination
type: component        # component | pattern | template
status: draft          # draft | beta | stable | deprecated
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=142-31
storybook:
last_synced: 2026-11-30
sync: pending-code     # up-to-date | pending-docs | pending-code
---

# Pagination — Código (handoff)

## API / props

`<Pagination>`:

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `page` | number | 1…`pageCount` | 1 | Página actual. |
| `pageCount` | number | ≥ 1 | — | Número total de páginas. |
| `pageSize` | number | 10, 20, … 150 | 10 | Registros por página. |
| `totalItems` | number | ≥ 0 | — | Total de registros; alimenta el summary. |
| `showSummary` | boolean | `true`, `false` | `true` | Muestra el summary. |
| `onPageChange` | `(page: number) => void` | — | — | Al cambiar de página. |
| `onPageSizeChange` | `(size: number) => void` | — | — | Al elegir un tamaño de página. |

Componente `PaginationItem` (se exporta para poder insertarlo en el slot `pages`):

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `type` | string | `page`, `ellipsis` | `page` | Número o ellipsis. |
| `state` | string | `default`, `hover`, `focus` | `default` | Solo interacción. |
| `selected` | boolean | `true`, `false` | `false` | Página actual. |
| `number` | number | — | 1 | Número de página. |

## Correspondencia Figma ↔ código

| Propiedad en Figma | Prop en código |
|---|---|
| Componente `Pagination` | `<Pagination>` |
| Componente `Pagination Item` (publicado, va en el slot `pages`) | `PaginationItem` |
| `pages` (slot, instancias `item`) | generado a partir de `page` y `pageCount` |
| `showSummary` | `showSummary` |
| `↳ total` (texto "de 100") | derivado de `totalItems` |
| Item `type` | `type` |
| Item `state=default` / `hover` | `state=default` / `hover` |
| Item `selected=true` / `false` | `selected` |
| Item `number` | `number` |
| Capa `page-size` (Button label) | `pageSize` |

## Eventos

- `onPageChange(page)`: click en un número, `previous` o `next`.
- `onPageSizeChange(size)`: elección en el menú de `page-size`. Se recomienda volver a la página 1.

## Composición

- `summary`: texto "Mostrando" + `Button` (secondary, sm) con el tamaño de página y chevron abajo + texto "de [totalItems]".
- `navigation`: `Button` tertiary md "Anterior" con chevron izquierda, lista de `PaginationItem`, `Button` tertiary md "Siguiente" con chevron derecha.
- No acepta hijos: los items se generan.

## Tokens por parte

| Parte | Tokens |
|---|---|
| Contenedor | `justify-content: space-between`, alineado al centro |
| `summary` | gap `space/level-2`; texto `body/sm/regular`, `color/foreground/secondary` |
| `navigation` | gap `space/level-2` |
| Lista de items | gap `space/level-1` |
| Item | tamaño `dimension/size-9`, radio `border/radius/sm`, texto `body/sm/semibold` |
| Item default | texto `color/foreground/action/primary` |
| Item hover | fondo `color/background/action/secondary-event`, texto `color/foreground/action/primary` |
| Item selected | fondo `color/background/action/primary-small-event`, texto `color/foreground/action/primary-event` |
| Ellipsis | icono `ellipsis`, alto `dimension/size-6` |
| Botones | tokens de `Button` |

## Comportamiento técnico

- Máximo 4 números visibles; el resto se sustituye por un ellipsis. Regla: la primera y la última página se muestran siempre.
  - `pageCount ≤ 4`: todos los números (`1 2 3 4`).
  - Página actual entre las 3 primeras: `1 2 3 … 10`.
  - Página actual entre las 3 últimas: `1 … 8 9 10`.
  - Página intermedia: la actual entre dos ellipsis, `1 … 6 … 10`.
- Opciones de `pageSize`: de 10 en 10 desde 10 hasta 150.
- Summary: X = `min(pageSize, totalItems)`. X es el valor del selector `page-size`, así que no cambia en la última página (con 95 registros en páginas de 10, la página 10 muestra "Mostrando 10 de 95").
- Responsive: Por debajo de `screen-md` se oculta el `summary` (y con él el selector `page-size`) y solo quedan `previous`, el número de la página actual y `next`. Por encima de `screen-md`, el componente completo.

## Casos límite

- `pageCount = 1`: `previous` y `next` deshabilitados; solo el número 1.
- `page = 1`: `previous` deshabilitado. `page = pageCount`: `next` deshabilitado.
- `totalItems = 0`: no se muestra la paginación; la tabla o el listado muestra su estado vacío.
- Números de varias cifras: el item mide `dimension/size-9`; comprobar que caben números de 3 cifras.

## Referencias

- Figma: `Pagination` node `142:31`, `Pagination Item` node `142:30`, página `🔗 Pagination` node `142:20`.
- Código y Storybook: pendientes.
- Menú de `page-size`: componente `Dropdown Menu` (node `121:205`, página `🔗 Input Field`) con `showSearch=false` y un `Contextual Menu/Item` por opción en el slot `options`.
