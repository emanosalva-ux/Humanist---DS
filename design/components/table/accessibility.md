---
name: Table
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=669-4424
storybook:
last_synced: 2026-12-10
sync: pending-code
---

# Table — Accesibilidad

## Rol y semántica

- **`Table`:** `<table>` con `<caption>` o `aria-labelledby` apuntando al `title`. Encabezados en `<th scope="col">`. Si la tabla es interactiva (selección, orden), se mantiene como tabla, no como `role="grid"`, salvo que se implemente navegación por celdas con flechas.
- **Orden:** `aria-sort="ascending"`, `"descending"` o `"none"` en el `<th>` de la columna. El icono `arrow-up-down` va dentro de un `<button>` con nombre accesible ("Ordenar por Fecha").
- **Selección y exportación:** el número de registros seleccionados y el label del botón de exportar cambian con la selección; anunciar "{n} registros seleccionados" en la región `aria-live="polite"`.
- **Selección:** cada `Checkbox` de fila tiene nombre ("Seleccionar fila: <nombre>"); el de cabecera ("Seleccionar todas las filas") usa `aria-checked="mixed"` si la selección es parcial.
- **Copiar celda (`showCopy`):** el icono `copy` va dentro de un `<button>` con nombre accesible ("Copiar <valor>"). Aparece al pasar el cursor y también cuando la celda o el botón reciben foco por teclado, no solo con hover. Al copiar, anunciar "Copiado" en una región `aria-live="polite"`.
- **Chip `records`:** texto, no necesita rol. Se incluye en el nombre de la tabla ("Actividades clínicas, 24 registros").
- **Tabla informativa:** `<table>` o lista de definición (`<dl>`), según los datos. Si hay cabecera de columna, `<th scope="col">`. Es de solo lectura.
- **Estados `empty` y `no-results`:** el `Empty State` va dentro de la región de la tabla.

## Teclado

| Tecla | Acción |
|---|---|
| Tab / Shift+Tab | Recorre los controles de la tabla en este orden: búsqueda, filtro, orden, acciones, chips de criterios, cabeceras ordenables, celdas con controles, paginación |
| Enter / Espacio | En el botón de orden de la cabecera, cambia el orden. En un checkbox, marca o desmarca. En la `x` de un chip, lo quita |
| Flechas | Solo dentro de controles como `Pagination` o el menú de orden |

El contenedor con desbordamiento horizontal debe recibir foco (`tabindex="0"`) para poder desplazarse con teclado; ver [ScrollBar](../scrollbar/accessibility.md).

## Gestión del foco

- Foco visible en todos los controles con el componente **Focus Ring** (ver `design/foundations/accessibility.md`).
- Al quitar un chip de filtro o al limpiar los criterios, el foco sigue la regla de [Badge](../badge/accessibility.md#gestión-del-foco).
- Al cambiar de página, el foco pasa al inicio de la tabla o a su título, no se pierde.
- Si una acción deja la tabla en `empty` o `no-results`, el foco va al `Empty State` o a "Limpiar filtros".

## Lectores de pantalla (ARIA)

- Anunciar con una región `aria-live="polite"` los cambios que la persona no ve: número de resultados tras buscar, filtrar o paginar ("12 resultados"), y "Sin resultados" en `no-results`.
- `skeletonLoading`: `aria-busy="true"` en la región de la tabla; el esqueleto no se lee (`aria-hidden="true"`).
- Iconos decorativos (`files`, `list-filter`, `arrow-down-up`): `aria-hidden="true"`; los botones que solo tienen icono (filtro, orden, descargar, añadir) llevan `aria-label`.
- Los badges de estado no se comunican solo por color: llevan texto.
- Columna `progress`: `role="progressbar"` con `aria-valuenow`, `aria-valuemin` y `aria-valuemax`, o el valor en texto.

## Contraste y tamaño

- Texto de celdas (`color/foreground/secondary`) y cabeceras de la tabla informativa (`color/foreground/caption-1`): mínimo 4,5:1 sobre `color/background/page`. Pendiente verificar.
- Borde de `search` (`color/border/caption`) y placeholder: ya en pendientes de [Search](../search/accessibility.md).
- Líneas entre filas (`color/border/base`) son decorativas; ver [Divider](../divider/accessibility.md).
- Botones de la toolbar de 36 × 36 px: cumplen el mínimo de 24 × 24 px.
- Los controles pequeños dentro de celdas (copiar, editar, detalle) deben tener un área de pulsación de al menos 24 × 24 px.
- Ocultar columnas o filas no debe ser la única vía para llegar a un dato: la información no puede depender de un desplazamiento horizontal sin alternativa por teclado.

## Movimiento reducido

El esqueleto no tiene animación definida. Si se añade un efecto de pulso, con `prefers-reduced-motion: reduce` se muestra estático.

## Referencias

- `design/foundations/accessibility.md`.
- WCAG 2.1: 1.3.1 Información y relaciones, 1.4.3 Contraste, 1.4.11 Contraste no textual, 2.1.1 Teclado, 4.1.2 Nombre, función, valor, 4.1.3 Mensajes de estado.
