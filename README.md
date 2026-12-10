# Humanist — Design System

Documentación, tokens y reglas del design system Humanist de GreenApps. Es la fuente de verdad que usan diseño, desarrollo y los agentes de Claude Code.

- **Librería de Figma:** [Humanist - DS](https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/)
- **Índice de la documentación:** [DESIGN.md](DESIGN.md)
- **Historial de cambios:** [CHANGELOG.md](CHANGELOG.md)

## Qué hay en el repositorio

| Carpeta o archivo | Contenido |
|---|---|
| `DESIGN.md` | Índice, estructura y reglas de la documentación |
| `design/foundations/` | Color, tipografía, espaciado, forma, elevación, motion, iconografía, accesibilidad, contenido y nomenclatura |
| `design/components/`, `patterns/`, `templates/` | Un elemento por carpeta, con `usage.md`, `style.md`, `accessibility.md` y `code.md` |
| `design/decisions/` | Registro de decisiones (ADR) |
| `docs/ux/` | Especificación UX de cada funcionalidad: flujos, pantallas, estados y criterios de aceptación (la crea `ux-architect`) |
| `tokens/` | Valores de los tokens (JSON, estándar DTCG) |
| `.claude/` | Agentes y comandos de Claude Code |

## Personas encargadas

| Nombre | Rol | Contacto |
|---|---|---|
| Esteban Manosalva | Diseñador UX/UI | emanosalva@greenapplic.com |

## Cómo empezar

1. Clona el repositorio:

   ```
   git clone https://gitlab.com/greenapps-group/ds-humanist.git
   ```

2. Abre la carpeta con Claude Code y ejecuta `/ds-help` para ver los comandos y agentes disponibles.
3. Lee [DESIGN.md](DESIGN.md) antes de crear o cambiar un elemento.

## Cómo proponer cambios

1. Crea una rama desde `main` con un nombre descriptivo, por ejemplo `docs/button`.
2. Haz los cambios y regístralos en `CHANGELOG.md`.
3. Sube la rama y abre un merge request hacia `main` para que se revise.

Nada llega a `main` sin pasar por un merge request.
