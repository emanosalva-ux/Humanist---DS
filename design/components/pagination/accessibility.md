---
name: Pagination
type: component        # component | pattern | template
status: draft          # draft | beta | stable | deprecated
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=142-31
storybook:
last_synced: 2026-11-30
sync: pending-code     # up-to-date | pending-docs | pending-code
---

# Pagination — Accesibilidad

## Rol y semántica

- Contenedor de navegación: `<nav aria-label="Paginación">`.
- Los números de página, `previous` y `next` son `<button>` (o enlaces si cada página tiene URL propia).
- El ellipsis no es interactivo.
- `page-size` es un botón que abre un menú (`aria-haspopup="menu"` o listbox, según el componente de menú).

## Teclado

| Tecla | Acción |
|---|---|
| `Tab` / `Shift+Tab` | Recorre `page-size`, `previous`, cada número y `next`. El ellipsis no recibe foco. |
| `Enter` / `Espacio` | Activa el botón o número con foco. |
| Flechas, `Escape` | Dentro del menú de `page-size`, según el componente de menú. |

Los botones deshabilitados no reciben foco.

## Gestión del foco

- Tras cambiar de página, el foco se queda en el control pulsado. Si ese control pasa a deshabilitado (por ejemplo `next` al llegar a la última), mover el foco a la página actual.
- Al cerrar el menú de `page-size`, el foco vuelve al botón.
- Foco visible: el item, `previous`, `next` y `page-size` usan el componente **Focus Ring** (ver `design/foundations/accessibility.md`), con la variante `radius` de 4 px más que el radio del elemento (ver [Focus Ring](../focus-ring/usage.md)).

## Lectores de pantalla (ARIA)

- Página actual: `aria-current="page"`.
- Cada número: `aria-label="Página N"`.
- Ellipsis: `aria-hidden="true"`.
- Botones deshabilitados: atributo `disabled`.
- Al cambiar de página o de tamaño, anunciar el nuevo summary con una región `aria-live="polite"`.

## Contraste y tamaño

- Texto del item: `color/foreground/action/primary` sobre fondo de página, y `color/foreground/action/primary-event` sobre `color/background/action/primary-small-event`. Debe cumplir 4.5:1 (pendiente de verificar).
- Summary: `color/foreground/secondary`, mínimo 4.5:1.
- El área táctil del item (`dimension/size-9`) es menor que 44 px; revisar en móvil cuando se defina el responsive.

## Movimiento reducido

No hay animaciones propias.

## Referencias

- WAI-ARIA Authoring Practices: patrón de navegación con `aria-current`.
- `design/foundations/accessibility.md`.
