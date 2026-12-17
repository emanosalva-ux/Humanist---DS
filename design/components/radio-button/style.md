---
name: Radio Button
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=150-72
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# Radio Button — Estilo

## Anatomía

**Grupo** (`Radio Button Group`): auto layout vertical, separación `space/level-2` entre etiqueta, opciones y texto de ayuda.

| Capa | Qué es | Visible |
|---|---|---|
| `label` (frame) | Fila horizontal con `label`, `mandatory` e `info`, separación `space/level-1` | Siempre |
| `label` (texto) | Etiqueta del grupo | Siempre |
| `mandatory` | Asterisco "*" | Propiedad `showMandatory` |
| `info` | Instancia del icono `info` | Propiedad `showInfo` |
| `items` (slot) | Opciones, en vertical con separación `space/level-2`, ancho fill | Siempre |
| `helper` | Texto de ayuda | Solo en `validation=error` |

**Opción** (`Radio Button Item`): auto layout horizontal, separación `space/level-2` entre `radio` y `label`.

| Capa | Qué es |
|---|---|
| `radio` | Instancia del control |
| `label` | Texto de la opción |

**Control** (`_Radio Button Control`): círculo de `dimension/size-6`, radio `border/radius/full`, borde `border/width/sm`. Cuando está seleccionado contiene `dot`: círculo de `dimension/size-4`.

## Variantes

| Pieza | Propiedad | Valores | Por defecto |
|---|---|---|---|
| Control | `checked` | `false`, `true` | `false` |
| Control | `state` | `default`, `disabled` | `default` |
| Opción | `state` | `default`, `disabled` | `default` |
| Grupo | `validation` | `none`, `error` | `none` |

Solo existe versión vertical. No hay tamaños.

## Estados

No hay estados de hover ni pressed. El foco no es un estado del componente: se dibuja con el componente **Focus Ring** (ver `design/foundations/accessibility.md`).

**Control**

| Variante | Fondo | Borde | Punto `dot` |
|---|---|---|---|
| `checked=false` | `color/background/page` | `color/border/accent/primary` | — |
| `checked=true` | `color/background/page` | `color/border/accent/primary` | `color/background/action/base-solid` |
| `state=disabled` | igual | igual | igual; todo el control con `opacity/disabled` |

**Opción**

| Estado | Texto | Control |
|---|---|---|
| `default` | `color/foreground/base` | `state=default` |
| `disabled` | `color/foreground/action/disabled` | `state=disabled` |

**Grupo**

| Estado | Cambio |
|---|---|
| `default` | Sin texto de ayuda |
| `error` | Aparece `helper`. Etiqueta y radios no cambian de color |

## Tokens

| Pieza / parte | Propiedad | Token |
|---|---|---|
| Grupo | Separación vertical | `space/level-2` |
| Grupo · fila de etiqueta | Separación | `space/level-1` |
| Grupo · `label` | Estilo / color | `body/sm/bold` · `color/foreground/base` |
| Grupo · `mandatory` | Estilo / color | `body/sm/bold` · `color/foreground/accent/red` |
| Grupo · `info` | Alto | `dimension/size-6` · color `color/foreground/caption-1` |
| Grupo · `items` | Separación | `space/level-2` |
| Grupo · `helper` | Estilo / color | `body/xsm/medium` · `color/foreground/feedback/error` |
| Opción | Separación | `space/level-2` |
| Opción · `label` | Estilo | `body/sm/regular` |
| Opción · `label` | Color | `color/foreground/base` · disabled: `color/foreground/action/disabled` |
| Control | Tamaño | `dimension/size-6` |
| Control | Radio / borde | `border/radius/full` · `border/width/sm` |
| Control | Fondo / color del borde | `color/background/page` · `color/border/accent/primary` |
| Control · `dot` | Tamaño / color | `dimension/size-4` · `color/background/action/base-solid` |
| Control disabled | Opacidad | `opacity/disabled` |

## Motion y animaciones

Sin animaciones definidas en Figma.

## Responsive

- El grupo ajusta su ancho al contenido; las opciones ocupan todo el ancho del slot.
- El texto largo de una opción hace salto de línea; el control se mantiene alineado con la primera línea.

## Referencias

- Figma: grupo `150:72`, opción `150:45`, control `150:38`.
- `design/foundations/spacing.md`, `typography.md`, `color.md`, `shape.md`.
