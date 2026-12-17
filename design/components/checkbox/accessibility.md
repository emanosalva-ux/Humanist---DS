---
name: Checkbox
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=108-20
storybook:
last_synced: 2026-12-16
sync: pending-code
---

# Checkbox — Accesibilidad

## Rol y semántica

- Cada casilla es un `<input type="checkbox">` nativo con su `<label>`, o `role="checkbox"` con `aria-checked`.
- El grupo es un `<fieldset>` con `<legend>` (la etiqueta del grupo), o un contenedor con `role="group"` y `aria-labelledby` apuntando a la etiqueta.
- `checked=indeterminate`: en el input nativo se asigna la propiedad `indeterminate` por JavaScript; con `role="checkbox"`, `aria-checked="mixed"`.
- `Checkbox` sin texto (tablas) necesita nombre accesible con `aria-label`: "Seleccionar fila: <nombre>" en las filas y "Seleccionar todas las filas" en la cabecera (ver [Table](../table/accessibility.md)).

## Teclado

| Tecla | Acción |
|---|---|
| Tab / Shift+Tab | Mueve el foco a la casilla siguiente o anterior (cada casilla es un punto de tabulación) |
| Espacio | Marca o desmarca la casilla con foco. En `indeterminate`, marca todas |

Las casillas deshabilitadas se saltan.

## Gestión del foco

- A diferencia de Radio Button, no hay roving tabindex: cada casilla recibe foco.
- Foco visible: el componente **Focus Ring** (ver `design/foundations/accessibility.md`) envuelve la opción con foco (casilla y texto). En código, el mismo anillo con `:focus-visible`.

## Lectores de pantalla (ARIA)

- Obligatorio: `aria-required="true"` en el grupo, además del "*" visual. El "*" se oculta con `aria-hidden="true"`.
- Opción deshabilitada: `disabled` nativo o `aria-disabled="true"`.
- El icono `check` / `minus` es decorativo (`aria-hidden="true"`): el estado lo comunica `checked` o `aria-checked`.
- El icono `info` necesita nombre accesible si es interactivo; si es decorativo, `aria-hidden="true"`.
- Error de validación: el grupo no tiene estado de error en Figma. Si se añade, usar `aria-invalid="true"` y enlazar el texto de ayuda con `aria-describedby`, como en Radio Button.

## Contraste y tamaño

Calculado desde los tokens exportados (`tokens/color/`):

| Par | Light | Dark | Mínimo |
|---|---|---|---|
| Borde `false` (`color/border/accent/primary`) sobre `color/background/page` | 8,23:1 | 3,19:1 | 3:1 ✅ |
| Icono (`color/foreground/action/on-base`) sobre `color/background/action/base-solid` | 8,36:1 | 8,36:1 | 3:1 ✅ |
| Relleno `true` / `indeterminate` (`color/background/action/base-solid`) sobre `color/background/page` | 8,23:1 | 1,89:1 | Ver nota |
| Texto de la opción (`color/foreground/base`) sobre `color/background/page` | 13,94:1 | 14,35:1 | 4,5:1 ✅ |

- En Dark, el relleno de la casilla marcada da 1,89:1 sobre el fondo, pero el estado se identifica por el icono (8,36:1). Se comprobó visualmente el 2026-12-16 y se da por válido.
- Disabled (`opacity/disabled`) está exento del mínimo.
- La casilla mide 16 × 16 px, por debajo de los 24 × 24 px de `design/foundations/accessibility.md`. En `Checkbox Item` el área de pulsación incluye el texto (con `<label>`). En tablas, toda la celda debe ser el área de pulsación.

## Movimiento reducido

No hay animaciones; no aplica.

## Referencias

- WAI-ARIA APG, patrón Checkbox (incluido el checkbox mixto).
- `design/foundations/accessibility.md`.
