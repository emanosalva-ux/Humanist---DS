---
name: Pagination
type: component        # component | pattern | template
status: draft          # draft | beta | stable | deprecated
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=142-31
storybook:
last_synced: 2026-11-30
sync: pending-code     # up-to-date | pending-docs | pending-code
---

# Pagination — Estilo

## Anatomía

Contenedor horizontal con las partes repartidas a los extremos (`space-between`) y centradas en vertical. En Figma tiene un ancho fijo de 840 px de muestra; en uso ocupa el ancho de la tabla o listado.

| Parte (capa) | Contenido |
|---|---|
| `summary` | Texto `showing` ("Mostrando") + `page-size` + texto `total` ("de 100"). Visible según `showSummary`. |
| `page-size` | Instancia de `Button` (type=secondary, size=sm), etiqueta "10", icono derecho (chevron hacia abajo). |
| `navigation` | `previous` + `pages` + `next`. |
| `previous` | Instancia de `Button` (type=tertiary, size=md), "Anterior", icono izquierdo (chevron izquierda). |
| `pages` (slot) | Instancias `item` del componente `Pagination Item`. |
| `next` | Instancia de `Button` (type=tertiary, size=md), "Siguiente", icono derecho (chevron derecha). |

**Pieza `Pagination Item`** (node `142:30`, publicada porque se inserta en el slot `pages`): cuadrado centrado con una capa `number` (texto) o una capa `icon` (instancia del icono `ellipsis`).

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
| `page` · `default` | sin fondo | `color/foreground/action/primary` |
| `page` · `hover` | `color/background/action/secondary-event` | `color/foreground/action/primary` |
| `page` · `default` · `selected=true` | `color/background/action/primary-small-event` | `color/foreground/action/primary-event` |
| `ellipsis` · `default` | sin fondo | icono `ellipsis` |

No existen en Figma: `pressed` y `disabled` del item. El foco no es un estado del item: se dibuja con el componente **Focus Ring** (ver `design/foundations/accessibility.md`). Los estados de `previous`, `next` y `page-size` (incluido `disabled`) son los del `Button`.

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| `summary` | gap | `space/level-2` |
| `showing`, `total` | texto | estilo `body/sm/regular` |
| `showing`, `total` | color | `color/foreground/secondary` |
| `navigation` | gap | `space/level-2` |
| `pages` | gap | `space/level-1` |
| Item | ancho y alto | `dimension/size-9` |
| Item | radio | `border/radius/sm` |
| Item `number` | texto | estilo `body/sm/semibold` |
| Item `icon` (ellipsis) | alto | `dimension/size-6` |
| `page-size`, `previous`, `next` | todo | tokens del `Button` |

## Motion y animaciones

Sin animación propia definida. El cambio de estado del item es inmediato.

## Responsive

Por debajo de `screen-md` se oculta el `summary` (y con él el selector `page-size`) y solo quedan `previous`, el número de la página actual y `next`. Por encima de `screen-md`, el componente completo.

## Referencias

- Figma: `Pagination` node `142:31`; `Pagination Item` node `142:30`.
- `design/foundations/spacing.md`, `typography.md`, `color.md`, `shape.md`.
