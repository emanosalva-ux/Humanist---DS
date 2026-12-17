---
name: Checkbox
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=108-20
storybook:
last_synced: 2026-12-16
sync: pending-code
---

# Checkbox — Código (handoff)

## API / props

Se exportan `Checkbox` (casilla sola), `CheckboxItem` (casilla + texto) y `CheckboxGroup`. A diferencia de Radio Button, la casilla es pública porque `Table` la usa sin texto.

**Checkbox**

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `checked` | boolean \| `"indeterminate"` | `true`, `false`, `"indeterminate"` | `false` | Estado de la casilla (controlado) |
| `defaultChecked` | boolean | — | `false` | Estado inicial (no controlado) |
| `disabled` | boolean | — | `false` | Deshabilita la casilla (`state=disabled` en Figma) |
| `name` | string | — | — | Nombre del input |
| `value` | string | — | — | Valor enviado con el formulario |
| `aria-label` | string | — | — | Obligatorio si no hay texto visible (tablas) |

**CheckboxItem**: las props de `Checkbox` más:

| Prop | Tipo | Por defecto | Descripción |
|---|---|---|---|
| `label` | string | "Opción" (Figma) | Texto de la opción |

**CheckboxGroup**

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `label` | string | — | — | Etiqueta del grupo (`<legend>`) |
| `name` | string | — | — | Nombre compartido de los inputs |
| `value` | string[] | — | — | Valores marcados (controlado) |
| `defaultValue` | string[] | — | `[]` | Valores marcados al inicio (no controlado) |
| `showMandatory` | boolean | `true`, `false` | `true` | Muestra el "*" y marca el grupo como obligatorio |
| `showInfo` | boolean | `true`, `false` | `true` | Muestra el icono `info` junto a la etiqueta |
| `children` | node | Solo `CheckboxItem` | — | Opciones (slot `items`) |

## Correspondencia Figma ↔ código

| Propiedad en Figma | Prop en código |
|---|---|
| `Checkbox` | `Checkbox` |
| `Checkbox Item` | `CheckboxItem` |
| `Checkbox Group` | `CheckboxGroup` |
| Casilla · `checked=false` / `true` / `indeterminate` | `checked={false}` / `checked={true}` / `checked="indeterminate"` |
| Casilla · `state=default` / `disabled` | `disabled={false}` / `disabled={true}` |
| Opción · `label` | `label` |
| Opción · `state` | `disabled` |
| Opción · instancia anidada `checkbox` · `checked` | `checked` (en el grupo, derivado de `value`) |
| Grupo · `label` | `label` |
| Grupo · `showMandatory` | `showMandatory` |
| Grupo · `showInfo` | `showInfo` |
| Grupo · slot `items` | `children` |

## Eventos

| Evento | Cuándo | Datos |
|---|---|---|
| `onCheckedChange` (`Checkbox`, `CheckboxItem`) | Al marcar o desmarcar | Nuevo `checked` (`true` / `false`) |
| `onChange` (`CheckboxGroup`) | Al marcar o desmarcar una opción | Array de `value` marcados |

## Composición

- `CheckboxGroup` > fila de etiqueta (`label`, `mandatory`, `info`) > lista de `CheckboxItem`.
- `CheckboxItem` > `Checkbox` + texto.
- Los hijos del grupo solo pueden ser `CheckboxItem` (en Figma el slot tiene `Checkbox Item` como único valor preferido).
- `Table` usa `Checkbox` sin texto en `_Table Cell` `type=select-header` y `type=select` (ver [Table](../table/code.md)).
- Solo disposición vertical.

## Tokens por parte

| Parte | Tokens |
|---|---|
| Casilla | `dimension/size-6`, `border/radius/xsm` |
| Casilla `false` | fondo `color/background/page`, borde `color/border/accent/primary` + `border/width/sm` |
| Casilla `true` / `indeterminate` | fondo `color/background/action/base-solid`, sin borde |
| Icono | `check` / `minus`, `dimension/size-5`, trazo `icon/base`, `color/foreground/action/on-base` |
| Casilla disabled | `opacity/disabled` |
| Opción | gap `space/level-2`; texto `body/sm/regular` + `color/foreground/base` (disabled: `color/foreground/action/disabled`) |
| Grupo | gap `space/level-2`; fila de etiqueta gap `space/level-1`; `label` `body/sm/bold` + `color/foreground/base`; "*" `body/sm/bold` + `color/foreground/accent/red`; `info` `dimension/size-6`; `items` gap `space/level-2` |

## Comportamiento técnico

- Usar inputs nativos `type="checkbox"` dentro de `<fieldset>`/`<legend>`.
- `indeterminate` no es un atributo HTML: se asigna `input.indeterminate = true` desde JavaScript y se refleja en `aria-checked="mixed"` si se usa `role="checkbox"`.
- Al pulsar una casilla `indeterminate`, pasa a `true` y emite `onCheckedChange(true)`.
- Toda la opción (casilla y texto) es clicable mediante `<label>`.
- Texto largo: salto de línea, sin truncar; la casilla se alinea con la primera línea.
- Foco visible con el anillo del componente Focus Ring (`:focus-visible`).

## Casos límite

- Grupo sin ninguna opción marcada: permitido.
- Opción excluyente ("Ninguna"): el componente no la gestiona; la pantalla desmarca las demás al marcarla.
- Todas las opciones deshabilitadas: el grupo no recibe foco.
- `Checkbox` sin `label` ni `aria-label`: no permitido.

## Por confirmar en Figma

1. **Sin estado de error:** `Checkbox Group` no tiene `validation` ni `helper`, a diferencia de Radio Button Group. Decidir si se añaden para grupos obligatorios.
2. **Nombre de capa:** la fila de etiqueta del grupo se llama `Frame 1`; en Radio Button se llama `label`.
3. **Texto sin salto de línea:** el `label` de la opción está en ancho automático y no hace salto de línea dentro del slot.

## Referencias

- Figma: `Checkbox` `108:39` (variantes `108:25` a `108:36`), `Checkbox Item` `108:46`, `Checkbox Group` `108:47` (página `108:20`).
- Código y story: pendientes.
