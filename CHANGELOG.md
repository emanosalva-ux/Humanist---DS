# Changelog

Cambios del design system, del más reciente al más antiguo. Cada entrada indica fecha, elemento, qué cambió y su estado de sincronización.

## 2026-11-30
- **Foundations** — Documentadas `color`, `spacing` (incluye anchos de pantalla y de contenido), `shape`, `typography`, `elevation` e `iconography`. `motion` queda con la animación del sidebar pendiente de definir.
- **Nomenclatura** — `naming.md` añade la flecha `↴` para instancias anidadas, slots en plural, orden de propiedades en el panel y convención de escalas con sus excepciones.
- **design/figma-projects.md** — Nueva guía de la estructura de proyectos, archivos, páginas y lienzo en Figma.

## 2026-11-29
- **Variables de espaciado (Figma)** — 85 variables `gap/size N` renombradas a `space/<paso>` según su primitiva `scale/<paso>` (por ejemplo `gap/size 1` → `space/50`, `gap/size 7` → `space/400`). Solo renombradas, valores y vínculos sin cambios. Sin publicar.
- **Nomenclatura** — Nueva convención en `design/foundations/naming.md`.
- **Página Card (Figma, prueba)** — 16 componentes renombrados sin prefijos `CMP/`, `UDL/`, `PAT/` (familia `Card/…`; piezas internas `_Card Status`, `_Card Detail Row`; `PAT/Pacient Table` → `Patient Table`). Variantes reorganizadas en `Card/Patient` (`selected` + `state`), `Card/Patient Detail` (`filled`) y `Profile Validation` (`filled` + `validation`). 31 propiedades pasadas a camelCase. Componentes con `.` sin tocar. Sin publicar.

<!--
## AAAA-MM-DD
- **components/button** — Nueva variante `ghost`. Docs actualizados; código pendiente (`sync: pending-code`).
-->
