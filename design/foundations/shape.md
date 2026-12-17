# Forma

Radios de borde y grosores de línea.

## Reglas de uso

| Grupo | Valores | Uso |
|---|---|---|
| `rounded-*` | `xsm` · `sm` · `md` · `lg` · `xlg` · `full` | Redondeo de esquinas. `full` = píldora o círculo |
| `border-<tamaño>` | `sm` · `md` · `lg` · `xlg` | Grosor de bordes, de más fino a más grueso |

- Estos grupos usan **tallas de camisa** y no el valor en px, porque tienen muy pocas variantes. Es una excepción a la regla de escalas de [naming.md](naming.md).
- Referencias habituales: campos y botones con `rounded-sm`; contenedores como menús y la tarjeta principal del UI Shell con `rounded-md`.

## Tokens relacionados

Fuente: `tokens/shape/border.json`; los radios como clases `rounded-<tamaño>`. En Paper se importan desde `build/tokens/semantic.css` con `/sync-paper`.

## Do / Don't

- ✅ Elementos circulares (radio button, avatar, marcadores) con `rounded-full`.
- ❌ Radios o grosores con valores fijos en px.
