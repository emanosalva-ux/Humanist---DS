# Nomenclatura

Convención de nombres del design system Humanist en Paper y en código. Regla principal: **el nombre en Paper es el mismo que en código.**

## 1. Páginas de Paper

- En inglés, con mayúscula inicial en cada palabra: `🔗 Notification Menu`, `👋 Welcome`, `🎨 Foundations`.
- Secciones separadas con `---`. El orden de las páginas lo decide el equipo de diseño según cómo trabaja en Paper y no tiene que coincidir con la estructura de `design/`. Por ejemplo, `🧩 Patterns` y `🖥️ UI Shell` van antes que los componentes.
- Páginas de trabajo o documentación interna empiezan por punto: `.DS`, `.Sandbox`.

## 2. Componentes

| Tipo | Formato | Ejemplo | En código |
|---|---|---|---|
| Componente | `Nombre` | `Button`, `Card` | `<Button>`, `<Card>` |
| Familia relacionada | `Familia/Nombre` | `Card/Feedback`, `Card/Patient` | `<CardFeedback>`, `<CardPatient>` |
| Pieza interna (sub-componente) | `_Padre Parte` | `_Table Cell`, `_Filter Field` | interno, no se exporta |
| Documentación | `.DS/Nombre` | `.DS/Header` | no existe |

- El tipo (componente, pattern, template) lo indica la página y la documentación, **no** un prefijo en el nombre. No se usan `CMP/`, `UDL/`, etc.
- **Excepción:** las piezas que se insertan en un slot desde otros archivos (por ejemplo `Pagination Item`, `Radio Button Item`, `Segmented Button Item`) no llevan `_`, porque tienen que seguir publicadas para poder usarse.
- Las piezas internas empiezan por `_` para que Paper no las publique en la librería. Se documentan en la anatomía (`style.md`) del componente al que pertenecen.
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
- Los slots se nombran en plural según lo que contienen: `items`, `steps`, `pages`, `options`.

### Flechas `↳` y `↴`

| Símbolo | Dónde va | Significado | Ejemplo |
|---|---|---|---|
| `↳` | Al inicio del nombre de una **propiedad** | Depende de otra propiedad del mismo componente y va justo debajo de ella en el panel. Solo tiene efecto cuando la propiedad de la que depende está activa | `showIcon` → `↳ icon` |
| `↴` | Al final del nombre de una **capa** que es una instancia anidada | La capa se expone como *nested instance*: sus propiedades aparecen en una sección aparte del panel de propiedades, debajo de las del componente principal | `field ↴`, `menu ↴` |

`↳` relaciona dos propiedades del **mismo** componente; `↴` indica que hay que entrar a **otro** componente (la instancia anidada) para cambiar sus propiedades.

### Orden en el panel

1. Propiedades de variante.
2. Propiedades de texto.
3. Cada booleana `show…` seguida de sus propiedades dependientes `↳ …`.
4. Slots.

## 4. Capas

Nombres que describen la pieza, en minúscula con guiones: `container`, `label`, `icon-start`, `icon-end`, `helper-text`. Nunca `Frame 123` ni `Group 4`.

## 5. Variables (tokens)

Formato general: `categoría/propiedad/rol/variante`.

- **Sufijo `-event`** en variables semánticas: se refiere a cualquier evento de interacción (hover, focus, mouse enter, pressed…), hasta que se defina otra cosa. Ejemplo: `color/background/action/base-solid-event`.
- **Espaciado:** `space/level-N`, donde `N` es el nivel ordinal de la escala (no el valor en px). Ejemplos: `space/level-1` = 4 px, `space/level-2` = 8 px, `space/level-7` = 32 px. Antes se llamaron `gap/size N`, `space/<paso>` y `space/size-N`.

- **Escalas:** la tipografía usa tallas de camisa (`xsm · sm · md · lg · xlg · 2xlg…`). El resto de valores numéricos usa escala ordinal (`space/level-N`, `dimension/size-N`). Excepciones: `border/radius` y `border/width` usan tallas de camisa porque tienen pocas variantes, y los efectos usan el valor en px dentro de cada propiedad (`effects/shadow/blur/16`, `effects/shadow/offset/-4`; ver [elevation.md](elevation.md)).
- El resto de variables conserva sus nombres actuales por ahora.
- Las variables solo se renombran. No se eliminan, y crear una nueva requiere aprobación.

## 6. Cambios en Paper: cómo aplicarlos

1. Renombrar componentes, propiedades y variables no rompe las instancias.
2. Separar una propiedad en varias (por ejemplo `state`) obliga a rehacer variantes. Después hay que revisar las instancias en los archivos que usan la librería y dejarlas como estaban.
3. Orden: pieza interna → componente público → patterns y templates que lo usan.
