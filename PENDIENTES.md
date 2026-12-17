# Pendientes y avance del design system

Registro interno para la construcción del sistema: qué está abierto, qué falta documentar y en qué vamos. No es parte de la documentación del design system.

Última actualización: 2026-12-16. La lista de componentes se leyó de la librería de Figma ese día.

## Resumen

| Qué | Documentado | Total |
|---|---|---|
| Componentes (una carpeta por página de Figma) | 14 | 38 |
| Patterns `Content/…` | 0 | 8 |
| Table Criteria (pattern) | Parcial | 1 |
| Template UI Shell | 0 | 1 |

"Documentado" significa que existen los 4 archivos en `design/`. Ningún elemento tiene todavía código ni Storybook.

## Abierto

### Contraste por verificar

- [ ] Avatar: iniciales sobre fondos de acento, sobre todo `yellow` y `orange`.
- [ ] Badge: texto sobre fondos de acento, sobre todo `yellow` y `orange`.
- [ ] Button: borde de `secondary` (`color/border/base`), mínimo 3:1.
- [ ] Pagination: texto de los items.
- [ ] Contextual Menu: `hotkey` (`color/foreground/caption-2`) sobre `raised` da 4,43:1 en Light y 3,67:1 en Dark (3,03:1 con hover); mínimo 4,5:1.
- [ ] Table: texto de celdas (`secondary`) y cabecera informativa (`caption-1`) sobre `color/background/page`, mínimo 4,5:1.
- [ ] ScrollBar: `thumb` (`color/background/action/secondary-small`), mínimo 3:1.
- [ ] Search: `placeholder` (4,5:1) y borde `color/border/caption` (3:1) sobre `color/background/surface-1`.

### Decisiones por tomar

- [ ] Checkbox: resolver los puntos de «Por confirmar en Figma» de `design/components/checkbox/code.md` (estado de error del grupo, nombre de capa `Frame 1`, texto sin salto de línea).
- [ ] Focus Ring: decidir si se quitan de los preferidos de `content` los elementos con foco propio (`Search`, `_Input Field Control`, `_Field Dropdown`, `_Text Area Field`).
- [ ] ScrollBar: cómo se ve la esquina cuando se cruzan las dos barras.
- [ ] ScrollBar: si la barra y el color del `thumb` llevan transición.
- [ ] Search: validar las propuestas de `placeholder`, `results`, `ariaLabel` y los eventos.
- [ ] Table Criteria: qué hace la `x` del chip de orden (ocultarla o volver al orden por defecto).
- [ ] Table, selección y exportación: confirmar qué significa "todos" (página o todos los filtrados), si la selección se conserva al paginar o filtrar, y si sin selección hay botón de exportar. Mover los labels "Exportar seleccionados ({n})" y "Exportar todo" a `design/copy/` cuando se defina el módulo.
- [ ] Table: validar con el desarrollador las props de datos y eventos propuestas (`columns`, `rows`, `onSortChange`, `copyable`, etc.), y resolver los puntos de «Por confirmar en Figma» de `design/components/table/code.md`.
- [ ] Contextual Menu: confirmar si el menú "Fila" de HIS EP-02 (`4086:3466`, con "Editar") es una versión anterior; definir el foco por teclado y la transición de apertura.
- [ ] Hotkeys (`design/foundations/hotkeys.md`): resolver las decisiones del borrador (alcance, teclas de una sola letra según WCAG 2.1.4, formato y Mac) y añadir los atajos de las demás pantallas a medida que aparezcan.
- [ ] Table, columna de acciones: documentar las excepciones en las que Editar sí va en el menú, a medida que aparezcan.
- [ ] Pagination: revisar el área táctil del item en móvil cuando se defina el responsive.

### Copy y terminología (Motivos de negación, HU-P-16)

- [ ] **P7 · "Causa" o "Motivo":** "Causas de cancelación" y "Motivos de negación" conviven en el índice de Gestión de citas. Decidir si se unifica. No entra al glosario hasta resolverse.
- [ ] **P8 · Estado "Negada":** el glosario de estados de cita no lo tiene. Decidir si la negación es un estado de la cita o del servicio. No entra al glosario hasta resolverse.
- [ ] **Preguntas P-A a P-K de la especificación** (`docs/ux/motivos-de-negacion.md`): los textos que dependen de ellas están marcados en `design/copy/agenda-citas.md` (columna Regla). P-C (Activar) queda como fila pendiente, sin copy.
- [ ] Copy recurrente "Activado" (toast) pendiente hasta resolver P-C.
- [ ] Modal de desactivar: no hay copy para el botón en curso ("Desactivando…") ni se definió dónde se muestra el error al desactivar.

### Huecos del sistema detectados en Motivos de negación (provisionales en Figma)

Cada uno tiene una nota `DS/Notas` tipo Provisional en la página `↳ Motivos de negación` del archivo `HIS - EP-02 - Parametrización`.

- [ ] **Hueco 5 · Input Field:** falta helper permanente en estado neutro y contador de caracteres ("n/20", "n/200"). Provisional: `Card/Feedback` info bajo los campos del drawer. Retirar cuando `Input Field` los incluya.
- [ ] **Hueco 7 · UI Shell/Settings:** falta la propiedad `showModal` (existe en `UI Shell/App`). Provisional: rectángulo de overlay más `Modal` en posición absoluta. Retirar cuando exista la propiedad.
- [ ] **Hueco 9 · Bloque de auditoría** (creado y modificado por, fecha y hora): no hay componente. Provisional: `Card/Feedback` info con dos líneas en el drawer de edición. Retirar cuando exista el componente o el pattern.
- [ ] Huecos sin pantalla por ahora (estados que solo se documentan): estado de carga y de error de `Table`, `Button` en carga, `Input Field` en solo lectura, `Toast` de error y alerta de error a nivel de formulario.

### Tokens

- [ ] `heading/.XXL`: tiene enlazado `typography/weight/black` (900), pero Manrope no llega a 900 y el estilo se ve en Bold (700). Exportado como `bold`; decidir el peso y corregir Figma.
- [ ] Modo Mobile de `breakpoints`: pesos 450/550/650/750, todos los `screen-*` a 393 px y sin media query definida (hoy se activa con `data-viewport="mobile"`). Confirmar valores y cuándo se aplica.
- [ ] Letter-spacing de `body/lg/*`: −0,04 % (−0,0004em) es casi nulo; confirmar si debía ser −0,4 %.
- [ ] Nombres en Figma: `typography/paragraph-spacing/size N` lleva espacio y `body/md/semibold Underline` / `body/sm/Medium Underline` mezclan mayúsculas (ver `naming.md`).
- [ ] `focus/ring`: el desenfoque de 2 px no está enlazado a `blur/2`.
- [ ] Crear un comando para repetir la importación desde Figma.
- [ ] Definir cómo recibe la aplicación `theme.css` (copiarlo o publicar un paquete).
- [ ] Revisar las 4 vulnerabilidades moderadas que reporta `npm audit` en dependencias de Style Dictionary.

### Figma (según el CHANGELOG; confirmar si siguen abiertos)

- [ ] Página `🎨 Foundations`: versión del pie, umbral de columnas en Grid y resto de la auditoría.
- [ ] Decisiones sobre nombres ambiguos tras el renombrado de propiedades.
- [ ] Publicar la librería: varios cambios quedaron anotados como "Sin publicar".

## Componentes

Marca la casilla cuando el elemento tenga sus 4 archivos. Las piezas internas (`_Nombre`) se documentan dentro de su componente.

| ✓ | Página de Figma | Componentes que incluye | Notas |
|---|---|---|---|
| ✅ | Avatar | Avatar, Avatar Group | |
| ✅ | Badge | Badge, Badge Filter | |
| ✅ | Button | Button, Icon Button, Split Button | |
| ⬜ | Breadcrumb | Breadcrumb, Breadcrumb Item, Heading Breadcrumb, Heading Breadcrumb Item | |
| ⬜ | Calendar | Agenda Slot, Calendar Header, Calendar Panel, Timeline | |
| ⬜ | Card | Card/Feedback, Card/KPI, Card/KPI Status, Card/KPI Status Group, Card/Patient, Card/Patient Detail, Card/Template Version, Card/Attention, Card/Detail, Card/Summary, Card/Table, Card/Panel, Card/Link, Profile Validation, Folder, Folder Group, Patient Table, RecordSections | Familia grande: puede necesitar varias carpetas |
| ⬜ | Chart | Vertical Bar, Vertical Bar Segment, Horizontal Bar Segment, Horizontal Progress Bar, Horizontal Stacked Bar, Vertical Stacked Bar, Card/Chart, Chart/Detail, Chart/Vertical Stacked Bar, Chart/Horizontal Stacked Bar, Chart/KPI, Chart Detail Row, Chart Axis Tick | |
| ✅ | Checkbox | Checkbox, Checkbox Item, Checkbox Group | Ver «Por confirmar en Figma» en `code.md` |
| ✅ | Contextual Menu | Contextual Menu, Contextual Menu Item | Reglas de tablas incluidas. Ver «Por confirmar en Figma» en `code.md` |
| ⬜ | Date Picker | Date Picker/Standard, Date Picker/With Range | |
| ✅ | Divider | Divider | |
| ⬜ | Drawer | Form Drawer, Patient Drawer, Drawer Timeline | |
| ✅ | Empty State | Empty State | Ver «Por confirmar en Figma» en `code.md` (ilustración, label "Nuevo") |
| ⬜ | File Upload | File Upload, Dropzone, Uploaded File | |
| ⬜ | Filter and Sort | Filter and Sort, Filter Row | |
| ⬜ | Filter Button | Filter Button, Filter Button Group, Filter Bar | |
| ✅ | Focus Ring | Focus Ring | |
| ⬜ | Form | General Actions Form, Accordion Form, Accordion Form Group, Form Record, Form Record Group | |
| ⬜ | Header | Nav Bar/Default, Nav Bar/Settings, Heading, Heading Profile, Heading/Icon, Focus Bar | |
| ⬜ | Input Field | Input Field, Inline Options Field, Dropdown Select, Dropdown Menu, Date Input, Text Area, Input OTP | |
| ⬜ | List | List Selection | |
| ⬜ | Modal | Modal | |
| ⬜ | Notification menu | Notification Menu, Notification, Reminder | |
| ✅ | Pagination | Pagination, Pagination Item | |
| ⬜ | Progress Indicator | Progress Indicator, Progress Indicator Item | |
| ✅ | Radio Button | Radio Button Group, Radio Button Item | |
| ✅ | ScrollBar | ScrollBar | |
| ✅ | Search | Search | |
| ✅ | Segmented Button | Segmented Button, Segmented Button Item | |
| ⬜ | Selection Pill | Selection Pill, Selection Pill Group | |
| ⬜ | Sidebar | Sidebar, Sidebar Item, Sidebar Rail Button, Sidebar/Rail, Sidebar/Settings, Sidebar/Pages (con Item, Group, Rail, Rail Button, Rail Panels), Logo / His + Manager | |
| ⬜ | Slider | Slider | |
| ⬜ | Switch | Switch, Switch Group | |
| ✅ | Table | Table, Table Toolbar, Table Title, Table Column, Table Info Column, Table Info Cell | Las props de datos y eventos de `code.md` son propuestas. Ver «Por confirmar en Figma» |
| ⬜ | Tabs | Tabs, Tabs Item | |
| ⬜ | Timeline | Timeline, Timeline/Item | |
| ⬜ | Toast | Toast | |
| ⬜ | Tooltip | Tooltip, Tooltip Item | |

## Patterns

| ✓ | Pattern | Notas |
|---|---|---|
| 🟡 | Table Criteria | Escrito en parte: ya están documentados todos sus componentes (Table, Table Toolbar, Divider); falta revisar el pattern y quitar el aviso de borrador |
| ⬜ | Content/List | |
| ⬜ | Content/Record | |
| ⬜ | Content/Dashboard | |
| ⬜ | Content/Menu | |
| ⬜ | Content/Timeline | |
| ⬜ | Content/Form | |
| ⬜ | Content/Settings | |
| ⬜ | Content/Calendar Month | |

## Copy por módulo

Carpeta `design/copy/` creada (README y plantilla). Falta redactar el copy de cada módulo, siguiendo el flujo del README.

| ✓ | Módulo | Notas |
|---|---|---|
| 🟡 | Agenda y citas | `design/copy/agenda-citas.md` creado con "Motivos de negación" (HU-P-16-HIS+, todo `Propuesto`). Faltan las demás pantallas del módulo y la aprobación del usuario |
| ⬜ | Personas y módulos | |
| ⬜ | Historia clínica y atención | |
| ⬜ | PyM y metas | Recordar al empezar: definir los tooltips que dependen de la pantalla (p. ej. en Metas PyM) |

## Templates

| ✓ | Template | Notas |
|---|---|---|
| ⬜ | UI Shell (App, Focus, Settings) | Se documentan juntos en `design/templates/ui-shell/`. Al crearlo, documentar los anchos de contenido y cambiar el enlace de `design/components/table/usage.md` («Columnas, ancho y pantalla de detalle»), que hoy apunta a `design/foundations/spacing.md` |

## Resuelto

- 2026-12-17 · Exportadas a `tokens/` el resto de categorías de Figma: escala, espaciado, medidas, bordes, motion, sombras (piezas y effect styles), breakpoints y tipografía (variables y text styles). `build.mjs` genera sus variables y clases de Tailwind y desactiva las escalas por defecto.
- 2026-12-17 · Tokens de color sincronizados con Figma: `color/text-icon` renombrado a `color/foreground` en `tokens/`, CSS generado y documentación.
- 2026-12-16 · Focus Ring: contraste en Dark comprobado visualmente y aceptado; los elementos con foco propio no usan Focus Ring; los 4 px de separación van sin token a propósito; añadidas en Figma las variantes `radius=20` (`border/radius/xlg`) y `radius=full` (`border/radius/full`).
- 2026-12-16 · Focus Ring documentado (4 archivos). Regla de variante: radio del elemento + 4 px, para que el anillo quede concéntrico; se corrigieron Button (`radius=12`), Avatar, Pagination, Segmented Button y la fundación de accesibilidad.
- 2026-12-16 · Table: reglas de columnas (mínimo 3, máximo 12, elegidas por importancia), pantalla de detalle derivada, ancho de contenido según columnas y scroll horizontal. Una sola `Table` por pantalla. `ux-architect` lee estas reglas cuando la pantalla tiene tabla.
- 2026-12-16 · Table: documentados los tipos de columna y de celda (para qué sirve cada uno y cuántos puede haber por tabla), `showCopy`, la regla de acciones por columna, que la columna `select` es única y empieza desmarcada, y el enlace a Checkbox en la anatomía de `_Table Cell`. Quedan por confirmar el icono de orden de `header-number` y la confirmación al copiar.
- 2026-12-16 · Checkbox documentado (4 archivos). Table ya enlaza a Checkbox en la columna `select`.
- 2026-12-16 · Checkbox, corregido en Figma: el texto deshabilitado usa `color/text-icon/action/disabled`, el slot `items` solo admite `Checkbox Item` y el gap del grupo es `space/level-2`.
- 2026-12-16 · Checkbox: la casilla marcada en Dark (relleno a 1,89:1 sobre el fondo) se comprobó visualmente y se da por válida; el estado se lee por el icono (8,36:1).
- 2026-12-16 · Radio Button: contraste de `color/border/accent/primary` sobre `color/background/page` verificado desde los tokens exportados: 8,23:1 en Light y 3,19:1 en Dark (mínimo 3:1).
- 2026-12-04 · Segmented Button: contraste del texto verificado en Light y Dark.
- 2026-12-04 · Segmented Button: si `value` no coincide con ningún item, se selecciona el primero.
- 2026-12-04 · Segmented Button: se da por resuelto el bajo contraste del fondo del segmento seleccionado y no se requiere otra comparación con Figma.
