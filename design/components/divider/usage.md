---
name: Divider
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=90-33
storybook:
last_synced: 2026-12-10
sync: pending-code
---

# Divider — Uso

## Propósito

Línea fina que separa contenido dentro de una misma superficie: grupos de acciones, secciones de un panel, elementos de una barra. No tiene contenido ni comportamiento.

## Cuándo usar / Cuándo no usar

**Usar:**
- Para separar dos grupos de elementos relacionados que comparten superficie (por ejemplo, el chip de orden y los chips de filtro en Table Criteria).
- Cuando el espacio por sí solo no basta para que se entienda la agrupación.

**No usar:**
- Entre cada elemento de una lista: es ruido visual. Usar espacio (`space/*`).
- Para dar forma a un contenedor: para eso están el borde y el fondo del propio componente.
- Como separador entre grupos de páginas de Figma: eso es un `Divider` de documentación (`-`), no este componente.

## Casos de uso

- Divisor vertical entre grupos de la barra de criterios de una tabla.
- Divisor horizontal entre secciones de un panel, menú o drawer.

## Do / Don't

| Do | Don't |
|---|---|
| Usar `size=sm` por defecto | Usar `md` o `lg` para dar más peso a una sección: el énfasis se resuelve con jerarquía, no con grosor |
| Usar `surface=on-surface` cuando el divisor va sobre un fondo de superficie (cards, paneles) | Cambiar el color a mano |
| Dejar que el divisor ocupe todo el largo del contenedor | Fijar su largo a mano |
| Usar `orientation=vertical` solo en filas | Colocarlo en un contenedor sin espacio a ambos lados |

## Contenido y microcopy

No tiene texto.

## Comportamiento

Estático: no tiene hover, foco ni estados. El grosor es fijo y el largo rellena el eje largo del contenedor.

## Relación con otros elementos

Lo usa el pattern [Table Criteria](../../patterns/table-criteria/usage.md) (divisor vertical entre el chip de orden y los filtros). No depende de otros componentes.

## Referencias

- Figma: página `🔗 Divider` (node `90:20`), component set `90:33`.
