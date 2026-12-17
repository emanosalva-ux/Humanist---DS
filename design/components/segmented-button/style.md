---
name: Segmented Button
type: component
status: draft
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# Segmented Button — Estilo

## Anatomía

1. **Contenedor** (`Segmented Button`, en Paper `Segmented Button`): auto layout horizontal que ajusta su tamaño al contenido.
2. **Slot `items`**: auto layout horizontal. Solo admite instancias de la pieza interna.
3. **Item** (pieza interna; en Paper `Segmented Button Item`, publicado para poder insertarlo en el slot desde otros archivos): cada segmento. Auto layout horizontal con:
   - `icon` (opcional, intercambiable; por defecto `folder-closed`).
   - `label` (texto, siempre visible).

## Variantes

El contenedor no tiene variantes; solo el slot `items`.

El item tiene:

| Propiedad (Paper) | Tipo | Valores | Por defecto |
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
| No seleccionado (`selected=false`) | Ninguno (se ve el fondo del contenedor) | `text-secondary` | — |
| Seleccionado (`selected=true`) | `bg-page` | `text-default` | Effect style `shadow-elevation-1` |

Foco: no está definido en Paper (ver accessibility.md).

## Tokens

<!-- Qué token usa cada parte en cada estado. Nunca valores literales. -->

| Parte | Propiedad | Token |
|---|---|---|
| Contenedor | Fondo | `bg-surface-2` |
| Contenedor | Padding (4 lados) | `p-1` |
| Contenedor | Radio | `rounded-md` |
| Slot `items` | Separación entre items | `gap-1` |
| Item | Padding horizontal | `px-4` |
| Item | Padding vertical | `py-1` |
| Item | Separación icono–texto | `gap-1` |
| Item | Radio | `rounded-sm` |
| Item seleccionado | Fondo | `bg-page` |
| Item seleccionado | Sombra | `shadow-elevation-1` (color de sombra `--shadow-subtle`, `--hs-shadow-blur-2`, `--hs-shadow-offset-2`) |
| `icon` | Tamaño | `size-5` |
| `icon` | Color | Hereda el del texto: `text-secondary` / `text-default` |
| `label` | Tipografía | Text style `text-body-sm-semibold` |
| `label` | Color (no seleccionado) | `text-secondary` |
| `label` | Color (seleccionado) | `text-default` |

## Motion y animaciones

<!-- Duración y easing con tokens de design/foundations/motion.md -->

No definido en Paper.

## Responsive

- Ancho: el contenedor abraza su contenido (hug) y cada segmento se ajusta a su texto e icono.
- El alto del item resulta del padding y del contenido; no hay token de alto.
- Texto largo: no se trunca (truncado desactivado en `label` en Paper); el item crece con el texto.
