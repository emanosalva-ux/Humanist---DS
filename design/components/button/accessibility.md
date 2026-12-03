---
name: Button
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=45-313
storybook:
last_synced: 2026-12-02
sync: pending-code
---

# Button — Accesibilidad

## Rol y semántica

- `<button>` nativo con `type` explícito (`button` o `submit`). Si lleva a otra página, es un enlace `<a>` con aspecto de botón.
- `Icon Button`: `<button>` con `aria-label` que describe la acción ("Editar paciente").
- `Split Button`: dos botones. El de la flecha lleva `aria-haspopup="menu"`, `aria-expanded` y un nombre propio ("Más opciones de guardar").

## Teclado

| Tecla | Acción |
|---|---|
| Tab / Shift+Tab | Mueve el foco entre botones. En `Split Button`, primero la acción y luego la flecha |
| Enter / Espacio | Ejecuta la acción |
| Flecha abajo, Enter o Espacio (en la flecha del Split Button) | Abre el menú y lleva el foco a la primera opción |
| Esc (menú abierto) | Cierra el menú y devuelve el foco a la flecha |

## Gestión del foco

- Foco visible con el componente **Focus Ring** (ver `design/foundations/accessibility.md`).
- Un botón `disabled` no recibe foco. Si hace falta explicar por qué está deshabilitado, usar `aria-disabled="true"` (sigue recibiendo foco) y mostrar el motivo.
- Tras una acción que cierra un modal o borra el elemento, el foco va a un sitio lógico (el elemento que abrió el modal, o el siguiente de la lista).

## Lectores de pantalla (ARIA)

- El nombre accesible es el `label`. Los iconos que acompañan al texto llevan `aria-hidden="true"`.
- `Icon Button` sin texto visible: `aria-label` obligatorio.
- Acciones que tardan: anunciar el resultado con una región `aria-live="polite"`.

## Contraste y tamaño

- Texto e iconos: mínimo 4.5:1 sobre el fondo de cada tipo (`tertiary` y `quaternary` sobre el fondo de la página).
- Borde de `secondary` (`color/border/base`): mínimo 3:1 frente al fondo. Pendiente de verificar.
- `disabled` está exento de contraste.
- Todos los tamaños superan el mínimo de 24 × 24 px (el más pequeño mide 28 px).
- El tipo no se comunica solo con el color: `destructive` debe decir en el texto qué elimina.

## Movimiento reducido

No hay animaciones; no aplica.

## Referencias

- WAI-ARIA APG, patrones Button y Menu Button.
- `design/foundations/accessibility.md`.
