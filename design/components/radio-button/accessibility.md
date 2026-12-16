---
name: Radio Button
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=150-72
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# Radio Button — Accesibilidad

## Rol y semántica

- El grupo es un `<fieldset>` con `<legend>` (la etiqueta del grupo), o un contenedor con `role="radiogroup"` y `aria-labelledby` apuntando a la etiqueta.
- Cada opción es un `<input type="radio">` nativo con su `<label>`, o `role="radio"` con `aria-checked`.
- Todas las opciones comparten el mismo `name`.

## Teclado

| Tecla | Acción |
|---|---|
| Tab / Shift+Tab | Entra y sale del grupo (el foco va a la opción seleccionada o, si no hay, a la primera) |
| Flechas arriba / abajo (e izquierda / derecha) | Mueven el foco a la opción siguiente o anterior y la seleccionan |
| Espacio | Selecciona la opción con foco si no lo está |

Las opciones deshabilitadas se saltan.

## Gestión del foco

- Un solo punto de tabulación por grupo (roving tabindex).
- Foco visible: el componente **Focus Ring** (ver `design/foundations/accessibility.md`) envuelve la opción con foco (control y texto). En código, el mismo anillo con `:focus-visible`.

## Lectores de pantalla (ARIA)

- Obligatorio: `aria-required="true"` en el grupo (o `required` en los inputs), además del "*" visual. El "*" se oculta con `aria-hidden="true"`.
- Error: el grupo lleva `aria-invalid="true"` y el texto de ayuda se enlaza con `aria-describedby`.
- Opción deshabilitada: `disabled` nativo o `aria-disabled="true"`.
- El icono `info` necesita nombre accesible si es interactivo; si es decorativo, `aria-hidden="true"`.

## Contraste y tamaño

- El error no depende solo del color: se comunica con el texto de ayuda.
- El área táctil incluye el texto de la opción, no solo el círculo.
- El control mide `dimension/size-6`; con el texto el área de pulsación debe alcanzar el mínimo de `design/foundations/accessibility.md`.
- Contraste de `color/border/accent/primary` sobre `color/background/page`: 8,23:1 en Light y 3,19:1 en Dark (mínimo 3:1 para elementos de interfaz), calculado desde los tokens exportados. El estado disabled con `opacity/disabled` está exento.

## Movimiento reducido

No hay animaciones; no aplica.

## Referencias

- WAI-ARIA APG, patrón Radio Group.
- `design/foundations/accessibility.md`.
