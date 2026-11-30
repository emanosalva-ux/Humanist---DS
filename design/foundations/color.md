# Color

Los colores se organizan en dos niveles: **primitivos** (paleta cruda) y **semánticos** (tokens con intención). En diseño y en código solo se usan los semánticos.

| Colección | Modos | Rol |
|---|---|---|
| `.primitives` | Mode 1 | Paleta cruda. Privada (prefijo `.`): solo se referencia por alias |
| `semantic` | Light · Dark | Tokens con intención. Son los que se usan |

## Reglas de uso

1. **Nunca uses primitivos directamente.** Usa siempre un token de `semantic`.
2. **Elige el token por su función, no por su color.** Un texto de error usa `color/text-icon/feedback/error`, no "rojo 700".
3. **Respeta el par fondo/contenido.** Sobre un fondo `accent/<x>` o `*-solid`, el texto o icono es el `on-<x>` correspondiente.
4. **Valida en Light y Dark.** Todo token semántico debe funcionar en los dos modos.
5. Si un token no existe para tu caso, no lo inventes: propónlo para la librería (ver [naming.md](naming.md)).

### Primitivos: `color/<tono>/<50–950>`

Paleta: `primary` (marca), `neutral` (grises de la UI, incluye el paso `75`), `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `emerald`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `fuchsia`, `pink`, `rose`. Número más bajo = más claro.

### Vocabulario de grupos semánticos

Se repite en `background`, `text-icon` y `border`:

| Grupo | Para qué sirve |
|---|---|
| *(raíz)* | Estructura neutra de la interfaz (page, surface, base, heading…) |
| `accent` | Color de categoría o etiquetado, sin significado de estado (badges, tags, avatares) |
| `feedback` | Estados del sistema: `success`, `warning`, `error`, `info` |
| `action` | Elementos interactivos: botones, links, controles |
| `on-color` | Contenido sobre fondos oscuros o saturados |

Nombres de acento: `primary`, `green`, `orange`, `gray`, `red`, `purple`, `light-blue`, `yellow`. Son semánticos y no siempre coinciden con el primitivo (`red → rose`, `green → emerald`, `purple → indigo`).

### Sufijos

| Sufijo / prefijo | Significado | Ejemplo |
|---|---|---|
| `-solid` | Versión fuerte del fondo de acento | `background/accent/green-solid` |
| `-alpha` | Versión con transparencia | `background/accent/gray-alpha` |
| `-event` | Cualquier evento de interacción (hover, focus, pressed…) | `background/action/base-solid-event` |
| `-active` | Serie seleccionada o destacada en gráficos | `chart/green-active` |
| `on-<x>` | Contenido que va encima del fondo `<x>` | `text-icon/accent/on-green` |
| `-small` | Variante para componentes pequeños | `background/action/secondary-small` |
| `-1`, `-2`… | Niveles jerárquicos dentro de un rol | `surface-1`, `caption-2`, `primary-3` |

### `color/background/*`

| Subgrupo | Uso |
|---|---|
| `page`, `surface-1`, `surface-2`, `raised`, `disabled`, `overlay` | `page` = lienzo; `surface-1/2` = capas de contenido; `raised` = elementos elevados (modales, menús); `overlay` = velo detrás de modales y drawers; `disabled` = controles deshabilitados |
| `accent/<color>` · `-solid` · `-alpha` | Fondos de categoría: suave, fuerte o translúcido |
| `feedback/<estado>` · `-solid` | Alertas, toasts y banners |
| `action/*` | Botones y controles: `base-solid` (CTA principal), `primary`, `secondary`, `destructive`, cada uno con `-event` y variantes `-small` |

### `color/text-icon/*` (textos e iconos comparten token)

| Subgrupo | Uso |
|---|---|
| raíz | Jerarquía de lectura: `heading` > `base` > `secondary` > `caption-1` > `caption-2`; además `placeholder`, `disabled`, `on-disabled` |
| `feedback/<estado>` · `feedback/on-<estado>` | Mensajes de estado sobre fondo neutro · texto sobre `background/feedback/<estado>` |
| `accent/<color>` · `accent/on-<color>` | Texto de categoría · texto sobre fondo de acento sólido |
| `action/*` | `on-base`, `base`, `primary`, `primary-event`, `link`, `destructive` |
| `on-color/*` | `base`, `secondary`, `caption` sobre fondos oscuros o de marca |

### `color/border/*`

| Subgrupo | Uso |
|---|---|
| raíz | `base` (divisores y contornos), `secondary` (más contraste), `caption` (sutil), `on-color` |
| `accent/<color>` | Contorno de elementos de categoría |
| `feedback/<estado>` | Inputs con error, alertas con borde |
| `action/*` | Bordes de controles en reposo y en `-event` |

### `color/chart/*`

- `<color>`: serie en reposo. `<color>-active`: serie resaltada.
- `primary-1 … primary-6`: escala secuencial de marca (de claro a oscuro).
- En gráficos solo se usan estos tokens.

### `opacity`

- Primitivos `opacity/<nn>`, en pasos de 5 y siempre con dos dígitos (`05`, `10`…).
- Semántico `opacity/disabled`: opacidad única para atenuar un elemento completo deshabilitado.

## Tokens relacionados

Variables de Figma: colecciones `.primitives` (`color/*`, `opacity/*`) y `semantic` (`color/*`, `opacity/disabled`). Pendiente de exportar a `tokens/`.

## Do / Don't

- ✅ `color/text-icon/feedback/error` para un mensaje de error.
- ❌ `color/rose/700` directamente en un componente.
- ✅ Texto `color/text-icon/accent/on-green` sobre `color/background/accent/green-solid`.
- ❌ Reutilizar tokens de `background` o `feedback` en gráficos.
