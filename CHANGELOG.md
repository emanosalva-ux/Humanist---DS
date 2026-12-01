# Changelog

Cambios del design system, del más reciente al más antiguo. Cada entrada indica fecha, elemento, qué cambió y su estado de sincronización.

## 2026-12-01
- **Figma: nuevos componentes de gráficos** (página `🔗 Chart`, sección 837:105) — `Card/Chart` (`title`, slot `content`, `showDivider`, slot `footer`; radio `border/radius/md`), `Chart/KPI` (`trend` = `up` · `down`, con icono en `text-icon/accent/green` o `red`; textos `title`, `value`, `total`, `description`), `Chart/Detail` (`label`, `value`, slot `rows`), `Chart Detail Row`, `Chart/Vertical Stacked Bar` (slots `bars` y `labels`), `Chart/Horizontal Stacked Bar` (slot `ticks`) y `Chart Axis Tick`. La tarjeta «Cumplimiento semestral» pasa a ser una instancia de `Card/Chart`. Corregidos: variables inexistentes `gap/level N` y `text/secondary`, erratas («Alcanzados», «Sobrecumplidos»), copy («Se cumplió el 75 %») y formato de cifras del eje («200 mil», «1,2 M»). Sin documentar ni publicar.
- **Figma: variables de espaciado renombradas** — 85 variables `space/size-N` pasan a `space/level-N` (`N` = nivel ordinal de la escala; `space/level-1` = 4 px, `space/level-7` = 32 px). Solo renombradas, valores y vínculos sin cambios. `foundations/spacing`, `foundations/naming` y los componentes documentados actualizados. Sin publicar.
- **Figma: convención de nombres aplicada a toda la librería** — Sin prefijos `CMP/`, `UDL/`, `PAT/` en 31 páginas; piezas internas con `_` (las que van en slots o se exponen con ↴ siguen publicadas); propiedades en camelCase; `state` separado en `selected`, `filled`, `validation`, `open` o `progress` donde mezclaba conceptos; valores en kebab-case y `true`/`false`. Instancias verificadas en cada página. Sin publicar; quedan decisiones abiertas sobre nombres ambiguos.
- **foundations/content** — Añadido el significado de RDA.
- **foundations/color** — Sincronizada con Figma: `text-icon/action/disabled` y `on-disabled` en el grupo `action`; tokens reales de `background/action`; fondos de feedback suaves y sólidos (incluido `info`); `on-<estado>` va sobre el fondo sólido; `background/page-2` (fondo del frame del UI Shell; renombrada desde `page 2`); pasos `neutral/750`, `850`, `1000`; nota de superficies en Dark; `on-primary`.
- **Figma: `chart/primary-active`** — Vuelve a apuntar a `color/primary/500` en Light y Dark (antes apuntaba a `background/accent/primary-solid`). Sin publicar.
- **Figma: primitivos `o-500` / `o-600` eliminados** — Por decisión del usuario se eliminan las variables `color/<tono>/o-500` y `o-600` (ninguna otra variable las referenciaba). Sin publicar.

## 2026-11-30
- **Figma: elevación renombrada** — Effect styles por nivel en lugar de por componente: `shadow/segmented button` → `elevation/1`, `shadow/contextual menu` → `elevation/2`, `shadow/toast` → `elevation/3`, `shadow/drawer` → `elevation/3-left`, `shadow/modal` → `elevation/4`, `focus` → `focus/ring`, con descripción de uso. 20 variables `effects/drop-shadow/*` pasan a `effects/shadow/<blur|spread|offset>/<valor en px>` y `effects/shadow/color/<subtle|default|strong|focus>`. Valores y vínculos sin cambios. `foundations/elevation` documenta la convención; actualizadas las referencias en `search`, `segmented-button` y `foundations/accessibility`. Sin publicar.
- **components/scrollbar, search, segmented-button, pagination, radio-button** — Documentación nueva (4 archivos cada uno, `status: draft`, `sync: pending-code`).
- **Figma: convención aplicada en ScrollBar, Search, Segmented Button, Pagination y Radio Button** — Sin prefijos `CMP/`/`UDL/`; items de slot publicados sin `_` (`Pagination Item`, `Radio Button Item`, `Segmented Button Item`); `_Radio Button Control` como pieza interna; `state` separado en `selected`, `filled`, `open` o `validation` según el caso; propiedades en camelCase (`showIcon`, `showSummary`, `showMandatory`, `showInfo`); capas renombradas; descripciones de uso añadidas. ScrollBar: `minHeight` del thumb vertical vinculado a `dimension/size 8`. Instancias verificadas. Sin publicar.
- **design/element-types.md** — Reglas para clasificar un elemento como componente, pattern, shell o template.
- **Nomenclatura** — Excepción: las piezas que se insertan en slots no llevan `_`.
- **foundations/content** — Documentada: tono, trato (tú), mayúsculas en estilo oración, botones, etiquetas y helpers, errores, estados vacíos y toasts, formatos (DD/MM/AAAA, 24 h, 1.234,56) y puntuación. Glosario de terminología, estados y siglas construido con la auditoría de textos de EP-02, EP-03, EP-05 y EP-06. Reglas de botones (Nuevo, Agregar, Guardar, Guardar cambios, excepción del split button) y de navegación (Volver, Atrás/Siguiente, Anterior/Siguiente). Formatos de hora (H:MM), porcentaje, moneda, cifras abreviadas, rangos y documento.
- **foundations/accessibility** — Documentada: WCAG 2.2 AA, contraste, foco visible con Focus Ring, área mínima de 24 × 24 px, teclado, color, zoom, lectores de pantalla, movimiento reducido y verificación.
- **Figma: nuevo componente Focus Ring** (página `🔗 Focus Ring`) — Anillo de foco que envuelve un elemento interactivo (`content`, intercambio de instancia con 23 componentes preferidos) a 4 px, con `color/border/action/primary-event` y `border/width/sm`. Variante `radius` = 4 · 8 · 12 · 16, vinculada a `border/radius/xsm…lg`. Sin publicar.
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
