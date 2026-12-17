---
name: Focus Ring
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=824-2860
storybook:
last_synced: 2026-12-16
sync: pending-code
---

# Focus Ring — Código (handoff)

## API / props

En código no se exporta un componente `FocusRing` que envuelva a otros. El anillo es un estilo compartido que cada componente interactivo aplica con `:focus-visible`. Se recomienda exponerlo como utilidad (clase o mixin) con un parámetro de radio:

| Parámetro | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `radius` | token | `xsm`, `sm`, `md`, `lg`, `xlg`, `full` | `xsm` | Radio del anillo (`border/radius/*`): radio del elemento + 4 px |

## Correspondencia Figma ↔ código

| Propiedad en Figma | En código |
|---|---|
| `Focus Ring` | Estilo `:focus-visible` del elemento |
| `content` | El propio elemento interactivo |
| `radius=4` / `8` / `12` / `16` / `20` / `full` | `border/radius/xsm` / `sm` / `md` / `lg` / `xlg` / `full` (radio del elemento + 4 px) |
| Capa `ring` | `outline` del elemento |

## Eventos

No tiene eventos.

## Composición

- Lo aplican todos los componentes de la lista de preferidos de `content` (ver [Uso](usage.md#relación-con-otros-elementos)).
- Implementación de referencia con `outline`, que no ocupa espacio en el layout y sigue el `border-radius` del elemento:

```css
.focus-ring:focus-visible {
  outline: var(--border-width-sm) solid var(--color-border-action-primary-event);
  outline-offset: 4px; /* fijo, sin token a propósito */
}
```

- El radio del anillo es siempre el radio del elemento + 4 px (concéntrico). En navegadores actuales, `outline` con `outline-offset: 4px` ya dibuja la curva así; si no, usar un pseudoelemento `::after` con `inset: -4px` y `border-radius: calc(<radio del elemento> + 4px)`.

## Tokens por parte

| Parte | Tokens |
|---|---|
| Borde | `color/border/action/primary-event`, `border/width/sm` |
| Radio | `border/radius/xsm` · `sm` · `md` · `lg` · `xlg` · `full` |
| Separación | 4 px fijos, sin token a propósito |

## Comportamiento técnico

- Usar `:focus-visible`, no `:focus`: el anillo no aparece al hacer clic con el ratón.
- No quitar el `outline` del navegador sin sustituirlo por este anillo.
- Los contenedores con `overflow: hidden` recortan el anillo: dejar al menos 4 px de margen o usar `outline-offset` negativo solo si no hay otra opción.
- En listas con roving tabindex (Radio Button, Segmented Button), el anillo va en el elemento que tiene `tabindex="0"`.

## Casos límite

- Elementos de borde a borde (celdas de tabla, items de menú a todo el ancho): el anillo puede quedar recortado por el contenedor. Revisar que se vea completo.
- Elementos circulares: `radius=full` en Figma; en código, `outline` sigue el círculo.
- Componentes con estado `focus` propio (`Search`, `_Input Field Control`, `_Field Dropdown`, `_Text Area Field`): no aplican este anillo; usan su propio estilo de foco (effect style `focus/ring` y borde `color/border/action/primary-event`).

## Por confirmar en Figma

1. **Preferidos de `content`:** `Search`, `_Input Field Control`, `_Field Dropdown` y `_Text Area Field` siguen en la lista de valores preferidos, aunque no usan Focus Ring porque tienen su propio estado `focus`. Decidir si se quitan de la lista.

## Referencias

- Figma: `Focus Ring` `824:2893` (página `824:2860`); variantes `824:2861`, `824:2869`, `824:2877`, `824:2885`, `1013:42`, `1013:50`.
- Código y story: pendientes.
