---
name: Badge
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=57-131
storybook:
last_synced: 2026-12-01
sync: pending-code
---

# Badge — Uso

## Propósito

Etiqueta corta que marca un estado, una categoría o un metadato de un registro, sin interrumpir la lectura.

| Pieza | Nombre en Figma | Rol |
|---|---|---|
| Badge | `Badge` | Etiqueta de estado, categoría o dato. `type=outline` para datos neutros, como fechas |
| Filtro | `Badge Filter` | Chip que muestra un filtro u orden aplicado en una tabla (`Table/Criteria`) y permite quitarlo |

## Cuándo usar / Cuándo no usar

**Usar** `Badge` cuando:
- Hay que mostrar el estado de un registro de un vistazo ("Al día", "Vencida").
- Hay que clasificar algo por categoría (tipo de cita, especialidad).
- Hay que mostrar un dato neutro y corto junto a un título (una fecha): `type=outline`.

**Usar** `Badge Filter` cuando:
- Hay que mostrar los filtros u órdenes aplicados sobre una tabla y dejar quitarlos uno a uno.

**No usar** cuando:
- El texto es largo o es una frase: usa texto normal o un mensaje.
- Es una acción: usa un `Button`.
- Se quiere elegir una opción entre varias: usa `Selection Pill` o `Segmented Button`.
- Es un aviso que requiere atención: usa un `Toast` o un mensaje de feedback.

## Casos de uso

- Estado de una actividad de un paciente: Al día · Pendiente · Vencida · No aplica (ver `design/foundations/content.md`).
- Categoría de un registro en una tabla o una tarjeta.
- Fecha de creación junto al título de un registro (`outline`).
- Filtros activos encima de una tabla (`Badge Filter`).

## Do / Don't

| Do | Don't |
|---|---|
| Una o dos palabras ("Vencida") | Frases o textos que necesitan salto de línea |
| Usa siempre el mismo color para el mismo estado o categoría en todo el producto | Cambiar el color de un estado entre pantallas |
| Acompaña el color con un texto claro | Comunicar el estado solo con el color |
| Muestra iconos solo si aportan significado | Dejar los iconos de ejemplo de Figma (vienen visibles por defecto) |
| Usa `outline` para datos neutros | Usar `outline` para estados |

## Contenido y microcopy

- Estilo oración: solo la primera letra en mayúscula ("Al día"), sin punto final.
- Estados de actividad: los textos de `design/foundations/content.md`.
- `Badge Filter`: nombre del filtro y su valor de forma breve ("Estado: Vencida").

## Comportamiento

- `Badge` es informativo: no responde al click.
- Los iconos de `Badge`, incluida la `x`, son decorativos: no hacen nada al pulsarlos.
- `Badge Filter`: al pulsar la `x` se quita ese filtro y la tabla se actualiza.
- El texto no hace salto de línea; el badge crece con su contenido.

## Relación con otros elementos

- Se usa dentro de `Table`, `Card`, `List` y en cabeceras de registro.
- `Badge Filter` va en `Table/Criteria`, junto a `Filter Button`. Las reglas de label, orden y posición de los chips están en el pattern [Table Criteria](../../patterns/table-criteria/usage.md).
- Los iconos son de Lucide (ver `design/foundations/iconography.md`).

## Referencias

- Figma: página `🔗 Badge` (node `57:20`); badge `57:131`, filtro `273:5025`.
- `design/foundations/color.md` (colores de acento), `content.md` (estados).
