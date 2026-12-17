---
name: Search
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=153-21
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

Tres propiedades de variante en Figma: `state` = `default` (por defecto) · `focus` · `disabled`; `filled` = `false` (por defecto) · `true`; `open` = `false` (por defecto) · `true`. Combinaciones existentes: `default/false/false`, `default/true/false`, `focus/false/false`, `focus/true/true`, `disabled/false/false`. Un único tamaño. Vacío y relleno se distinguen por el color del texto `value` (`placeholder` = vacío, `base` = relleno).

## Estados

| Estado | Fondo | Borde | Texto `value` | `icon-search` | `icon-clear` | Efecto |
|---|---|---|---|---|---|---|
| `state=default, filled=false, open=false` | `color/background/surface-1` | `color/border/caption` | `color/foreground/placeholder` | `color/foreground/placeholder` | oculto | — |
| `state=default, filled=true, open=false` | `color/background/surface-1` | `color/border/caption` | `color/foreground/base` | `color/foreground/secondary` | `color/foreground/secondary` | — |
| `state=focus, filled=false, open=false` | `color/background/surface-1` | `color/border/action/primary-event` | `color/foreground/placeholder` | `color/foreground/secondary` | `color/foreground/secondary` | effect style `focus/ring` |
| `state=focus, filled=true, open=true` | igual que focus | igual que focus | `color/foreground/base` | `color/foreground/secondary` | `color/foreground/secondary` | `focus/ring` + menú debajo |
| `state=disabled, filled=false, open=false` | `color/background/disabled` | `color/border/caption` | `color/foreground/action/on-disabled` | `color/foreground/action/on-disabled` | oculto | — |

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor / `field` | padding horizontal | `space/level-3` |
| | padding vertical | `space/level-2` |
| | separación entre hijos | `space/level-2` |
| | radio | `border/radius/sm` |
| | grosor de borde | `border/width/sm` |
| Iconos | tamaño | `dimension/size-6` |
| `value` | text style | `body/sm/regular` |
| Raíz en `open` | separación campo–menú | `space/level-1` |
| `menu ↴` | padding / separación | `space/level-2` / `space/level-1` |
| | radio / borde | `border/radius/md` / `border/width/sm` |
| | fondo / borde | `color/background/raised` / `color/border/base` |
| | sombra | effect style `elevation/2` |

## Motion y animaciones

Sin definir en Figma.

## Responsive

El ancho se adapta al contenedor (320 es el ancho de muestra en Figma); alto fijo de una línea.

## Referencias

- Figma: `Search` (node `153:21`); menú `UDL/Dropdown Menu` (node `121:205`).
