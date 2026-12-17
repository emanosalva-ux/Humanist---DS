# Agenda y citas

Copy por pantalla del módulo. Reglas de escritura: [content.md](../foundations/content.md). Cómo se lee este archivo: [README](README.md).

Historias de usuario: HU-P-16-HIS+ "Motivos de negación" (Eywa, proyecto 19, página 603)
Paper: [HIS - EP-02 - Parametrización](https://app.paper.design/files/01MA2AWSY6C5P7DVYDMMKQEB3V), página `↳ Motivos de negación`. Solo se dibujan el camino feliz y los toasts de éxito; el resto de estados se documenta aquí.
Preguntas abiertas: P-A a P-K, en [Preguntas abiertas de Motivos de negación](#preguntas-abiertas-de-motivos-de-negación).

Marcas de dependencia: `P-x` en la columna Regla indica que el texto depende de esa pregunta abierta. Mientras no se resuelva, el texto sigue en `Propuesto`.

Variables usadas: `{nombre_motivo}`, `{usuario_creacion}`, `{fecha_hora_creacion}`, `{usuario_modificacion}`, `{fecha_hora_modificacion}`, `{fecha_exportacion}` (DD-MM-AAAA, con guiones porque va en un nombre de archivo).

Permisos que condicionan el copy: LST (ver), ACT (actualizar), ELM (desactivar), INF (exportar). Quién puede crear está abierto (P-A).

---

## Preguntas abiertas de Motivos de negación

Vienen de la especificación UX de la funcionalidad, que ya no se guarda en este repositorio. Mientras no se respondan, el copy sigue la propuesta.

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

## Motivos de negación (listado)

Grupo de estados: Registro (ver [glosario](../foundations/content.md#estados)) · Flujo: Consultar, exportar, abrir crear/editar/desactivar

### Copy base

| Elemento | Condición | Texto | Regla | Estado |
|---|---|---|---|---|
| Breadcrumb | Siempre | Ajustes > Gestión de citas > Motivos de negación | §3 | Propuesto |
| Título | Siempre | Motivos de negación | §3 | Propuesto |
| Descripción | Siempre | Gestiona los motivos que se eligen al negar un servicio en admisiones. | §9; P-H | Propuesto |
| Placeholder de búsqueda | Siempre | Buscar por código o nombre | §5, §10 | Propuesto |
| Botón secundario | Siempre | Exportar | §4 | Propuesto |
| Botón principal | Siempre | Nuevo | §4; P-A | Propuesto |
| Chip de orden | Siempre | Fecha: más reciente | Table Criteria | Propuesto |
| Encabezado de columna | Siempre | Código | §3 | Propuesto |
| Encabezado de columna | Siempre | Nombre | §3 | Propuesto |
| Encabezado de columna | Siempre | Estado | §3 | Propuesto |
| Opción del menú de fila | Siempre | Editar | §4 | Propuesto |
| Opción del menú de fila | Siempre | Desactivar | §4, §10 | Propuesto |
| Paginación | Siempre | Anterior / Siguiente | §4 | Propuesto |
| Etiqueta accesible de la tabla | Siempre | Motivos de negación | §3 | Propuesto |
| Etiqueta accesible del botón de acciones | Siempre | Acciones de {nombre_motivo} | §3 | Propuesto |

### Variantes

| Elemento | Condición | Texto | Regla | Estado |
|---|---|---|---|---|
| Badge | Registro = Activo | Activo | §10 | Propuesto |
| Badge | Registro = Inactivo | Inactivo | §10 | Propuesto |
| Chip de filtro | Filtro de estado = Activo | Estado: Activo | Table Criteria | Propuesto |
| Chip de filtro | Filtro de estado = Inactivo | Estado: Inactivo | Table Criteria | Propuesto |
| Menú de fila | Registro = Activo + ACT + ELM | Editar · Desactivar | §10 | Propuesto |
| Menú de fila | Registro = Activo + solo ACT | Editar | §10 | Propuesto |
| Menú de fila | Registro = Activo + solo ELM | Desactivar | §10 | Propuesto |
| Menú de fila | Registro = Inactivo + ACT + ELM | Editar · (Activar: pendiente de P-C) | P-C | Propuesto |
| Menú de fila | Registro = Inactivo + solo ACT | Editar | §10 | Propuesto |
| Menú de fila | Registro = Inactivo + solo ELM | (pendiente de P-C) | P-C | Propuesto |
| Botón de acciones de la fila | Solo LST (sin ACT ni ELM) | (se oculta) | §10 | Propuesto |
| Botón principal | Sin permiso de creación | (se oculta) | P-A | Propuesto |
| Botón secundario | Sin INF | (se oculta) | §10 | Propuesto |
| Card "Motivos de negación" en el índice de Gestión de citas | Sin LST | (se oculta) | P-J | Propuesto |
| Botón secundario | Lista vacía | Exportar (deshabilitado) | §4 | Propuesto |
| Botón secundario | Sin resultados de búsqueda | Exportar (deshabilitado) | §4 | Propuesto |
| Botón secundario | Exportando | Exportando… | §11; P-I | Propuesto |
| Tabla | Cargando | Cargando… | §11 | Propuesto |

### Mensajes

| Elemento | Condición | Texto | Regla | Estado |
|---|---|---|---|---|
| Estado vacío: título | Lista vacía | Aún no hay motivos de negación | §7, §11 | Propuesto |
| Estado vacío: descripción | Lista vacía + permiso de creación | Crea el primero para empezar. | §7, §11; P-A | Propuesto |
| Estado vacío: botón | Lista vacía + permiso de creación | Nuevo | §4; P-A | Propuesto |
| Estado vacío: descripción | Lista vacía + sin permiso de creación | Cuando se creen, aparecerán aquí. | §7; P-A | Propuesto |
| Estado vacío: botón | Lista vacía + sin permiso de creación | (se oculta) | P-A | Propuesto |
| Estado vacío: título | Sin resultados de búsqueda | No hay resultados | §11 | Propuesto |
| Estado vacío: descripción | Sin resultados de búsqueda | Prueba con otra búsqueda o cambia los filtros. | §11 | Propuesto |
| Estado vacío: botón | Sin resultados de búsqueda | Limpiar todo | Table Criteria | Propuesto |
| Error | Error de carga | No se pudo cargar la información. Intenta de nuevo | §6, §11 | Propuesto |
| Botón del error | Error de carga | Reintentar | §11 | Propuesto |
| Error | Sin conexión al cargar | Sin conexión. Revisa tu red e intenta de nuevo | §6, §11 | Propuesto |
| Error | Sin permiso (sin LST) | No tienes permiso para esta acción. Consulta con el administrador | §11; P-J | Propuesto |
| Error | Sesión expirada | Tu sesión expiró. Inicia sesión de nuevo | §11 | Propuesto |
| Error | Permiso retirado con la página abierta (Editar, Desactivar) | No tienes permiso para esta acción. Consulta con el administrador | §11 | Propuesto |
| Toast | Exportación correcta | Exportación lista | §7, §11 | Propuesto |
| Toast de error | Exportación fallida | No se pudo exportar. Intenta de nuevo | §6, §11; P-I | Propuesto |
| Error | Exportación sin INF (permiso retirado con la página abierta) | No tienes permiso para esta acción. Consulta con el administrador | §11 | Propuesto |
| Mensaje | Exportación tarda | Se está procesando la solicitud. Puede tardar unos minutos | §11 | Propuesto |
| Nombre del archivo | Exportación correcta | motivos-de-negacion_{fecha_exportacion}.xlsx | §8; P-I | Propuesto |

---

## Drawer: nuevo y editar motivo de negación

Grupo de estados: Registro (Activo al crear) · Flujo: Crear (permiso por definir, P-A) y Editar (ACT)

### Copy base

| Elemento | Condición | Texto | Regla | Estado |
|---|---|---|---|---|
| Título | Crear | Nuevo motivo de negación | §4 | Propuesto |
| Etiqueta | Siempre | Código | §5 | Propuesto |
| Helper | Siempre | Máximo 20 caracteres. Solo letras y números | §5, §9; P-D | Propuesto |
| Etiqueta | Siempre | Nombre | §5 | Propuesto |
| Helper | Siempre | Máximo 200 caracteres | §5, §9 | Propuesto |
| Botón principal | Crear | Guardar | §4 | Propuesto |
| Botón secundario | Siempre | Cancelar | §4 | Propuesto |
| Etiqueta accesible del botón cerrar | Siempre | Cerrar | §3 | Propuesto |

### Variantes

| Elemento | Condición | Texto | Regla | Estado |
|---|---|---|---|---|
| Título | Editar | Editar motivo de negación | §4 | Propuesto |
| Botón principal | Editar + sin cambios | Guardar cambios (deshabilitado) | §4 | Propuesto |
| Botón principal | Editar + con cambios | Guardar cambios | §4 | Propuesto |
| Botón principal | Editar + cambios guardados | Guardado (deshabilitado) | §4 | Propuesto |
| Botón principal | Guardando | Guardando… | §11 | Propuesto |
| Auditoría | Editar | Creado por {usuario_creacion} · {fecha_hora_creacion} | §8 | Propuesto |
| Auditoría | Editar + registro ya modificado | Modificado por {usuario_modificacion} · {fecha_hora_modificacion} | §8 | Propuesto |
| Auditoría: modificado | Editar + registro nunca modificado | (se oculta) | — | Propuesto |
| Helper del código | Editar + código en solo lectura | (pendiente de P-B) | P-B | Propuesto |

### Mensajes

| Elemento | Condición | Texto | Regla | Estado |
|---|---|---|---|---|
| Helper de error | Código vacío | Este campo es obligatorio | §6, §11 | Propuesto |
| Helper de error | Nombre vacío | Este campo es obligatorio | §6, §11 | Propuesto |
| Helper de error | Código con más de 20 caracteres | Escribe máximo 20 caracteres | §11 | Propuesto |
| Helper de error | Nombre con más de 200 caracteres | Escribe máximo 200 caracteres | §11 | Propuesto |
| Helper de error | Código con caracteres que no son letras ni números | Revisa el formato. Usa solo letras y números | §11; P-D | Propuesto |
| Helper de error | Código duplicado | Ya existe un motivo de negación con este código | §11; P-D | Propuesto |
| Helper de error | Nombre duplicado | Ya existe un motivo de negación con este nombre | §11; P-D | Propuesto |
| Error del drawer | Error de guardado | No se guardaron los cambios. Intenta de nuevo | §6, §11 | Propuesto |
| Error del drawer | Sin conexión al guardar | Sin conexión. Revisa tu red e intenta de nuevo | §6, §11 | Propuesto |
| Error del drawer | Sin permiso | No tienes permiso para esta acción. Consulta con el administrador | §11 | Propuesto |
| Error del drawer | Sesión expirada | Tu sesión expiró. Inicia sesión de nuevo | §11 | Propuesto |
| Error del drawer | Otra persona cambió el registro (supuesto, por confirmar con desarrollo) | Otra persona modificó este motivo. Se cargaron los datos actualizados | §6 | Propuesto |
| Toast | Crear + guardado correcto | Motivo de negación creado | §7, §11 | Propuesto |
| Toast | Editar + guardado correcto | Cambios guardados | §7, §11 | Propuesto |

### Salir con cambios sin guardar

| Elemento | Condición | Texto | Regla | Estado |
|---|---|---|---|---|
| Título del modal | Cerrar con cambios sin guardar | ¿Salir sin guardar? | §7, §11 | Propuesto |
| Descripción del modal | Cerrar con cambios sin guardar | Si sales ahora, se perderán los datos que ingresaste. | §7, §11 | Propuesto |
| Botón principal del modal | Cerrar con cambios sin guardar | Salir | §4, §11 | Propuesto |
| Botón secundario del modal | Cerrar con cambios sin guardar | Cancelar | §4, §11 | Propuesto |

---

## Modal: desactivar motivo de negación

Grupo de estados: Registro (Activo pasa a Inactivo) · Flujo: Desactivar (ELM)

### Copy base

| Elemento | Condición | Texto | Regla | Estado |
|---|---|---|---|---|
| Título | Siempre | ¿Desactivar el motivo de negación? | §7 | Propuesto |
| Descripción | Siempre | Ya no se podrá elegir en admisiones ni en otros módulos. | §7, §9 | Propuesto |
| Botón principal | Siempre | Desactivar | §4, §7 | Propuesto |
| Botón secundario | Siempre | Cancelar | §4, §7 | Propuesto |

### Variantes

| Elemento | Condición | Texto | Regla | Estado |
|---|---|---|---|---|
| Descripción | Último motivo activo | Es el último motivo activo. Admisiones se quedará sin opciones en un campo obligatorio. Ya no se podrá elegir en admisiones ni en otros módulos. | §7, §9; P-F | Propuesto |

### Mensajes

| Elemento | Condición | Texto | Regla | Estado |
|---|---|---|---|---|
| Toast | Desactivación correcta | Motivo de negación desactivado | §7, §11 | Propuesto |
| Error | Error al desactivar | No se pudo desactivar el motivo de negación. Intenta de nuevo | §6 | Propuesto |
| Error | Sin conexión al desactivar | Sin conexión. Revisa tu red e intenta de nuevo | §6, §11 | Propuesto |
| Error | Sin permiso | No tienes permiso para esta acción. Consulta con el administrador | §11 | Propuesto |
| Error | Sesión expirada | Tu sesión expiró. Inicia sesión de nuevo | §11 | Propuesto |
| Toast | Activación correcta | (pendiente de P-C) | P-C | Propuesto |
