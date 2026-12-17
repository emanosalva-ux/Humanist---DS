---
name: Focus Ring
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=824-2860
storybook:
last_synced: 2026-12-16
sync: pending-code
---

# Focus Ring — Estilo

## Anatomía

Auto layout horizontal que ajusta su tamaño al contenido (hug), sin padding ni relleno.

| Capa | Qué es | Visible |
|---|---|---|
| `content` | Instancia del elemento interactivo (propiedad `content`, intercambio de instancia). Por defecto, `Button` `type=primary, size=sm` | Siempre |
| `ring` | Marco sin relleno con el borde del anillo. Posición absoluta en `-4, -4`, restricciones `stretch` en ambos ejes: mide el contenido + 8 px en cada eje | Siempre |

## Variantes

| Propiedad | Tipo | Valores | Por defecto |
|---|---|---|---|
| `radius` | Variante | `4`, `8`, `12`, `16`, `20`, `full` | `4` |
| `content` | Intercambio de instancia | 23 componentes preferidos (ver [Uso](usage.md#relación-con-otros-elementos)) | `Button` |

6 variantes. Solo cambia el radio del anillo; el borde y la separación son iguales en todas.

## Estados

No tiene estados: el componente es en sí el estado de foco del elemento que envuelve.

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| `ring` | Color del borde | `color/border/action/primary-event` |
| `ring` | Grosor del borde | `border/width/sm` (alineado por dentro) |
| `ring` · `radius=4` | Radio | `border/radius/xsm` |
| `ring` · `radius=8` | Radio | `border/radius/sm` |
| `ring` · `radius=12` | Radio | `border/radius/md` |
| `ring` · `radius=16` | Radio | `border/radius/lg` |
| `ring` · `radius=20` | Radio | `border/radius/xlg` |
| `ring` · `radius=full` | Radio | `border/radius/full` |
| `ring` | Separación con el contenido | 4 px fijos, sin token a propósito (posición `-4, -4`) |

## Motion y animaciones

Sin animaciones: el anillo aparece y desaparece sin transición.

## Responsive

El anillo se estira con el contenido en cualquier ancho. No cambia con el tamaño de pantalla.

## Referencias

- Figma: `Focus Ring` `824:2893`; variantes `radius=4` `824:2861`, `radius=8` `824:2869`, `radius=12` `824:2877`, `radius=16` `824:2885`, `radius=20` `1013:42`, `radius=full` `1013:50`.
