---
name: Pagination
type: component        # component | pattern | template
status: draft          # draft | beta | stable | deprecated
storybook:
last_synced: 2026-11-30
sync: pending-code     # up-to-date | pending-docs | pending-code
---

# Pagination — Estilo

## Anatomía

Contenedor horizontal con las partes repartidas a los extremos (`space-between`) y centradas en vertical. En Paper tiene un ancho fijo de 840 px de muestra; en uso ocupa el ancho de la tabla o listado.

| Parte (capa) | Contenido |
|---|---|
| `summary` | Texto `showing` ("Mostrando") + `page-size` + texto `total` ("de 100"). Visible según `showSummary`. |
| `page-size` | Instancia de `Button` (type=secondary, size=sm), etiqueta "10", icono derecho (chevron hacia abajo). |
| `navigation` | `previous` + `pages` + `next`. |
| `previous` | Instancia de `Button` (type=tertiary, size=md), "Anterior", icono izquierdo (chevron izquierda). |
| `pages` (slot) | Instancias `item` del componente `Pagination Item`. |
| `next` | Instancia de `Button` (type=tertiary, size=md), "Siguiente", icono derecho (chevron derecha). |

**Pieza `Pagination Item`** (publicada porque se inserta en el slot `pages`): cuadrado centrado con una capa `number` (texto) o una capa `icon` (instancia del icono `ellipsis`).

## Variantes

`Pagination Item`:

| Propiedad | Valores | Por defecto |
|---|---|---|
| `type` | `page`, `ellipsis` | `page` |
| `state` | `default`, `hover` | `default` |
| `selected` | `false`, `true` | `false` |
| `number` | Texto | "1" |

Combinaciones existentes: `page`·`default`·`false`, `page`·`hover`·`false`, `page`·`default`·`true`, `ellipsis`·`default`·`false`.

`Pagination`: sin variantes. Propiedades `pages` (slot), `showSummary` (booleana, true) y `↳ total` (texto, "de 100").

## Estados

| Item | Fondo | Contenido |
|---|---|---|
| `page` · `default` | sin fondo | `text-action-primary` |
| `page` · `hover` | `bg-action-secondary-event` | `text-action-primary` |
| `page` · `default` · `selected=true` | `bg-action-primary-small-event` | `text-action-primary-event` |
| `ellipsis` · `default` | sin fondo | icono `ellipsis` |

No existen en Paper: `pressed` y `disabled` del item. El foco no es un estado del item: se dibuja con el componente **Focus Ring** (ver `design/foundations/accessibility.md`). Los estados de `previous`, `next` y `page-size` (incluido `disabled`) son los del `Button`.

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| `summary` | gap | `gap-2` |
| `showing`, `total` | texto | estilo `text-body-sm-regular` |
| `showing`, `total` | color | `text-secondary` |
| `navigation` | gap | `gap-2` |
| `pages` | gap | `gap-1` |
| Item | ancho y alto | `size-8` |
| Item | radio | `rounded-sm` |
| Item `number` | texto | estilo `text-body-sm-semibold` |
| Item `icon` (ellipsis) | alto | `h-4` |
| `page-size`, `previous`, `next` | todo | tokens del `Button` |

## Motion y animaciones

Sin animación propia definida. El cambio de estado del item es inmediato.

## Responsive

Por debajo de `screen-md` se oculta el `summary` (y con él el selector `page-size`) y solo quedan `previous`, el número de la página actual y `next`. Por encima de `screen-md`, el componente completo.

## Referencias

- `design/foundations/spacing.md`, `typography.md`, `color.md`, `shape.md`.
