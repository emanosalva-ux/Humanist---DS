# Elevación

Las sombras se construyen con piezas (variables) que se combinan en **effect styles**. En diseño se aplica siempre el effect style, no las piezas sueltas.

## Convención de nombres

### Effect styles: `elevation/<nivel>[-<dirección>]`

- **Nivel**: número de 1 a 4. Cuanto más alto, más lejos del fondo está el elemento. Los estilos se nombran por nivel, no por componente: un componente nuevo usa un nivel que ya existe.
- **Dirección**: sufijo opcional cuando la sombra no cae hacia abajo (`-left`, `-right`, `-top`). Si no lleva sufijo, la sombra cae hacia abajo.
- El foco no es elevación: va en su propio grupo, `focus/<variante>`.
- Sin espacios, en minúsculas y con guion entre palabras (ver [naming.md](naming.md)).

### Variables: `effects/shadow/<propiedad>/<valor>`

- **Propiedad**: `blur`, `spread`, `offset` o `color`. Se usa `offset` (como en Figma y CSS) tanto para el eje X como para el Y.
- **Valor**: en `blur`, `spread` y `offset`, el nombre es el valor en px, incluidos los negativos (`offset/-16`). Ves el valor sin abrir la variable, y los valores nuevos se añaden sin reordenar nada.
- **Color**: por intensidad, `subtle` < `default` < `strong`, y por rol (`focus`).

## Reglas de uso

### Effect styles

| Estilo | Uso | Antes |
|---|---|---|
| `elevation/1` | Elementos apenas separados del fondo: segmento seleccionado en Segmented Button | `shadow/segmented button` |
| `elevation/2` | Dropdowns, menús y popovers | `shadow/contextual menu` |
| `elevation/3` | Notificaciones flotantes (toast) | `shadow/toast` |
| `elevation/3-left` | Paneles laterales que entran por la derecha | `shadow/drawer` |
| `elevation/4` | Modales y diálogos | `shadow/modal` |
| `focus/ring` | Anillo de foco en componentes que lo definen (ver [accessibility.md](accessibility.md)) | `focus` |

Composición de cada estilo (x, y, blur, spread, color):

| Estilo | Capa 1 | Capa 2 |
|---|---|---|
| `elevation/1` | 0, 2, 2, 0, `subtle` | — |
| `elevation/2` | 0, 2, 2, 0, `subtle` | 0, 8, 16, -4, `default` |
| `elevation/3` | 0, 4, 8, -2, `subtle` | 0, 12, 16, -4, `default` |
| `elevation/3-left` | -4, 0, 8, 0, `subtle` | -16, 0, 32, -8, `default` |
| `elevation/4` | 0, 8, 16, -4, `subtle` | 0, 24, 48, -8, `strong` |
| `focus/ring` | 0, 0, 2, 2, `focus` | — |

### Piezas (colección `effects` → `shadow/*`)

Los efectos son la excepción a las escalas del sistema: cada propiedad tiene su propia escala y las piezas se combinan libremente en los estilos.

| Propiedad | Variables |
|---|---|
| `color` | `subtle` (5 %), `default` (10 %), `strong` (15 %), `focus` (alias de `color/primary/200` en claro y `color/primary/600` en oscuro) |
| `blur` | `2`, `8`, `16`, `32`, `48` |
| `spread` | `2`, `-2`, `-4`, `-8` |
| `offset` | `-16`, `-4`, `2`, `4`, `8`, `12`, `24` |

### Añadir una sombra

1. Busca primero un nivel que ya exista. Si el componente se parece a otro con el mismo nivel, reutilízalo.
2. Si hace falta un valor nuevo, crea la variable con el valor en el nombre (`effects/shadow/blur/24`).
3. Un nivel nuevo solo entra si queda claramente entre dos existentes o por encima de `4`. Entonces se crea como effect style `elevation/<n>` y se documenta aquí.

### Superficies

La elevación también se expresa con el fondo: `color/background/page` y `surface-1/2` para capas de contenido, `color/background/raised` para elementos elevados y `color/background/overlay` para el velo detrás de modales y drawers (ver [color.md](color.md)).

## Tokens relacionados

Variables de Figma: colección `effects` (`effects/shadow/*`). Effect styles: `elevation/*`, `focus/*`. Exportadas en `tokens/effects/` (`shadow.json`, `elevation.json`); clases `shadow-elevation-<nivel>` y `shadow-focus-ring`.

## Do / Don't

- ✅ Menú desplegable con `elevation/2` y fondo `color/background/raised`.
- ✅ Un componente nuevo que flota sobre el contenido usa un nivel existente.
- ❌ Crear un effect style con el nombre de un componente (`shadow/tooltip`).
- ❌ Crear una sombra nueva combinando piezas sin convertirla en effect style.
- ❌ Nombrar una variable por índice (`blur-size 6`) en lugar de por valor.
