# Elevación

Las sombras se construyen con piezas (variables) que se combinan en **effect styles**. En diseño se aplica siempre el effect style, no las piezas sueltas.

## Reglas de uso

### Effect styles

| Estilo | Uso |
|---|---|
| `shadow/modal` | Modales y diálogos |
| `shadow/drawer` | Paneles laterales |
| `shadow/toast` | Notificaciones flotantes |
| `shadow/contextual menu` | Dropdowns, menús y popovers |
| `shadow/segmented button` | Segmento seleccionado en Segmented Button |
| `focus` | Anillo de foco en elementos interactivos |

### Piezas (`semantic` → `effects/drop-shadow/*`)

Los efectos son la excepción a las escalas del sistema: cada propiedad del efecto tiene su propia escala ordinal y se combinan libremente en los estilos.

| Pieza | Valores |
|---|---|
| Color | `soft`, `medium`, `base`, `accent-brand-blue` |
| `blur-size N` | Desenfoque |
| `spread-size N` | Expansión (puede ser negativa) |
| `position-size N` | Desplazamiento; valores negativos para sombras hacia arriba |

### Superficies

La elevación también se expresa con el fondo: `color/background/page` y `surface-1/2` para capas de contenido, `color/background/raised` para elementos elevados y `color/background/overlay` para el velo detrás de modales y drawers (ver [color.md](color.md)).

## Tokens relacionados

Variables de Figma: `semantic` → `effects/drop-shadow/*`. Effect styles: `shadow/*`, `focus`. Pendiente de exportar a `tokens/`.

## Do / Don't

- ✅ Menú desplegable con `shadow/contextual menu` y fondo `color/background/raised`.
- ❌ Crear una sombra nueva combinando piezas sin convertirla en effect style.
