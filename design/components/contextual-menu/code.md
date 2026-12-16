---
name: Contextual Menu
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=112-79
storybook:
last_synced: 2026-12-11
sync: pending-code
---

# Contextual Menu — Código (handoff)

## API / props

Las props de las variantes salen de Figma. Las de datos y eventos son **propuestas**, pendientes de validar con el desarrollador.

### ContextualMenu

| Prop | Tipo | Por defecto | Descripción |
|---|---|---|---|
| `items` | `Array<MenuItem>` | — | Elementos del menú (slot `options`) |
| `open` | boolean | `false` | Visible o no |
| `onOpenChange` | `(open: boolean) => void` | — | Apertura y cierre |
| `anchor` | elemento | — | Botón que lo abre |
| `placement` | string | `bottom-end` | Posición respecto al disparador |

### MenuItem

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `type` | string | `option`, `destructive`, `heading`, `separator` | `option` | `scroll-up` y `scroll-down` los genera el menú cuando hay desbordamiento |
| `label` | string | — | — | Texto |
| `iconLeft`, `iconRight` | icono | — | — | Iconos opcionales |
| `hotkey` | string | — | — | Atajo mostrado |
| `indent` | boolean | — | `false` | Sangría (`showIndent`) |
| `disabled` | boolean | — | `false` | Equivale a `state=disabled` |
| `onSelect` | `() => void` | — | — | Al elegir la opción |

## Correspondencia Figma ↔ código

| Propiedad en Figma | Prop en código |
|---|---|
| `Contextual Menu` · slot `options` | `items` |
| `Contextual Menu Item` · `type` | `type` |
| `state=default` / `hover` / `disabled` | Por defecto / interacción (`:hover`) / `disabled` |
| `label` | `label` |
| `showIconLeft` + `iconLeft` | `iconLeft` (se muestra si se pasa) |
| `showIconRight` + `iconRight` | `iconRight` |
| `showHotkey` + `hotkey` | `hotkey` |
| `showIndent` | `indent` |

## Eventos

| Evento | Cuándo | Datos |
|---|---|---|
| `onSelect` (del item) | Al elegir una opción | — |
| `onOpenChange` | Se abre o se cierra | `open` |

## Composición

- `ContextualMenu` > `ContextualMenuItem`[]. El `separator` incluye `Divider` `horizontal` `sm`.
- Se abre desde un `Icon Button` (`ellipsis`) en filas de `Table`.
- Los items de un menú de tabla los define el módulo; el `Table` pasa el registro a `onSelect`.

## Tokens por parte

Ver [Estilo](style.md#tokens).

## Comportamiento técnico

- Se renderiza en un portal sobre el resto del contenido.
- Se cierra al elegir una opción, al pulsar fuera y con Esc.
- Los items `heading` y `separator` no son elegibles ni reciben foco.
- Si el alto no cabe en la ventana, se activan `scroll-up` y `scroll-down`.
- En una fila de `Table`: el menú recibe el registro de la fila; las opciones se calculan con él (por ejemplo, "Activar" o "Desactivar" según el estado).

## Casos límite

- Menú con un solo item: no usar menú; usar un botón.
- Todos los items deshabilitados: el disparador debe deshabilitarse en lugar de abrir un menú vacío.
- Labels largos: hacen salto de línea, no se truncan.
- Menú cerca del borde de la pantalla: se reposiciona (voltea o desplaza).

## Por confirmar en Figma

1. `Contextual Menu` tiene en Figma un solo componente con slot, sin variantes, y la página no tiene descripción.
2. Faltan `hover` y `disabled` para `heading`, `separator` y `scroll-*`; es coherente porque no son interactivos, confirmar que es intencional.
3. En HIS EP-02 hay otro menú de fila (`4086:3466`, "Menú contextual/Fila") con "Editar" y "Desactivar", que contradice la regla de que Editar no va en el menú. Confirmar si es una versión anterior.
4. El hotkey se repite ("⇧⌘A" en dos acciones distintas en `4086:3466`) y hay formatos mezclados. Se recoge en [Hotkeys](../../foundations/hotkeys.md), donde quedan por decidir el formato, el alcance y si los atajos existen.
5. El menú de HIS EP-02 usa "Activar / Desactivar" como un solo label; definir si en producto se muestra solo el verbo posible.
6. Se verificó el contraste desde los tokens exportados; ver [Accesibilidad](accessibility.md) (el `hotkey` no llega a 4,5:1).

## Referencias

- Figma: `Contextual Menu` `112:79`, `Contextual Menu Item` `112:77` (página `112:21`); ejemplo en HIS EP-02 `4099:19194`.
- Código y Storybook: pendientes.
