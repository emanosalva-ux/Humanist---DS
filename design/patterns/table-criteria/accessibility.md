---
name: Table Criteria
type: pattern
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=212-430
storybook:
last_synced: 2026-12-02
sync: pending-docs
---

# Table Criteria — Accesibilidad

## Rol y semántica

- La fila es una región con nombre: `role="region"` y `aria-label="Orden y filtros"`.
- El chip de orden es texto (no lista). Los chips de filtro forman una lista (`<ul>`), como indica [Badge Filter](../../components/badge/accessibility.md).
- El divisor es decorativo (`aria-hidden="true"`).
- "Limpiar todo" es un `<button>`.

## Teclado

| Tecla | Acción |
|---|---|
| Tab / Shift+Tab | Recorre, en orden visual: la `x` de cada chip y "Limpiar todo" |
| Enter / Espacio | Sobre una `x`: quita ese filtro. Sobre "Limpiar todo": quita todos |

## Gestión del foco

- Foco visible con **Focus Ring** en cada `x` y en "Limpiar todo".
- Al quitar un filtro, el foco sigue la regla de `Badge Filter` (siguiente chip, anterior o botón de filtro de la barra).
- Tras "Limpiar todo", el foco pasa al botón de filtro de la barra.

## Lectores de pantalla (ARIA)

- Los botones de la barra tienen nombre accesible aunque solo muestren icono: "Filtrar" y "Ordenar".
- El chip de orden se anuncia con su contexto: "Ordenado por Fecha: más reciente".
- La `x` de cada filtro: "Quitar filtro Estado: Activo".
- Cada cambio de orden o de filtros se anuncia en una región `aria-live="polite"` con el número de resultados.

## Contraste y tamaño

- Chips: los de `Badge Filter`. Su `x` (16 px) necesita un área de pulsación de 24 × 24 px.
- El divisor no transmite información, así que no necesita contraste 3:1.

## Movimiento reducido

No hay animaciones; no aplica.

## Referencias

- [foundations/accessibility.md](../../foundations/accessibility.md), [Badge — Accesibilidad](../../components/badge/accessibility.md).
