---
name: Search
type: component
status: draft
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# Search — Estilo

## Anatomía

| Capa | Qué es | Notas |
|---|---|---|
| contenedor (raíz de la variante; `field` en `open`) | Auto layout horizontal, ancho 320 por defecto, alto 36 | En `open` la raíz es vertical y contiene `field` + `menu ↴` |
| `icon-search` | Instancia del icono `search` | Siempre visible |
| `value` | Texto (placeholder o valor) | Propiedad de texto `value` |
| `icon-clear` | Instancia del icono `x` | Visible si `state=focus` o `filled=true`; nunca en `disabled` |
| `menu ↴` (solo `open`) | Instancia anidada de `UDL/Dropdown Menu` | `show search = false`; slot `options` con los resultados |

## Variantes

Tres propiedades de variante en Paper: `state` = `default` (por defecto) · `focus` · `disabled`; `filled` = `false` (por defecto) · `true`; `open` = `false` (por defecto) · `true`. Combinaciones existentes: `default/false/false`, `default/true/false`, `focus/false/false`, `focus/true/true`, `disabled/false/false`. Un único tamaño. Vacío y relleno se distinguen por el color del texto `value` (`placeholder` = vacío, `base` = relleno).

## Estados

| Estado | Fondo | Borde | Texto `value` | `icon-search` | `icon-clear` | Efecto |
|---|---|---|---|---|---|---|
| `state=default, filled=false, open=false` | `bg-surface-1` | `border-caption` | `text-placeholder` | `text-placeholder` | oculto | — |
| `state=default, filled=true, open=false` | `bg-surface-1` | `border-caption` | `text-default` | `text-secondary` | `text-secondary` | — |
| `state=focus, filled=false, open=false` | `bg-surface-1` | `border-action-primary-event` | `text-placeholder` | `text-secondary` | `text-secondary` | effect style `shadow-focus-ring` |
| `state=focus, filled=true, open=true` | igual que focus | igual que focus | `text-default` | `text-secondary` | `text-secondary` | `shadow-focus-ring` + menú debajo |
| `state=disabled, filled=false, open=false` | `bg-disabled` | `border-caption` | `text-action-on-disabled` | `text-action-on-disabled` | oculto | — |

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor / `field` | padding horizontal | `px-3` |
| | padding vertical | `py-2` |
| | separación entre hijos | `gap-2` |
| | radio | `rounded-sm` |
| | grosor de borde | `border-sm` |
| Iconos | tamaño | `size-4` |
| `value` | text style | `text-body-sm-regular` |
| Raíz en `open` | separación campo–menú | `gap-1` |
| `menu ↴` | padding / separación | `p-2` / `gap-1` |
| | radio / borde | `rounded-md` / `border-sm` |
| | fondo / borde | `bg-raised` / `border-base` |
| | sombra | effect style `shadow-elevation-2` |

## Motion y animaciones

Sin definir en Paper.

## Responsive

El ancho se adapta al contenedor (320 es el ancho de muestra en Paper); alto fijo de una línea.
