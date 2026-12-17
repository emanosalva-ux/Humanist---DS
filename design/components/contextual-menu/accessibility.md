---
name: Contextual Menu
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=112-79
storybook:
last_synced: 2026-12-11
sync: pending-code
---

# Contextual Menu — Accesibilidad

## Rol y semántica

- Contenedor: `role="menu"`. Cada opción: `role="menuitem"`. El `heading` es un grupo con nombre (`role="group"` con `aria-labelledby`) o un `role="presentation"` si es solo visual. El `separator`: `role="separator"`.
- El botón que lo abre: `aria-haspopup="menu"`, `aria-expanded` (`true` o `false`) y `aria-controls` con el id del menú.
- `destructive` no se comunica solo con el color: el label debe dejar claro el efecto ("Eliminar registro").
- Si el botón es solo icono (`ellipsis`), tiene nombre accesible que dice a qué registro afecta: "Opciones de <registro>".
- Iconos del item: decorativos, `aria-hidden="true"`.
- Opciones deshabilitadas: `aria-disabled="true"`; siguen en el recorrido.

## Teclado

| Tecla | Acción |
|---|---|
| Enter / Espacio / ↓ | En el disparador: abre el menú y enfoca la primera opción |
| ↑ | Abre el menú y enfoca la última opción, si estaba cerrado |
| ↓ / ↑ | Mueve el foco a la opción siguiente o anterior (circular) |
| Inicio / Fin | Primera o última opción |
| Letra | Salta a la opción que empieza por esa letra |
| Enter / Espacio | Elige la opción enfocada |
| Esc | Cierra el menú y devuelve el foco al disparador |
| Tab | Cierra el menú y sigue el orden normal |

Los atajos de teclado (`hotkey`) son opcionales; si se muestran, deben funcionar con el menú cerrado.

## Gestión del foco

- Al abrir, el foco pasa a la primera opción habilitada.
- Al cerrar con Esc o al elegir una opción, vuelve al botón que lo abrió, salvo que la acción lo haga desaparecer (por ejemplo, desactivar una fila que sale del listado): entonces pasa a la fila siguiente o al inicio de la tabla.
- `heading`, `separator` y `scroll-*` no reciben foco.
- Indicador de foco visible en la opción enfocada, con el estilo `hover` (fondo `color/background/action/secondary-event`) más el componente **Focus Ring** (ver `design/foundations/accessibility.md`). Pendiente confirmar el diseño del foco por teclado, que Figma no tiene.

## Lectores de pantalla (ARIA)

- Anunciar el resultado de la acción elegida con una región `aria-live="polite"` (por ejemplo, "Registro desactivado").
- Los `hotkey` se exponen con `aria-keyshortcuts` en la opción, no solo como texto.

## Contraste y tamaño

Calculado con los tokens exportados, sobre `color/background/raised` (y sobre el fondo `hover`):

| Texto | Light | Dark |
|---|---|---|
| `label` `option` (`color/foreground/base`) | 13,45:1 (hover 12,87:1) | 15,56:1 (hover 12,87:1) |
| `label` `destructive` (`color/foreground/action/destructive`) | 5,53:1 (hover 5,29:1) | 6,2:1 (hover 5,13:1) |
| `heading` (`color/foreground/heading`) | 16,27:1 | 16,87:1 |
| `hotkey` (`color/foreground/caption-2`) | **4,43:1** (hover 4,24:1) | **3,67:1** (hover 3,03:1) |

- El `hotkey` en `caption-2` no llega al mínimo de 4,5:1 en ningún modo; en Dark está por debajo de 3:1 con hover. Es texto pequeño: hay que subir el token (por ejemplo, a `color/foreground/secondary`, que da 9,45:1 y 12,05:1) o confirmar que el atajo es solo informativo. Pendiente.
- `border/caption` del menú sobre `raised` da 1,13:1 en Light y 1,44:1 en Dark; el borde no es lo que identifica el menú (lo hacen el fondo y la sombra), pero conviene confirmarlo.
- Opciones deshabilitadas: están exentas del criterio de contraste.
- Altura de cada opción: padding `space/level-2` más línea de 20 px = 36 px; supera el mínimo de 24 × 24 px.

## Movimiento reducido

Si se añade transición de apertura, con `prefers-reduced-motion: reduce` el menú aparece sin animación.

## Referencias

- `design/foundations/accessibility.md`.
- WAI-ARIA Authoring Practices: patrón *Menu Button*.
- WCAG 2.1: 1.4.3 Contraste, 2.1.1 Teclado, 2.4.3 Orden del foco, 4.1.2 Nombre, función, valor, 4.1.3 Mensajes de estado.
