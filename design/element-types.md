# Tipos de elemento: dónde va cada cosa

Reglas para decidir si un elemento del sistema es un **componente**, un **pattern** o un **template**, y en qué carpeta de `design/` se documenta. El tipo lo indican la carpeta y el campo `type` de los metadatos, nunca un prefijo en el nombre (ver [naming.md](foundations/naming.md)).

## Resumen

| Tipo | Carpeta | Qué es | Ejemplos |
|---|---|---|---|
| `component` | `design/components/` | Pieza de interfaz reutilizable con API propia (propiedades, variantes, estados) | Button, Input Field, Radio Button, Pagination |
| `pattern` | `design/patterns/` | Combinación de componentes con reglas de uso que resuelve un problema concreto. Incluye el contenido de página que va en el slot `content area` de un template | Menú contextual de registros, filtros de tabla, `Content/List`, `Content/Record`, `Content/Form` |
| `template` | `design/templates/` | Estructura global de la aplicación que envuelve a las páginas: navegación, barras y área de contenido donde se insertan los patterns | UI Shell (App, Focus, Settings) |

## Cómo decidir

Responde en orden; el primer "sí" indica el tipo.

1. **¿Define la estructura que comparten todas (o muchas) pantallas de la app**: navegación global, barras superiores, área de contenido, anchos? → `template`.
2. **¿Combina varios componentes** para resolver un problema o para llenar el área de contenido de un template (un tipo de página: listado, detalle, formulario…), sin una pieza propia en la librería o con una composición que no tiene sentido como componente aislado? → `pattern`.
3. **¿Es una pieza con propiedades y variantes propias**, que se instancia desde la librería? → `component`.

## Reglas por tipo

### Componente

Entra en `design/components/` si cumple **todas**:

- Es un componente público de la librería de Figma (no empieza por `_` ni por `.`).
- Tiene API propia: propiedades, variantes o estados que se documentan.
- Se usa, o se va a usar, en más de una pantalla o funcionalidad.
- Tiene (o tendrá) equivalente 1:1 en código.

Además:

- **Piezas internas** (`_Nombre`, por ejemplo `_Table Cell`): no tienen carpeta propia. Se documentan en la anatomía (`style.md`) del componente al que pertenecen.
- **Familias** (`Card/Patient`, `Card/Feedback`): una carpeta por familia (`design/components/card/`) con una sección por miembro, salvo que un miembro tenga API y uso muy distintos; entonces va en su propia carpeta.
- **Componentes compuestos** que solo agrupan otros (por ejemplo, un campo con etiqueta que envuelve el campo interno): se documentan como un solo componente si en código serán un solo componente.

### Pattern

Entra en `design/patterns/` si:

- Combina dos o más componentes con reglas de uso propias (qué opciones aparecen, en qué orden, cuándo se muestra cada parte).
- Se repite en varias pantallas o funcionalidades.
- No necesita una API nueva: si la necesitara, probablemente es un componente.

Ejemplo: el menú contextual de registros usa `Contextual Menu`, pero las reglas sobre qué opciones mostrar y en qué orden son un pattern.

#### Patterns de contenido (`Content/…`)

Cada uno es un tipo de página (listado, detalle, dashboard, formulario…) que se inserta en el slot `content area` de un template. En Figma viven en la página `🧩 Patterns` como la familia `Content/`; en código, `Content/List` → `<ContentList>`.

- Definen la disposición de los bloques, el ancho de contenido y los estados de la página (vacío, carga, error).
- Indican en qué templates se pueden usar (por ejemplo, `Content/Form` solo va en `UI Shell/Focus`).
- Una pantalla concreta de una épica (por ejemplo, "Agenda médica") **no** es un pattern: vive en el archivo de diseño de su épica. Solo pasa a pattern cuando su estructura se reutiliza en otras pantallas.

| Pattern | Para qué | Templates | Ancho |
|---|---|---|---|
| `Content/List` | Buscar y gestionar registros | App, Focus, Settings | fluid, o 832 si la tabla tiene menos de 4 columnas |
| `Content/Record` | Consultar un registro | App, Focus | 1024 |
| `Content/Dashboard` | Ver indicadores y comparar | App | 1024 |
| `Content/Menu` | Elegir a dónde ir | App | 832 |
| `Content/Timeline` | Ver el historial en el tiempo | App | fluid |
| `Content/Form` | Crear o editar | Focus | 720 |
| `Content/Settings` | Índice de ajustes (las pantallas internas usan `Content/List`) | Settings | 720 |
| `Content/Calendar Month` | Ver y gestionar la agenda por mes. `state=collapsed` oculta el panel lateral con el mini calendario | Focus | fluid |

**Orden por defecto de las tablas:** por fecha de creación, del más reciente al más antiguo ("Fecha: más reciente"), con una excepción para los listados de citas futuras. Ver [Table Criteria](patterns/table-criteria/usage.md#orden-por-defecto).

### Template

Entra en `design/templates/` si:

- Envuelve a las páginas y no cambia de una pantalla a otra salvo por su configuración (sidebar expandido o colapsado, ancho de contenido…).
- Define la navegación global, las barras fijas y el área de contenido donde se insertan los patterns.

Normalmente hay pocos templates. En Humanist: `UI Shell/App`, `UI Shell/Focus` y `UI Shell/Settings`, documentados juntos en `design/templates/ui-shell/`. En Figma viven en la página `🖥️ UI Shell`.

## Qué no entra en `design/`

- Pantallas concretas de una épica: van en los archivos de diseño (ver [figma-projects.md](figma-projects.md)).
- Componentes de un solo uso, salvo que se decida incorporarlos al sistema. Esa decisión se registra en `design/decisions/`.
- Páginas de trabajo de Figma (`.DS`, `.Sandbox`) y elementos que empiezan por `.`.

## Antes de crear un elemento nuevo

1. Busca si ya existe algo que lo resuelva: reutilizar o ampliar va antes que crear.
2. Decide el tipo con las reglas de arriba.
3. Copia `design/_element-template/` en `design/<tipo>/<nombre>/` (`components`, `patterns` o `templates`). El nombre de la carpeta va en minúscula con guiones (`radio-button`, `ui-shell`, `content-list`).
4. Pon `type` en los metadatos de los cuatro archivos.
5. Si la clasificación no es obvia, registra el motivo en `design/decisions/`.
