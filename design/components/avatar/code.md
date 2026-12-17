---
name: Avatar
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=55-30
storybook:
last_synced: 2026-12-01
sync: pending-code
---

# Avatar — Código (handoff)

## API / props

Se exportan `Avatar` y `AvatarGroup`.

**Avatar**

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `name` | string | — | — | Nombre completo. Se usa para el `aria-label` y, si no se pasa `initials`, para calcular las iniciales |
| `initials` | string | 1–2 caracteres, o "+N" | — | Texto del círculo |
| `id` | string | — | — | Identificador de la persona; de él sale el color |
| `color` | enum | `gray`, `light-blue`, `green`, `purple`, `yellow`, `orange`, `red` | calculado desde `id` | Color de acento. Solo se pasa para forzar uno |
| `decorative` | boolean | `true`, `false` | `false` | `aria-hidden` cuando el nombre ya está visible al lado |

**AvatarGroup**

| Prop | Tipo | Valores | Por defecto | Descripción |
|---|---|---|---|---|
| `children` | node | Solo `Avatar` | — | Avatares (slot `avatars`) |
| `label` | string | — | — | Nombre accesible de la lista |

## Correspondencia Figma ↔ código

| Propiedad en Figma | Prop en código |
|---|---|
| `Avatar` | `Avatar` |
| `Avatar Group` | `AvatarGroup` |
| `initials` (texto) | `initials` |
| `color` | `color` |
| `type=initials` | — (único valor por ahora; cuando exista `type=image`, prop `src` con la foto) |
| Grupo · slot `avatars` | `children` |

## Eventos

Ninguno. Si el avatar es interactivo, el evento es del botón o enlace que lo envuelve.

## Composición

- `Avatar` > texto de iniciales.
- `AvatarGroup` > lista de `Avatar` superpuestos. Dentro del grupo cada `Avatar` pasa a `dimension/size-10` y lleva borde `color/border/on-color`.

## Tokens por parte

| Parte | Tokens |
|---|---|
| Avatar | `dimension/size-11`, `border/radius/full`, fondo `color/background/accent/<color>-solid` |
| Iniciales | `body/xsm/bold` + `color/foreground/accent/on-<color>` |
| Avatar en grupo | `dimension/size-10`; borde `border/width/md` + `color/border/on-color` |
| Grupo | separación −12 px (excepción documentada en `design/foundations/spacing.md`) |

## Comportamiento técnico

- Iniciales calculadas desde `name`: primera letra del primer nombre y del primer apellido, en mayúscula.
- El color se calcula a partir del identificador de la persona (por ejemplo, un hash del id módulo los 6 colores de persona: `light-blue`, `green`, `purple`, `yellow`, `orange`, `red`). Así una persona tiene siempre el mismo color. `gray` queda para el "+N" del grupo.
- La prop `color` permite forzar un color solo en casos puntuales; por defecto se calcula.

## Casos límite

- Nombre de una sola palabra: una inicial.
- Sin nombre ni iniciales: no renderizar el avatar.
- Grupo: máximo 4 círculos. Con 4 personas o menos se muestran todas; con más, 3 avatares y un cuarto "+N" en `color="gray"` con el resto.

## Referencias

- Figma: avatar `55:30`, grupo `137:24` (página `55:20`).
- Código y Storybook: pendientes.
