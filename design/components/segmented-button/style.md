---
name: Segmented Button
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=73-32
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# Segmented Button — Estilo

## Anatomía

1. **Contenedor** (`Segmented Button`, en Figma `Segmented Button`): auto layout horizontal que ajusta su tamaño al contenido.
2. **Slot `items`**: auto layout horizontal. Solo admite instancias de la pieza interna.
3. **Item** (pieza interna; en Figma `Segmented Button Item`, publicado para poder insertarlo en el slot desde otros archivos): cada segmento. Auto layout horizontal con:
   - `icon` (opcional, intercambiable; por defecto `folder-closed`).
   - `label` (texto, siempre visible).

## Variantes

El contenedor no tiene variantes; solo el slot `items`.

El item tiene:

| Propiedad (Figma) | Tipo | Valores | Por defecto |
|---|---|---|---|
| `label` | Texto | — | "Opción" |
| `showIcon` | Booleano | `true`, `false` | `true` |
| `↳ icon` | Intercambio de instancia | iconos | `folder-closed` |
| `selected` | Variante | `false`, `true` | `false` |

## Estados

<!-- default, hover, focus, pressed, disabled, loading, error… -->

No tiene hover ni disabled.

| Estado | Fondo | Texto e icono | Sombra |
|---|---|---|---|
| No seleccionado (`selected=false`) | Ninguno (se ve el fondo del contenedor) | `color/text-icon/secondary` | — |
| Seleccionado (`selected=true`) | `color/background/page` | `color/text-icon/base` | Effect style `shadow/segmented button` |

Foco: no está definido en Figma (ver accessibility.md).

## Tokens

<!-- Qué token usa cada parte en cada estado. Nunca valores literales. -->

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Fondo | `color/background/surface-2` |
| Contenedor | Padding (4 lados) | `space/50` |
| Contenedor | Radio | `border/radius/md` |
| Slot `items` | Separación entre items | `space/50` |
| Item | Padding horizontal | `space/200` |
| Item | Padding vertical | `space/50` |
| Item | Separación icono–texto | `space/50` |
| Item | Radio | `border/radius/sm` |
| Item seleccionado | Fondo | `color/background/page` |
| Item seleccionado | Sombra | `shadow/segmented button` (variables `effects/drop-shadow/soft`, `effects/drop-shadow/blur-size 1`, `effects/drop-shadow/position-size 1`) |
| `icon` | Tamaño | `dimension/size 7` |
| `icon` | Color | Hereda el del texto: `color/text-icon/secondary` / `color/text-icon/base` |
| `label` | Tipografía | Text style `body/sm/semibold` |
| `label` | Color (no seleccionado) | `color/text-icon/secondary` |
| `label` | Color (seleccionado) | `color/text-icon/base` |

## Motion y animaciones

<!-- Duración y easing con tokens de design/foundations/motion.md -->

No definido en Figma.

## Responsive

- Ancho: el contenedor abraza su contenido (hug) y cada segmento se ajusta a su texto e icono.
- El alto del item resulta del padding y del contenido; no hay token de alto.
- Texto largo: no se trunca (truncado desactivado en `label` en Figma); el item crece con el texto.

## Referencias

- Figma: contenedor `73:32`, item `73:31`.
