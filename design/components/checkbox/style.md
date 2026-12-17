---
name: Checkbox
type: component
status: draft
storybook:
last_synced: 2026-12-16
sync: pending-code
---

# Checkbox — Estilo

## Anatomía

**Casilla** (`Checkbox`): cuadrado de `size-4` (16 px), radio `rounded-xsm` (4 px), contenido centrado.

| Capa | Qué es | Visible |
|---|---|---|
| Contenedor | Fondo y borde de la casilla | Siempre |
| `icon` | Icono `check` (marcada) o `minus` (parcial), de `size-3` (12 px) | Solo con `checked=true` o `checked=indeterminate` |

**Opción** (`Checkbox Item`): auto layout horizontal, `gap-2`, alineado al centro.

| Capa | Qué es |
|---|---|
| `checkbox` | Instancia de `Checkbox` |
| `label` | Texto de la opción (propiedad `label`) |

**Grupo** (`Checkbox Group`): auto layout vertical, `gap-2` entre la fila de etiqueta y las opciones.

| Capa | Qué es | Visible |
|---|---|---|
| Fila de etiqueta (`Frame 1`) | Fila horizontal con `label`, `mandatory` e `info`, `gap-1` | Siempre |
| `label` | Etiqueta del grupo | Siempre |
| `mandatory` | Asterisco "*" | Propiedad `showMandatory` |
| `info` | Instancia del icono `info` | Propiedad `showInfo` |
| `items` (slot) | Opciones, en vertical con `gap-2`, ancho fill. Solo admite `Checkbox Item` | Siempre |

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
| `checked=false` | `bg-page` | `border-accent-primary`, `border-sm` | — |
| `checked=true` | `bg-action-base-solid` | Sin borde | `check` · `text-action-on-base` |
| `checked=indeterminate` | `bg-action-base-solid` | Sin borde | `minus` · `text-action-on-base` |
| `state=disabled` | Igual que su variante | Igual | Igual; toda la casilla con `opacity-disabled` |

**Opción**

| Estado | Texto | Casilla |
|---|---|---|
| `default` | `text-default` | `state=default` |
| `disabled` | `text-action-disabled` | `state=disabled` |

## Tokens

| Pieza / parte | Propiedad | Token |
|---|---|---|
| Casilla | Tamaño | `size-4` |
| Casilla | Radio | `rounded-xsm` |
| Casilla `false` | Fondo / borde | `bg-page` · `border-accent-primary` · `border-sm` |
| Casilla `true` / `indeterminate` | Fondo | `bg-action-base-solid` |
| Casilla · `icon` | Tamaño / trazo / color | `size-3` · `stroke-icon` · `text-action-on-base` |
| Casilla disabled | Opacidad | `opacity-disabled` |
| Opción | Gap | `gap-2` |
| Opción · `label` | Estilo / color | `text-body-sm-regular` · `text-default` · disabled: `text-action-disabled` |
| Grupo | Gap vertical | `gap-2` |
| Grupo · fila de etiqueta | Gap | `gap-1` |
| Grupo · `label` | Estilo / color | `text-body-sm-bold` · `text-default` |
| Grupo · `mandatory` | Estilo / color | `text-body-sm-bold` · `text-accent-red` |
| Grupo · `info` | Tamaño | `size-4` |
| Grupo · `items` | Gap | `gap-2` |

## Motion y animaciones

Sin animaciones definidas en Paper.

## Responsive

- El grupo ajusta su ancho al contenido; las opciones ocupan todo el ancho del slot.
- El texto de la opción está en ancho automático en Paper, así que no hace salto de línea. En código debe hacer salto de línea con la casilla alineada a la primera línea (ver [Código](code.md#comportamiento-técnico)).

## Referencias

- `design/foundations/spacing.md`, `typography.md`, `color.md`, `shape.md`, `iconography.md`.
