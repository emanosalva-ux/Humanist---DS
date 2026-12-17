# ds-humanist

La fuente de verdad del sistema es `DESIGN.md`; léelo cuando la tarea toque el sistema.

## Rama base

Rama base: `v2`

Es la rama de integración: las skills de git (`/git-mr`, `/git-main`, `/git-sync`), `/sync-figma` y `/design-feature` parten de ella y fusionan en ella. `main` conserva la versión vigente (etiqueta `v1.0.0`) hasta que la v2 esté lista; entonces se fusiona `v2` en `main`, se etiqueta `v2.0.0` y aquí se vuelve a poner `main`.

## Pendientes

`PENDIENTES.md` es el registro de lo abierto y del avance. Actualízalo al terminar una tarea que abra o cierre un pendiente o que documente un elemento: marca la casilla, ajusta el resumen y mueve lo cerrado a "Resuelto".

## Cuándo lanzar agentes

Cada agente empieza de cero y solo arrancar cuesta decenas de miles de tokens. Delega solo si compensa:

- **Hazlo en la conversación principal:** una edición, un componente, una pregunta o cualquier tarea que dependa de lo ya hablado.
- **Delega:** trabajo grande, repartible en paralelo o que no necesita el contexto de esta conversación.
- **Por lotes:** un agente con varios elementos, no uno por elemento. Lanza los lotes en paralelo, en el mismo mensaje.
- **Retoma, no relances:** para continuar o corregir el trabajo de un agente, usa `SendMessage` con su ID.
- **Encargo completo:** al lanzarlo, pásale el `fileKey` o la URL de Figma, la lista de archivos que debe leer, las decisiones ya tomadas y qué debe devolver.

Al terminar una tarea, si lo siguiente no tiene relación con ella, sugiere al usuario usar `/clear`.
