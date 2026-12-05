# Tokens

Valores del design system versionados en el repositorio (color, tipografía, espaciado, radios, elevación, motion, breakpoints). Por ahora solo están el color y la opacidad.

- Formato: JSON según el estándar W3C Design Tokens (DTCG).
- Jerarquía: **primitivos** (`color.neutral.50`) → **semánticos** (`color.background.page`). Los nombres son los de Figma.
- Los temas (claro/oscuro) se resuelven en la capa semántica.
- Hoy los valores se editan en Figma y se traen aquí. La importación todavía no está automatizada.
- Nadie usa valores literales.

La explicación de cómo y cuándo usar cada token está en `design/foundations/`.

## Archivos

| Archivo | Contenido |
|---|---|
| `color/primitives.json` | Paleta cruda y escala de opacidad |
| `color/semantic.light.json` | Tokens semánticos, modo Light |
| `color/semantic.dark.json` | Tokens semánticos, modo Dark |
| `build.mjs` | Genera el CSS con Style Dictionary |

Los colores con opacidad guardan en `$value` el color ya calculado (hex de 8 dígitos) y en `$extensions` → `co.humanist.figma` las referencias al color y a la opacidad. El CSS generado usa esas referencias: si cambian, hay que actualizar también `$value`.

## Generar el CSS

```
npm install
npm run tokens
```

La salida es `build/tokens/theme.css`, para Tailwind 4. No se edita a mano.

- Variables `--hs-*`: valores del sistema. Dark se activa con `data-theme="dark"`.
- Bloque `@theme`: expone solo los colores semánticos y desactiva la paleta por defecto de Tailwind.
- Los colores de sombra (`effects/shadow/color/*`) están como variables `--hs-*`, sin utilidad de Tailwind.

## Nombres de las clases

El grupo del token decide el tipo de clase y no se repite en el nombre:

| Token en Figma | Clases | Ejemplo |
|---|---|---|
| `color/background/<nombre>` | `bg-` | `bg-page`, `bg-accent-green` |
| `color/text-icon/<nombre>` | `text-` (los iconos heredan con `fill-current` / `stroke-current`) | `text-base`, `text-heading` |
| `color/border/<nombre>` | `border-`, `outline-`, `ring-` | `border-base`, `outline-action-primary-event` |
| `color/chart/<nombre>` | `bg-`, `fill-`, `stroke-`, `text-` | `bg-chart-green`, `fill-chart-green` |

Cada color sirve solo para su tipo de clase: `bg-heading` no existe. **`text-base` es el color `color/text-icon/base`**, no el tamaño de letra de 16 px de Tailwind.

```css
@import "tailwindcss";
@import "./build/tokens/theme.css";
```
