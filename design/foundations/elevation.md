# Elevación

En código la sombra se aplica con una clase: `shadow-elevation-<nivel>`. En Paper se arma con el color de sombra y su opacidad. Las piezas sueltas (blur, spread, offset) no son tokens de uso.

## Convención de nombres

### Niveles: `shadow-elevation-<nivel>[-<dirección>]`

- **Nivel**: número de 1 a 4. Cuanto más alto, más lejos del fondo está el elemento. Los niveles se nombran por nivel, no por componente: un componente nuevo usa un nivel que ya existe.
- **Dirección**: sufijo opcional cuando la sombra no cae hacia abajo (`-left`, `-right`, `-top`). Si no lleva sufijo, la sombra cae hacia abajo.
- El foco no es elevación: va en su propia clase, `shadow-focus-ring`.
- Sin espacios, en minúsculas y con guion entre palabras (ver [naming.md](naming.md)).

### Piezas de código: `--hs-shadow-<propiedad>-<valor>`

- **Propiedad**: `blur`, `spread` u `offset`. Se usa `offset` (como en CSS) tanto para el eje X como para el Y.
- **Valor**: el nombre lleva el valor en px, incluidos los negativos (`--hs-shadow-blur-16`). Son primitivos de código: no se usan sueltos.
- **Color en Paper**: `--shadow-color` con la opacidad `--shadow-subtle`, `--shadow-default` o `--shadow-strong` (5 %, 10 % y 15 % en Light), más `--shadow-focus` para el foco.

## Reglas de uso

### Niveles

| Clase | Uso | Antes |
|---|---|---|
| `shadow-elevation-1` | Elementos apenas separados del fondo: segmento seleccionado en Segmented Button | `shadow/segmented button` |
| `shadow-elevation-2` | Dropdowns, menús y popovers | `shadow/contextual menu` |
| `shadow-elevation-3` | Notificaciones flotantes (toast) | `shadow/toast` |
| `shadow-elevation-3-left` | Paneles laterales que entran por la derecha | `shadow/drawer` |
| `shadow-elevation-4` | Modales y diálogos | `shadow/modal` |
| `shadow-focus-ring` | Anillo de foco en componentes que lo definen (ver [accessibility.md](accessibility.md)) | `focus` |

Composición de cada nivel (x, y, blur, spread, color):

| Clase | Capa 1 | Capa 2 |
|---|---|---|
| `shadow-elevation-1` | 0, 2, 2, 0, `subtle` | — |
| `shadow-elevation-2` | 0, 2, 2, 0, `subtle` | 0, 8, 16, -4, `default` |
| `shadow-elevation-3` | 0, 4, 8, -2, `subtle` | 0, 12, 16, -4, `default` |
| `shadow-elevation-3-left` | -4, 0, 8, 0, `subtle` | -16, 0, 32, -8, `default` |
| `shadow-elevation-4` | 0, 8, 16, -4, `subtle` | 0, 24, 48, -8, `strong` |
| `shadow-focus-ring` | 0, 0, 2, 2, `focus` | — |

### Piezas

Los efectos son la excepción a las escalas del sistema: cada propiedad tiene su propia escala y las piezas se combinan en los niveles.

| Propiedad | Variables |
|---|---|
| Color (solo Paper) | `--shadow-subtle` (5 %), `--shadow-default` (10 %), `--shadow-strong` (15 %) sobre `--shadow-color`, y `--shadow-focus` (alias de `color/primary/200` en claro y `color/primary/600` en oscuro) |
| `blur` | `2`, `8`, `16`, `32`, `48` |
| `spread` | `2`, `-2`, `-4`, `-8` |
| `offset` | `-16`, `-4`, `2`, `4`, `8`, `12`, `24` |

### Añadir una sombra

1. Busca primero un nivel que ya exista. Si el componente se parece a otro con el mismo nivel, reutilízalo.
2. Si hace falta un valor nuevo, crea la pieza con el valor en el nombre (`--hs-shadow-blur-24`).
3. Un nivel nuevo solo entra si queda claramente entre dos existentes o por encima de `4`. Entonces se crea como clase `shadow-elevation-<n>` y se documenta aquí.

### Superficies

La elevación también se expresa con el fondo: `bg-page` y `bg-surface-1` / `bg-surface-2` para capas de contenido, `bg-raised` para elementos elevados y `bg-overlay` para el velo detrás de modales y drawers (ver [color.md](color.md)).

## Tokens relacionados

Fuente: `tokens/effects/` (`shadow.json`, `elevation.json`); clases `shadow-elevation-<nivel>` y `shadow-focus-ring`. En Paper se importan desde `build/tokens/semantic.css` con `/sync-paper`.

## Do / Don't

- ✅ Menú desplegable con `shadow-elevation-2` y fondo `bg-raised`.
- ✅ Un componente nuevo que flota sobre el contenido usa un nivel existente.
- ❌ Crear un nivel con el nombre de un componente (`shadow-tooltip`).
- ❌ Crear una sombra nueva combinando piezas sin convertirla en un nivel `shadow-elevation-<n>`.
- ❌ Nombrar una pieza por índice (`blur-6`) en lugar de por valor en px (`blur-16`).
