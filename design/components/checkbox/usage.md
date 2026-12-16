---
name: Checkbox
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=108-20
storybook:
last_synced: 2026-12-16
sync: pending-code
---

# Checkbox — Uso

## Propósito

Permite marcar o desmarcar opciones **independientes**: se pueden elegir varias, una o ninguna. También indica una selección parcial (`indeterminate`) cuando una casilla agrupa a otras, como la cabecera de una tabla.

Esta carpeta documenta la página `🔗 Checkbox` de Figma completa:

| Pieza | Nombre en Figma | Rol |
|---|---|---|
| Casilla | `Checkbox` | La casilla sola, sin texto. Se usa directamente en tablas (columna `select`) y como pieza de la opción |
| Opción | `Checkbox Item` | Casilla + texto. Se coloca dentro del slot `items` del grupo |
| Grupo | `Checkbox Group` | Etiqueta del grupo y lista de opciones. Es lo que se usa en formularios |

## Cuándo usar / Cuándo no usar

**Usar** cuando:
- La persona puede elegir varias opciones de una lista corta y conviene ver todas a la vez.
- Hay que aceptar o confirmar algo con una sola casilla ("Acepto los términos").
- Se seleccionan filas de una tabla para una acción en lote (por ejemplo, exportar).

**No usar** cuando:
- Solo se puede elegir una opción: usa [Radio Button](../radio-button/usage.md).
- El cambio se aplica al instante (activar o desactivar algo): usa un interruptor (`Switch`).
- Hay muchas opciones o poco espacio: usa un desplegable de selección múltiple.

## Casos de uso

- Marcar antecedentes o condiciones de un paciente en un formulario (Hipertensión, Diabetes, Asma…).
- Seleccionar filas en [Table](../table/usage.md) para exportarlas.
- Confirmar una declaración antes de enviar un formulario.

## Do / Don't

| Do | Don't |
|---|---|
| Coloca las opciones en vertical, una debajo de otra | Colocar las opciones en horizontal (no existe esa versión) |
| Mete en el slot `items` solo `Checkbox Item` | Meter otros componentes o textos sueltos en el slot |
| Usa una etiqueta de grupo que explique qué se elige | Dejar el grupo sin etiqueta |
| Usa `indeterminate` solo en una casilla que agrupa a otras | Usar `indeterminate` como un tercer valor de respuesta |
| Usa `Checkbox` sin texto solo en tablas, donde la fila da el contexto | Usar `Checkbox` sin texto en un formulario |

## Contenido y microcopy

- Etiqueta del grupo: corta y clara, como sustantivo o pregunta ("Antecedentes", "¿Qué síntomas presenta?").
- Texto de cada opción: breve, empieza en mayúscula, sin punto final.
- Opción excluyente ("Ninguna"): si existe, va al final. Su comportamiento (desmarcar las demás) lo define la pantalla.
- El asterisco "*" marca que el grupo es obligatorio.
- Los textos concretos de cada módulo van en `design/copy/`.

## Comportamiento

- Al pulsar la casilla o su texto, la opción cambia entre marcada y desmarcada. Las demás opciones no cambian.
- `indeterminate` no se alcanza pulsando: lo calcula la interfaz cuando algunas de las casillas que agrupa están marcadas. Al pulsar una casilla `indeterminate`, se marcan todas.
- Una opción deshabilitada no responde al click y conserva su valor.
- No tiene estado de hover. El foco se muestra con el componente Focus Ring (ver [Accesibilidad](accessibility.md)).
- El grupo no tiene estado de error en Figma (Radio Button sí lo tiene). Ver «Por confirmar en Figma» en [Código](code.md).

## Relación con otros elementos

- [Table](../table/usage.md) usa `Checkbox` sin texto en la columna `select` (cabecera y filas). La cabecera pasa a `indeterminate` con una selección parcial y a `true` con todas.
- [Radio Button](../radio-button/usage.md) es su equivalente de opción única; comparten la fila de etiqueta (`label`, `mandatory`, `info`).
- El icono `info` de la etiqueta es el componente de icono `info` de la librería.

## Referencias

- Figma: página `🔗 Checkbox` (`108:20`); `Checkbox` `108:39`, `Checkbox Item` `108:46`, `Checkbox Group` `108:47`.
