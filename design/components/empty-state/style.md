---
name: Empty State
type: component
status: draft
storybook:
last_synced: 2026-12-11
sync: pending-code
---

# Empty State — Estilo

## Anatomía

Auto layout vertical, centrado en ambos ejes, ancho fijo y alto ajustado al contenido (ancho de referencia 820 px).

| Capa (Paper) | Descripción | Tokens |
|---|---|---|
| Contenedor | Padding 40 px · gap 24 px | `p-10` · `gap-6` |
| `texts` | Agrupa título y descripción. Gap 8 px | `gap-2` |
| `title` | Título | Estilo `text-body-md-bold` · `text-heading` |
| `description` | Descripción | Estilo `text-body-sm-regular` · `text-caption-1` |
| `action` | Instancia de `Button` `primary` `lg` | Ver [Button](../button/style.md). Visible con `showAction` |

El set no incluye ilustración (ver «Por confirmar» en [Código](code.md#por-confirmar-en-paper)).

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
| `true` | `bg-surface-2` | `rounded-md` (12 px) |
| `false` | Ninguno (transparente) | Ninguno |

## Estados

Sin estados de interacción. El botón tiene los suyos.

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Padding | `p-10` |
| Contenedor | Gap | `gap-6` |
| Contenedor `background=true` | Relleno | `bg-surface-2` |
| Contenedor `background=true` | Radio | `rounded-md` |
| `texts` | Gap | `gap-2` |
| `title` | Color | `text-heading` |
| `title` | Tipografía | `text-body-md-bold` (`typography/size/md`, `line-height/md`, `weight/bold`) |
| `description` | Color | `text-caption-1` |
| `description` | Tipografía | `text-body-sm-regular` (`typography/size/sm`, `line-height/sm`, `weight/regular`) |
| `action` | Instancia | [Button](../button/style.md#tokens) `primary` `lg` |

## Motion y animaciones

Sin animaciones.

## Responsive

La tipografía cambia por modo (Desktop o Mobile) con las variables de `typography/*`. El ancho se adapta al contenedor. El comportamiento por breakpoint (padding, tamaño del botón) está pendiente.
