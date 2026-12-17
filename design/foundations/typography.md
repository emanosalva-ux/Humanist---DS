# Tipografía

Familia del sistema: **Manrope**. Los valores tipográficos viven en la colección `breakpoints` (modos Desktop y Mobile) para que la escala pueda adaptarse por pantalla.

## Reglas de uso

### Variables (`breakpoints` → `typography/*`)

| Grupo | Valores |
|---|---|
| `typography/family` | Familia del sistema |
| `typography/weight/*` | `regular` · `medium` · `semibold` · `bold` · `extrabold` · `black` |
| `typography/size/*` | `xsm` · `sm` · `md` · `lg` · `xlg` · `2xlg` · `3xlg` · `4xlg` · `5xlg` |
| `typography/line-height/*` | Mismos nombres que `size`; usa siempre el par `size/x` + `line-height/x` |
| `typography/paragraph-spacing/size N` | Separación entre párrafos |

La tipografía usa **tallas de camisa** (`xsm…5xlg`); el resto de valores numéricos del sistema usa escala ordinal (ver [naming.md](naming.md)).

### Text styles

Formato: `categoría/tamaño/peso`.

- **`heading/*`**: títulos. Escala `.XXL` > `.XL` > `.LG` > `H1` > `H2`. Los que empiezan con `.` son tamaños *display* (cifras destacadas, portadas); `H1` y `H2` son títulos de pantalla y de sección.
- **`body/<xsm|sm|md|lg>/<peso>`**: texto corrido y de interfaz.
  - `md`: cuerpo por defecto.
  - `sm`: interfaz densa, tablas, labels, campos.
  - `xsm`: captions, helpers y metadatos.
  - `lg`: texto destacado.
  - Variantes con `Underline` para links.
- Aplica siempre un text style; no combines tamaño y peso sueltos.

## Tokens relacionados

Variables de Figma: `breakpoints` → `typography/*`. Text styles: `heading/*`, `body/*`. Exportadas en `tokens/breakpoints/` (variables, por modo) y `tokens/typography/styles.json` (text styles; clases `text-heading-h1`, `text-body-sm-bold`…).

## Do / Don't

- ✅ Etiqueta de un campo con `body/sm/bold`.
- ❌ Texto con tamaño y peso aplicados a mano, sin text style.
