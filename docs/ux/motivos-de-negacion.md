# Motivos de negación — Especificación UX

- **Historia:** HU-P-16-HIS+ "Motivos de negación" (EPICA-02-HIS+ Módulo de parametrización / Generales). Eywa, proyecto 19, página 603.
- **Paper:** [proyecto Humanist](https://app.paper.design/files/01MA2AWSY6C5P7DVYDMMKQEB3V), archivo `HIS - EP-02 - Parametrización`. El índice `Ajustes · Gestión de citas` está en la página `--- Gestión de Citas ---`. La página `↳ Motivos de negación` está vacía.
- **Estado:** propuesta pendiente de aprobación. El copy definitivo lo redacta `ux-writer`.
- **Fecha:** 2026-12-10 (actualizada con la HU-P-16).

## Contexto y objetivo

**Usuario:** persona con permisos de gestión de motivos de negación (HU-P-16, Descripción). Tiene uno o varios de estos permisos: **LST** (ver el listado), **ACT** (actualizar), **ELM** (desactivar) e **INF** (exportar). Trabaja en escritorio, con poca frecuencia y en tareas cortas.

**Job to be done (HU-P-16, Descripción):** registrar, consultar, actualizar y desactivar los motivos de negación de servicios. Así admisiones puede registrar el motivo de forma obligatoria, como exige la normativa de libre acceso (Res. 3100/2019, Ley 100/1993, Decreto 780/2016).

**Consumidores del catálogo:** los selectores de admisiones. Un motivo desactivado no aparece en ellos (RN-P-04). Según los criterios de Desactivación, tampoco aparece en los selectores de otros módulos.

**Lo que ya existe en Paper:** el índice `Ajustes > Gestión de citas` (`UI Shell/Settings` + `Content/Settings`) con cuatro `Card/Link`: Consultorios, Días festivos, Causas de cancelación y **Motivos de negación** ("Gestiona los motivos para negar citas."). El template ya trae ocultos un `drawer` (con su overlay) y un `toast`. Esta especificación los usa para crear y editar. Todavía no hay ninguna pantalla interna de catálogo diseñada. Esta será la **primera pantalla de catálogo de Ajustes** y servirá de referencia para el resto de HU-P (misma estructura de modelo, permisos y RN-P-01 a RN-P-05).

## Historias de usuario consideradas

| ID | Título | Lectura | Uso en esta especificación |
|---|---|---|---|
| HU-P-16-HIS+ | Motivos de negación | Completa (página 603) | Fuente principal: modelo de datos, validaciones, criterios (Registro, Consulta y listado, Actualización, Desactivación, Exportación) y RN-P-01 a RN-P-05 |
| HU-AG-01-HIS+ | Agenda médica | Extractos | Referencia del patrón "motivo obligatorio" (RN-AG-01-07) en el módulo consumidor |
| HU-HC-PARAM-01 | Plantillas de notas clínicas | Extractos | Patrón de inactivación lógica: el registro inactivo se conserva en lectura para los históricos |
| HU-QX-PARAM-02 | Causas y catálogos quirúrgicos | Solo identificada | Patrón de error de código duplicado ("El código ya existe…") |

### Resumen de HU-P-16

| Campo | Req. | Validación | Fuente |
|---|---|---|---|
| `cod` (Código) | Sí | Máx. 20 caracteres, solo letras y números, único en el sistema | Validaciones de campos; RN-P-01 |
| `nombre` (Nombre) | Sí | Máx. 200 caracteres, texto libre, único en el sistema | Validaciones de campos; RN-P-02 |
| `estado` | Sí | Activo / Inactivo; eliminación lógica | Modelo de datos; RN-P-03 |
| `fecha_creacion`, `creado_por`, `fecha_modificacion`, `modificado_por` | Auto | Los pone el sistema | Modelo de datos |

| Criterio | Qué exige | Permiso |
|---|---|---|
| Registro | Campos obligatorios, unicidad validada antes de guardar, entrada en el log | **No lo dice** (ver P-A) |
| Consulta y listado | Campos principales, búsqueda por código y nombre, filtro por estado | LST |
| Actualización | Modificar los campos editables, validar unicidad, entrada en el log | ACT |
| Desactivación | `estado=false` (lógica), fuera de los selectores de otros módulos, entrada en el log | ELM |
| Exportación | Listado en Excel, entrada en el log | INF |

## Supuestos y preguntas abiertas

### Revisión de los supuestos de la primera versión

| # | Supuesto | Resultado | Fuente |
|---|---|---|---|
| S1 | Campos Código, Nombre, Estado; Descripción opcional | **Corregido:** solo Código, Nombre y Estado. No hay Descripción aparte. El `nombre` es la "descripción del motivo" | Modelo de datos |
| S2 | Código y nombre únicos | **Confirmado:** los dos son únicos en el sistema. **Abierto:** si la unicidad distingue mayúsculas, tildes o espacios (P-D) | RN-P-01, RN-P-02 |
| S3 | No se elimina, se desactiva | **Confirmado:** la desactivación es lógica (`estado=false`) y el permiso ELM la cubre. No existe borrado físico | Desactivación; RN-P-03 |
| S4 | El motivo inactivo no se ofrece al negar y los históricos lo conservan | **Confirmado en parte:** no aparece en los selectores de admisiones ni de otros módulos. **Abierto:** cómo se ven los registros históricos que lo usan (P-G) | RN-P-04; Desactivación |
| S5 | El código no se puede editar | **Abierto:** la historia dice "campos editables" sin listarlos (P-B) | Actualización |
| S6 | Un solo rol edita; el resto solo lee | **Corregido:** cuatro permisos independientes (LST, ACT, ELM, INF). Ver la matriz de permisos | Criterios de aceptación |
| S7 | Queda en el Registro de seguridad | **Confirmado:** toda operación queda en el log de transacciones, también la exportación. En la interfaz se llama "Registro de seguridad" (glosario de `content.md` §10) | RN-P-05 |
| S8 | Catálogo pequeño, sin carga masiva | **Sigue como supuesto:** la historia no habla de volumen ni de importación | — |

### Preguntas abiertas

| # | Pregunta | Propuesta mientras se responde |
|---|---|---|
| P-A | **(Bloqueante)** Ningún permiso cubre **crear**: ¿es ACT, otro permiso (por ejemplo CRE) o solo administradores? | Mostrar **Nuevo** solo con ACT |
| P-B | ¿Se puede editar el código después de crearlo? | Código editable (la historia no lo prohíbe) y validado igual que al crear. Si el código se usa en reportes, cambiar a solo lectura |
| P-C | ¿Se puede **reactivar** un motivo inactivo? ¿Con qué permiso? | Ofrecer "Activar" con ELM, por simetría. Si no se aprueba, se quita la opción y el registro inactivo queda solo en lectura |
| P-D | ¿La unicidad distingue mayúsculas, tildes y espacios? ¿"Solo letras y números" admite tildes y ñ? ¿El código se guarda en mayúsculas? | Unicidad sin distinguir mayúsculas ni tildes. Código solo A–Z y 0–9, sin espacios |
| P-E | ¿Hay motivos precargados por norma que no se pueden editar ni desactivar? | No hay. Si los hay, se marcan y se quitan del menú |
| P-F | ¿Se puede desactivar el último motivo activo? Si se desactiva, admisiones se queda sin opciones para un campo obligatorio | Se permite, con un aviso en la confirmación |
| P-G | ¿Cómo ven los registros de admisión ya guardados un motivo que luego se desactivó? | Lo siguen mostrando en lectura, como en HU-HC-PARAM-01 |
| P-H | **Contradicción de alcance:** la historia habla de "motivos de negación de **servicios**" en admisiones, y la `Card/Link` de Paper dice "Gestiona los motivos para negar **citas**" y está en "Gestión de citas". ¿Es un catálogo de citas, de servicios o de ambos? | Mantener la ubicación de Paper y revisar la descripción de la card con `ux-writer` cuando se resuelva |
| P-I | Exportación: ¿exporta todo el catálogo o lo que se ve con la búsqueda y los filtros aplicados? ¿Qué columnas lleva (incluye auditoría: creado por y fechas)? | Exportar lo que se ve con los criterios aplicados, con Código, Nombre y Estado |
| P-J | ¿Qué ve quien no tiene LST: la `Card/Link` se oculta en el índice o se muestra y la página dice "Sin permiso"? | Ocultar la card. Si entra por URL, estado "Sin permiso" |
| P-K | ¿El listado muestra columnas de auditoría ("campos principales")? | Solo Código, Nombre y Estado. La auditoría se ve en el drawer de edición |
| P-L | **Terminología:** "Causas de cancelación" y "Motivos de negación" conviven en el mismo índice. ¿Se unifica en "Causa" o en "Motivo"? | Hueco para `ds-architect` |
| P-M | El glosario de estados de cita no tiene "Negada". ¿Una negación es un estado de la cita o del servicio? | Hueco para `ds-architect` |
| P-N | La historia dice "log de transacciones" y el glosario dice "Registro de seguridad". Se usa el término del glosario en la interfaz | Resuelto por `content.md`; solo se anota |
| P-O | El encargo inicial citaba WCAG 2.1 AA y DESIGN.md fija **WCAG 2.2 AA** | Se sigue DESIGN.md |

### Posibles historias nuevas

- Registrar la negación de un servicio o una cita en admisiones, con el motivo del catálogo (consumidor de RN-P-04), si no existe ya.
- Reporte de negaciones por motivo y periodo (indicadores de oportunidad).

## Matriz de permisos

| Elemento | LST | ACT | ELM | INF |
|---|---|---|---|---|
| Ver la `Card/Link` y el listado, buscar y filtrar | Necesario | — | — | — |
| Botón **Nuevo** | — | Necesario (P-A) | — | — |
| "Editar" en el menú de la fila | — | Necesario | — | — |
| "Desactivar" en el menú de la fila | — | — | Necesario | — |
| "Activar" en el menú de la fila | — | — | Necesario (P-C) | — |
| Botón **Exportar** | — | — | — | Necesario |

- Todos los permisos de acción necesitan LST, porque las acciones están en el listado.
- Si una persona no tiene ACT ni ELM, el botón de acciones de la fila no se muestra. Así ningún menú queda vacío.
- Los permisos se comprueban también en el servidor. Si un permiso se retira con la página abierta, la acción responde "Sin permiso" (copy recurrente).

## Arquitectura de información

```
Ajustes (UI Shell/Settings)
└── Gestión de citas (Content/Settings)             ← ya diseñado
    ├── Consultorios
    ├── Días festivos
    ├── Causas de cancelación
    └── Motivos de negación (Content/List)          ← NUEVA [LST]
        ├── Drawer "Nuevo motivo de negación"       ← NUEVA (Form Drawer) [P-A]
        ├── Drawer "Editar motivo de negación"      ← variante, solo se documenta [ACT]
        ├── Modal "¿Desactivar el motivo…?"         ← confirmación [ELM]
        └── Exportar a Excel                        ← acción de la barra [INF]
```

- **Navegación:** sidebar de Ajustes con "Gestión de citas" seleccionado. Breadcrumb `Ajustes > Gestión de citas > Motivos de negación`. El botón cerrar (`x`) sale de Ajustes.
- **Por qué un drawer y no `Content/Form`:** el formulario tiene solo dos campos (Código y Nombre). El drawer deja el listado a la vista y el template de Settings ya lo trae. `Content/Form` solo va en `UI Shell/Focus` (element-types.md).
- **Por qué `Content/List`:** las pantallas internas de `Content/Settings` usan `Content/List` (element-types.md). Con menos de 4 columnas, el ancho es 832.
- **Nomenclatura:** "Motivos de negación" en el título y "motivo de negación" como objeto. Estados del glosario: **Activo · Inactivo**; acciones **Activar · Desactivar**. El campo `nombre` se etiqueta **Nombre**: la historia lo describe como "descripción del motivo", pero en el modelo es el nombre y el valor que se ve en los selectores.

### Jerarquía del listado

1. Título "Motivos de negación" y una descripción corta: qué son y que se usan en admisiones.
2. Barra de herramientas: `Search` (por código o nombre), filtro, orden, **Exportar** [INF] (secundario) y **Nuevo** [P-A] (primario).
3. Fila de criterios (`Table Criteria`): orden por defecto "Fecha: más reciente". Filtro "Estado: …" (criterio Consulta y listado).
4. Tabla: **Código · Nombre · Estado · acciones** (menú contextual por fila).
5. Paginación.

## Flujos de usuario

### F1 · Consultar (LST)

```mermaid
flowchart TD
  A[Ajustes > Gestión de citas] -->|Card/Link Motivos de negación| B[Listado: cargando]
  A0[Sin LST] -.->|card oculta; por URL| X[Estado Sin permiso]
  B -->|Hay registros| C[Listado con tabla]
  B -->|Sin registros| D[Estado vacío; botón Nuevo si tiene permiso]
  B -->|Fallo de carga| E[Error de carga con reintento]
  E -->|Reintentar| B
  C -->|Buscar por código o nombre / filtrar por estado| F{Resultados?}
  F -->|Sí| C
  F -->|No| G[Sin resultados: conserva búsqueda y chips]
  G -->|Limpiar todo| C
```

### F2 · Crear (permiso por definir, P-A)

```mermaid
flowchart TD
  A[Listado o estado vacío] -->|Nuevo| B[Drawer Nuevo motivo de negación<br/>foco en Código]
  B -->|Guardar| C{Validación en cliente}
  C -->|Vacío, más de 20/200 caracteres o código con caracteres no permitidos| D[Error en el helper del campo<br/>foco en el primer campo con error]
  D --> B
  C -->|OK| E[Guardando…]
  E -->|Código o nombre duplicado| F[Error en el campo duplicado]
  F --> B
  E -->|Fallo de red o servidor| G[Mensaje de error en el drawer<br/>datos conservados]
  G --> B
  E -->|Sin permiso| H[Mensaje Sin permiso]
  E -->|Éxito: entrada en el Registro de seguridad| I[Cierra el drawer, toast Motivo de negación creado<br/>registro al inicio de la tabla, foco en Nuevo]
  B -->|Cancelar / Esc / x / overlay| J{Hay cambios?}
  J -->|No| K[Cierra el drawer, foco en Nuevo]
  J -->|Sí| L[Modal ¿Salir sin guardar?]
  L -->|Salir| K
  L -->|Cancelar| B
```

### F3 · Editar (ACT)

Igual que F2, con estas diferencias (criterio Actualización):

- Se abre desde "Editar" en el menú contextual de la fila.
- El drawer se titula "Editar motivo de negación" y trae los datos cargados, más la auditoría en lectura: creado por y fecha, modificado por y fecha (modelo de datos).
- El código se puede editar o no según P-B.
- La unicidad se valida al guardar, excluyendo el propio registro.
- El botón es **Guardar cambios** y está deshabilitado hasta que haya un cambio. El toast es "Cambios guardados".
- Al cerrar, el foco vuelve al botón de acciones de esa fila.

### F4 · Desactivar y activar (ELM)

```mermaid
flowchart TD
  A[Fila con Estado = Activo] -->|Menú > Desactivar| B[Modal ¿Desactivar el motivo de negación?<br/>consecuencia: deja de aparecer en admisiones]
  B -->|Cancelar / Esc| A
  B -->|Desactivar| C{Resultado}
  C -->|Éxito: entrada en el Registro de seguridad| D[Estado = Inactivo, toast Motivo de negación desactivado<br/>foco en el botón de acciones de la fila]
  C -->|Error| E[Mensaje de error, el estado no cambia]
  F[Fila con Estado = Inactivo] -->|Menú > Activar, si se aprueba P-C| G[Activa sin confirmación<br/>toast Motivo de negación activado]
```

- Desactivar pide confirmación porque saca el motivo de los selectores de admisiones (RN-P-04).
- Activar no la pide: no tiene efectos negativos y se deshace fácil (principio Acompañar).

### F5 · Exportar a Excel (INF)

```mermaid
flowchart TD
  A[Listado con registros] -->|Exportar| B[Botón en carga: Exportando…<br/>el listado sigue usable]
  B -->|Éxito: entrada en el Registro de seguridad| C[Se descarga el archivo .xlsx<br/>toast Exportación lista]
  B -->|Fallo| D[Toast de error con la acción disponible en pantalla<br/>el botón vuelve a su estado normal]
  B -->|Sin permiso| E[Mensaje Sin permiso]
  F[Lista vacía o sin resultados] --> G[Exportar deshabilitado]
```

- **Alcance propuesto (P-I):** se exporta lo que se ve, con la búsqueda, el filtro de estado y el orden aplicados, y con las columnas Código, Nombre y Estado.
- **Nombre del archivo:** propuesta `motivos-de-negacion_DD-MM-AAAA.xlsx`. La barra no se usa en nombres de archivo, así que la fecha se escribe con guiones.
- Si la exportación tarda (S8 dice que no debería), se usa el copy recurrente "Proceso en segundo plano".

### Caminos alternativos transversales

| Situación | Comportamiento |
|---|---|
| Solo LST | Listado en lectura: sin **Nuevo**, sin **Exportar** y sin botón de acciones en las filas |
| Sesión expirada | Copy recurrente de sesión expirada y redirección al inicio de sesión. No se promete conservar los datos |
| Sin conexión al guardar | Mensaje de error en el drawer, datos conservados y botón habilitado para reintentar. No se promete guardado diferido |
| Otro usuario cambió el registro | [Supuesto] Si el servidor lo detecta, se muestra un mensaje en el drawer y se recargan los datos. Pregunta para desarrollo |

## Pantallas y estados

### Pantalla 1 · Motivos de negación (listado): `UI Shell/Settings` + `Content/List`

| Estado | Qué se ve | Notas |
|---|---|---|
| Carga | Título y barra visibles, tabla en carga, "Cargando…" anunciado | No hay componente de carga en el sistema (hueco) |
| Vacío (sin registros) | `Empty State` con título, descripción y **Nuevo** (si tiene permiso) | Copy recurrente "Sin registros" (`content.md` §11). **Exportar** deshabilitado |
| Sin resultados | Tabla `state=no-results` con la búsqueda y los chips conservados | Copy recurrente "Búsqueda sin resultados". **Exportar** deshabilitado |
| Error de carga | "No se pudo cargar la información. Intenta de nuevo" y la acción de reintento | |
| Parcial | Tabla con registros activos e inactivos; el estado va en un badge con texto | Pregunta para aprobación: ¿filtro "Estado: Activo" por defecto? Propuesta: sin filtro, para que se vean los inactivos |
| Éxito | Tabla y paginación | Orden "Fecha: más reciente" |
| Exportando | **Exportar** en carga; el resto de la página sigue usable | F5 |
| Sin permiso (sin LST) | Mensaje de sin permiso en lugar del contenido | P-J |
| Por permiso | Se ocultan Nuevo, Exportar o las opciones del menú según la matriz | Variantes que no cambian la estructura: no se redibujan |

### Pantalla 2 · Drawer "Nuevo motivo de negación": `Form Drawer`

Campos: **Código*** (máx. 20, solo letras y números) y **Nombre*** (máx. 200). Sin campo de estado: el registro se crea Activo [Supuesto: la historia no lo dice].

| Estado | Qué se ve |
|---|---|
| Inicial | Campos vacíos, foco en Código, **Guardar** habilitado |
| Error de campo | Borde de error y helper con texto en cada campo afectado (obligatorio, longitud, formato, duplicado) |
| Guardando | **Guardar** en carga ("Guardando…"), campos en solo lectura, cierre bloqueado |
| Error de guardado | Mensaje en el drawer "No se guardaron los cambios. Intenta de nuevo", con los datos conservados |
| Éxito | El drawer se cierra y aparece el toast en la página |

### Pantalla 2b · Drawer "Editar motivo de negación": variante de la pantalla 2, solo se documenta

Cambia lo siguiente:

- El título.
- Los datos vienen precargados.
- El código se puede editar o no según P-B.
- Hay un bloque de auditoría en lectura: "Creado por {usuario_creacion} · {fecha_creacion}" y "Modificado por {usuario_modificacion} · {fecha_modificacion}", con fecha y hora en DD/MM/AAAA, H:MM.
- El botón es **Guardar cambios**: deshabilitado sin cambios y "Guardado" después de guardar.

La estructura no cambia, así que no necesita pantalla propia.

### Pantalla 3 · Modal de confirmación de desactivación: `Modal`

- Título en pregunta, descripción con la consecuencia (deja de aparecer en admisiones) y los botones **Desactivar** y **Cancelar**.
- Si es el último motivo activo (P-F), la descripción añade un aviso.

### Variantes para `ux-writer`

Las condiciones usan los nombres del glosario (`content.md` §10).

| Pantalla | Elemento | Condición | Qué cambia | Fuente |
|---|---|---|---|---|
| Listado | Página | Siempre | Título, descripción, columnas, placeholder de la búsqueda, Nuevo, Exportar | HU-P-16; Paper |
| Listado | Empty State | Lista vacía | "Sin registros" con el objeto "motivos de negación" | `content.md` §11 |
| Listado | Tabla | Búsqueda sin resultados | Copy recurrente | `content.md` §11 |
| Listado | Mensaje | Error de carga | Copy recurrente de fallo al cargar | `content.md` §11 |
| Listado | Página | Sin permiso (sin LST) | Copy recurrente "Sin permiso" | `content.md` §11; Consulta y listado |
| Listado | Badge | `Registro = Activo` / `Registro = Inactivo` | Texto del badge | `content.md` §10 |
| Listado | Filtro | Siempre | Opciones "Activo" e "Inactivo"; chip "Estado: Activo" | Consulta y listado; Table Criteria |
| Listado | Menú de fila | `Registro = Activo` + ACT + ELM | Editar · Desactivar | Actualización; Desactivación |
| Listado | Menú de fila | `Registro = Inactivo` + ACT + ELM | Editar · Activar (P-C) | — |
| Listado | Menú de fila | Solo ACT / solo ELM | Solo Editar / solo Desactivar o Activar | Matriz de permisos |
| Listado | Botón Nuevo / Exportar / menú | Sin el permiso correspondiente | (se oculta) | Matriz de permisos |
| Listado | Botón Exportar | Lista vacía o sin resultados | Deshabilitado | F5 |
| Listado | Botón Exportar | Exportando | "Exportando…" (no está en los copys recurrentes: hueco) | F5 |
| Listado | Toast | Exportación correcta / fallida | "Exportación lista" / error de exportación (hueco) | `content.md` §11 |
| Drawer | Título y botón | Crear / Editar | "Nuevo motivo de negación" + Guardar / "Editar motivo de negación" + Guardar cambios | `content.md` §4 |
| Drawer | Helper | Campo obligatorio vacío | Copy recurrente | Validaciones de campos |
| Drawer | Helper | Código con más de 20 caracteres / Nombre con más de 200 | Patrón "Mínimo o máximo" con el máximo de cada campo | Validaciones de campos |
| Drawer | Helper | Código con caracteres que no son letras ni números | Patrón "Formato inválido": solo letras y números | Validaciones de campos; P-D |
| Drawer | Helper | Código duplicado / Nombre duplicado | Patrón "Valor duplicado": "Ya existe un motivo de negación con este código/nombre" | RN-P-01; RN-P-02 |
| Drawer | Auditoría | Editar | "Creado por…", "Modificado por…" | Modelo de datos |
| Drawer | Mensaje | Fallo al guardar / Sin permiso / Sesión expirada | Copys recurrentes | `content.md` §11 |
| Modal | Confirmación | Desactivar | "¿Desactivar el motivo de negación?" y la consecuencia: no se podrá elegir en admisiones | RN-P-04 |
| Modal | Confirmación | Desactivar + último activo | Añade el aviso | P-F |
| Modal | Confirmación | Salir con cambios sin guardar | Copy recurrente | `content.md` §11 |
| Página | Toast | Creado / Cambios guardados / Desactivado / Activado | "Motivo de negación creado", "Cambios guardados", "…desactivado", "…activado" | `content.md` §11 |

**Nota de copy:** el copy recurrente "Sin conexión. Los cambios se guardarán cuando vuelva" promete guardar los cambios más tarde. Esta pantalla no lo hace, así que hace falta una variante para formularios que no guardan sin conexión.

## Componentes necesarios

### Existen y están documentados en `design/`

| Elemento | Uso aquí |
|---|---|
| `Button` (incluye `Icon Button`) | Nuevo, Exportar, Guardar, Guardar cambios, Cancelar, Desactivar, botón de acciones de la fila, cerrar |
| `Search` | Búsqueda por código o nombre |
| `Badge` / `Badge Filter` | Estado Activo/Inactivo y chips de `Table Criteria` |
| `Pagination` | Paginación |
| `Table Criteria` (pattern, en borrador) | Orden y filtro por estado |
| `ScrollBar` | Desplazamiento de la tabla o del drawer |

### Existen en la librería de Paper pero sin documentar (`PENDIENTES.md`)

| Elemento | Uso aquí |
|---|---|
| `UI Shell/Settings` (template) | Estructura con `Sidebar/Settings`, `Nav Bar/Settings`, drawer y toast |
| `Content/Settings` | Índice "Gestión de citas" (ya diseñado) |
| `Content/List` | Listado |
| `Card/Link` | Acceso desde el índice |
| `Breadcrumb` / `Breadcrumb Item` | Ruta de la página |
| `Table`, `Table Toolbar`, `Table Column`, `Divider` | Tabla y barra de herramientas |
| `Form Drawer` (familia `Drawer`) | Crear y editar |
| `Input Field` | Código y Nombre (con contador de caracteres si existe) |
| `Contextual Menu` / `Contextual Menu Item` | Acciones de cada fila |
| `Modal` | Desactivar y salir sin guardar |
| `Toast` | Éxito de crear, guardar, desactivar, activar y exportar; error de exportación |
| `Empty State` | Lista vacía, error de carga y sin permiso |
| `Focus Ring` | Foco visible en diseño |

### Faltan en el sistema (para `ds-architect`)

1. **Estado de carga de tabla o listado:** no hay skeleton ni spinner documentado.
2. **Error de carga de página y "Sin permiso" a nivel de página:** falta la regla (¿`Empty State` con acción?).
3. **Pattern de menú contextual de registros:** orden de las opciones (Editar, Activar/Desactivar), cuándo pedir confirmación y cómo se combina con los permisos (ocultar o deshabilitar).
4. **Pattern de visibilidad por permisos:** regla general para las HU-P (LST/ACT/ELM/INF), ocultar frente a deshabilitar. Se reutilizará en todos los catálogos de Ajustes.
5. **Pattern de formulario en drawer dentro de Settings:** foco, guardado, cierre con cambios, error de envío y bloqueo durante el guardado.
6. **Bloque de auditoría (creado y modificado por):** no hay componente ni pattern. Es común a todas las HU-P.
7. **Mensaje de error a nivel de formulario** (no de campo): no hay banner ni alerta en línea.
8. **Contador de caracteres en `Input Field`:** confirmar si existe (máx. 20 y 200).
9. **Exportar:** posición en la barra, estado de carga del botón y copys recurrentes "Exportando…" y error de exportación (en `content.md` §11 solo está "Exportación lista").
10. **Glosario (`content.md` §10):** "Motivo de negación", la elección entre "Causa" y "Motivo" (P-L) y el estado "Negada" (P-M).
11. **Copys recurrentes:** variante de "Sin conexión" sin guardado diferido y toasts "Activado" y "Desactivado".

## Accesibilidad

Norma: **WCAG 2.2 AA** (`design/foundations/accessibility.md`).

- **Landmarks:** los define `UI Shell/Settings`: `nav` (sidebar), `header` (barra con breadcrumb y cerrar) y `main`. El breadcrumb lleva `aria-label="Ruta"` y la página actual `aria-current="page"`.
- **Encabezados:** un único `h1` "Motivos de negación". El drawer y el modal usan su título como nombre accesible (`aria-labelledby`).
- **Orden de foco en el listado:** sidebar → breadcrumb → cerrar → Search → filtro → orden → **Exportar** → **Nuevo** → chips → "Limpiar todo" → filas (botón de acciones de cada una) → paginación.
- **Tabla:** tabla semántica con `caption` o `aria-label` "Motivos de negación" y `th scope="col"`. La columna ordenada lleva `aria-sort`. El botón de acciones se llama "Acciones de {nombre_motivo}".
- **Estado:** el badge siempre lleva texto.
- **Drawer:** `role="dialog"` y `aria-modal="true"`. El foco entra en Código y queda atrapado dentro. Esc cierra (con confirmación si hay cambios) y el foco vuelve al elemento que lo abrió.
- **Formulario:**
  - Etiqueta visible y "*" con `aria-required="true"`.
  - `maxlength` 20 y 200. Si hay contador, se anuncia con `aria-describedby` y no en cada pulsación.
  - Errores con helper enlazado por `aria-describedby` y `aria-invalid="true"`. Al enviar con errores, el foco va al primer campo con error.
  - La regla de formato ("solo letras y números") se ve en un helper antes de que ocurra el error.
  - Si el código queda en solo lectura (P-B), se usa `readonly` y no `disabled`.
- **Auditoría:** texto estático y legible, no campos deshabilitados.
- **Modal de desactivar:** `role="alertdialog"`. El foco inicial va en **Cancelar** y Esc equivale a Cancelar.
- **Exportar:** durante la carga, el botón mantiene su nombre accesible y lleva `aria-busy="true"`. El resultado se anuncia con el toast (`aria-live="polite"`). Si está deshabilitado, sigue siendo legible y no recibe foco; su motivo se entiende por el estado vacío visible.
- **Anuncios (`aria-live`):** toasts, número de resultados al buscar o filtrar, "Cargando…" y el error de carga.
- **Menú contextual:** las flechas se mueven entre las opciones, Enter elige y Esc cierra y devuelve el foco.
- **Área interactiva:** mínimo de 24 × 24 px.
- **Zoom 200 %:** la tabla se desplaza en horizontal sin perder columnas. El drawer ocupa todo el ancho si no cabe.
- **Movimiento reducido:** el drawer y el toast aparecen sin animación.

## Criterios de aceptación

Cada criterio cita la parte de HU-P-16 de la que sale; [P-x] indica que depende de una pregunta abierta. Se verifican en Paper (`paper-designer`) y en Storybook o código (`storybook-dev`).

### Navegación y listado (Consulta y listado)

1. Desde `Ajustes > Gestión de citas`, la `Card/Link` "Motivos de negación" abre la pantalla con el breadcrumb `Ajustes > Gestión de citas > Motivos de negación` y "Gestión de citas" seleccionado en el sidebar.
2. Sin el permiso LST no se puede ver el listado: la card se oculta y, si se entra por URL, se muestra el estado sin permiso. [P-J]
3. La pantalla usa `UI Shell/Settings` + `Content/List` a 832 de ancho.
4. La tabla muestra Código, Nombre y Estado, y un botón de acciones por fila solo si la persona tiene ACT o ELM. [P-K]
5. La búsqueda encuentra por código y por nombre, y anuncia el número de resultados.
6. Se puede filtrar por estado (Activo, Inactivo) y el filtro aparece como chip "Estado: …".
7. El orden por defecto es "Fecha: más reciente".
8. El estado de cada fila es un badge con el texto "Activo" o "Inactivo".

### Estados de la pantalla

9. Existen en Paper estos estados: carga, vacío, sin resultados, error de carga, con datos (con inactivos), exportando y sin permiso.
10. El estado vacío lleva título, descripción y **Nuevo** (si hay permiso), con el copy "Sin registros".
11. En sin resultados se conservan la búsqueda y los chips, y "Limpiar todo" devuelve la tabla completa.
12. El error de carga ofrece reintentar y no muestra códigos técnicos.

### Registro (Registro; RN-P-01, RN-P-02, RN-P-05)

13. **Nuevo** solo se ve con el permiso de creación. [P-A]
14. El drawer pide Código* y Nombre*, y el foco entra en Código.
15. Código vacío, con más de 20 caracteres o con caracteres que no son letras ni números muestra el error en su helper. [P-D]
16. Nombre vacío o con más de 200 caracteres muestra el error en su helper.
17. Un código o un nombre que ya existen en el sistema muestran el error en su campo y no cierran el drawer.
18. Durante el guardado, el botón muestra "Guardando…" y no se puede enviar dos veces.
19. Al crear, se cierra el drawer, aparece el toast "Motivo de negación creado", el registro aparece al inicio con Estado = Activo y el foco vuelve a **Nuevo**.
20. La creación queda en el Registro de seguridad (log de transacciones).

### Actualización (Actualización; RN-P-05)

21. "Editar" solo aparece con el permiso ACT.
22. El drawer de edición trae los datos cargados y la auditoría en lectura (creado por y fecha, modificado por y fecha).
23. La unicidad de código y nombre se valida al guardar, sin contar el propio registro.
24. **Guardar cambios** está deshabilitado hasta que haya un cambio. Al guardar aparece el toast "Cambios guardados".
25. La edición del código sigue lo que se decida en P-B. [P-B]
26. Toda modificación queda en el Registro de seguridad.
27. Cerrar con cambios sin guardar muestra "¿Salir sin guardar?". Sin cambios, el drawer se cierra directamente.

### Desactivación (Desactivación; RN-P-03, RN-P-04, RN-P-05)

28. "Desactivar" solo aparece con el permiso ELM y en registros con `Registro = Activo`.
29. No existe ninguna acción de borrado físico.
30. Desactivar pide confirmación (título en pregunta y la consecuencia en admisiones). **Cancelar** recibe el foco inicial.
31. Al confirmar, la fila pasa a "Inactivo", aparece un toast y el foco vuelve al botón de acciones de la fila.
32. Un motivo inactivo no aparece en los selectores de admisiones ni de otros módulos. Este criterio se comprueba en el módulo consumidor.
33. La desactivación queda en el Registro de seguridad.
34. "Activar" en registros inactivos se ofrece solo si se aprueba P-C, sin confirmación y con toast. [P-C]

### Exportación (Exportación; RN-P-05)

35. **Exportar** solo aparece con el permiso INF.
36. Exportar descarga un archivo Excel (.xlsx) con el contenido que se decida en P-I. [P-I]
37. Durante la exportación, el botón está en carga y el listado sigue usable. Al terminar aparece el toast "Exportación lista".
38. Si la exportación falla, aparece un toast de error y el botón vuelve a su estado normal.
39. Con la lista vacía o sin resultados, **Exportar** está deshabilitado.
40. La exportación queda en el Registro de seguridad.

### Accesibilidad

41. Todo el flujo (listar, buscar, filtrar, crear, editar, desactivar y exportar) se completa solo con teclado, en el orden de foco descrito.
42. El drawer y el modal atrapan el foco, se cierran con Esc y devuelven el foco al elemento que los abrió.
43. Los errores, los toasts, los resultados de búsqueda y la carga se anuncian por lector de pantalla.
44. Ningún estado ni error depende solo del color. Todos los controles tienen nombre accesible y un área mínima de 24 × 24 px.
