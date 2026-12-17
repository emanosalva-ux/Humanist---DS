---
name: Badge
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=57-131
storybook:
last_synced: 2026-12-01
sync: pending-code
---

# Badge — Código (handoff)

## API / props

Se exportan `Badge` y `BadgeFilter`.

**Badge**

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `label` | string | — | — | Texto |
| `type` | enum | `filled`, `outline` | `filled` | `outline` para datos neutros |
| `color` | enum | `gray`, `light-blue`, `purple`, `green`, `yellow`, `orange`, `red` | `gray` | Solo con `type="filled"`; con `outline` no se acepta (tipado como unión discriminada) |
| `size` | enum | `sm`, `md` | `sm` | Tamaño del texto |
| `iconLeft` | icono | Lucide | — | Si no se pasa, no se muestra |
| `iconRight` | icono | Lucide | — | Si no se pasa, no se muestra. Decorativo, como el izquierdo |

**BadgeFilter**

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `label` | string | — | — | Filtro y valor |
| `icon` | icono | Lucide | `list-filter` | Icono izquierdo |
| `onRemove` | función | — | — | Quita el filtro |

## Correspondencia Figma ↔ código

| Propiedad en Figma | Prop en código |
|---|---|
| `Badge` | `Badge` |
| `Badge Filter` | `BadgeFilter` |
| `label` | `label` |
| `type` | `type` |
| `color` | `color` |
| `size` | `size` |
| `showIconLeft` + `↳ iconLeft` | `iconLeft` (presente o no) |
| `showIconRight` + `↳ iconRight` | `iconRight` (presente o no) |
| Badge Filter · `showIconLeft` + `↳ iconLeft` | `icon` |
| Badge Filter · `showIconRight` + `↳ iconRight` | `onRemove` |

En Figma los iconos vienen visibles por defecto; en código, por defecto no hay iconos.

## Eventos

| Evento | Cuándo | Datos |
|---|---|---|
| `onRemove` (`BadgeFilter`) | Al pulsar la `x` (click, Enter o Espacio) | — |

`Badge` no emite eventos.

## Composición

- `Badge` > icono izquierdo opcional + texto + icono derecho opcional.
- `BadgeFilter` > icono + texto + botón `x`.
- Varios `BadgeFilter` forman la lista de filtros de `Table/Criteria`.

## Tokens por parte

| Parte | Tokens |
|---|---|
| Contenedor | gap `space/level-1`; padding `space/level-1` / `space/level-2` |
| `filled` | fondo `color/background/accent/<color>`, texto `color/foreground/accent/<color>`, radio `border/radius/full` |
| `outline` | borde `border/width/sm` + `color/border/secondary`, texto `color/foreground/caption-1`, radio `border/radius/sm` |
| `BadgeFilter` | fondo `color/background/accent/gray`, borde `border/width/sm` + `color/border/base`, texto `body/sm/semibold` + `color/foreground/accent/gray`, radio `border/radius/full` |
| Texto | `sm`: `body/xsm/semibold` · `md`: `body/sm/semibold` |
| Iconos | `dimension/size-6` |

## Comportamiento técnico

- `white-space: nowrap`: el texto no hace salto de línea.
- `type="outline"` no lleva `color`: solo existe en gris.
- Área de pulsación de la `x` de `BadgeFilter` ampliada a 24 × 24 px.

## Casos límite

- Texto muy largo: no se trunca en Figma; evitarlo con el contenido.
- `color` con `type="outline"`: error de tipos.

## Referencias

- Figma: badge `57:131`, filtro `273:5025` (página `57:20`).
- Código y Storybook: pendientes.
