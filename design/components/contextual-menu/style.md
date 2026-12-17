---
name: Contextual Menu
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=112-79
storybook:
last_synced: 2026-12-11
sync: pending-code
---

# Contextual Menu — Estilo

## Anatomía

### Contextual Menu (`112:79`)

Contenedor vertical de ancho fijo `dimension/size-37` (240 px) y alto ajustado al contenido.

| Capa | Descripción | Tokens |
|---|---|---|
| Raíz | Contenedor del menú | Padding `space/level-2` · radio `border/radius/md` · relleno `color/background/raised` · borde `color/border/caption` de `border/width/sm` |
| Raíz | Sombra | Dos sombras: `color/subtle` (blur `blur/2`, offset `offset/2`) y `color/default` (blur `blur/16`, spread `spread/-4`, offset `offset/8`) |
| `options` (slot) | Lista de `Contextual Menu Item`. Gap `space/level-1` | — |

### Contextual Menu Item (`112:77`)

Fila horizontal, 240 px de ancho en la variante, alto ajustado. Hijos: `icon left`, `label`, `hotkey`, `icon right`.

| Capa | Descripción | Tokens |
|---|---|---|
| Contenedor | Padding y gap `space/level-2` · radio `border/radius/sm` | — |
| `icon left` / `icon right` | Iconos de 20 px | `dimension/size-7` |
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
| `option` | Sin relleno · texto `color/foreground/base` | Relleno `color/background/action/secondary-event` | Contenedor con `opacity/disabled` |
| `destructive` | Texto `color/foreground/action/destructive` | Relleno `color/background/action/secondary-event` | Contenedor con `opacity/disabled` |
| `heading` | Texto `color/foreground/heading`, `typography/weight/bold` | — | — |
| `separator` | `Divider` horizontal `sm` | — | — |
| `scroll-up` / `scroll-down` | Icono | — | — |

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| Menú | Relleno | `color/background/raised` |
| Menú | Borde | `color/border/caption` · `border/width/sm` |
| Menú | Radio / padding | `border/radius/md` · `space/level-2` |
| Menú | Ancho | `dimension/size-37` |
| Menú | Sombras | `color/subtle` + `blur/2` + `offset/2`; `color/default` + `blur/16` + `spread/-4` + `offset/8` |
| Slot `options` | Gap | `space/level-1` |
| Item | Padding / gap | `space/level-2` |
| Item | Radio | `border/radius/sm` |
| Item hover | Relleno | `color/background/action/secondary-event` |
| Item disabled | Opacidad | `opacity/disabled` |
| `label` `option` | Color | `color/foreground/base` |
| `label` `destructive` | Color | `color/foreground/action/destructive` |
| `label` `heading` | Color | `color/foreground/heading` |
| `hotkey` | Color (`default` y `hover`) | `color/foreground/caption-2` |
| `hotkey` | Color (`disabled`) | `color/foreground/secondary` |
| `hotkey` `destructive` | Color | `color/foreground/action/destructive` |
| Iconos | Tamaño | `dimension/size-7` |
| `separator` | Padding vertical | `space/level-1` |
| `scroll-*` | Padding | `space/level-1` vertical · `space/level-2` horizontal |

## Motion y animaciones

Sin definir. Pendiente decidir si la apertura y el cierre del menú llevan transición (tokens de `design/foundations/motion.md`).

## Responsive

Ancho fijo de 240 px. El comportamiento en móvil (por ejemplo, como hoja inferior) está pendiente.

## Referencias

- Figma: `Contextual Menu` `112:79`, `Contextual Menu Item` `112:77` (página `112:21`).
