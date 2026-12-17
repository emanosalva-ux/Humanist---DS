# Tokens

Valores del design system versionados en el repositorio: color, opacidad, espaciado, medidas, bordes, tipografía, elevación, motion y breakpoints.

- Formato: JSON según el estándar W3C Design Tokens (DTCG).
- Jerarquía: **primitivos** (`color.neutral.50`, `scale.400`) → **semánticos** (`color.background.page`, `space.level-7`). Los nombres son los de Figma.
- Los modos de Figma son archivos aparte: Light/Dark en `color/semantic.*`, Desktop/Mobile en `breakpoints/*`.
- Hoy los valores se editan en Figma y se traen aquí. La importación todavía no está automatizada.
- Nadie usa valores literales.

La explicación de cómo y cuándo usar cada token está en `design/foundations/`.

## Archivos

| Archivo | Figma | Contenido |
|---|---|---|
| `color/primitives.json` | `.primitives` (`color/*`, `opacity/*`) | Paleta cruda y escala de opacidad |
| `color/semantic.light.json` | `color`, `opacity`, `effects` (color), modo Light | Colores semánticos, `opacity/disabled` y colores de sombra |
| `color/semantic.dark.json` | Ídem, modo Dark | Ídem |
| `size/scale.json` | `.primitives` (`scale/*`) | Escala primitiva de medidas (`scale/0` = 1 px, `scale/full` = 9999 px) |
| `size/spacing.json` | `spacing` | `space/level-N` |
| `size/dimension.json` | `dimension` | `dimension/size-N`, `dimension/full` |
| `shape/border.json` | `border` | `border/radius/*`, `border/width/*`, `border/icon/base` (trazo de iconos) |
| `motion/motion.json` | `motion` | `motion/duration/*`, `motion/easing/*` |
| `effects/shadow.json` | `effects` (números) | Piezas de las sombras: `blur`, `spread`, `offset` |
| `effects/elevation.json` | Effect styles | `elevation/*` y `focus/ring` |
| `breakpoints/desktop.json` | `breakpoints`, modo Desktop | `screen-*` y `typography/*` |
| `breakpoints/mobile.json` | `breakpoints`, modo Mobile | Ídem |
| `typography/styles.json` | Text styles | `heading/*` y `body/*` |
| `build.mjs` | — | Genera el CSS con Style Dictionary |

Notas de formato:

- Los colores con opacidad guardan en `$value` el color ya calculado (hex de 8 dígitos) y en `$extensions` → `co.humanist.figma` las referencias al color y a la opacidad. El CSS generado usa esas referencias: si cambian, hay que actualizar también `$value`.
- Los text styles de Figma no son nombres válidos en DTCG (`heading/.XXL` lleva punto): en el JSON van en minúsculas y sin punto (`text.heading.xxl`, `text.body.md.semibold-underline`), con el nombre de Figma en `$extensions` → `co.humanist.figma` → `name`. Ahí van también el `paragraphSpacing` y el `textDecoration`, que DTCG no recoge.
- El letter-spacing de Figma (en %) se guarda en `em`: −0,63 % → `-0.0063em`.

## Generar el CSS

```
npm install
npm run tokens
```

La salida es `build/tokens/theme.css`, para Tailwind 4. No se edita a mano.

- Variables `--hs-*`: todos los tokens. Los espacios de los nombres de Figma pasan a guion (`paragraph-spacing/size 1` → `--hs-typography-paragraph-spacing-size-1`).
- Dark se activa con `data-theme="dark"` y Mobile con `data-viewport="mobile"`. **Ponlos en `<html>`**: las sombras y los text styles se calculan en `:root` y no cambian si el atributo está en un elemento interior.
- Cada text style genera `--hs-text-<nombre>-font` (para la propiedad `font`), `-letter-spacing` y, si los tiene, `-paragraph-spacing` y `-text-decoration`.
- Bloque `@theme`: expone solo los tokens del sistema y desactiva las escalas por defecto de Tailwind (colores, espaciado, radios, sombras, curvas, fuentes, tamaños de letra y breakpoints). `p-4`, `shadow-md`, `text-lg` o `md:` ya no existen.

## Nombres de las clases

### Color

El grupo del token decide el tipo de clase y no se repite en el nombre:

| Token en Figma | Clases | Ejemplo |
|---|---|---|
| `color/background/<nombre>` | `bg-` | `bg-page`, `bg-accent-green` |
| `color/foreground/<nombre>` | `text-` (los iconos heredan con `fill-current` / `stroke-current`) | `text-base`, `text-heading` |
| `color/border/<nombre>` | `border-`, `outline-`, `ring-` | `border-base`, `outline-action-primary-event` |
| `color/chart/<nombre>` | `bg-`, `fill-`, `stroke-`, `text-` | `bg-chart-green`, `fill-chart-green` |

Cada color sirve solo para su tipo de clase: `bg-heading` no existe. **`text-base` es el color `color/foreground/base`**: los tamaños de letra de Tailwind están desactivados.

### Resto

| Token en Figma | Clases | Ejemplo |
|---|---|---|
| `space/level-N` | Cualquier clase de espaciado (`p-`, `m-`, `gap-`…) | `p-level-4`, `gap-level-2` |
| `dimension/size-N` | Cualquier clase de medida (`w-`, `h-`, `size-`, `max-w-`…) | `h-size-9`, `max-w-size-97` |
| `border/radius/<tamaño>` | `rounded-` | `rounded-sm`, `rounded-full` |
| `elevation/<nivel>`, `focus/ring` | `shadow-` | `shadow-elevation-2`, `shadow-focus-ring` |
| `motion/easing/<nombre>` | `ease-` | `ease-enter` |
| `typography/family` | `font-sans` (y fuente por defecto de la página) | `font-sans` |
| `typography/weight/<peso>` | `font-` | `font-semibold` |
| Text style `heading/*`, `body/*` | `text-` (tamaño, interlineado, tracking y peso) | `text-heading-h1`, `text-body-sm-bold` |
| `screen-<nombre>` | Variante responsive | `screen-small:p-level-2` |

- Tailwind usa el mismo namespace para espaciado y medidas: técnicamente existe `p-size-6`, pero `dimension` no se usa para espaciado (ver `design/foundations/spacing.md`).
- Las variantes `Underline` de los text styles no tienen clase propia: usa el estilo base + `underline` (`text-body-sm-medium underline`).
- Sin clase de Tailwind (solo `--hs-*`): `border/width/*` y `border/icon/base`, `motion/duration/*`, `typography/paragraph-spacing/*`, `dimension/full` (`w-full` ya significa 100 %) y los colores de sombra.

```css
@import "tailwindcss";
@import "./build/tokens/theme.css";
```
