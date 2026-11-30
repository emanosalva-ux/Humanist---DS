---
name: Segmented Button
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=73-32
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# Segmented Button — Uso

## Propósito

Alterna entre vistas o filtros excluyentes: solo un segmento puede estar seleccionado a la vez.

## Cuándo usar / Cuándo no usar

**Usar** para cambiar entre pocas vistas u opciones excluyentes del mismo nivel (por ejemplo, "Día · Semana · Mes").

**No usar:**

- Para acciones (usa `Button`).
- Para elegir varias opciones a la vez (usa checkboxes o filtros).
- Con muchas opciones: idealmente no más de 3 segmentos. Si hay más, valora un `Select` o pestañas.
- Si solo hay iconos: la versión de solo icono será un componente aparte.

## Casos de uso

- Cambiar la vista de una lista o tabla.
- Filtrar un listado por una categoría excluyente.

## Do / Don't

| Do | Don't |
|---|---|
| Usar 2 o 3 segmentos | Usar más de 3 segmentos |
| Etiquetas cortas, de una o dos palabras | Etiquetas largas (no se truncan y ensanchan el control) |
| Tener siempre un segmento seleccionado | Dejar el control sin selección |
| Meter en el slot solo items del componente | Meter otros componentes en el slot `items` |

## Contenido y microcopy

- La etiqueta siempre es visible, con mayúscula inicial y sin punto final.
- Texto corto. El texto no se trunca: el segmento crece con la etiqueta.
- El icono es opcional y acompaña a la etiqueta; nunca la sustituye.

## Comportamiento

<!-- Comportamiento desde el punto de vista del usuario: qué pasa al interactuar. Los detalles técnicos van en code.md -->

- Al pulsar un segmento no seleccionado, pasa a seleccionado y el anterior deja de estarlo.
- Al pulsar el segmento ya seleccionado no pasa nada.
- No tiene estado hover ni disabled.
- Ancho: el contenedor abraza su contenido y cada segmento se ajusta a su texto e icono.

## Relación con otros elementos

- `Button`: para acciones, no para seleccionar.
- Pestañas: para cambiar entre secciones de contenido extensas.
- Versión de solo icono: futuro componente independiente.

## Referencias

- Figma: página `🔗 Segmented Button`, componentes `Segmented Button` y `Segmented Button Item` (contenedor `73:32`, item `73:31`).
- Documentación anterior: `DS - HUMANIST/components/segmented-button.md`.
