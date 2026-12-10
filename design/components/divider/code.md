---
name: Divider
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=90-33
storybook:
last_synced: 2026-12-10
sync: pending-code
---

# Divider — Código (handoff)

## API / props

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `orientation` | string | `horizontal`, `vertical` | `horizontal` | Dirección de la línea |
| `size` | string | `sm`, `md`, `lg` | `sm` | Grosor: 1, 2 o 4 px |
| `surface` | string | `default`, `on-surface` | `default` | Fondo sobre el que se coloca; define el color |

## Correspondencia Figma ↔ código

| Propiedad en Figma | Prop en código |
|---|---|
| Componente `Divider` | `Divider` |
| `orientation` | `orientation` |
| `size` | `size` |
| `surface` | `surface` |

Los nombres coinciden 1:1 entre Figma y código.

## Eventos

Ninguno.

## Composición

No acepta hijos. Se coloca entre dos elementos de un contenedor en flex o grid. Se recomienda `<hr>` para el horizontal, con estilos propios.

## Tokens por parte

| Parte | Token |
|---|---|
| Grosor `sm` / `md` / `lg` | `border/width/sm` · `border/width/md` · `border/width/lg` |
| Color `surface=default` | `color/border/base` |
| Color `surface=on-surface` | `color/border/action/base` |

## Comportamiento técnico

- El grosor es fijo; el largo rellena el eje largo del contenedor (`align-self: stretch` en vertical, `width: 100%` en horizontal).
- El color cambia entre Light y Dark solo con `color/border/base`; `color/border/action/base` es el mismo en ambos modos.

## Casos límite

- `orientation=vertical` en un contenedor sin alto definido: no se ve. El contenedor debe tener alto (como la fila de Table Criteria, de 20 px).
- El divisor no debe quedar como primer ni último elemento de un grupo.

## Referencias

- Figma: component set `90:33` (página `90:20`).
- Código y Storybook: pendientes.
