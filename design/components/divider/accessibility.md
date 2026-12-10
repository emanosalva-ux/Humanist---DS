---
name: Divider
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=90-33
storybook:
last_synced: 2026-12-10
sync: pending-code
---

# Divider — Accesibilidad

## Rol y semántica

- Si solo es decorativo (lo habitual), no necesita rol: `aria-hidden="true"` o un `<div>` sin semántica.
- Si separa secciones de contenido de verdad, el horizontal puede ser `<hr>` o `role="separator"`; el vertical lleva `role="separator"` y `aria-orientation="vertical"`.

## Teclado

No recibe foco ni responde al teclado.

## Gestión del foco

No participa en el orden de foco.

## Lectores de pantalla (ARIA)

Por defecto se oculta del árbol de accesibilidad. Solo se expone si el separador comunica una agrupación que no se entiende de otro modo; en ese caso el grupo debe tener su propio nombre (`aria-label` o encabezado), no el divisor.

## Contraste y tamaño

- Es decorativo: el criterio de contraste no textual (WCAG 1.4.11, 3:1) no se le exige mientras la agrupación se entienda también por el espacio y el orden.
- Valores calculados frente a `color/background/page`: `default` 1,4:1 en Light y 2,16:1 en Dark; `on-surface` 2,47:1 en Light y 6,29:1 en Dark.
- No debe ser el único modo de indicar un límite que el usuario necesita percibir (por ejemplo, el borde de un campo). Para eso se usan los bordes del componente.

## Movimiento reducido

No hay animaciones; no aplica.

## Referencias

- WCAG 2.1: 1.4.11 Contraste no textual, 1.3.1 Información y relaciones.
