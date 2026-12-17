---
name: Contextual Menu
type: component
status: draft
storybook:
last_synced: 2026-12-11
sync: pending-code
---

# Contextual Menu — Estilo

## Anatomía

### Contextual Menu

Contenedor vertical de ancho fijo `w-60` (240 px) y alto ajustado al contenido.

| Capa | Descripción | Tokens |
|---|---|---|
| Raíz | Contenedor del menú | Padding `p-2` · radio `rounded-md` · relleno `bg-raised` · borde `border-caption` de `border-sm` |
| Raíz | Sombra | `shadow-elevation-2`: dos sombras, `--shadow-subtle` (blur 2, offset 2) y `--shadow-default` (blur 16, spread -4, offset 8) |
| `options` (slot) | Lista de `Contextual Menu Item`. Gap `gap-1` | — |

### Contextual Menu Item

Fila horizontal, 240 px de ancho en la variante, alto ajustado. Hijos: `icon left`, `label`, `hotkey`, `icon right`.

| Capa | Descripción | Tokens |
|---|---|---|
| Contenedor | Padding y `gap-2` · radio `rounded-sm` | — |
| `icon left` / `icon right` | Iconos de 20 px | `size-5` |
| `label` | Ocupa el espacio disponible | Tipografía `typography/size/sm`, `line-height/sm`, `weight/regular` |
| `hotkey` | Atajo, alineado a la derecha | `typography/weight/medium` |

## Variantes

### Contextual Menu Item

| Propiedad | Tipo | Valores | Por defecto |
|---|---|---|---|
| `type` | Variante | `option` · `destructive` · `heading` · `separator` · `scroll-up` · `scroll-down` | `option` |
| `state` | Variante | `default` · `hover` · `disabled` | `default` |
| `label` | Texto | — | "Label" |
| `showIconLeft` · `iconLeft` | Booleana · intercambio | — | `true` |
| `showIconRight` · `iconRight` | Booleana · intercambio | — | `true` |
| `showHotkey` · `hotkey` | Booleana · texto | — | `true` · "⇧⌘A" |
| `showIndent` | Booleana | — | `false` |

10 variantes: `option` y `destructive` tienen `default`, `hover` y `disabled`; `heading`, `separator`, `scroll-up` y `scroll-down` solo `default`, porque no son interactivos.

### Contextual Menu

Una sola propiedad: el slot `options`.

## Estados

| `type` | `default` | `hover` | `disabled` |
|---|---|---|---|
| `option` | Sin relleno · texto `text-default` | Relleno `bg-action-secondary-event` | Contenedor con `opacity-disabled` |
| `destructive` | Texto `text-action-destructive` | Relleno `bg-action-secondary-event` | Contenedor con `opacity-disabled` |
| `heading` | Texto `text-heading`, `typography/weight/bold` | — | — |
| `separator` | `Divider` horizontal `sm` | — | — |
| `scroll-up` / `scroll-down` | Icono | — | — |

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| Menú | Relleno | `bg-raised` |
| Menú | Borde | `border-caption` · `border-sm` |
| Menú | Radio / padding | `rounded-md` · `p-2` |
| Menú | Ancho | `w-60` |
| Menú | Sombras | `shadow-elevation-2` (`--shadow-subtle` + blur 2 + offset 2; `--shadow-default` + blur 16 + spread -4 + offset 8) |
| Slot `options` | Gap | `gap-1` |
| Item | Padding / gap | `p-2` / `gap-2` |
| Item | Radio | `rounded-sm` |
| Item hover | Relleno | `bg-action-secondary-event` |
| Item disabled | Opacidad | `opacity-disabled` |
| `label` `option` | Color | `text-default` |
| `label` `destructive` | Color | `text-action-destructive` |
| `label` `heading` | Color | `text-heading` |
| `hotkey` | Color (`default` y `hover`) | `text-caption-2` |
| `hotkey` | Color (`disabled`) | `text-secondary` |
| `hotkey` `destructive` | Color | `text-action-destructive` |
| Iconos | Tamaño | `size-5` |
| `separator` | Padding vertical | `py-1` |
| `scroll-*` | Padding | `py-1` vertical · `px-2` horizontal |

## Motion y animaciones

Sin definir. Pendiente decidir si la apertura y el cierre del menú llevan transición (tokens de `design/foundations/motion.md`).

## Responsive

Ancho fijo de 240 px. El comportamiento en móvil (por ejemplo, como hoja inferior) está pendiente.
