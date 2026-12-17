# Color

Los colores se organizan en dos niveles: **primitivos** (paleta cruda) y **semánticos** (tokens con intención). En diseño y en código solo se usan los semánticos.

| Colección | Modos | Rol |
|---|---|---|
| `.primitives` | Mode 1 | Paleta cruda. Privada (prefijo `.`): solo se referencia por alias |
| `color` | Light · Dark | Tokens con intención. Son los que se usan |

## Reglas de uso

1. **Nunca uses primitivos directamente.** Usa siempre un token de `color`.
2. **Elige el token por su función, no por su color.** Un texto de error usa `text-feedback-error`, no "rojo 700".
3. **Respeta el par fondo/contenido.** Sobre un fondo `bg-accent-<x>` o `*-solid`, el texto o icono es el `on-<x>` correspondiente.
4. **Valida en Light y Dark.** Todo token semántico debe funcionar en los dos modos.
5. Si un token no existe para tu caso, no lo inventes: propónlo para la librería (ver [naming.md](naming.md)).

### Primitivos: `color/<tono>/<50–950>`

Paleta: `primary` (marca), `neutral` (grises de la UI; además de la escala estándar incluye los pasos `75`, `750`, `850` y `1000`, que se usan sobre todo para superficies en modo Dark), `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `emerald`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `fuchsia`, `pink`, `rose`. Número más bajo = más claro.

### Vocabulario de grupos semánticos

Se repite en los fondos (`bg-`), los textos (`text-`) y los bordes (`border-`):

| Grupo | Para qué sirve |
|---|---|
| *(raíz)* | Estructura neutra de la interfaz (page, surface, default, heading…) |
| `accent` | Color de categoría o etiquetado, sin significado de estado (badges, tags, avatares) |
| `feedback` | Estados del sistema: `success`, `warning`, `error`, `info` |
| `action` | Elementos interactivos: botones, links, controles |
| `on-color` | Contenido sobre fondos oscuros o saturados |

Nombres de acento: `primary`, `green`, `orange`, `gray`, `red`, `purple`, `light-blue`, `yellow`. Son semánticos y no siempre coinciden con el primitivo (`red → rose`, `green → emerald`, `purple → indigo`).

### Sufijos

| Sufijo / prefijo | Significado | Ejemplo |
|---|---|---|
| `-solid` | Versión fuerte del fondo de acento | `bg-accent-green-solid` |
| `-alpha` | Versión con transparencia | `bg-accent-gray-alpha` |
| `-event` | Cualquier evento de interacción (hover, focus, pressed…) | `bg-action-base-solid-event` |
| `-active` | Serie seleccionada o destacada en gráficos | `bg-chart-green-active` |
| `on-<x>` | Contenido que va encima del fondo `<x>` | `text-accent-on-green` |
| `-small` | Variante para componentes pequeños | `bg-action-secondary-small` |
| `-1`, `-2`… | Niveles jerárquicos dentro de un rol | `bg-surface-1`, `text-caption-2`, `bg-chart-primary-3` |

### Fondos: `bg-*`

| Subgrupo | Uso |
|---|---|
| `bg-page`, `bg-page-2`, `bg-surface-1`, `bg-surface-2`, `bg-raised`, `bg-disabled`, `bg-overlay` | `bg-page` = lienzo; `bg-page-2` = solo para el fondo del frame del UI Shell; `bg-surface-1` / `bg-surface-2` = capas de contenido; `bg-raised` = elementos elevados (modales, menús); `bg-overlay` = velo detrás de modales y drawers; `bg-disabled` = controles deshabilitados |
| `bg-accent-<color>` · `-solid` · `-alpha` | Fondos de categoría: suave, fuerte o translúcido |
| `bg-feedback-<estado>` | Fondo suave de alertas, toasts y banners: `success`, `warning`, `error`, `info` |
| `bg-feedback-<estado>-solid` | Fondo fuerte del estado: `success-solid`, `warning-solid`, `error-solid`, `info-solid` |
| `bg-action-*` | Botones y controles. `base-solid` (CTA principal) y `base-solid-event`; `primary-event` y `primary-small-event`; `secondary-event`, `secondary-small` y `secondary-small-event`; `destructive` y `destructive-event`. Los botones `primary` y `secondary` no tienen fondo en reposo: solo existe su token `-event` |

**Modo Dark:** las superficies se invierten. En Dark, `bg-page` usa `neutral/900`, `bg-surface-1` usa `neutral/850` y `bg-surface-2` usa `neutral/800`.

### Textos e iconos: `text-*` (comparten token)

| Subgrupo | Uso |
|---|---|
| raíz | Jerarquía de lectura: `heading` > `default` > `secondary` > `caption-1` > `caption-2`; además `placeholder` |
| `text-feedback-<estado>` | Mensajes de estado sobre fondo neutro: `success`, `warning`, `error`, `info` |
| `text-feedback-on-<estado>` | Texto sobre el fondo **sólido** del estado (`bg-feedback-<estado>-solid`) |
| `text-accent-<color>` · `text-accent-on-<color>` | Texto de categoría · texto sobre fondo de acento sólido (`on-primary`, `on-green`…) |
| `text-action-*` | `on-base`, `base`, `primary`, `primary-event`, `link`, `destructive`, `disabled` (texto de controles deshabilitados) y `on-disabled` (texto sobre `bg-disabled`) |
| `text-on-color-*` | `base`, `secondary`, `caption` sobre fondos oscuros o de marca |

### Bordes: `border-*`

| Subgrupo | Uso |
|---|---|
| raíz | `border-base` (divisores y contornos), `secondary` (más contraste), `caption` (sutil), `on-color` |
| `border-accent-<color>` | Contorno de elementos de categoría |
| `border-feedback-<estado>` | Inputs con error, alertas con borde |
| `border-action-*` | Bordes de controles en reposo y en `-event` |

### Gráficos: `bg-chart-*`, `fill-chart-*`, `stroke-chart-*`

- `<color>`: serie en reposo. `<color>-active`: serie resaltada.
- `primary-1 … primary-6`: escala secuencial de marca (de claro a oscuro).
- En gráficos solo se usan estos tokens.

### `opacity`

- Primitivos `opacity/<nn>`, en pasos de 5 y siempre con dos dígitos (`05`, `10`…).
- Semántico `opacity-disabled`: opacidad única para atenuar un elemento completo deshabilitado.

## Tokens relacionados

Fuente: `tokens/color/`. En Paper se importan desde `build/tokens/semantic.css` con `/sync-paper`.

## Do / Don't

- ✅ `text-feedback-error` para un mensaje de error.
- ❌ `color/rose/700` directamente en un componente.
- ✅ Texto `text-accent-on-green` sobre `bg-accent-green-solid`.
- ❌ Reutilizar tokens de `background` o `feedback` en gráficos.
