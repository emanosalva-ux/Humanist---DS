---
name: Empty State
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=87-53
storybook:
last_synced: 2026-12-11
sync: pending-code
---

# Empty State — Uso

## Propósito

Mensaje que ocupa el lugar del contenido cuando no hay nada que mostrar. Explica por qué está vacío y, si hay algo que la persona pueda hacer, ofrece una acción.

## Cuándo usar / Cuándo no usar

**Usar:**
- Cuando una tabla, lista o panel no tiene registros todavía (primer uso).
- Cuando una búsqueda o unos filtros no devuelven resultados.
- Cuando falta un dato previo para mostrar el contenido (por ejemplo, elegir una ciudad para ver la agenda).

**No usar:**
- Mientras el contenido carga: usar el esqueleto (`skeletonLoading`).
- Para un error del sistema o de red: usar un mensaje de error con su propia acción de reintento.
- Para confirmar que una acción terminó bien: usar `Toast`.

## Casos de uso

- `Table` en `state=empty` y `state=no-results`.
- Pantallas que dependen de una selección previa (ciudad, sede, fecha).
- Paneles y listados nuevos sin información.

## Do / Don't

| Do | Don't |
|---|---|
| Título corto que diga qué pasa y descripción que diga qué hacer | Repetir el título en la descripción |
| Acción solo si la persona puede resolver el vacío | Poner un botón que no lleva a ningún lado |
| En `no-results`, la acción es "Limpiar filtros" (`secondary`) | Dejar sin salida a quien filtró de más |
| `background=false` dentro de un contenedor que ya tiene fondo (como `Table`) | `background=true` dentro de otro fondo de superficie: se duplica |
| Una sola acción | Dos o más botones |

## Contenido y microcopy

| Parte | Regla | Ejemplo (Table) |
|---|---|---|
| `title` | Qué pasa. Una línea | "Aún no hay registros" · "No hay resultados" |
| `description` | Por qué y qué hacer. Una o dos frases | "Cuando se creen registros aparecerán en esta tabla." · "No encontramos registros con la búsqueda o los filtros aplicados. Prueba con otros criterios." |
| Botón | Verbo o acción concreta | "Limpiar filtros" |

Los textos de cada pantalla van en `design/copy/`.

## Comportamiento

Estático: no tiene hover, foco ni estados propios. El botón tiene los estados de [Button](../button/usage.md).

- `background=true`: añade fondo de superficie y esquinas redondeadas. Para pantallas o paneles sin fondo propio.
- `background=false`: transparente. Para dentro de un contenedor con fondo, como `Table`.
- `showAction`: muestra u oculta el botón.

## Relación con otros elementos

- [Table](../table/usage.md): lo usa en `empty` (sin acción) y en `no-results` (con "Limpiar filtros"), siempre con `background=false`.
- [Button](../button/usage.md): la acción.

## Referencias

- Figma: página `🔗 Empty State` (node `87:20`), component set `87:53`.
