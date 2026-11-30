---
name: ScrollBar
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=152-49
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# ScrollBar — Accesibilidad

## Rol y semántica

- **Recomendado:** implementarla sobre el scroll nativo, solo con estilos CSS. Así el teclado y el lector de pantalla funcionan sin trabajo extra y no hace falta rol propio.
- Si se implementa como componente propio: `role="scrollbar"`.

## Teclado

- El contenedor con scroll debe poder recorrerse con teclado (flechas, Re Pág / Av Pág, Inicio / Fin) y recibir foco (`tabindex="0"`) si no contiene elementos enfocables.
- La barra en sí no necesita recibir foco.

## Gestión del foco

El foco va al contenedor con scroll, no a la barra. El contenedor debe mostrar el indicador de foco del sistema.

## Lectores de pantalla (ARIA)

Solo si es componente propio: `aria-controls` (id del contenedor), `aria-valuenow`, `aria-valuemin`, `aria-valuemax` y `aria-orientation`.

## Contraste y tamaño

- El `thumb` es un indicador visual no textual: debe alcanzar 3:1 frente al fondo sobre el que se muestra (WCAG 1.4.11). Pendiente verificar con los valores de `color/background/action/secondary-small`.
- Como la barra solo aparece con el cursor encima, el contenido no debe depender de ella: el desplazamiento con rueda, teclado y táctil sigue disponible.

## Movimiento reducido

Si se añade transición de aparición, con `prefers-reduced-motion: reduce` la barra aparece sin animación.

## Referencias

- WCAG 2.1: 1.4.11 Contraste no textual, 2.1.1 Teclado.
