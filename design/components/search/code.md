---
name: Search
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=153-21
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# Search — Código (handoff)

## API / props

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `value` | string | texto | `""` | Texto escrito |
| `placeholder` | string | texto | `"Buscar"` | Texto cuando está vacío. **Propuesta, pendiente de validar** |
| `state` | enum | `default`, `focus`, `disabled` | `default` | Solo interacción |
| `filled` | boolean | `true`, `false` | `false` | Derivado de `value` no vacío |
| `open` | boolean | `true`, `false` | `false` | Menú de resultados visible |
| `results` | array | lista de resultados | `[]` | Se pinta en el slot `options` del menú. **Propuesta, pendiente de validar** |
| `ariaLabel` | string | texto | — | Nombre accesible si no hay label visible. **Propuesta, pendiente de validar** |

## Correspondencia Figma ↔ código

| Propiedad en Figma | Prop en código |
|---|---|
| `Search` | `<Search>` |
| `value` (texto) | `value` / `placeholder` |
| `state` = `default` · `focus` · `disabled` | `state` |
| `filled` = `true` · `false` | `filled` (derivado de `value`) |
| `open` = `true` · `false` | `open` |
| `icon-clear` visible si `state=focus` o `filled=true` (nunca en `disabled`) | botón de borrar |
| `menu ↴` → `UDL/Dropdown Menu`, slot `options` | menú interno; `results` |

## Eventos

> **Propuesta, pendiente de validar:** ningún evento existe aún en código.

| Evento | Cuándo |
|---|---|
| `onChange(value)` | Cada carácter escrito o al borrar |
| `onClear()` | Click en el botón de borrar |
| `onSelect(result)` | Click o Enter sobre un resultado |
| `onOpenChange(open)` | Se abre o cierra el menú |

## Composición

- `icon-search` (decorativo, `aria-hidden`), input `value`, botón `icon-clear`, menú (`UDL/Dropdown Menu` sin búsqueda interna).

## Tokens por parte

Ver tabla de `style.md` (sección Tokens y Estados). Resumen: contenedor `space/level-3` / `space/level-2`, gap `space/level-2`, `border/radius/sm`, `border/width/sm`; texto `body/sm/regular`; iconos `dimension/size-6`; separación campo–menú `space/level-1`; foco con effect style `focus/ring`.

## Comportamiento técnico

- `open = true` desde el primer carácter si hay resultados; `open = false` si no hay resultados.
- Resultados dinámicos en cada cambio de `value`; sin estado de carga.
- Botón de borrar visible si `state="focus"` o `filled=true` (y no `disabled`).
- Esc pone `open=false` sin tocar `value`. Seleccionar un resultado pone `open=false` y dispara `onSelect`.
- Texto largo: desplazamiento horizontal nativo del input.

## Casos límite

- Sin resultados: no se abre el menú.
- Pegado de texto: mismo comportamiento que escribir.
- `disabled` con `value`: Figma no tiene esa combinación; se muestra el texto con `color/foreground/action/on-disabled` y sin botón de borrar.

## Referencias

- Figma: `Search` node `153:21`. Código y story: pendientes.
