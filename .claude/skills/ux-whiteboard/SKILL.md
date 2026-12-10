---
name: ux-whiteboard
description: Dibuja diagramas de UX (flujos de usuario, arquitectura de la información, user journeys, roadmaps) en un Whiteboard de Claude con la notación de ds-humanist. Úsalo cuando el usuario ejecute /ux-whiteboard o pida un flujo o diagrama en whiteboard.
model: sonnet
effort: low
---

# Diagramas UX en Whiteboard

Dibuja en un artifact de tipo Whiteboard. Si el contenido viene de historias de usuario, léelo antes con `eywa-reader` (modo consulta) o con la especificación de `ux-architect`; aquí solo se dibuja. Lo que no esté confirmado en la fuente se anota, no se inventa.

## Flujos de usuario

### Notación (un color = un significado, tonos pastel)

| Elemento | Forma (`kind`) | Relleno / trazo |
|---|---|---|
| Inicio / Fin | `pill` | `#FFE49A` / `#F2C94C` |
| Pantalla | `rect` | `#D6DFF8` / `#A9B8EE` |
| Decisión | `diamond` | `#F9CFE0` / `#E79CBB` |
| Acción del usuario | `parallelogram` | `#DDF3E4` / `#A9D9B8` |
| Error | `ellipse` | `#FFD9B0` / `#F4A640` |
| Empty state | `rect` | `#E8E8E8` / `#B5B5B5` |
| Nota (sticky) | `rounded` amarillo, el formato de sticky del whiteboard (no uses elementos `note`) | `#FFE9A8`, texto `small` alineado a la izquierda, unida con línea sin punta (`head: none`) |

- Flecha continua gris `#7A8B8F`: avanza. Flecha punteada (`dash: true`): retrocede o va a error.
- Las ramas «Sí» y «No» llevan `label`. La decisión no lleva más texto que la pregunta, en forma de pregunta.
- Incluye la **leyenda** al pie, en un `container` titulado «Leyenda», con una muestra de cada elemento usado y de los dos tipos de flecha. Va **una sola vez por página** del whiteboard: si la página ya tiene una, no la repitas en cada flujo nuevo. Una página nueva lleva la suya.
- Título del flujo arriba (`text`, `size: title`) y una línea de descripción con la fuente (por ejemplo «según las HU de HIS MANAGER en Eywa»).
- Toda nota (dudas, pendientes, aclaraciones, listas de campos o de lo que muestra una pantalla) va en un sticky unido al elemento afectado, nunca como texto suelto.
- Las dudas y los pendientes de la fuente van en un sticky unido al elemento afectado. No se cambia el color para marcarlos.

### Disposición

- **Lineal y entendible sin conocer la notación.** Flujo principal de izquierda a derecha, centros alineados en una sola fila, de Inicio a Fin. Usa todo el ancho que haga falta: el tablero puede medir 2500 o más, y no se parte en una segunda fila ni se lleva el camino por debajo mientras haya espacio a la derecha, porque eso parece que el flujo se devuelve.
- Solo lo que se desvía sale de la fila: la rama de una decisión (el camino alternativo) y el error van arriba o abajo de su decisión y vuelven a la fila.
- El «No» que regresa a una pantalla anterior va punteado, por encima de la fila (`bends` con valor negativo, por ejemplo `["v", -130]`).
- Varias decisiones con ramas largas pueden apilarse en filas, cada una con su camino hacia la derecha, como en los ejemplos de agenda e historia clínica. Las ramas que terminan se unen a Fin con una flecha larga que entra por abajo.
- El error va arriba de la decisión que lo origina, con flecha punteada.
- Huecos: 64 entre formas, 144 donde la flecha lleva `label`. Rombos de 240×140 como mínimo; pantallas de 170×70; acciones de 190×80.
- Un paso largo a otra fila o un retorno usa `bends` (por ejemplo `["v", 100]` para volver por debajo).

## Arquitectura de la información

Árbol de arriba abajo con `rounded` en tono suave y flechas ortogonales de padre a hijo. Los hijos de un nodo van apilados en columna bajo él. Título arriba a la izquierda.

## Cómo escribir el tablero

1. Crea el artifact con `create_from_type` (slug `b4ef24ed-f310-48cd-8ab3-011fe096f376`) y lee las instrucciones que devuelve, que mandan sobre este resumen.
2. Si el contexto trae un id de claim, escríbelo primero (`board/claim-<id>`) y ciérralo con `{}` en la última escritura.
3. Escribe todo con `db_write`: `board/meta` y luego `elements/e1…`, hasta 50 por llamada, ids `eN` crecientes y `ifVersion` en lo que ya existe.
4. No releas ni verifiques lo escrito salvo que el usuario lo pida. No reescribas un tablero existente: cambia solo lo necesario.
5. Responde con el enlace y 2-3 frases: qué dibujaste y qué supusiste.

## Otros entregables

Personas y benchmarking salen mejor en un doc o en tablas Markdown que en el whiteboard. Los user journeys y roadmaps se hacen aquí, y esta skill se ampliará cuando haya referencias de ellos.
