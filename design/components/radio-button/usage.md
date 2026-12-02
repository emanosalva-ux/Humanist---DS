---
name: Radio Button
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=150-72
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# Radio Button — Uso

## Propósito

Permite elegir **una sola opción** dentro de un grupo de opciones excluyentes. Al seleccionar una opción, la anterior se deselecciona.

El componente se compone de tres piezas:

| Pieza | Nombre actual en Figma | Rol |
|---|---|---|
| Grupo | `Radio Button Group` | Componente que se usa en los diseños: etiqueta, opciones y mensaje de error |
| Opción | `Radio Button Item` | Una opción (control + texto). Solo se coloca dentro del slot `items` del grupo |
| Control | `_Radio Button Control` | El círculo seleccionable. Pieza interna de la opción |

## Cuándo usar / Cuándo no usar

**Usar** cuando:
- La persona debe elegir exactamente una opción entre pocas (orientativo: de 2 a 6) y conviene ver todas a la vez.

**No usar** cuando:
- Se pueden elegir varias opciones: usa casillas de verificación.
- Hay muchas opciones o poco espacio: usa un desplegable.
- Es una acción inmediata de activar o desactivar: usa un interruptor.

## Casos de uso

- Elegir una preferencia en un formulario (por ejemplo, modalidad de cita).
- Responder una pregunta cerrada con opciones excluyentes.

## Do / Don't

| Do | Don't |
|---|---|
| Coloca las opciones siempre en vertical, una debajo de otra | Colocar las opciones en horizontal (no existe esa versión) |
| Mete en el slot `items` solo opciones de Radio Button | Meter otros componentes o textos sueltos en el slot |
| Usa una etiqueta de grupo que explique qué se elige | Dejar el grupo sin etiqueta |
| Muestra el error con el texto de ayuda del grupo | Cambiar el color de los radios para indicar error |

## Contenido y microcopy

- Etiqueta del grupo: corta y clara, en forma de pregunta o sustantivo ("Modalidad de la cita").
- Texto de cada opción: breve, empieza en mayúscula, sin punto final. Si es largo, hace salto de línea.
- Texto de ayuda en error: indica qué falta o cómo corregirlo ("Este campo es obligatorio").
- El asterisco "*" marca que el campo es obligatorio.

## Comportamiento

- Al pulsar una opción (en el círculo o en su texto) se selecciona y la anterior del grupo se deselecciona.
- Una opción deshabilitada no responde al click.
- Si la validación falla, el grupo pasa a error y aparece el texto de ayuda debajo de las opciones. Los radios no cambian de color, de forma intencionada.
- No tiene estado de hover. El foco se muestra con el componente Focus Ring (ver `accessibility.md`).

## Relación con otros elementos

- Se usa dentro de formularios junto con otros campos.
- El icono `info` de la etiqueta reutiliza el componente de icono `info` de la librería.

## Referencias

- Figma: página `🔗 Radio Button` (node `150:31`); grupo `150:72`, opción `150:45`, control `150:38`.
- Documentación anterior: `DS - HUMANIST/components/radio-button.md`.
