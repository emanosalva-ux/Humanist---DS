---
name: design-feature
description: Diseña una funcionalidad de principio a fin encadenando los agentes ux-architect, ds-architect y figma-designer, con pausas para que el usuario apruebe cada paso. Se ejecuta con /design-feature <funcionalidad o historia de Eywa> [url del archivo de Figma de destino].
argument-hint: "<funcionalidad o historia de Eywa> [url de Figma]"
disable-model-invocation: true
metadata:
  author: "practicanteux (GreenApps)"
  source: "ds-humanist"
  version: "1.0.0"
  created: "2026-11-29"
---

# Diseñar una funcionalidad

Argumento recibido: `$ARGUMENTS`

Los agentes no se llaman entre sí: tú los lanzas en orden y le pasas a cada uno lo que hizo el anterior. **En cada pausa (⏸) detente, muestra el resumen y espera la respuesta del usuario.** No avances sin una aprobación explícita.

## 0. Preparación

- Si el argumento no deja claro qué funcionalidad diseñar, pregunta antes de empezar.
- Identifica el archivo de Figma de destino. Si no viene en el argumento, pregúntalo antes del paso 3. Puede ser cualquier archivo que use la librería; la librería Humanist no se modifica en este paso.
- Comprueba que el MCP de Figma está disponible. Si no lo está, pide al usuario que lo autorice con `/mcp`.

## 1. UX: `ux-architect`

Lanza `ux-architect` con la funcionalidad. Debe:

- leer las historias de usuario de Eywa (servidor `documental`) si están disponibles;
- entregar `docs/ux/<funcionalidad>.md` con flujos, pantallas, estados, accesibilidad y criterios de aceptación;
- separar los **componentes existentes** que usará de los **componentes o patrones que faltan**.

⏸ **Pausa 1.** Muestra al usuario:

- las historias consideradas;
- los flujos y las pantallas;
- los supuestos y las preguntas abiertas;
- la lista de lo que falta en el sistema.

Pregunta si aprueba la especificación. Si pide cambios, vuelve a lanzar `ux-architect` con sus comentarios y repite la pausa.

## 2. Sistema de diseño: `ds-architect` (solo si falta algo)

Si la especificación no necesita nada nuevo del sistema, sáltate este paso y dilo.

1. **Propuesta.** Lanza `ds-architect` con la especificación aprobada y la lista de lo que falta. Pídele **solo la propuesta**: reutilizar, ampliar o crear, con el antes y el después de cada cambio en documentación, tokens y librería de Figma. No debe aplicar nada.

⏸ **Pausa 2.** Muestra la propuesta. El usuario puede aprobar todo, una parte o nada.

2. **Aplicación.** Si aprobó algo, lanza `ds-architect` de nuevo con la lista exacta de cambios aprobados para que los aplique. Lo que no se aprobó queda como hueco anotado para el diseño.

## 3. Diseño en Figma: `figma-designer`

Lanza `figma-designer` con:

- la especificación aprobada;
- los cambios aplicados por `ds-architect` y los huecos pendientes;
- el archivo de Figma de destino.

Debe diseñar todas las pantallas y estados con componentes y variables del sistema, siguiendo `design/foundations/naming.md`. Antes de entregar, debe pasar `design:accessibility-review` y `design:design-critique`.

⏸ **Pausa 3.** Muestra:

- los enlaces a los frames;
- el resultado de la revisión de accesibilidad y de la crítica;
- los huecos detectados.

Pregunta si aprueba el diseño. Si pide cambios, vuelve a lanzar `figma-designer` con sus comentarios.

## 4. Cierre

Resume:

- la especificación (ruta del archivo);
- los cambios en el sistema de diseño;
- los enlaces a Figma;
- los huecos pendientes;
- las notas para `storybook-dev`.

Si hay archivos nuevos o modificados en el repositorio, **pide autorización** antes de hacer commit. Con su autorización, súbelos en una rama nueva con un merge request:

```
git switch -c diseno/<funcionalidad>
git add <archivos>
git commit -m "Diseño: <funcionalidad>"
git push -u origin HEAD -o merge_request.create -o merge_request.target=main -o "merge_request.title=Diseño: <funcionalidad>"
```

Nunca hagas push directamente a `main`.

La implementación en código no forma parte de este comando. Se hace después con `/sync-figma` y `storybook-dev`.
