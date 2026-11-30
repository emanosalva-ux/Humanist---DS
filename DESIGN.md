# DESIGN.md — Design System Humanist

Fuente de verdad del design system. Este archivo es el **índice**: reglas globales aquí, y un archivo por elemento dentro de `design/`.

## Principios

<!-- Pendiente -->

## Fundamentos globales

<!-- Pendiente: color, tipografía, espaciado, rejilla, radios, elevación, motion, iconografía, tono de voz -->

## Estructura de la documentación

| Carpeta | Tipo | Qué contiene |
|---|---|---|
| `design/UDL/` | Underlay | Capas base sobre las que se apoyan los demás elementos |
| `design/CMP/` | Component | Componentes individuales reutilizables |
| `design/PAT/` | Pattern | Combinaciones de componentes que resuelven un problema concreto |
| `design/UIS/` | UI Shell | Estructura global de la aplicación (navegación, cabeceras, layout) |
| `design/TMP/` | Template | Plantillas de página completas |

Un archivo por elemento, nombrado `<TIPO>-<nombre>.md` (por ejemplo `design/CMP/CMP-button.md`).

## Plantilla de cada archivo de elemento

Todos los archivos de `design/` usan **estos encabezados, con estos nombres exactos**, para que cada agente pueda ir directamente a las secciones que le corresponden. Si una sección no aplica, escribe `No aplica`.

```markdown
# <TIPO>-<nombre>

## Propósito
## Cuándo usar / Cuándo no usar
## Casos de uso
## Do / Don't
## Anatomía
## Variantes y estados
## Tokens
## Contenido y microcopy
## Comportamiento e interacción
## Motion y animaciones
## Accesibilidad
## Handoff
## Relación con otros elementos
## Referencias (Figma, Storybook, código)
## Changelog
```

## Qué secciones lee cada agente

| Sección | ux-architect | figma-designer | ds-architect | storybook-dev |
|---|:-:|:-:|:-:|:-:|
| Propósito | ✓ | ✓ | ✓ | ✓ |
| Cuándo usar / Cuándo no usar | ✓ | ✓ | ✓ | |
| Casos de uso | ✓ | | ✓ | |
| Do / Don't | ✓ | ✓ | ✓ | |
| Anatomía | | ✓ | ✓ | ✓ |
| Variantes y estados | ✓ | ✓ | ✓ | ✓ |
| Tokens | | ✓ | ✓ | ✓ |
| Contenido y microcopy | ✓ | ✓ | ✓ | |
| Comportamiento e interacción | ✓ | ✓ | ✓ | ✓ |
| Motion y animaciones | | ✓ | ✓ | ✓ |
| Accesibilidad | ✓ | ✓ | ✓ | ✓ |
| Handoff | | | ✓ | ✓ |
| Relación con otros elementos | ✓ | ✓ | ✓ | |
| Referencias | | ✓ | ✓ | ✓ |
| Changelog | | | ✓ | |
