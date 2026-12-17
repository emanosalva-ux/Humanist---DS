# DESIGN.md — Design System Humanist

Índice y punto de entrada del design system. Las reglas detalladas viven en `design/` y los valores en `tokens/`. El repositorio es la única fuente de verdad; el diseño se hace en Paper ([proyecto Humanist](https://app.paper.design/files/01MA2AWSY6C5P7DVYDMMKQEB3V)).

## Principios

Principios que dirigen la dirección creativa de Humanist y de cada pantalla de HIS+ Manager.

### Acompañar

Estar al lado de cada profesional con acciones ágiles que no interrumpen la atención del paciente.

Flujos que siguen el recorrido real de la atención, de la admisión a la facturación, con las acciones frecuentes siempre a mano, atajos claros, validaciones en el momento y mensajes que explican qué pasó y cómo seguir.

### Avistar

Hacer que la información clínica y administrativa se escanee rápido, se lea con facilidad y se entienda de un vistazo.

Jerarquías claras, datos críticos destacados, estados siempre visibles, textos legibles y lenguaje sencillo, para encontrar lo importante en segundos y decidir con seguridad en entornos de alta carga.

## Estructura

```
DESIGN.md                ← este índice
CHANGELOG.md             ← historial de cambios del sistema
tokens/                  ← valores (JSON, estándar DTCG): fuente de verdad
storybook/               ← Storybook: muestra los .md de design/, tokens/ y la raíz (las páginas se generan, no se editan)
docs/
└── ux/                  ← especificación UX de cada funcionalidad (<funcionalidad>.md): flujos, pantallas, estados y criterios de aceptación
design/
├── foundations/         ← color, typography, spacing, elevation, shape, motion, iconography, accessibility, content, hotkeys
├── components/          ← componentes individuales reutilizables
├── copy/                ← texto específico de cada pantalla y sus variantes, por módulo
├── patterns/            ← combinaciones de componentes que resuelven un problema concreto (incluido el contenido de página que va dentro del UI Shell)
├── templates/           ← estructura global de la aplicación: UI Shell (App, Focus, Settings)
├── decisions/           ← registro de decisiones (ADR)
├── element-types.md     ← reglas para decidir si algo es componente, pattern o template
├── paper-projects.md    ← cómo se organizan los proyectos y archivos en Paper
└── _element-template/   ← plantilla para crear un elemento nuevo
```

## Documentación de cada elemento

Cada componente, pattern o template tiene su propia carpeta (`design/components/button/`) con cuatro archivos. Para crear uno nuevo, copia `design/_element-template/`.

| Archivo | Para quién | Qué contiene |
|---|---|---|
| `usage.md` | UX, diseño | Propósito, cuándo usar, casos de uso, do/don't, contenido, comportamiento, relaciones |
| `style.md` | Diseño, desarrollo | Anatomía, variantes, estados, tokens, motion, responsive |
| `accessibility.md` | Todos | Rol, teclado, foco, ARIA, contraste, movimiento reducido |
| `code.md` | Desarrollo | API/props, correspondencia Paper ↔ código, eventos, composición, casos límite |

Los encabezados de cada archivo son fijos: no se renombran, porque los agentes los usan para encontrar la información.

### Metadatos

Los cuatro archivos de un elemento empiezan con los mismos metadatos:

```yaml
---
name: Button
type: component        # component | pattern | template
status: stable         # draft | beta | stable | deprecated
storybook: <link>
last_synced: 2026-11-29
sync: up-to-date       # up-to-date | pending-docs | pending-code
---
```

- No se usan elementos con `status: deprecated` en diseños ni código nuevos.
- `sync` indica qué falta tras un cambio en el elemento: `pending-docs` (falta documentar) o `pending-code` (falta implementar). `last_synced` es la fecha de la última revisión.

## Qué lee cada agente

| Agente | Foundations | Archivos de cada elemento | Otros |
|---|---|---|---|
| `ux-architect` | content, accessibility | `usage.md`, `accessibility.md` (sobre todo patterns y templates) | — |
| `paper-designer` | color, typography, spacing, elevation, shape, motion, iconography, accessibility | `usage.md`, `style.md`, `accessibility.md` | `tokens/` |
| `ds-architect` | todas | todos | `tokens/`, `decisions/`, `CHANGELOG.md` — es el responsable de mantenerlos |
| `storybook-dev` | motion, accessibility | `style.md`, `accessibility.md`, `code.md` | `tokens/` |
| `ux-writer` | naming, content | `design/copy/` y los que le indique `ds-architect` | Redacta documentación y copy (incluido el copy por módulo) a partir de especificaciones ya aprobadas (Sonnet) |
| `ds-renamer` | naming | — | Aplica renombres en lote ya aprobados en Paper (Haiku) |
| `eywa-reader` | — | — | Resume para `ux-architect` las historias de usuario de Eywa (Haiku) |

## Comandos disponibles

Ejecuta `/ds-help` para ver un resumen actualizado de los comandos y agentes del repositorio, o `/ds-help <comando o agente>` para ver el detalle de uno.

Para trabajar con el repositorio:

| Comando | Qué hace |
|---|---|
| `/git-sync` | Trae los cambios de GitLab (main y la rama actual) sin subir nada |
| `/git-mr [rama]` | Commit en una rama nueva, push y enlace para abrir el merge request |
| `/git-main [descripción]` | Commit, merge directo a `main` y push, sin merge request. Solo para cambios pequeños o ya revisados |

## Diseñar una funcionalidad

`/design-feature <funcionalidad o historia de Eywa> [url de Paper]` encadena los agentes con una pausa de aprobación entre cada paso:

1. `ux-architect`: especificación, a partir de las historias de Eywa.
2. `ds-architect`: propone lo que falta en el sistema y solo aplica lo que apruebes.
3. `paper-designer`: diseña en Paper y revisa la accesibilidad.

`ds-architect` nunca edita ni crea nada del sistema de diseño (documentación, tokens o librería de Paper) sin tu aprobación.

## Cambios en el sistema

Los cambios nacen en el repositorio, no en Paper:

1. `ds-architect` propone el cambio en `design/` o `tokens/`, lo aplica cuando lo apruebas, lo registra en `CHANGELOG.md` y marca `sync: pending-code`.
2. `storybook-dev` implementa los elementos con `sync: pending-code` y los deja en `up-to-date`.
3. Si cambian los tokens, `npm run tokens` regenera `build/tokens/paper-tokens.json` para importarlo en Paper. Si cambia un componente, `paper-designer` lo actualiza en Paper.
4. Los cambios se suben en una rama nueva con un merge request para revisarlos antes de llegar a `main`.

Cada lunes a las 7:00 se lanza un recordatorio de revisión que no cambia nada sin tu autorización.
