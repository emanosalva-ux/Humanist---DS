# Estructura de proyectos en Paper

Guía para diseñadores, desarrolladores y agentes de IA sobre cómo están organizados los proyectos en Paper, para saber navegarlos e interpretarlos.

Proyecto: https://app.paper.design/files/01MA2AWSY6C5P7DVYDMMKQEB3V

## 1. Carpeta del proyecto

Cada proyecto tiene una carpeta en Paper con el **nombre del proyecto y su versión**.

## 2. Tipos de archivo

| Tipo | Formato del nombre | Ejemplo | Contenido |
|---|---|---|---|
| Diseño | `Nombre proyecto - EP-00 - Nombre Épica` | `HIS - EP-02 - Parametrización` | Pantallas de una épica. Un archivo por épica |
| Sistema de diseño | `Nombre - DS` | `Humanist - DS` | Componentes y tokens importados de `build/tokens/paper-tokens.json` |
| Docs / spec | `Doc / Nombre` | — | Documentación y especificaciones |

La carpeta siempre incluye un **archivo de plantilla** (`HIS - EP-00 - Nombre Épica (PLANTILLA)`), base para crear un archivo de diseño nuevo.

## 3. Páginas de un archivo de diseño

| Página | Formato | Contenido |
|---|---|---|
| Pantalla general | `--- Nombre de pantalla ---` | Pantalla principal de un flujo. Incluye también los casos que se repiten en todas sus subpantallas (por ejemplo, abandonar un formulario) |
| Subpantalla | `↳ Nombre de subpantalla` | Pantallas internas que dependen de la pantalla general que tienen encima |
| Divider | `-` | Separador entre grupos de páginas; no tiene contenido |
| Portada | `🖼️ Cover` | Portada del archivo, siempre al final |

Orden de la plantilla:

```
--- Flow 1 ---
↳ Sub-Flow 1.1
↳ Sub-Flow 1.2
-
--- Flow 2 ---
↳ Sub-Flow 2.1
-
🖼️ Cover
```

## 4. Organización del lienzo

- **Separación entre pantallas:** siempre 200px.
- **Flujo:** la pantalla consecuente va a la **derecha** de la anterior.
- **Sin contenedores de agrupación:** las pantallas, menús, toasts y notas son artboards propios de la página; no se encierran en otros contenedores.
- **Secciones:** el flujo principal va en su propia sección; los **estados de error** en otra; los **demás estados** en otra aparte.
- **Menús contextuales** de tablas o tarjetas: se arman aparte y se ubican **a un lado de la primera pantalla** a la que pertenecen.
  - Va **solo** (la pieza del menú, sin duplicar la pantalla con el menú abierto).
  - Si el mismo menú se repite en varias pantallas, se pone **una sola vez por sección**.
  - No se dibujan las variantes del menú por permisos o por estado del registro: se documentan.
- **Pantallas con toast:** se incluye **una sola** por flujo. Los demás toasts se documentan en `design/copy/`.

## 5. Referencia al repositorio

Cada página de un archivo de diseño lleva una **nota de referencia** (junto a su primera pantalla) con el archivo del repositorio (**solo el nombre del archivo**, sin la ruta) y el lugar más específico posible al que remite: sección o encabezado, y pantalla o tabla cuando aplique. Por ejemplo:

- `motivos-de-negacion.md` → «Pantalla 1 · Listado», «Flujos de usuario > F4».
- `agenda-citas.md` → «Motivos de negación (listado) > Mensajes».

Los estados y variantes que no se dibujan se localizan así.

### Componente de nota

Las notas se hacen con el componente `DS/Notas` de `Humanist - DS` (no con `Card/Feedback`, que es de la interfaz). Sus propiedades de texto son Título, Lugar exacto, Contenido, Archivo repo, Estados que cubre, Autor y Fecha; el tipo va en la etiqueta (Badge). Tiene tres tipos y esta información:

| Tipo | Para qué | Contenido |
|---|---|---|
| **Referencia** | Remitir al repositorio | Archivo (solo nombre), lugar exacto, parte del copy (Copy base, Variantes o Mensajes), qué contiene, estados no dibujados que cubre, estado del copy, historia de origen (ID y enlace a Eywa) |
| **Provisional** | Avisar de una composición temporal | Qué falta en el sistema, qué se compuso en su lugar, número del hueco y dónde está registrado, condición para retirarla, nota para desarrollo |
| **Pendiente** | Marcar una decisión abierta | ID de la pregunta y enunciado, supuesto aplicado, qué cambiaría según la respuesta, quién decide |

Todas llevan además: tipo, título corto, pantalla o elemento al que aplican, y fecha y autor.

- **Enlace:** el texto de «Archivo repo» (solo el nombre del archivo) lleva un hipervínculo a GitLab con el archivo y el ancla del encabezado, p. ej. `https://gitlab.com/greenapps-group/ds-humanist/-/blob/main/design/copy/agenda-citas.md#<ancla>`. Solo se pone cuando el archivo ya está en `main`, para que no dé 404. Si un encabezado cambia, hay que regenerar el enlace.
- **Estado del copy:** se rellena automáticamente leyendo la columna Estado (`Propuesto` o `Aprobado`) en `design/copy/`. Si el copy cambia, la nota queda desactualizada hasta regenerarla; por eso lleva fecha.
- **No se incluyen** en las notas permisos, criterios de aceptación, accesibilidad ni flujo por pantalla: ya están en la especificación.
