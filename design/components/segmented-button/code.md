---
name: Segmented Button
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=73-32
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# Segmented Button — Código (handoff)

## API / props

`SegmentedButton` (contenedor):

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `items` | slot (`children`) | solo `SegmentedButtonItem` | — | Segmentos del control |
| `value` | `string` | id de un item | — | Item seleccionado (controlado) |
| `onChange` | `(value: string) => void` | — | — | Se llama al seleccionar otro item |
| `aria-label` | `string` | — | — | Nombre accesible del grupo |

`SegmentedButtonItem` (pieza interna, no se exporta por separado salvo para componer el slot):

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `value` | `string` | — | — | Identificador del item |
| `label` | `string` | — | "Opción" | Texto siempre visible |
| `showIcon` | `boolean` | `true`, `false` | `true` | Muestra el icono |
| `icon` | icono | iconos del sistema | `folder-closed` | Icono (depende de `showIcon`) |
| `selected` | `boolean` | `true`, `false` | `false` | Si el item está seleccionado |

No hay estados de interacción en Figma: el item solo tiene la variante `selected`.

## Correspondencia Figma ↔ código

| Propiedad en Figma | Prop en código |
|---|---|
| `Segmented Button` | `SegmentedButton` |
| `Segmented Button Item` | `SegmentedButtonItem` (interno) |
| `items` (slot) | `items` / `children` |
| `label` | `label` |
| `showIcon` | `showIcon` |
| `↳ icon` | `icon` |
| `selected=false` | `selected={false}` |
| `selected=true` | `selected={true}` |

## Eventos

- `onChange(value)`: al activar un item no seleccionado (clic, flechas). No se emite al pulsar el ya seleccionado.

## Composición

<!-- Partes internas, slots, qué acepta como hijo -->

- `SegmentedButton` > `items` > `SegmentedButtonItem` × n (idealmente 2–3).
- El slot solo acepta `SegmentedButtonItem`.
- Item: `icon` (opcional) + `label`.

## Tokens por parte

| Parte | Tokens |
|---|---|
| Contenedor | fondo `color/background/surface-2`, padding `space/level-1`, radio `border/radius/md` |
| Slot `items` | gap `space/level-1` |
| Item | padding `space/level-4` horizontal / `space/level-1` vertical, gap `space/level-1`, radio `border/radius/sm` |
| Item seleccionado | fondo `color/background/page`, sombra `elevation/1` |
| `icon` | tamaño `dimension/size-7`, color igual que `label` |
| `label` | `body/sm/semibold`; color `color/text-icon/secondary` (no seleccionado) / `color/text-icon/base` (seleccionado) |

## Comportamiento técnico

<!-- Responsive, texto largo, truncado, carga, errores -->

- Ancho: el contenedor abraza su contenido (hug) y cada segmento se ajusta a su texto e icono. No existe opción de ancho igual para todos.
- Texto largo: no se trunca; el item crece con su etiqueta (en Figma el truncado está desactivado).
- Roving tabindex y navegación con flechas (ver accessibility.md).
- Foco visible: anillo del componente Focus Ring con `:focus-visible` (ver `design/foundations/accessibility.md`).

## Casos límite

- Ningún item seleccionado: no debería darse; si `value` no coincide, seleccionar el primero (pendiente de confirmar).
- Más de 3 items: se permite, pero no se recomienda.
- Solo icono: fuera de alcance; será otro componente.

## Referencias

<!-- Ruta del código, story de Storybook, frame de Figma -->

- Figma: contenedor `73:32`, item `73:31`.
- Código y Storybook: pendientes.
