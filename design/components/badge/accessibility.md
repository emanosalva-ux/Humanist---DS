---
name: Badge
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=57-131
storybook:
last_synced: 2026-12-01
sync: pending-code
---

# Badge — Accesibilidad

## Rol y semántica

- `Badge` es texto: un `<span>` sin rol. El lector de pantalla lee su `label` como parte del contenido.
- Si el badge resume un estado que no se entiende fuera de contexto, se añade texto oculto: "Estado: Vencida".
- `Badge Filter` es un elemento de una lista de filtros (`<ul>` / `role="list"`); su `x` es un `<button>`.

## Teclado

| Tecla | Acción |
|---|---|
| Tab / Shift+Tab | `Badge` no recibe foco. En `Badge Filter`, el foco va a la `x` |
| Enter / Espacio | Sobre la `x` de `Badge Filter`: quita el filtro |

## Gestión del foco

- Foco visible en la `x` con el componente **Focus Ring** (ver `design/foundations/accessibility.md`).
- Al quitar un filtro, el foco pasa al siguiente filtro de la lista; si era el último, al anterior; si no queda ninguno, al `Filter Button`.

## Lectores de pantalla (ARIA)

- Iconos de `Badge` (incluida la `x`): decorativos, `aria-hidden="true"`.
- `x` de quitar: nombre accesible con el filtro ("Quitar filtro Estado: Vencida"), no solo "Cerrar".
- Al quitar un filtro, anunciar el cambio del listado con una región `aria-live="polite"` (por ejemplo, el número de resultados).

## Contraste y tamaño

- Texto sobre fondo de acento (`accent/<color>` + `foreground/accent/<color>`): mínimo 4.5:1 en todos los colores, en modo claro y oscuro. Pendiente verificar, sobre todo `yellow` y `orange`.
- `outline`: `color/foreground/caption-1` sin fondo, mínimo 4.5:1 sobre el fondo donde se coloque.
- El estado no se comunica solo con el color: siempre hay texto.
- La `x` de `Badge Filter` mide `dimension/size-6` (16 px), por debajo del mínimo de 24 × 24 px. El área de pulsación debe ampliarse hasta 24 px sin cambiar el tamaño visual.

## Movimiento reducido

No hay animaciones; no aplica.

## Referencias

- `design/foundations/accessibility.md`.
