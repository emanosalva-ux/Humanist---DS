---
name: Avatar
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=55-30
storybook:
last_synced: 2026-12-01
sync: pending-code
---

# Avatar — Accesibilidad

## Rol y semántica

- Si el nombre de la persona ya está visible al lado, el avatar es decorativo: `aria-hidden="true"`.
- Si el avatar aparece solo, lleva `role="img"` y `aria-label` con el nombre completo ("Juan Pérez"), no las iniciales.
- El grupo es una lista (`<ul>` / `role="list"`) con un avatar por elemento. El "+N" se anuncia completo: "3 personas más".

## Teclado

El avatar no recibe foco. Si es interactivo (abre un perfil o la lista del grupo), lo envuelve un `<button>` o un enlace, que sí recibe foco con Tab y se activa con Enter (y Espacio si es botón).

## Gestión del foco

Solo cuando lo envuelve un elemento interactivo: foco visible con el componente **Focus Ring** (ver `design/foundations/accessibility.md`).

## Lectores de pantalla (ARIA)

- Avatar solo: `role="img"` + `aria-label="<nombre completo>"`.
- Avatar junto al nombre: `aria-hidden="true"`.
- Avatar interactivo: el nombre accesible va en el botón o enlace ("Ver perfil de Juan Pérez").
- Grupo: `aria-label` en la lista ("Equipo del caso") y "+N" con texto accesible completo.

## Contraste y tamaño

- Las iniciales usan el par fondo / contenido de acento (`accent/<color>-solid` + `accent/on-<color>`). Deben cumplir 4.5:1 en todos los colores, en modo claro y oscuro (pendiente de verificar, sobre todo `yellow` y `orange`).
- El color no transmite información: dos personas pueden compartir color.
- Si el avatar es interactivo, su área (`dimension/size-11`, 40 px) supera el mínimo de 24 × 24 px.

## Movimiento reducido

No hay animaciones; no aplica.

## Referencias

- `design/foundations/accessibility.md`.
