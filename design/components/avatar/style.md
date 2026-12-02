---
name: Avatar
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=55-30
storybook:
last_synced: 2026-12-01
sync: pending-code
---

# Avatar — Estilo

## Anatomía

**Avatar** (`Avatar`): círculo con auto layout vertical, contenido centrado.

| Capa | Qué es |
|---|---|
| contenedor | Círculo de `dimension/size-11`, radio `border/radius/full`, fondo de acento sólido |
| `initials` | Texto con las iniciales (propiedad de texto `initials`, por defecto "P") |

**Grupo** (`Avatar Group`): auto layout horizontal con un slot `avatars`.

| Capa | Qué es |
|---|---|
| `avatars` (slot) | Avatares en fila, superpuestos 12 px (separación negativa). Máximo 4 círculos |
| Avatar del grupo | Instancia de `Avatar` a `dimension/size-10`, con borde `color/border/on-color` de `border/width/md` que lo separa del avatar de al lado |

## Variantes

| Propiedad | Valores | Por defecto |
|---|---|---|
| `type` | `initials` | `initials` |
| `color` | `gray`, `light-blue`, `green`, `purple`, `yellow`, `orange`, `red` | `gray` |

- Sin variante de tamaño: el avatar suelto mide `dimension/size-11` y dentro del grupo siempre `dimension/size-10`.
- Prevista: `type=image` (foto de la persona en lugar de las iniciales). Todavía no está diseñada.

## Estados

Sin estados: el avatar no es interactivo. Si lo envuelve un elemento interactivo, el foco se dibuja con el componente **Focus Ring** (variante `radius=16` o la más cercana al círculo; ver `design/foundations/accessibility.md`).

## Tokens

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Tamaño | `dimension/size-11` · en el grupo: `dimension/size-10` |
| Contenedor | Radio | `border/radius/full` |
| Contenedor | Fondo | `color/background/accent/<color>-solid` |
| `initials` | Estilo | `body/xsm/bold` |
| `initials` | Color | `color/text-icon/accent/on-<color>` |
| Avatar del grupo | Borde | `color/border/on-color` · `border/width/md` |
| Grupo · `avatars` | Superposición | −12 px (excepción documentada en `design/foundations/spacing.md`) |

`<color>` es el valor de la propiedad `color`: por ejemplo, `color=green` usa `color/background/accent/green-solid` y `color/text-icon/accent/on-green`.

## Motion y animaciones

Sin animaciones.

## Responsive

Tamaño fijo; no cambia con el ancho de pantalla. El grupo crece en horizontal según el número de avatares.

## Referencias

- Figma: avatar `55:30`, grupo `137:24`.
- `design/foundations/color.md`, `typography.md`, `shape.md`, `spacing.md`.
