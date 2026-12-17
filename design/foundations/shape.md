# Forma

Radios de borde y grosores de línea.

## Reglas de uso

| Grupo | Valores | Uso |
|---|---|---|
| `border/radius/*` | `xsm` · `sm` · `md` · `lg` · `xlg` · `full` | Redondeo de esquinas. `full` = píldora o círculo |
| `border/width/*` | `sm` · `md` · `lg` · `xlg` | Grosor de bordes, de más fino a más grueso |

- Estos grupos usan **tallas de camisa** y no escala ordinal, porque tienen muy pocas variantes. Es una excepción a la regla de escalas de [naming.md](naming.md).
- Referencias habituales: campos y botones con `border/radius/sm`; contenedores como menús y la tarjeta principal del UI Shell con `border/radius/md`.

## Tokens relacionados

Variables de Figma: colección `border` (`border/radius/*`, `border/width/*`). Exportadas en `tokens/shape/border.json`; los radios como clases `rounded-<tamaño>`.

## Do / Don't

- ✅ Elementos circulares (radio button, avatar, marcadores) con `border/radius/full`.
- ❌ Radios o grosores con valores fijos en px.
