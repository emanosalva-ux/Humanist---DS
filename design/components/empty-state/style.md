---
name: Empty State
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=87-53
storybook:
last_synced: 2026-12-11
sync: pending-code
---

# Empty State — Estilo

## Anatomía

Auto layout vertical, centrado en ambos ejes, ancho fijo y alto ajustado al contenido (ancho de referencia 820 px).

| Capa (Figma) | Descripción | Tokens |
|---|---|---|
| Contenedor | Padding 40 px · gap 24 px | `space/level-9` · `space/level-6` |
| `texts` | Agrupa título y descripción. Gap 8 px | `space/level-2` |
| `title` | Título | Estilo `body/md/bold` · `color/foreground/heading` |
| `description` | Descripción | Estilo `body/sm/regular` · `color/foreground/caption-1` |
| `action` | Instancia de `Button` `primary` `lg` | Ver [Button](../button/style.md). Visible con `showAction` |

El set no incluye ilustración (ver «Por confirmar» en [Código](code.md#por-confirmar-en-figma)).

## Variantes

| Propiedad | Tipo | Valores | Por defecto |
|---|---|---|---|
| `background` | Variante | `true` · `false` | `true` |
| `showAction` | Booleana | `true` · `false` | `true` |
| `title` | Texto | — | "Selecciona una ciudad para ver la agenda" |
| `description` | Texto | — | "Para visualizar las jornadas disponibles, primero debes elegir una ciudad." |

2 variantes (`background`); `showAction` es booleana independiente.

| `background` | Relleno | Radio |
|---|---|---|
| `true` | `color/background/surface-2` | `border/radius/md` (12 px) |
| `false` | Ninguno (transparente) | Ninguno |

## Estados

Sin estados de interacción. El botón tiene los suyos.

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Padding | `space/level-9` |
| Contenedor | Gap | `space/level-6` |
| Contenedor `background=true` | Relleno | `color/background/surface-2` |
| Contenedor `background=true` | Radio | `border/radius/md` |
| `texts` | Gap | `space/level-2` |
| `title` | Color | `color/foreground/heading` |
| `title` | Tipografía | `body/md/bold` (`typography/size/md`, `line-height/md`, `weight/bold`) |
| `description` | Color | `color/foreground/caption-1` |
| `description` | Tipografía | `body/sm/regular` (`typography/size/sm`, `line-height/sm`, `weight/regular`) |
| `action` | Instancia | [Button](../button/style.md#tokens) `primary` `lg` |

## Motion y animaciones

Sin animaciones.

## Responsive

La tipografía cambia por modo (Desktop o Mobile) con las variables de `typography/*`. El ancho se adapta al contenedor. El comportamiento por breakpoint (padding, tamaño del botón) está pendiente.

## Referencias

- Figma: component set `87:53` (página `87:20`).
