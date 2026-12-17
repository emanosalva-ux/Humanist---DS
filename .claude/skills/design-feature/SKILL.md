---
name: design-feature
description: Diseña una funcionalidad de principio a fin encadenando los agentes ux-architect, ds-architect y paper-designer, con pausas para que el usuario apruebe cada paso. Se ejecuta con /design-feature <funcionalidad o historia de Eywa> [url del archivo de Paper de destino].
argument-hint: "<funcionalidad o historia de Eywa> [url de Paper]"
disable-model-invocation: true
metadata:
  author: "practicanteux (GreenApps)"
  source: "ds-humanist"
  version: "1.0.0"
  created: "2026-11-29"
---

# Diseñar una funcionalidad

Argumento recibido: `$ARGUMENTS`

Tú lanzas los agentes en orden y le pasas a cada uno lo que hizo el anterior.

**Para ahorrar:**

- **Continúa, no relances.** Cuando el usuario pida cambios o apruebe una propuesta, retoma el mismo agente con `SendMessage` (usa el ID que devolvió al lanzarlo): conserva lo que ya leyó. Lanza uno nuevo solo si el anterior ya no está disponible.
- **Pasa una lista de archivos.** Al lanzar cada agente, dale la lista concreta de archivos de `design/` y `tokens/` que necesita para esta funcionalidad (las foundations que afectan y la doc de los elementos que usará). Así no lee la documentación entera.

**En cada pausa (⏸) detente, muestra el resumen y espera la respuesta del usuario.** No avances sin una aprobación explícita.

## 0. Preparación

- Si el argumento no deja claro qué funcionalidad diseñar, pregunta antes de empezar.
- **Comprueba el tamaño.** Si es un cambio pequeño (un ajuste en una pantalla existente, un texto, un estado más, un componente que ya existe en otro sitio), no encadenes los agentes: propón al usuario hacerlo directamente en la conversación y espera su respuesta. Sigue con este flujo solo si lo pide o si son pantallas o flujos nuevos.
- **Salta lo que ya existe.** Si ya hay especificación UX en `docs/ux/`, no lances `ux-architect`: muéstrala en la pausa 1. Si no falta nada del sistema, sáltate el paso 2.
- Identifica el archivo de Paper de destino. Si no viene en el argumento, usa el proyecto de Paper del design system (https://app.paper.design/files/01MA2AWSY6C5P7DVYDMMKQEB3V) o pregúntalo antes del paso 3. Puede ser cualquier archivo que use la librería; la librería Humanist no se modifica en este paso.
- Comprueba que el MCP de Paper está disponible. Si no lo está, pide al usuario que lo autorice con `/mcp`.

## 1. UX: `ux-architect`

Lanza `ux-architect` con la funcionalidad. Debe:

- leer las historias de usuario de Eywa (servidor `documental`) si están disponibles;
- entregar `docs/ux/<funcionalidad>.md` con flujos, pantallas, estados, accesibilidad y criterios de aceptación;
- separar los **componentes existentes** que usará de los **componentes o patrones que faltan**.

⏸ **Pausa 1.** Muestra al usuario:

- las historias consideradas;
- los flujos y las pantallas, **con sus diagramas**: copia en el mensaje los bloques Mermaid de «Flujos de usuario» tal cual, uno por flujo, y enlaza el archivo en la sección del flujo (ruta clicable `docs/ux/<funcionalidad>.md:<línea>`). Si el archivo ya está en `main`, añade además la URL de GitHub (`https://github.com/emanosalva-ux/Humanist---DS/blob/main/docs/ux/<funcionalidad>.md#flujos-de-usuario`), donde GitHub dibuja los diagramas. No dibujes whiteboard salvo que el usuario lo pida;
- los supuestos y las preguntas abiertas;
- la lista de lo que falta en el sistema.

Pregunta si aprueba la especificación. Si pide cambios, retoma el mismo `ux-architect` con `SendMessage` y sus comentarios, y repite la pausa.

## 2. Sistema de diseño: `ds-architect` (solo si falta algo)

Si la especificación no necesita nada nuevo del sistema, sáltate este paso y dilo.

1. **Propuesta.** Lanza `ds-architect` con la especificación aprobada y la lista de lo que falta. Pídele **solo la propuesta**: reutilizar, ampliar o crear, con el antes y el después de cada cambio en documentación, tokens y librería de Paper. No debe aplicar nada.

⏸ **Pausa 2.** Muestra la propuesta. El usuario puede aprobar todo, una parte o nada.

2. **Aplicación.** Si aprobó algo, retoma el mismo `ds-architect` con `SendMessage` y la lista exacta de cambios aprobados para que los aplique. Lo que no se aprobó queda como hueco anotado para el diseño.

## 3. Diseño en Paper: `paper-designer`

Lanza `paper-designer` con:

- la especificación aprobada;
- los cambios aplicados por `ds-architect` y los huecos pendientes;
- el archivo de Paper de destino;
- la lista de archivos que debe leer: las foundations visuales que afectan y la doc de los componentes que usará la especificación.

Debe diseñar todas las pantallas **solo en su estado normal, más el toast de éxito** de las acciones que lo tengan; el resto de estados (vacío, carga, error, sin resultados, permisos, validaciones) no se dibujan: se documentan en `design/copy/`. Incluye en su lista de archivos `design/copy/README.md` y `design/paper-projects.md`. Menús contextuales a un lado de su pantalla (una vez por sección, sin variantes), una sola pantalla con toast, y una nota con la referencia al repositorio en cada página de Paper. Usará componentes y variables del sistema, siguiendo `design/foundations/naming.md`. Antes de entregar, debe pasar `design:accessibility-review` y `design:design-critique`.

⏸ **Pausa 3.** Muestra:

- las páginas y artboards creados;
- el resultado de la revisión de accesibilidad y de la crítica;
- los huecos detectados.

Pregunta si aprueba el diseño. Si pide cambios, retoma el mismo `paper-designer` con `SendMessage` y sus comentarios.

## 4. Cierre

Resume:

- la especificación (ruta del archivo);
- los cambios en el sistema de diseño;
- las páginas de Paper creadas y el enlace al archivo;
- los huecos pendientes;
- las notas para `storybook-dev`.

Si hay archivos nuevos o modificados en el repositorio, **pide autorización** antes de hacer commit. Con su autorización, súbelos en una rama nueva con un pull request:

Parte de la rama base que indica `CLAUDE.md` (sección «Rama base»), `<base>` abajo:

```
git switch <base>
git pull --ff-only
git switch -c diseno/<funcionalidad>
git add <archivos>
git commit -m "Diseño: <funcionalidad>"
git push -u origin HEAD
```

Devuelve el enlace para abrir el pull request hacia `<base>`, con el título «Diseño: <funcionalidad>»: `https://github.com/emanosalva-ux/Humanist---DS/compare/<base>...diseno/<funcionalidad>?expand=1`.

Nunca hagas push directamente a `main` ni a `<base>`.

La implementación en código no forma parte de este comando. Se hace después con `storybook-dev`.
