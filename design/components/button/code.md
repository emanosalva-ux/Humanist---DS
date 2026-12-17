---
name: Button
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=45-313
storybook:
last_synced: 2026-12-02
sync: pending-code
---

# Button — Código (handoff)

## API / props

Se exportan `Button`, `IconButton` y `SplitButton`.

**Button**

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `label` | string | — | — | Texto |
| `type` | enum | `primary`, `secondary`, `tertiary`, `quaternary`, `destructive` | `primary` | Jerarquía visual. En el DOM se llama `variant` para no chocar con el `type` nativo de `<button>` |
| `size` | enum | `sm`, `md`, `lg` | `md` | Tamaño |
| `iconLeft` | icono | Lucide | — | Si no se pasa, no se muestra |
| `iconRight` | icono | Lucide | — | Si no se pasa, no se muestra |
| `disabled` | boolean | — | `false` | Deshabilitado |
| `htmlType` | enum | `button`, `submit`, `reset` | `button` | `type` nativo del `<button>` |
| `href` | string | — | — | Si se pasa, se renderiza como enlace `<a>` |

**IconButton**: `icon` (obligatorio), `label` (obligatorio, va a `aria-label`), `type`, `size`, `disabled`.

**SplitButton**: `label`, `onClick`, `menuLabel` (nombre accesible de la flecha), `options` (acciones del menú), `disabled`. Por ahora solo `primary` y `md`; conviene implementarlo reutilizando `Button` e `IconButton` para poder añadir tipos y tamaños después.

## Correspondencia Figma ↔ código

| Propiedad en Figma | Prop en código |
|---|---|
| `Button` / `Icon Button` / `Split Button` | `Button` / `IconButton` / `SplitButton` |
| `label` | `label` |
| `type` | `type` (`variant` en el DOM) |
| `size` | `size` |
| `state=default` / `hover` | — (CSS `:hover`) |
| `state=disabled` | `disabled` |
| `showIconLeft` + `↳ iconLeft` | `iconLeft` (presente o no) |
| `showIconRight` + `↳ iconRight` | `iconRight` (presente o no) |
| Icon Button · `icon` | `icon` |

En Figma los iconos vienen visibles por defecto y `size` es `sm`; en código no hay iconos por defecto y `size` es `md`, el más usado.

## Eventos

| Evento | Cuándo | Datos |
|---|---|---|
| `onClick` | Al activar el botón (click, Enter o Espacio) | Evento nativo |
| `onSelect` (SplitButton) | Al elegir una opción del menú | Opción elegida |

## Composición

- `Button` > icono izquierdo + texto + icono derecho.
- `IconButton` > icono.
- `SplitButton` > `Button` (`primary`, `md`, sin iconos) + `IconButton` (`primary`, `md`, flecha) + menú.

## Tokens por parte

| Parte | Tokens |
|---|---|
| Contenedor | `border/radius/sm`; padding y separación por tamaño (ver `style.md`) |
| `primary` | `color/background/action/base-solid` · hover `base-solid-event` · contenido `color/foreground/action/on-base` |
| `secondary` | borde `border/width/sm` + `color/border/base` · hover `color/background/action/secondary-event` · contenido `color/foreground/action/base` |
| `tertiary` | hover `color/background/action/secondary-event` · contenido `color/foreground/action/base` |
| `quaternary` | hover `color/background/action/secondary-event` · contenido `color/foreground/action/primary` |
| `destructive` | `color/background/action/destructive` · hover `destructive-event` · contenido `color/foreground/action/destructive` |
| Texto | `body/sm/semibold` |
| Iconos | `dimension/size-7` |
| `disabled` | `opacity/disabled` |

## Comportamiento técnico

- Foco con `:focus-visible` y el anillo del componente Focus Ring.
- `disabled` nativo; usar `aria-disabled` solo si el botón debe seguir recibiendo foco para explicar el motivo.
- Evitar doble envío mientras la acción está en curso (deshabilitar o ignorar clics repetidos).
- `white-space: nowrap`.
- Sin alto fijo: el alto sale del padding y del contenido (`sm` 28 px, `md` 36 px, `lg` 44 px), igual que el hug de Figma.

## Casos límite

- Texto muy largo: no se trunca; evitarlo con el contenido.
- `IconButton` sin `label`: error; el nombre accesible es obligatorio.

## Referencias

- Figma: Button `45:313`, Icon Button `45:458`, Split Button `45:506` (página `45:20`).
- Código y Storybook: pendientes.
