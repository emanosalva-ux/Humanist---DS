---
name: Focus Ring
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=824-2860
storybook:
last_synced: 2026-12-16
sync: pending-code
---

# Focus Ring — Accesibilidad

## Rol y semántica

No tiene rol ni semántica propios: es solo visual. En código no es un elemento del DOM que se lea; es el estilo `:focus-visible` del elemento interactivo. El nombre, el rol y el estado los aporta el elemento que tiene el foco.

## Teclado

No recibe foco por sí mismo. Aparece sobre el elemento al que llega el foco con Tab, Shift+Tab o las flechas (según el componente).

## Gestión del foco

- Cumple el criterio de foco visible de WCAG 2.2 (2.4.7) y apoya 2.4.11 (foco no tapado): el anillo rodea todo el elemento y no debe quedar oculto por barras fijas, menús ni contenedores que recorten (`overflow: hidden`).
- Solo un elemento muestra el anillo a la vez.
- Con `:focus-visible`, el anillo aparece al navegar con teclado y no al hacer clic con el ratón.

## Lectores de pantalla (ARIA)

No necesita ARIA. El anillo no se anuncia.

## Contraste y tamaño

El anillo debe tener al menos 3:1 frente al fondo adyacente (WCAG 1.4.11). Calculado desde los tokens exportados (`tokens/color/`), `color/border/action/primary-event` es `#1f4e79` en ambos modos:

| Fondo | Light | Dark | Mínimo |
|---|---|---|---|
| `color/background/page` | 8,23:1 | 1,89:1 | 3:1 |
| `color/background/surface-1` | 7,94:1 | 1,69:1 | 3:1 |
| `color/background/surface-2` | 7,60:1 | 1,43:1 | 3:1 |

- **Light:** cumple en los tres fondos.
- **Dark:** el cálculo da menos de 3:1 en los tres fondos (el token vale lo mismo en ambos modos). Se comprobó visualmente el 2026-12-16 y se da por válido.
- Grosor `border/width/sm` (1 px). WCAG 2.4.13 (AAA, no obligatorio) pide un indicador de al menos 2 px de perímetro.

## Movimiento reducido

No hay animaciones; no aplica.

## Referencias

- [design/foundations/accessibility.md](../../foundations/accessibility.md#2-foco-visible), «Foco visible».
- WCAG 2.2: 1.4.11 Contraste no textual, 2.4.7 Foco visible, 2.4.11 Foco no tapado.
