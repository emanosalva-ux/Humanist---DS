---
name: Search
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=153-21
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# Search — Accesibilidad

## Rol y semántica

- El campo es un `input` con `role="combobox"` (patrón combobox con lista de WAI-ARIA).
- El menú de resultados es un `listbox`; cada resultado, un `option`.
- El botón de borrar es un `<button>`.

## Teclado

| Tecla | Acción |
|---|---|
| Tab | Entra y sale del campo; luego al botón de borrar si está visible |
| Flecha abajo / arriba | Con el menú abierto, recorre los resultados. Con el menú cerrado, mueve el cursor en el texto |
| Flecha izquierda / derecha | Recorre el texto (texto largo) |
| Enter | Sobre un resultado: cierra el menú y navega |
| Esc | Cierra el menú sin borrar el texto |

## Gestión del foco

- El foco real se queda en el campo; el resultado activo se indica con `aria-activedescendant`.
- Tras borrar con el botón, el foco vuelve al campo.
- Indicador de foco: effect style `focus/ring` y borde `color/border/action/primary-event`.

## Lectores de pantalla (ARIA)

- Campo: `aria-expanded` (true/false según el menú), `aria-controls` con el id del listbox, `aria-autocomplete="list"`, nombre accesible (`aria-label` o label asociada).
- Botón de borrar: `aria-label="Borrar búsqueda"`.
- Número de resultados anunciado con una región `aria-live="polite"`.
- `disabled`: atributo `disabled` en el input.

## Contraste y tamaño

- Texto e iconos usan tokens `color/foreground/*` sobre `color/background/surface-1`; pendiente verificar 4.5:1 para `placeholder` y 3:1 para el borde `color/border/caption`.
- El botón de borrar mide `dimension/size-6`; su área táctil debe ampliarse en código hasta el mínimo de la foundation de accesibilidad.

## Movimiento reducido

No hay animaciones definidas.

## Referencias

- WAI-ARIA APG, patrón Combobox.
