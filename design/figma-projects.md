# Estructura de proyectos en Figma

Guía para diseñadores, desarrolladores y agentes de IA sobre cómo están organizados los proyectos en Figma, para saber navegarlos e interpretarlos.

## 1. Carpeta del proyecto

Cada proyecto tiene una carpeta en Figma con el **nombre del proyecto y su versión**.

## 2. Tipos de archivo

| Tipo | Formato del nombre | Ejemplo | Contenido |
|---|---|---|---|
| Diseño | `Nombre proyecto - EP-00 - Nombre Épica` | `HIS - EP-02 - Parametrización` | Pantallas de una épica. Un archivo por épica |
| Sistema de diseño | `Nombre - DS` | `Humanist - DS` | Tokens, estilos y componentes |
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
- **Secciones:** el flujo principal va en su propia sección; los **estados de error** en otra; los **demás estados** en otra aparte.
- **Menús contextuales** de tablas o tarjetas: se arman aparte y se ubican **debajo de la pantalla** a la que pertenecen.
