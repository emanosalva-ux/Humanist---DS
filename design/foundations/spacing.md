# Espaciado y rejilla

Todas las medidas salen de la escala primitiva `scale/<paso>`. Sobre ella hay dos grupos semánticos: `space` para espaciado y `dimension` para medidas.

## Reglas de uso

### `space/<paso>`: espaciado

- Espacio **entre** y **dentro** de elementos: gap y padding de auto-layout.
- El paso es el mismo número que la primitiva a la que apunta: `space/50` = 4px, `space/100` = 8px, `space/300` = 24px, `space/400` = 32px. Antes se llamaban `gap/size N`.
- Usa siempre un `space/<paso>`, nunca un número.

### `dimension/size N`: medidas

- Anchos y altos fijos: alturas de controles, tamaños de iconos y avatares, anchos de paneles, anchos máximos de contenido.
- No se usa para espaciado.
- Ejemplos: `dimension/size 6` = 16px, `dimension/size 9` = 32px, `dimension/size 43` = 288px.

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
| 720 | `dimension/size 97` | Contenido enfocado: formularios |
| 832 | `dimension/size 111` | Contenido enfocado: menús y tablas de menos de 4 columnas. Son pantallas tipo menú que, aunque algunas puedan ser tablas, tienen muchos registros que pueden seguir creciendo |
| 1024 | `dimension/size 135` | Contenido amplio: dashboards, consultas y vistas con datos más densos, sin tablas de 4 o más columnas |
| fluid | Sin token ni ancho máximo | Contenido muy amplio: tablas de 4 o más columnas, calendarios |

1. El contenido se **centra** horizontalmente; el espacio sobrante a cada lado es margen flexible.
2. El contenido nunca se estira más allá de su ancho máximo: en pantallas más grandes solo crecen los márgenes.
3. El ancho siempre se aplica con el token, nunca con valores fijos.

## Tokens relacionados

Variables de Figma: `.primitives` (`scale/*`), `semantic` (`space/*`, `dimension/*`), `breakpoints` (`screen-*`). Pendiente de exportar a `tokens/`.

## Do / Don't

- ✅ Padding de un campo con `space/300` y `space/200`.
- ❌ Usar `dimension/size N` como gap o padding.
- ❌ Fijar el ancho del contenido en px sin token.
