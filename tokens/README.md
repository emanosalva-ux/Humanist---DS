# Tokens

Valores del design system: color, opacidad, espaciado, medidas, forma, tipografía, elevación, movimiento y pantallas.

- **Este repositorio es la única fuente de verdad.** Los tokens se editan aquí; Paper y el código se generan a partir de estos JSON.
- Formato: JSON según el estándar W3C Design Tokens (DTCG).
- Los nombres siguen los grupos de Tailwind 4: **el nombre de un token es el de su clase** (`bg.page` → `bg-page`).
- La explicación de cómo y cuándo usar cada token está en `design/foundations/`.

## Primitivos y semánticos

| Capa | Archivos | Se usa… |
|---|---|---|
| **Primitivo** | `color/primitives.json`, `size/scale.json`, `breakpoints/mobile.json`, `breakpoints/desktop.json`, `effects/shadow.json` | Solo como referencia de otros tokens. No tienen clase ni van a Paper. En CSS son `--hs-*`. |
| **Semántico** | Todos los demás | En diseño (Paper) y en código (clases de Tailwind). |

## Archivos

| Archivo | Contenido | Ejemplo → clase |
|---|---|---|
| `color/primitives.json` | Paleta (`color.<tono>.<paso>`) y escala de opacidad (`opacity.05…95`) | — |
| `size/scale.json` | Escala de medidas (`scale.0` = 1 px … `scale.full` = 9999 px) | — |
| `breakpoints/mobile.json`, `desktop.json` | Tipografía por pantalla: `typography.family`, `weight`, `size`, `line-height`, `paragraph-spacing` | — |
| `effects/shadow.json` | Piezas de las sombras: `blur`, `spread`, `offset` | — |
| `color/semantic.light.json`, `semantic.dark.json` | `bg`, `text`, `border`, `chart`, `shadow` (color y opacidad) y `opacity.disabled` | `bg.page` → `bg-page` |
| `size/spacing.json` | `level-N`: espacio dentro y entre elementos | `level-4` → `p-level-4`, `gap-level-4` |
| `size/dimension.json` | `size-N`: medidas de elementos | `size-11` → `h-size-11`, `w-size-11` |
| `shape/border.json` | `rounded`, `border-width`, `stroke-width` | `rounded.md` → `rounded-md` |
| `effects/elevation.json` | `shadow.elevation-N`, `shadow.focus-ring` | `shadow-elevation-2` |
| `motion/motion.json` | `duration`, `ease` | `duration-level-3`, `ease-enter` |
| `typography/styles.json` | `font.sans` y estilos de texto `text.<estilo>` | `text.heading-h1` → `text-heading-h1` |
| `breakpoints/screens.json` | Pantallas: `screen-mobile` (402), `screen-tablet` (820), `screen-small` (1280), `screen-standard` (1440, ancho de diseño base), `screen-large` (1920) | `screen-tablet` → `max-screen-tablet:`, `screen-large:` |
| `build.mjs` | Generador (ver abajo) | — |
| `MAPEO-TAILWIND.md` | Tabla completa de equivalencias. Se genera: no editar | — |

Notas de formato:

- `shadow.subtle`, `default` y `strong` son **opacidades** que se aplican a `shadow.color`; `elevation.json` las combina.
- Los estilos de texto llevan en `$extensions` → `co.humanist` el `paragraphSpacing` y el `textDecoration`, que DTCG no recoge. Los `*-underline` no generan nada propio: se usa el estilo base + `underline`.
- El letter-spacing se guarda en `em`: −0,63 % → `-0.0063em`.

## Generar

```
npm run tokens
```

No tiene dependencias. Genera tres archivos que no se editan a mano:

| Salida | Para qué |
|---|---|
| `build/tokens/theme.css` | Tema de Tailwind 4 |
| `build/tokens/paper-tokens.json` | Tokens para importar en Paper (nombre, tipo, valor base y el otro modo en la descripción) |
| `tokens/MAPEO-TAILWIND.md` | Tabla de equivalencias: token → Paper → variable de Tailwind → clases |

### Cómo está hecho `theme.css`

```css
@import "tailwindcss";
@import "./build/tokens/theme.css";
```

Cinco bloques, cada uno con una sola responsabilidad:

1. **Primitivos** (`:root`): las variables `--hs-*`, con los valores crudos.
2. **Semánticos** (`:root`): las variables con el nombre de Paper (`--bg-page`, `--level-4`, `--rounded-md`…), que apuntan a primitivos. Lo que Paper exporta usa estos nombres, así que funciona tal cual.
3. **Dark** (`[data-theme="dark"]`): cambia los semánticos de color. Ponlo en `<html>`. La variante `dark:` existe para excepciones, pero normalmente no hace falta: `bg-page` ya cambia sola.
4. **Mobile** (`@media (width < 820px)`): cambia los primitivos de tipografía. La base es Desktop (desktop-first, diseño a 1440 px); Tablet aún no tiene valores propios y usa los de Desktop.

**Desktop-first:** las clases sin prefijo son de escritorio. Para pantallas menores se usan las variantes `max-`: `max-screen-standard:` (< 1440), `max-screen-small:` (< 1280, Tablet y Mobile), `max-screen-tablet:` (< 820, Mobile). Para pantallas mayores, `screen-large:` (≥ 1920). `screen-mobile` no genera variante.
5. **Tailwind** (`@theme static inline`): empieza con `--*: initial`, que borra todo el tema por defecto de Tailwind (`bg-red-500`, `p-4`, `text-lg`, `shadow-md`, `md:`… dejan de existir). Después define los grupos estrictos de Tailwind apuntando a las variables de `:root`.

**Grupos estrictos:** cada token genera clases solo en las propiedades que le corresponden.

| Token | Clases que existen | No existen |
|---|---|---|
| `bg.*` | `bg-` | `text-page`, `border-page` |
| `text.*` (texto e iconos con `currentColor`) | `text-` | `bg-heading` |
| `border.*` | `border-` | `bg-base` |
| `chart.*` | `bg-`, `fill-`, `stroke-` | `text-chart-*` |
| `level-N` | `p-`, `gap-`, `space-x/y-`, `m-` (y sus lados: `px-`, `mt-`, `-mt-`…) | `w-level-N`, `top-level-N` |
| `size-N` | `w-`, `h-`, `size-`, `min-w/h-`, `max-w/h-` | `p-size-N`, `m-size-N` |
| `text.<estilo>` | `text-<estilo>` (tamaño, interlineado, tracking y peso a la vez) | `leading-…`, `font-<estilo>` sueltos |

Sin equivalente en Paper (solo código): `border-width`, `stroke-width`, `shadow.elevation-*`, `shadow.focus-ring`, `duration` y `ease`. En Paper, las sombras se arman con `--shadow-color` y las opacidades `--shadow-subtle/default/strong`.

**No pegues en el proyecto el bloque `@theme` que exporta Paper**: el tema sale solo de `npm run tokens`.

## Paper

Paper no tiene modos: guarda el valor base (Light y Desktop) y el otro modo va en la descripción del token. Los tipos que admite son color, opacidad, spacing, radius, fuente, tamaño, interlineado, tracking, peso y breakpoint; cada estilo de texto se reparte en 4 tokens con el mismo nombre (`--text-`, `--leading-`, `--tracking-` y `--font-heading-h1`).
