# DESIGN.md — Design System Humanist

Índice y punto de entrada del design system. Las reglas detalladas viven en `design/` y los valores en `tokens/`.

## Principios

<!-- Pendiente -->

## Estructura

```
DESIGN.md                ← este índice
CHANGELOG.md             ← historial de cambios del sistema
tokens/                  ← valores (JSON, estándar DTCG): fuente de verdad
design/
├── foundations/         ← color, typography, spacing, elevation, shape, motion, iconography, accessibility, content
├── components/          ← componentes individuales reutilizables
├── patterns/            ← combinaciones de componentes que resuelven un problema concreto
├── shell/               ← estructura global de la aplicación (navegación, cabeceras, layout)
├── templates/           ← plantillas de página completas
├── decisions/           ← registro de decisiones (ADR)
└── _template/           ← plantilla para crear un elemento nuevo
```

## Documentación de cada elemento

Cada componente, pattern, shell o template tiene su propia carpeta (`design/components/button/`) con cuatro archivos. Para crear uno nuevo, copia `design/_template/`.

| Archivo | Para quién | Qué contiene |
|---|---|---|
| `usage.md` | UX, diseño | Propósito, cuándo usar, casos de uso, do/don't, contenido, comportamiento, relaciones |
| `style.md` | Diseño, desarrollo | Anatomía, variantes, estados, tokens, motion, responsive |
| `accessibility.md` | Todos | Rol, teclado, foco, ARIA, contraste, movimiento reducido |
| `code.md` | Desarrollo | API/props, correspondencia Figma ↔ código, eventos, composición, casos límite |

Los encabezados de cada archivo son fijos: no se renombran, porque los agentes los usan para encontrar la información.

### Metadatos

Los cuatro archivos de un elemento empiezan con los mismos metadatos:

```yaml
---
name: Button
type: component        # component | pattern | shell | template
status: stable         # draft | beta | stable | deprecated
figma: <link>
storybook: <link>
last_synced: 2026-11-29
sync: up-to-date       # up-to-date | pending-docs | pending-code
---
```

- No se usan elementos con `status: deprecated` en diseños ni código nuevos.
- `sync` indica qué falta tras un cambio en Figma: `pending-docs` (falta documentar) o `pending-code` (falta implementar).

## Qué lee cada agente

| Agente | Foundations | Archivos de cada elemento | Otros |
|---|---|---|---|
| `ux-architect` | content, accessibility | `usage.md`, `accessibility.md` (sobre todo patterns, shell, templates) | — |
| `figma-designer` | color, typography, spacing, elevation, shape, motion, iconography, accessibility | `usage.md`, `style.md`, `accessibility.md` | `tokens/` |
| `ds-architect` | todas | todos | `tokens/`, `decisions/`, `CHANGELOG.md` — es el responsable de mantenerlos |
| `storybook-dev` | motion, accessibility | `style.md`, `accessibility.md`, `code.md` | `tokens/` |

## Sincronización con Figma

Cuando cambies algo en Figma, ejecuta `/sync-figma <url de Figma>`:

1. `ds-architect` compara Figma con `design/` y `tokens/`, actualiza la documentación, registra el cambio en `CHANGELOG.md` y marca `sync: pending-code`.
2. `storybook-dev` implementa los elementos con `sync: pending-code` y los deja en `up-to-date`.
3. Los cambios se suben en una rama nueva con un merge request para revisarlos antes de llegar a `main`.

Cada lunes a las 7:00 se lanza un recordatorio de revisión que no cambia nada sin tu autorización.
