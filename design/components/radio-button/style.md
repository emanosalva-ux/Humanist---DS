---
name: Radio Button
type: component
status: draft
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# Radio Button — Estilo

## Anatomía

**Grupo** (`Radio Button Group`): auto layout vertical, separación `gap-2` entre etiqueta, opciones y texto de ayuda.

| Capa | Qué es | Visible |
|---|---|---|
| `label` (frame) | Fila horizontal con `label`, `mandatory` e `info`, separación `gap-1` | Siempre |
| `label` (texto) | Etiqueta del grupo | Siempre |
| `mandatory` | Asterisco "*" | Propiedad `showMandatory` |
| `info` | Instancia del icono `info` | Propiedad `showInfo` |
| `items` (slot) | Opciones, en vertical con separación `gap-2`, ancho fill | Siempre |
| `helper` | Texto de ayuda | Solo en `validation=error` |

**Opción** (`Radio Button Item`): auto layout horizontal, separación `gap-2` entre `radio` y `label`.

| Capa | Qué es |
|---|---|
| `radio` | Instancia del control |
| `label` | Texto de la opción |

**Control** (`_Radio Button Control`): círculo de `size-4`, radio `rounded-full`, borde `border-sm`. Cuando está seleccionado contiene `dot`: círculo de `size-2`.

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
| `checked=false` | `bg-page` | `border-accent-primary` | — |
| `checked=true` | `bg-page` | `border-accent-primary` | `bg-action-base-solid` |
| `state=disabled` | igual | igual | igual; todo el control con `opacity-disabled` |

**Opción**

| Estado | Texto | Control |
|---|---|---|
| `default` | `text-default` | `state=default` |
| `disabled` | `text-action-disabled` | `state=disabled` |

**Grupo**

| Estado | Cambio |
|---|---|
| `default` | Sin texto de ayuda |
| `error` | Aparece `helper`. Etiqueta y radios no cambian de color |

## Tokens

| Pieza / parte | Propiedad | Token |
|---|---|---|
| Grupo | Separación vertical | `gap-2` |
| Grupo · fila de etiqueta | Separación | `gap-1` |
| Grupo · `label` | Estilo / color | `text-body-sm-bold` · `text-default` |
| Grupo · `mandatory` | Estilo / color | `text-body-sm-bold` · `text-accent-red` |
| Grupo · `info` | Alto | `h-4` · color `text-caption-1` |
| Grupo · `items` | Separación | `gap-2` |
| Grupo · `helper` | Estilo / color | `text-body-xsm-medium` · `text-feedback-error` |
| Opción | Separación | `gap-2` |
| Opción · `label` | Estilo | `text-body-sm-regular` |
| Opción · `label` | Color | `text-default` · disabled: `text-action-disabled` |
| Control | Tamaño | `size-4` |
| Control | Radio / borde | `rounded-full` · `border-sm` |
| Control | Fondo / color del borde | `bg-page` · `border-accent-primary` |
| Control · `dot` | Tamaño / color | `size-2` · `bg-action-base-solid` |
| Control disabled | Opacidad | `opacity-disabled` |

## Motion y animaciones

Sin animaciones definidas en Paper.

## Responsive

- El grupo ajusta su ancho al contenido; las opciones ocupan todo el ancho del slot.
- El texto largo de una opción hace salto de línea; el control se mantiene alineado con la primera línea.

## Referencias

- `design/foundations/spacing.md`, `typography.md`, `color.md`, `shape.md`.
