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
| `color/semantic.light.json`, `semantic.dark.json` | `bg`, `text`, `border`, `chart`, `shadow` (color y opacidad) y `opacity.disabled` | `bg.page` → `bg-page`, `text.default` → `text-default` |
| `size/spacing.json` | Espacio dentro y entre elementos, de 4 a 96 px | `4` → `p-4`, `gap-4` (16 px) |
| `size/dimension.json` | Medidas de elementos: de 1 a 96 px y, por encima, de 16 en 16 hasta 1440 px | `10` → `w-10`, `h-10` (40 px); `px` → `w-px`; `0_5` → `w-0.5` |
| `shape/border.json` | `rounded`, `border-width`, `stroke-width` | `rounded.md` → `rounded-md` |
| `effects/elevation.json` | `shadow.elevation-N`, `shadow.focus-ring` | `shadow-elevation-2` |
| `motion/motion.json` | `duration`, `ease` | `duration-level-3`, `ease-enter` |
| `typography/styles.json` | `font.sans` y estilos de texto `text.<estilo>` | `text.h1` → `text-h1`, `text.body-sm-semibold` → `text-body-sm-semibold` |
| `breakpoints/screens.json` | Pantallas: `screen-mobile` (402), `screen-tablet` (820), `screen-small` (1280), `screen-standard` (1440, ancho de diseño base), `screen-large` (1920) | `screen-tablet` → `max-screen-tablet:`, `screen-large:` |
| `build.mjs` | Generador (ver abajo) | — |
| `check.mjs` | Comprobación del tema con Tailwind (ver abajo) | — |
| `MAPEO-TAILWIND.md` | Tabla completa de equivalencias. Se genera: no editar | — |
| `CONTRASTE.md` | Pares texto/fondo por debajo de 4.5:1 en Light y Dark. Se genera: no editar | — |

Notas de formato:

- **Espaciado y medidas se nombran por su valor, como en Tailwind:** N = px ÷ 4 (`4` = 16 px). El nombre no cambia aunque se añadan pasos. Un valor fuera de la escala no tiene token: si hace falta, se añade al JSON.
- `shadow.subtle`, `default` y `strong` son **opacidades** que se aplican a `shadow.color`. El generador calcula el color final de cada una (`--shadow-color-subtle`…) para Light y Dark.
- Los estilos de texto llevan en `$extensions` → `co.humanist` el `paragraphSpacing` y el `textDecoration`, que DTCG no recoge. Los `*-underline` no generan nada propio: se usa el estilo base + `underline`.
- El letter-spacing se guarda en `em`: −0,63 % → `-0.0063em`.

## Generar y comprobar

```
npm run tokens
npm run tokens:check
```

`npm run tokens` no tiene dependencias. Se detiene si una referencia no existe (`{color.neutral.55}`), y avisa de los pares con poco contraste. Genera estos archivos, que no se editan a mano:

| Salida | Para qué |
|---|---|
| `build/tokens/primitives.css` | Primitivos (`--hs-*`): valores crudos, Desktop y Mobile |
| `build/tokens/semantic.css` | Semánticos (Light y Dark) y tema de Tailwind 4; `/sync-paper` lo usa (con `primitives.css`) para llevar los tokens a Paper |
| `build/tokens/classes.json` | Lista de las clases que genera el tema |
| `tokens/MAPEO-TAILWIND.md` | Tabla de equivalencias: token → Paper → variable de Tailwind → clases |
| `tokens/CONTRASTE.md` | Revisión de contraste |

`npm run tokens:check` genera y compila el tema con Tailwind (dependencia de desarrollo). Falla si falta una clase de `classes.json` o una variante, si existe una clase prohibida (`bg-red-500`, `text-page`, `top-4`…), si la fuente, la transición o las sombras por defecto no son las del sistema, o si el tema tiene una variable que se apunta a sí misma. Ejecútalo antes de subir cambios de tokens.

### Cómo está hecho el tema

```css
@import "tailwindcss";
@import "@emanosalva-ux/ds-humanist/primitives.css";
@import "@emanosalva-ux/ds-humanist/semantic.css";
```

Impórtalos sin `layer(...)` y en este orden: los bloques `:root` tienen que quedar fuera de capas, y los semánticos apuntan a los primitivos.

Dos archivos y cinco bloques, cada uno con una sola responsabilidad. En `primitives.css`, los bloques 1 y 4; en `semantic.css`, los bloques 2, 3 y 5 (y la variante `dark:`).

1. **Primitivos** (`:root`): las variables `--hs-*`, con los valores crudos.
2. **Semánticos** (`:root`): las variables con el nombre de Paper (`--bg-page`, `--spacing-4`, `--rounded-md`…), que apuntan a primitivos. Lo que Paper exporta usa estos nombres, así que funciona tal cual.
3. **Dark**: cambia los semánticos de color. Sigue al sistema (`prefers-color-scheme`). `data-theme="dark"` o `data-theme="light"` en `<html>` (o en una zona) fuerza un modo. La variante `dark:` sigue la misma regla, pero normalmente no hace falta: `bg-page` ya cambia sola.
4. **Mobile** (`@media (width < 820px)`): cambia los primitivos de tipografía. La base es Desktop (desktop-first, diseño a 1440 px); Tablet aún no tiene valores propios y usa los de Desktop.
5. **Tailwind** (`@theme inline`): empieza con `--*: initial`, que borra todo el tema por defecto de Tailwind (`bg-red-500`, `text-lg`, `shadow-md`, `animate-spin`, `font-mono`, `md:`… dejan de existir). Después define los grupos estrictos apuntando a las variables de `:root`, más tres valores por defecto:
   - `--default-font-family`: el texto sin clase usa Manrope, con `ui-sans-serif, system-ui, sans-serif` de respaldo.
   - `--default-transition-duration` y `--default-transition-timing-function`: `transition` sin `duration-*` dura `duration-level-3` (200 ms) con `ease-enter`.

   El CSS final solo incluye las clases que la app usa.

**Desktop-first:** las clases sin prefijo son de escritorio. Para pantallas menores se usan las variantes `max-`: `max-screen-standard:` (< 1440), `max-screen-small:` (< 1280, Tablet y Mobile), `max-screen-tablet:` (< 820, Mobile). Para pantallas mayores, `screen-large:` (≥ 1920). `screen-mobile` no genera variante.

**Grupos estrictos:** cada token genera clases solo en las propiedades que le corresponden.

| Token | Clases que existen | No existen |
|---|---|---|
| `bg.*` | `bg-` | `text-page`, `border-page` |
| `text.*` (texto e iconos con `currentColor`) | `text-` | `bg-heading` |
| `border.*` | `border-` | `bg-base` |
| `chart.*` | `bg-`, `fill-`, `stroke-` | `text-chart-*` |
| espaciado `N` | `p-`, `gap-`, `space-x/y-`, `m-` (y sus lados: `px-`, `mt-`, `-mt-`…) | `top-4`, `inset-4` |
| medida `N` | `w-`, `h-`, `size-`, `min-w/h-`, `max-w/h-` | `p-` con un valor que solo es medida (`p-7`) |
| `text.<estilo>` | `text-<estilo>` (tamaño, interlineado, tracking y peso a la vez) | `leading-…`, `font-<estilo>` sueltos |

Sin equivalente en Paper (solo código): `border-width`, `stroke-width`, `shadow.elevation-*`, `shadow.focus-ring`, `duration` y `ease`. En Paper, las sombras se arman con `--shadow-color` y las opacidades `--shadow-subtle/default/strong`.

**No pegues en el proyecto el bloque `@theme` que exporta Paper**: el tema sale solo de `npm run tokens`.

### Lo que el tema no puede impedir

Tailwind genera siempre los valores arbitrarios (`p-[13px]`, `bg-[#fff]`) y algunas utilidades fijas (`p-px`, `duration-200`). Para que la app no se salte el sistema, configura en ella un lint de clases, por ejemplo [`eslint-plugin-better-tailwindcss`](https://github.com/schoero/eslint-plugin-better-tailwindcss) con `no-unknown-classes` y una regla que prohíba los valores arbitrarios, usando `primitives.css` y `semantic.css` como entrada.

## Distribución

El tema se publica como paquete npm `@emanosalva-ux/ds-humanist` en GitHub Packages, ligado al repositorio. GitHub exige que el ámbito del paquete (`@emanosalva-ux`) sea el dueño del repositorio. Solo incluye `build/tokens/`.

- **Publicar** (cuando se etiqueta una versión): sube `version` en `package.json` y ejecuta `npm publish`. `prepublishOnly` ejecuta `tokens:check` antes. Hace falta un token clásico de GitHub con permiso `write:packages` en `~/.npmrc`:
  ```
  //npm.pkg.github.com/:_authToken=<token>
  ```
- **Instalar en la app:** en su `.npmrc`, `@emanosalva-ux:registry=https://npm.pkg.github.com` y un `_authToken` con permiso `read:packages` (el repositorio es privado). Después, `npm install @emanosalva-ux/ds-humanist` e importa `@emanosalva-ux/ds-humanist/primitives.css` y después `@emanosalva-ux/ds-humanist/semantic.css`.

## Paper

Paper no tiene modos: guarda el valor base (Light y Desktop) y el otro modo va en la descripción del token. Por eso `CONTRASTE.md` revisa Dark por ti. Los tipos que admite son color, opacidad, spacing, radius, fuente, tamaño, interlineado, tracking, peso y breakpoint; cada estilo de texto se reparte en 4 tokens con el mismo nombre (`--text-h1`, `--leading-h1`, `--tracking-h1` y `--font-h1`).

Para sincronizar Paper con el repositorio usa `/sync-paper`.
