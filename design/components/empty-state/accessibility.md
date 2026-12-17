---
name: Empty State
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=87-53
storybook:
last_synced: 2026-12-11
sync: pending-code
---

# Empty State — Accesibilidad

## Rol y semántica

- Texto estático, sin rol propio. El título es un encabezado del nivel que corresponda en la página (`<h2>` o `<h3>`), no un `<div>`.
- Si aparece como resultado de una acción (buscar, filtrar), va en una región `aria-live="polite"` o se anuncia su título, para que quien usa lector de pantalla se entere de que no hay resultados.
- Si se añade una ilustración, es decorativa: `aria-hidden="true"` o `alt=""`.

## Teclado

El componente no recibe foco. Solo el botón de acción, con Tab y Enter o Espacio, como [Button](../button/accessibility.md).

## Gestión del foco

- Foco visible en el botón con el componente **Focus Ring** (ver `design/foundations/accessibility.md`).
- Si el vacío aparece tras una acción de la persona (por ejemplo, filtrar), el foco no se mueve solo, salvo que el elemento enfocado haya desaparecido: entonces pasa al botón de acción o al título del `Empty State`.
- Con "Limpiar filtros", cuando vuelven los resultados el foco pasa al inicio de la tabla.

## Lectores de pantalla (ARIA)

- El título y la descripción se leen en orden, antes que la acción.
- El botón debe tener un nombre que se entienda solo ("Limpiar filtros", no "Aceptar").

## Contraste y tamaño

Calculado con los tokens exportados:

| Texto | Fondo | Light | Dark |
|---|---|---|---|
| `title` (`color/foreground/heading`) | `color/background/surface-2` | 15,56:1 | 11,75:1 |
| `title` | `color/background/page` | 16,87:1 | 15,55:1 |
| `description` (`color/foreground/caption-1`) | `color/background/surface-2` | 6,63:1 | 4,75:1 |
| `description` | `color/background/page` | 7,18:1 | 6,29:1 |

Todos superan 4,5:1. El botón `lg` supera el mínimo de 24 × 24 px.

## Movimiento reducido

No hay animaciones; no aplica.

## Referencias

- `design/foundations/accessibility.md`.
- WCAG 2.1: 1.3.1 Información y relaciones, 1.4.3 Contraste, 4.1.3 Mensajes de estado.
