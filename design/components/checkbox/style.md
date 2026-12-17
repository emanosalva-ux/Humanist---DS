---
name: Checkbox
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=108-20
storybook:
last_synced: 2026-12-16
sync: pending-code
---

# Checkbox — Estilo

## Anatomía

**Casilla** (`Checkbox`): cuadrado de `dimension/size-6` (16 px), radio `border/radius/xsm` (4 px), contenido centrado.

| Capa | Qué es | Visible |
|---|---|---|
| Contenedor | Fondo y borde de la casilla | Siempre |
| `icon` | Icono `check` (marcada) o `minus` (parcial), de `dimension/size-5` (12 px) | Solo con `checked=true` o `checked=indeterminate` |

**Opción** (`Checkbox Item`): auto layout horizontal, gap `space/level-2`, alineado al centro.

| Capa | Qué es |
|---|---|
| `checkbox` | Instancia de `Checkbox` |
| `label` | Texto de la opción (propiedad `label`) |

**Grupo** (`Checkbox Group`): auto layout vertical, gap `space/level-2` entre la fila de etiqueta y las opciones.

| Capa | Qué es | Visible |
|---|---|---|
| Fila de etiqueta (`Frame 1`) | Fila horizontal con `label`, `mandatory` e `info`, gap `space/level-1` | Siempre |
| `label` | Etiqueta del grupo | Siempre |
| `mandatory` | Asterisco "*" | Propiedad `showMandatory` |
| `info` | Instancia del icono `info` | Propiedad `showInfo` |
| `items` (slot) | Opciones, en vertical con gap `space/level-2`, ancho fill. Solo admite `Checkbox Item` | Siempre |

## Variantes

| Pieza | Propiedad | Valores | Por defecto |
|---|---|---|---|
| Casilla | `checked` | `false`, `true`, `indeterminate` | `false` |
| Casilla | `state` | `default`, `disabled` | `default` |
| Opción | `state` | `default`, `disabled` | `default` |
| Opción | `label` (texto) | — | "Opción" |
| Grupo | `label` (texto) | — | "Etiqueta del grupo" |
| Grupo | `showMandatory`, `showInfo` | `true`, `false` | `true` |

6 variantes de casilla y 2 de opción. Solo existe versión vertical. No hay tamaños. La opción no expone `checked`: se cambia en la instancia anidada `checkbox`.

## Estados

No hay estados de hover ni pressed. El foco no es un estado del componente: se dibuja con el componente **Focus Ring** (ver `design/foundations/accessibility.md`).

**Casilla**

| Variante | Fondo | Borde | Icono |
|---|---|---|---|
| `checked=false` | `color/background/page` | `color/border/accent/primary`, `border/width/sm` | — |
| `checked=true` | `color/background/action/base-solid` | Sin borde | `check` · `color/foreground/action/on-base` |
| `checked=indeterminate` | `color/background/action/base-solid` | Sin borde | `minus` · `color/foreground/action/on-base` |
| `state=disabled` | Igual que su variante | Igual | Igual; toda la casilla con `opacity/disabled` |

**Opción**

| Estado | Texto | Casilla |
|---|---|---|
| `default` | `color/foreground/base` | `state=default` |
| `disabled` | `color/foreground/action/disabled` | `state=disabled` |

## Tokens

| Pieza / parte | Propiedad | Token |
|---|---|---|
| Casilla | Tamaño | `dimension/size-6` |
| Casilla | Radio | `border/radius/xsm` |
| Casilla `false` | Fondo / borde | `color/background/page` · `color/border/accent/primary` · `border/width/sm` |
| Casilla `true` / `indeterminate` | Fondo | `color/background/action/base-solid` |
| Casilla · `icon` | Tamaño / trazo / color | `dimension/size-5` · `icon/base` · `color/foreground/action/on-base` |
| Casilla disabled | Opacidad | `opacity/disabled` |
| Opción | Gap | `space/level-2` |
| Opción · `label` | Estilo / color | `body/sm/regular` · `color/foreground/base` · disabled: `color/foreground/action/disabled` |
| Grupo | Gap vertical | `space/level-2` |
| Grupo · fila de etiqueta | Gap | `space/level-1` |
| Grupo · `label` | Estilo / color | `body/sm/bold` · `color/foreground/base` |
| Grupo · `mandatory` | Estilo / color | `body/sm/bold` · `color/foreground/accent/red` |
| Grupo · `info` | Tamaño | `dimension/size-6` |
| Grupo · `items` | Gap | `space/level-2` |

## Motion y animaciones

Sin animaciones definidas en Figma.

## Responsive

- El grupo ajusta su ancho al contenido; las opciones ocupan todo el ancho del slot.
- El texto de la opción está en ancho automático en Figma, así que no hace salto de línea. En código debe hacer salto de línea con la casilla alineada a la primera línea (ver [Código](code.md#comportamiento-técnico)).

## Referencias

- Figma: `Checkbox` `108:39`, `Checkbox Item` `108:46`, `Checkbox Group` `108:47`.
- `design/foundations/spacing.md`, `typography.md`, `color.md`, `shape.md`, `iconography.md`.
