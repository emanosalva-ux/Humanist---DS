---
name: Divider
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=90-33
storybook:
last_synced: 2026-12-10
sync: pending-code
---

# Divider — Estilo

## Anatomía

Una sola línea sin capas internas: el propio nodo de cada variante es el trazo, sin relleno. El grosor es la dimensión transversal (alto si es horizontal, ancho si es vertical) y está vinculado a `border/width/*`. El largo rellena el eje largo del contenedor.

## Variantes

| Propiedad | Valores | Por defecto |
|---|---|---|
| `orientation` | `horizontal` · `vertical` | `horizontal` |
| `size` | `sm` · `md` · `lg` | `sm` |
| `surface` | `default` · `on-surface` | `default` |

12 variantes (2 × 3 × 2).

| `size` | Grosor | Token |
|---|---|---|
| `sm` | 1 px | `border/width/sm` |
| `md` | 2 px | `border/width/md` |
| `lg` | 4 px | `border/width/lg` |

| `surface` | Uso | Color |
|---|---|---|
| `default` | Sobre el fondo de página | `color/border/base` |
| `on-surface` | Sobre fondos de superficie | `color/border/action/base` |

## Estados

No tiene estados de interacción.

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| Línea | Grosor (alto en horizontal, ancho en vertical) | `border/width/sm` · `border/width/md` · `border/width/lg` según `size` |
| Línea | Color con `surface=default` | `color/border/base` (Light `neutral/300` · Dark `neutral/600`) |
| Línea | Color con `surface=on-surface` | `color/border/action/base` (`neutral/400` en Light y Dark) |

## Motion y animaciones

Sin animaciones.

## Responsive

Sin cambios por breakpoint: el largo se adapta al contenedor.

## Referencias

- Figma: component set `90:33` (página `90:20`).
