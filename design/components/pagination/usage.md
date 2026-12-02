---
name: Pagination
type: component        # component | pattern | template
status: draft          # draft | beta | stable | deprecated
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=142-31
storybook:
last_synced: 2026-11-30
sync: pending-code     # up-to-date | pending-docs | pending-code
---

# Pagination — Uso

## Propósito

Permite moverse entre las páginas de un conjunto de resultados (tablas, listados) y elegir cuántos registros se muestran por página.

## Cuándo usar / Cuándo no usar

**Usar** cuando un listado o tabla tiene más registros de los que caben en una página y la persona necesita saltar a una página concreta.

**No usar**:

- en listados cortos que caben en una sola vista;
- para avanzar por pasos de un proceso (usa un stepper);
- en feeds de lectura continua donde encaja mejor la carga progresiva.

## Casos de uso

- Pie de una tabla de pacientes, citas o registros.
- Listados de resultados de búsqueda con filtro.

## Do / Don't

| Do | Don't |
|---|---|
| Colocarla justo debajo de la tabla o listado que controla. | Separarla del contenido o ponerla en otra sección. |
| Mostrar como máximo 4 números y usar el ellipsis para el resto. | Mostrar todos los números de página. |
| Deshabilitar `previous` en la primera página y `next` en la última. | Ocultar `previous` o `next`. |
| Mantener el summary para indicar cuántos registros se ven. | Inventar un total que no coincide con los datos. |

## Contenido y microcopy

- Summary: "Mostrando [X] de [total]". X es el tamaño de página; si hay menos registros que el tamaño de página, X muestra los registros reales. Ejemplo: con páginas de 10 y 5 registros, "Mostrando 5 de 5". En la última página X no cambia: con 95 registros, "Mostrando 10 de 95".
- Botones de navegación: "Anterior" y "Siguiente".
- Tamaño de página: el número de registros por página (por defecto "10").

## Comportamiento

| Elemento | Acción | Qué pasa |
|---|---|---|
| Número de página | Click | Va a esa página y la marca como seleccionada. |
| `previous` / `next` | Click | Va a la página anterior o siguiente. |
| `previous` | En la primera página | Deshabilitado. |
| `next` | En la última página | Deshabilitado. |
| Ellipsis | — | Sin interacción; solo indica que hay páginas ocultas. |
| `page-size` | Click | Abre un menú con los registros por página: de 10 en 10, de 10 a 150. Al elegir uno se actualiza el listado y el summary. |

- **Colapso:** como máximo 4 números; a partir de ahí aparece el ellipsis. La primera y la última página siempre se ven: `1 2 3 … 10`, `1 … 6 … 10`, `1 … 8 9 10`.
- **Sin registros:** no se muestra la paginación; se ve el estado vacío de la tabla o del listado.
- **Pantallas estrechas** (por debajo de `screen-md`): solo `Anterior`, la página actual y `Siguiente`.
- **Una sola página:** `previous` y `next` deshabilitados y solo aparece el número 1.

## Relación con otros elementos

- Usa `Button` para `page-size` (secondary, sm), `previous` y `next` (tertiary, md).
- `page-size` abre un `Dropdown Menu` (sin buscador, `showSearch=false`) con las opciones de tamaño de página.
- Suele acompañar a la tabla (`Table`) y a los listados.

## Referencias

- Figma: página `🔗 Pagination` (node `142:20`), componente node `142:31`.
- Documentación anterior: `DS - HUMANIST/components/pagination.md`.
