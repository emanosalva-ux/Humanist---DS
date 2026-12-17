---
name: Radio Button
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=150-72
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# Radio Button — Código (handoff)

## API / props

Se exporta `RadioButtonGroup` (público) y `RadioButtonItem` (hijo del slot). El control (`_RadioButtonControl`) es interno y no se exporta.

**RadioButtonGroup**

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `label` | string | — | — | Etiqueta del grupo (`<legend>`) |
| `name` | string | — | — | Nombre compartido de los inputs |
| `value` | string | — | — | Valor seleccionado (controlado) |
| `defaultValue` | string | — | — | Valor inicial (no controlado) |
| `showMandatory` | boolean | `true`, `false` | `true` | Muestra el "*" y marca el grupo como obligatorio |
| `showInfo` | boolean | `true`, `false` | `true` | Muestra el icono `info` junto a la etiqueta |
| `validation` | enum | `none`, `error` | `none` | Resultado de validación |
| `helper` | string | — | — | Texto de ayuda; solo se muestra con `validation="error"` |
| `children` | node | Solo `RadioButtonItem` | — | Opciones (slot `items`) |

**RadioButtonItem**

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `label` | string | — | "Opción" (Figma) | Texto de la opción |
| `value` | string | — | — | Valor de la opción |
| `state` | enum | `default`, `disabled` | `default` | Estado de interacción |

`checked` no es prop de `RadioButtonItem`: la selección la gestiona el grupo con `value`. En Figma la opción tampoco expone `checked` porque vive dentro de un slot; se cambia en la instancia anidada `radio`.

**_RadioButtonControl** (interno): `checked` (`true`/`false`), `state` (`default`/`disabled`).

## Correspondencia Figma ↔ código

| Propiedad en Figma | Prop en código |
|---|---|
| `Radio Button Group` | `RadioButtonGroup` |
| `Radio Button Item` | `RadioButtonItem` |
| `_Radio Button Control` | `_RadioButtonControl` (interno) |
| Grupo · `label` | `label` |
| Grupo · `helper` | `helper` |
| Grupo · `showMandatory` | `showMandatory` |
| Grupo · `showInfo` | `showInfo` |
| Grupo · `validation=none` / `validation=error` | `validation="none"` / `validation="error"` |
| Grupo · slot `items` | `children` |
| Opción · `label` | `label` |
| Opción · `state` | `state` |
| Control · `checked` | `checked` (derivado de `value` del grupo) |
| Control · `state` | `state` |

## Eventos

| Evento | Cuándo | Datos |
|---|---|---|
| `onChange` (grupo) | Al seleccionar una opción distinta | `value` de la opción |

## Composición

- `RadioButtonGroup` > fila de etiqueta (`label`, `mandatory`, `info`) > lista de `RadioButtonItem` > `helper`.
- `RadioButtonItem` > `_RadioButtonControl` + texto.
- Los hijos solo pueden ser `RadioButtonItem` (en Figma el slot tiene `allowPreferredValuesOnly` con la opción como único valor).
- Solo disposición vertical.

## Tokens por parte

| Parte | Tokens |
|---|---|
| Grupo | gap `space/level-2` |
| Fila de etiqueta | gap `space/level-1`; texto `body/sm/bold` + `color/foreground/base`; "*" `body/sm/bold` + `color/foreground/accent/red`; `info` alto `dimension/size-6` |
| Lista de opciones | gap `space/level-2` |
| Helper | `body/xsm/medium` + `color/foreground/feedback/error` |
| Opción | gap `space/level-2`; texto `body/sm/regular` + `color/foreground/base` (disabled: `color/foreground/action/disabled`) |
| Control | `dimension/size-6`, `border/radius/full`, `border/width/sm`, fondo `color/background/page`, borde `color/border/accent/primary` |
| Punto | `dimension/size-4`, `color/background/action/base-solid` |
| Control disabled | `opacity/disabled` |

## Comportamiento técnico

- Usar inputs nativos `type="radio"` dentro de `<fieldset>`/`<legend>`.
- Toda la opción (control y texto) es clicable mediante `<label>`.
- `validation="error"`: `aria-invalid="true"` y `aria-describedby` al `helper`. Los radios no cambian de color.
- Texto largo: salto de línea, sin truncar.
- Foco visible con el anillo del componente Focus Ring (`:focus-visible`).

## Casos límite

- Ninguna opción seleccionada al inicio: permitido; el foco de Tab va a la primera opción.
- Todas las opciones deshabilitadas: el grupo no recibe foco.
- `validation="error"` sin `helper`: no se muestra texto; evitarlo.

## Referencias

- Figma: grupo `150:72`, opción `150:45`, control `150:38` (página `150:31`).
- Código y story: pendientes.
