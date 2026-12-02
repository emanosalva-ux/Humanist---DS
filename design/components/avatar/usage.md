---
name: Avatar
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=55-30
storybook:
last_synced: 2026-12-01
sync: pending-code
---

# Avatar — Uso

## Propósito

Representa a una persona con sus iniciales dentro de un círculo de color. Ayuda a reconocer de un vistazo quién es el responsable, el autor o el participante de algo.

| Pieza | Nombre en Figma | Rol |
|---|---|---|
| Avatar | `Avatar` | Una persona |
| Grupo | `Avatar Group` | Varias personas, superpuestas en una fila |

## Cuándo usar / Cuándo no usar

**Usar** cuando:
- Hay que identificar a una persona en poco espacio: responsable de una tarea, autor de una nota, usuario de la sesión.
- Hay que mostrar varias personas relacionadas con un mismo registro (usa `Avatar Group`).

**No usar** cuando:
- El nombre completo es necesario para entender la información: muestra el nombre como texto (el avatar puede acompañarlo).
- Se quiere indicar un estado o una categoría: usa un badge.

## Casos de uso

- Profesional asignado a un paciente o a una cita.
- Autor de una nota clínica o de un comentario.
- Equipo que participa en un caso (grupo).

## Do / Don't

| Do | Don't |
|---|---|
| Usa una o dos iniciales del nombre y el apellido ("JP") | Escribir el nombre completo dentro del círculo |
| Deja que el color salga del identificador de la persona | Elegir el color a mano o cambiarlo entre pantallas |
| Acompaña el avatar con el nombre visible o en un tooltip | Usar el avatar como único dato para identificar a alguien |
| En un grupo, resume el resto con "+N" | Mostrar una fila larga de avatares |

## Contenido y microcopy

- Iniciales en mayúscula, sin puntos: "JP", no "j.p.".
- Exceso en un grupo: "+N", donde N son las personas que no se muestran ("+3").

## Comportamiento

- El avatar no es interactivo por sí mismo. Si al pulsarlo pasa algo (abrir un perfil, ver la lista completa del grupo), lo envuelve un elemento interactivo y se muestra su foco con el componente Focus Ring.
- En el grupo, los avatares se superponen de izquierda a derecha y el último puede ser el resumen "+N" en gris.
- El grupo muestra como máximo 4 círculos: con más de 4 personas, 3 avatares y "+N" con el resto.
- El color de cada persona sale de su identificador, así que siempre es el mismo en todas las pantallas.
- Prevista una versión con foto (`type=image`), todavía sin diseñar.

## Relación con otros elementos

- Suele ir junto al nombre de la persona en tablas, listas, tarjetas y en el header del UI Shell.
- Puede acompañarse de un `Tooltip` con el nombre completo.

## Referencias

- Figma: página `🔗 Avatar` (node `55:20`); avatar `55:30`, grupo `137:24`.
- `design/foundations/color.md` (colores de acento).
