# Nomenclatura

Convención de nombres del design system Humanist en Figma y en código. Regla principal: **el nombre en Figma es el mismo que en código.**

## 1. Páginas de Figma

- En inglés, con mayúscula inicial en cada palabra: `🔗 Notification Menu`, `👋 Welcome`, `🎨 Foundations`.
- Orden por secciones, separadas con `---`: Foundations → Components → Patterns → Shell → Templates.
- Páginas de trabajo o documentación interna empiezan por punto: `.DS`, `.Sandbox`.

## 2. Componentes

| Tipo | Formato | Ejemplo | En código |
|---|---|---|---|
| Componente | `Nombre` | `Button`, `Card` | `<Button>`, `<Card>` |
| Familia relacionada | `Familia/Nombre` | `Card/Feedback`, `Card/Patient` | `<CardFeedback>`, `<CardPatient>` |
| Pieza interna (sub-componente) | `_Padre Parte` | `_Table Cell`, `_Filter Field` | interno, no se exporta |
| Documentación | `.DS/Nombre` | `.DS/Header` | no existe |

- El tipo (componente, pattern, shell, template) lo indica la página y la documentación, **no** un prefijo en el nombre. No se usan `CMP/`, `UDL/`, etc.
- Las piezas internas empiezan por `_` para que Figma no las publique en la librería. Se documentan en la anatomía (`style.md`) del componente al que pertenecen.
- Cada nombre es único en toda la librería. Nada de nombres genéricos (`Row`, `Field`) sin contexto.
- En código: todos los segmentos unidos en PascalCase, sin espacios ni barras (`Icon Button` → `IconButton`, `Card/KPI Status` → `CardKpiStatus`).

## 3. Propiedades de variantes

Cada propiedad describe **una sola cosa** y se llama igual en todos los componentes.

| Propiedad | Para qué | Valores |
|---|---|---|
| `type` | Familia de botones: jerarquía visual | `primary`, `secondary`, `tertiary`, `quaternary`, `destructive` (se conservan) |
| `type` | Resto de componentes: tipo de contenido o forma | `text`, `number`, `badge`, `initials`… |
| `size` | Tamaño | `sm`, `md`, `lg` |
| `state` | **Solo interacción** | `default`, `hover`, `focus`, `pressed`, `disabled` |
| `selected` | Si está seleccionado | `true`, `false` |
| `filled` | Si tiene contenido | `true`, `false` |
| `validation` | Resultado de validación | `none`, `error` (y `warning`, `success` si existen) |
| `open` | Abierto o cerrado | `true`, `false` |
| `color` | Color de acento | `gray`, `light-blue`, `green`, `purple`, `yellow`, `orange`, `red` |
| `columns` | Número de columnas | `1`, `2`… |
| `content` | Contenido predefinido | `patient`, `custom`… |

Si un estado combina dos cosas, se separa en dos propiedades. Ejemplo: `state=selected-hover` → `selected=true, state=hover`.

Reglas de formato:

- Propiedades en minúscula, una palabra o camelCase: `contentWidth`, no `content width`.
- Valores en minúscula con guiones: `skeleton-loading`, `no-results`.
- Sí/no siempre `true` / `false` (no `on` / `off`).
- Las propiedades y valores son los mismos que las props del componente en código.

Ejemplo: `state=empty-error` → `state=default, filled=false, validation=error`.

**Excepción:** la familia de botones (`Button`, `Icon Button`, `Split Button`) conserva sus nombres de variantes actuales.

### Otras propiedades (texto, booleanas, intercambio de instancia, slots)

- En camelCase: `waitTime`, `lastAttention`, `infoColumn2`.
- Las booleanas que muestran u ocultan algo empiezan por `show`: `showIcon`, `showNote`.
- Las propiedades que dependen de otra llevan delante `↳ `: `↳ icon`, `↳ subtitle`.

## 4. Capas

Nombres que describen la pieza, en minúscula con guiones: `container`, `label`, `icon-start`, `icon-end`, `helper-text`. Nunca `Frame 123` ni `Group 4`.

## 5. Variables (tokens)

Formato general: `categoría/propiedad/rol/variante`.

- **Sufijo `-event`** en variables semánticas: se refiere a cualquier evento de interacción (hover, focus, mouse enter, pressed…), hasta que se defina otra cosa. Ejemplo: `color/background/action/base-solid-event`.
- **Espaciado:** `space/<paso>`, donde el paso es el mismo número que la primitiva a la que apunta (`scale/<paso>`). Ejemplos: `space/50` = 4 px, `space/100` = 8 px, `space/400` = 32 px. Antes se llamaban `gap/size N`.

- El resto de variables conserva sus nombres actuales por ahora.
- Las variables solo se renombran. No se eliminan, y crear una nueva requiere aprobación.

## 6. Cambios en Figma: cómo aplicarlos

1. Renombrar componentes, propiedades y variables no rompe las instancias.
2. Separar una propiedad en varias (por ejemplo `state`) obliga a rehacer variantes. Después hay que revisar las instancias en los archivos que usan la librería y dejarlas como estaban.
3. Orden: pieza interna → componente público → patterns y templates que lo usan.
