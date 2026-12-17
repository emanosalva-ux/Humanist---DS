---
name: Segmented Button
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=73-32
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# Segmented Button — Accesibilidad

## Rol y semántica

- Si cambia la vista: `role="tablist"` en el contenedor y `role="tab"` en cada item.
- Si funciona como filtro: `role="radiogroup"` en el contenedor y `role="radio"` en cada item.
- El contenedor necesita nombre accesible (`aria-label` o `aria-labelledby`).

## Teclado

| Tecla | Acción |
|---|---|
| `Tab` | Entra en el grupo (al segmento seleccionado) y sale de él |
| Flechas izquierda / derecha | Mueven la selección al segmento anterior / siguiente |
| `Home` / `End` | Primer / último segmento (recomendado) |

## Gestión del foco

- Roving tabindex: solo el segmento seleccionado tiene `tabindex="0"`; el resto, `-1`.
- Foco visible: el segmento con foco se envuelve con el componente **Focus Ring** (ver `design/foundations/accessibility.md`), con la variante `radius` de 4 px más que el radio del segmento (ver [Focus Ring](../focus-ring/usage.md)).

## Lectores de pantalla (ARIA)

- `tab`: `aria-selected="true|false"`; `aria-controls` apuntando al panel si existe.
- `radio`: `aria-checked="true|false"`.
- Si el item solo muestra icono decorativo junto al texto, el icono lleva `aria-hidden="true"`.

## Contraste y tamaño

Texto e iconos (mínimo 4,5:1), verificado con las variables de Figma:

| Par | Light | Dark |
|---|---|---|
| `color/foreground/secondary` sobre `color/background/surface-2` (no seleccionado) | 9,04:1 ✅ | 8,40:1 ✅ |
| `color/foreground/base` sobre `color/background/page` (seleccionado) | 13,94:1 ✅ | 14,35:1 ✅ |

- El seleccionado no puede depender solo de la sombra: también cambia el color del texto y el fondo.
- Área táctil: el alto del item es inferior a 44 px; en táctil conviene ampliar el área de pulsación.

## Movimiento reducido

Sin animaciones definidas. Si se añaden, respetar `prefers-reduced-motion`.

## Referencias

- WAI-ARIA APG: patrones Tabs y Radio Group.
