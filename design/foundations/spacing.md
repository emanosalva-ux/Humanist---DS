# Espaciado y rejilla

Todas las medidas salen de la escala primitiva `scale/<paso>`. Sobre ella hay dos grupos semánticos: `space` para espaciado y `dimension` para medidas.

## Reglas de uso

### `space/level-N`: espaciado

- Espacio **entre** y **dentro** de elementos: gap y padding de auto-layout.
- `N` es el nivel ordinal de la escala (de menor a mayor), no el valor en px: `space/level-1` = 4px, `space/level-2` = 8px, `space/level-6` = 24px, `space/level-7` = 32px. Antes se llamaron `gap/size N`, `space/<paso>` y `space/size-N`.
- Usa siempre un `space/level-N`, nunca un número.

#### Excepciones

Únicos valores de espaciado sin token. Si aparece otra, se añade aquí.

| Dónde | Valor | Por qué |
|---|---|---|
| `Avatar Group` · slot `avatars` | −12 px | Superposición de los avatares; la escala no tiene valores negativos |

#### Equivalencias de `space`

| Token | Valor |
|---|---|
| `space/level-1` | 4px |
| `space/level-2` | 8px |
| `space/level-3` | 12px |
| `space/level-4` | 16px |
| `space/level-5` | 20px |
| `space/level-6` | 24px |
| `space/level-7` | 32px |
| `space/level-8` | 36px |
| `space/level-9` | 40px |
| `space/level-10` | 44px |
| `space/level-11` | 48px |
| `space/level-12` | 56px |
| `space/level-13` | 64px |
| `space/level-14` | 72px |
| `space/level-15` | 80px |

A partir de `space/level-12`, cada paso suma 8px (hasta `space/level-85` = 640px).

### `dimension/size-N`: medidas

- Anchos y altos fijos: alturas de controles, tamaños de iconos y avatares, anchos de paneles, anchos máximos de contenido.
- No se usa para espaciado.
- Escala ordinal propia, empezando en `dimension/size-1` = 1px. La numeración no coincide con la de `space` (`dimension/size-6` = 16px, `space/level-6` = 24px).
- Ejemplos: `dimension/size-6` = 16px, `dimension/size-9` = 32px, `dimension/size-43` = 288px.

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
| 720 | `dimension/size-97` | Contenido enfocado: formularios |
| 832 | `dimension/size-111` | Contenido enfocado: menús y tablas de menos de 4 columnas. Son pantallas tipo menú que, aunque algunas puedan ser tablas, tienen muchos registros que pueden seguir creciendo |
| 1024 | `dimension/size-135` | Contenido amplio: dashboards, consultas y vistas con datos más densos, sin tablas de 4 o más columnas |
| fluid | Sin token ni ancho máximo | Contenido muy amplio: tablas de 4 o más columnas, calendarios |

1. El contenido se **centra** horizontalmente; el espacio sobrante a cada lado es margen flexible.
2. El contenido nunca se estira más allá de su ancho máximo: en pantallas más grandes solo crecen los márgenes.
3. El ancho siempre se aplica con el token, nunca con valores fijos.
4. Una tabla tiene entre 3 y 12 columnas, contando todas (`select` y `actions` incluidas). Cómo elegirlas y cuándo llevar datos a una pantalla de detalle: ver [Table](../components/table/usage.md#columnas-ancho-y-pantalla-de-detalle).

## Tokens relacionados

Variables de Figma: `.primitives` (`scale/*`), colecciones `spacing` (`space/*`) y `dimension` (`dimension/*`), `breakpoints` (`screen-*`). Exportadas en `tokens/size/` y `tokens/breakpoints/`; clases `p-level-N`, `gap-level-N`, `w-size-N`… y variantes `screen-<nombre>:`.

## Do / Don't

- ✅ Padding de un campo con `space/level-6` y `space/level-4`.
- ❌ Usar `dimension/size-N` como gap o padding.
- ❌ Fijar el ancho del contenido en px sin token.
