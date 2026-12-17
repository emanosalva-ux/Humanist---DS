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

La tipografía usa **tallas de camisa** (`xsm…5xlg`); espaciado y tamaño se nombran por valor (ver [naming.md](naming.md)).

### Text styles

Formato: clase `text-<tamaño>-<peso>` (por ejemplo `text-body-sm-semibold`) o `text-h1` / `text-h2` para los títulos.

- **`text-h1`, `text-h2`**: títulos. `h1` es el título de pantalla y `h2` el de sección.
- **`text-body-<xsm|sm|md|lg>-<peso>`**: texto corrido y de interfaz.
  - `md`: cuerpo por defecto.
  - `sm`: interfaz densa, tablas, labels, campos.
  - `xsm`: captions, helpers y metadatos.
  - `lg`: texto destacado.
  - Los links usan el estilo del peso más `underline`.
- Aplica siempre un text style; no combines tamaño y peso sueltos.

## Tokens relacionados

Fuente: `tokens/breakpoints/` (variables, por modo) y `tokens/typography/styles.json` (text styles; clases `text-h1`, `text-body-sm-bold`…). En Paper se importan desde `build/tokens/semantic.css` con `/sync-paper`.

## Do / Don't

- ✅ Etiqueta de un campo con `text-body-sm-bold`.
- ❌ Texto con tamaño y peso aplicados a mano, sin text style.
