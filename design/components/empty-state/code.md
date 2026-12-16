---
name: Empty State
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=87-53
storybook:
last_synced: 2026-12-11
sync: pending-code
---

# Empty State — Código (handoff)

## API / props

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `title` | string | — | — | Título (obligatorio) |
| `description` | string | — | — | Descripción |
| `background` | boolean | — | `true` | Fondo de superficie con esquinas redondeadas |
| `action` | `{ label: string; onClick: () => void; type?: string; icon?: string }` | — | — | Acción. Si no se pasa, no se muestra el botón. Corresponde a `showAction` |

En código no hay `showAction`: la acción existe si se pasa `action`. El botón es `Button` `primary` `lg` por defecto; se sobrescribe (por ejemplo, `secondary` sin icono en `no-results`).

## Correspondencia Figma ↔ código

| Propiedad en Figma | Prop en código |
|---|---|
| Componente `Empty State` | `EmptyState` |
| `title` | `title` |
| `description` | `description` |
| `background` | `background` |
| `showAction` | Se calcula: `action !== undefined` |
| Instancia `action` (`Button`) | `action` (etiqueta, tipo, icono, evento) |

## Eventos

Ninguno propio. La acción emite el `onClick` de su `Button`.

## Composición

`EmptyState` > `texts` (`title` + `description`) + `Button` (opcional). No acepta hijos.

## Tokens por parte

Ver [Estilo](style.md#tokens).

## Comportamiento técnico

- Texto alineado y centrado; el bloque se centra en el contenedor.
- `Table` lo usa con `background=false`:
  - `empty`: sin acción.
  - `no-results`: acción `secondary` `lg`, "Limpiar filtros", sin iconos; llama a `onClearFilters`.
- Los textos se pasan por prop, no están fijos en el componente.

## Casos límite

- Sin `description`: solo título; la acción sigue siendo válida.
- Título o descripción muy largos: el texto hace salto de línea, sin truncar.
- `background=true` dentro de un contenedor con fondo propio: evitar; usar `background=false`.

## Por confirmar en Figma

1. La descripción del set menciona una ilustración, pero no hay ninguna capa. Decidir si se añade o se retira de la descripción.
2. El texto por defecto del botón es "Nuevo" con icono a la izquierda; confirmar si es intencional o un resto de la variante de ejemplo.
3. Las instancias del botón en `Table` son una sobrescritura (`secondary`, sin icono); evaluar si `Empty State` debe exponer `type` e icono como propiedades.
4. Los valores de color en Light y Dark no se resolvieron en Figma hasta el hex; se verificó el contraste desde los tokens exportados (ver [Accesibilidad](accessibility.md)).

## Referencias

- Figma: component set `87:53` (página `87:20`).
- Código y Storybook: pendientes.
