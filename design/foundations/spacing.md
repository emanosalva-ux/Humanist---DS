# Espaciado y rejilla

Todas las medidas salen de la escala primitiva `scale/<paso>`. Sobre ella hay dos grupos semánticos: espaciado y tamaño. Los dos se nombran por valor, como en Tailwind: `N` es el valor en px dividido entre 4.

## Reglas de uso

### Espaciado

- Espacio **entre** y **dentro** de elementos: gap y padding de auto-layout.
- Se nombra por valor, como en Tailwind: `N` = px ÷ 4. Por ejemplo, `p-4` = padding de 16px, `gap-2` = 8px, `space-y-1` = 4px, `m-4` = 16px. El prefijo lo decide la propiedad: `p`, `px`, `py` (padding), `gap` (separación entre hijos), `space-x` / `space-y`, `m` (margen).
- En Paper el token es `--spacing-N` (por ejemplo `--spacing-4`).
- Usa siempre un valor de la escala, nunca un número suelto.

#### Excepciones

Únicos valores de espaciado sin token. Si aparece otra, se añade aquí.

| Dónde | Valor | Por qué |
|---|---|---|
| `Avatar Group` · slot `avatars` | −12 px | Superposición de los avatares; la escala no tiene valores negativos |

#### Equivalencias de espaciado

| `N` | Valor | Ejemplos |
|---|---|---|
| `1` | 4px | `p-1`, `gap-1` |
| `2` | 8px | `p-2`, `gap-2` |
| `3` | 12px | `p-3`, `gap-3` |
| `4` | 16px | `p-4`, `gap-4` |
| `5` | 20px | `p-5`, `gap-5` |
| `6` | 24px | `p-6`, `gap-6` |
| `8` | 32px | `p-8`, `gap-8` |
| `9` | 36px | `p-9`, `gap-9` |
| `10` | 40px | `p-10`, `gap-10` |
| `11` | 44px | `p-11`, `gap-11` |
| `12` | 48px | `p-12`, `gap-12` |
| `14` | 56px | `p-14`, `gap-14` |
| `16` | 64px | `p-16`, `gap-16` |
| `18` | 72px | `p-18`, `gap-18` |
| `20` | 80px | `p-20`, `gap-20` |
| `22` | 88px | `p-22`, `gap-22` |
| `24` | 96px | `p-24`, `gap-24` |

La escala de espaciado llega a 96px (`N` = 24). Un valor mayor no tiene token.

### Tamaño

- Anchos y altos fijos: alturas de controles, tamaños de iconos y avatares, anchos de paneles, anchos máximos de contenido.
- No se usa para espaciado.
- Se nombra por valor, como en Tailwind: `N` = px ÷ 4, con `px` para 1px y `0.5` para 2px. Por ejemplo, `size-6` = 24px, `w-10` / `h-10` = 40px, `w-px` = 1px, `w-0.5` = 2px. El prefijo lo decide la propiedad: `w` (ancho), `h` (alto), `size` (cuadrado), `min-w`, `max-w`, `min-h`, `max-h`.
- En Paper el token es `--size-N` (por ejemplo `--size-6`).
- La escala va de 1px a 96px y, por encima, de 16 en 16px hasta 1440px (`N` = 4, 8, 12… 360).
- La numeración de tamaño y la de espaciado es la misma: `N` siempre es px ÷ 4.
- Ejemplos: `size-4` = 16px, `size-8` = 32px, `w-72` = 288px.

### Anchos de pantalla (colección `breakpoints`)

| Token | Valor | Uso |
|---|---|---|
| `screen-small` | 1280px | Laptops y pantallas pequeñas |
| `screen-standard` | 1440px | Resolución base de diseño |
| `screen-large` | 1920px | Monitores Full HD |

Por ahora la app es solo Desktop.

### Anchos máximos de contenido

| Ancho | Token | Uso |
|---|---|---|
| 720 | `w-180` | Contenido enfocado: formularios |
| 832 | `w-208` | Contenido enfocado: menús y tablas de menos de 4 columnas. Son pantallas tipo menú que, aunque algunas puedan ser tablas, tienen muchos registros que pueden seguir creciendo |
| 1024 | `w-256` | Contenido amplio: dashboards, consultas y vistas con datos más densos, sin tablas de 4 o más columnas |
| fluid | Sin token ni ancho máximo | Contenido muy amplio: tablas de 4 o más columnas, calendarios |

1. El contenido se **centra** horizontalmente; el espacio sobrante a cada lado es margen flexible.
2. El contenido nunca se estira más allá de su ancho máximo: en pantallas más grandes solo crecen los márgenes.
3. El ancho siempre se aplica con el token, nunca con valores fijos.
4. Una tabla tiene entre 3 y 12 columnas, contando todas (`select` y `actions` incluidas). Cómo elegirlas y cuándo llevar datos a una pantalla de detalle: ver [Table](../components/table/usage.md#columnas-ancho-y-pantalla-de-detalle).

## Tokens relacionados

Fuente: `tokens/size/` y `tokens/breakpoints/`; clases `p-N`, `gap-N`, `w-N`, `size-N`… y variantes `screen-<nombre>:`. En Paper se importan desde `build/tokens/semantic.css` con `/sync-paper`.

## Do / Don't

- ✅ Padding de un campo con `p-6` y `p-4`.
- ❌ Usar `w-N`, `h-N` o `size-N` como gap o padding.
- ❌ Fijar el ancho del contenido en px sin token.
