# Tipos de elemento: dónde va cada cosa

Reglas para decidir si un elemento del sistema es un **componente**, un **pattern**, un **shell** o un **template**, y en qué carpeta de `design/` se documenta. El tipo lo indican la carpeta y el campo `type` de los metadatos, nunca un prefijo en el nombre (ver [naming.md](foundations/naming.md)).

## Resumen

| Tipo | Carpeta | Qué es | Ejemplos |
|---|---|---|---|
| `component` | `design/components/` | Pieza de interfaz reutilizable con API propia (propiedades, variantes, estados) | Button, Input Field, Radio Button, Pagination |
| `pattern` | `design/patterns/` | Combinación de componentes con reglas de uso que resuelve un problema concreto | Menú contextual de registros, formulario por pasos, filtros de tabla |
| `shell` | `design/shell/` | Estructura global de la aplicación que envuelve a las páginas: navegación, barras y área de contenido | UI Shell (App, Focus, Settings) |
| `template` | `design/templates/` | Página completa de un tipo concreto, con su layout y sus componentes, lista para rellenar con contenido | Listado con tabla, detalle de registro, dashboard |

## Cómo decidir

Responde en orden; el primer "sí" indica el tipo.

1. **¿Define la estructura que comparten todas (o muchas) pantallas de la app**: navegación global, barras superiores, área de contenido, anchos? → `shell`.
2. **¿Es una página completa** de un tipo concreto, con su disposición de bloques? → `template`.
3. **¿Son reglas sobre cómo combinar varios componentes** para resolver un problema, sin una pieza propia en la librería, o con una composición que no tiene sentido como componente aislado? → `pattern`.
4. **¿Es una pieza con propiedades y variantes propias**, que se instancia desde la librería? → `component`.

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

### Shell

Entra en `design/shell/` si:

- Envuelve a las páginas y no cambia de una pantalla a otra salvo por su configuración (sidebar expandido o colapsado, ancho de contenido…).
- Define la navegación global, las barras fijas y el área donde va el contenido.

Normalmente hay pocos shells. En Humanist: App, Focus y Settings, documentados juntos en `design/shell/ui-shell/`.

### Template

Entra en `design/templates/` si:

- Es una página completa reutilizable (un tipo de pantalla, no una pantalla concreta de una épica).
- Se apoya en un shell y en componentes y patterns ya documentados.
- Define la disposición de los bloques, el ancho de contenido y los estados de la página (vacío, carga, error).

Una pantalla concreta de una épica (por ejemplo, "Agenda médica") **no** es un template: vive en el archivo de diseño de su épica. Solo pasa a template cuando su estructura se reutiliza en otras pantallas.

## Qué no entra en `design/`

- Pantallas concretas de una épica: van en los archivos de diseño (ver [figma-projects.md](figma-projects.md)).
- Componentes de un solo uso, salvo que se decida incorporarlos al sistema. Esa decisión se registra en `design/decisions/`.
- Páginas de trabajo de Figma (`.DS`, `.Sandbox`) y elementos que empiezan por `.`.

## Antes de crear un elemento nuevo

1. Busca si ya existe algo que lo resuelva: reutilizar o ampliar va antes que crear.
2. Decide el tipo con las reglas de arriba.
3. Copia `design/_element-template/` en `design/<tipo>/<nombre>/`. El nombre de la carpeta va en minúscula con guiones (`radio-button`, `ui-shell`).
4. Pon `type` en los metadatos de los cuatro archivos.
5. Si la clasificación no es obvia, registra el motivo en `design/decisions/`.
