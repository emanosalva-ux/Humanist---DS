---
name: Divider
type: component
status: draft
storybook:
last_synced: 2026-12-10
sync: pending-code
---

# Divider — Estilo

## Anatomía

Una sola línea sin capas internas: el propio nodo de cada variante es el trazo, sin relleno. El grosor es la dimensión transversal (alto si es horizontal, ancho si es vertical) y está vinculado a `border-sm`, `border-md`…. El largo rellena el eje largo del contenedor.

## Variantes

| Propiedad | Valores | Por defecto |
|---|---|---|
| `orientation` | `horizontal` · `vertical` | `horizontal` |
| `size` | `sm` · `md` · `lg` | `sm` |
| `surface` | `default` · `on-surface` | `default` |

12 variantes (2 × 3 × 2).

| `size` | Grosor | Token |
|---|---|---|
| `sm` | 1 px | `border-sm` |
| `md` | 2 px | `border-md` |
| `lg` | 4 px | `border-lg` |

| `surface` | Uso | Color |
|---|---|---|
| `default` | Sobre el fondo de página | `border-base` |
| `on-surface` | Sobre fondos de superficie | `border-action-base` |

## Estados

No tiene estados de interacción.

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| Línea | Grosor (alto en horizontal, ancho en vertical) | `border-sm` · `border-md` · `border-lg` según `size` |
| Línea | Color con `surface=default` | `border-base` (Light `neutral/300` · Dark `neutral/600`) |
| Línea | Color con `surface=on-surface` | `border-action-base` (`neutral/400` en Light y Dark) |

## Motion y animaciones

Sin animaciones.

## Responsive

Sin cambios por breakpoint: el largo se adapta al contenedor.
